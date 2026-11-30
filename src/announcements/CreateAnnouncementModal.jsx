import React, {
  useEffect, useMemo, useRef, useState,
} from 'react';
import PropTypes from 'prop-types';
import {
  ActionRow, Alert, Button, Form, ModalDialog, breakpoints, useMediaQuery,
} from '@openedx/paragon';
import { Editor } from '@tinymce/tinymce-react';
import 'tinymce';
import 'tinymce/icons/default';
import 'tinymce/themes/silver';
import 'tinymce/skins/ui/oxide/skin.css';
import 'tinymce/plugins/paste';
import 'tinymce/plugins/link';
import 'tinymce/plugins/image';
import 'tinymce/plugins/lists';
import { getConfig } from '@edx/frontend-platform';
import { useIntl } from '@edx/frontend-platform/i18n';
import { getAuthenticatedHttpClient } from '@edx/frontend-platform/auth';
import {
  createAnnouncement, sendAnnouncement, uploadAttachment, previewRecipients,
  listPrograms, getProgram,
} from './api';
import DatepickerControl from '../shared/date-picker-control/DatepickerControl';
import messages from './messages';
import './CreateAnnouncementModal.css';

const programLabel = (p) => `${p.name} (${p.program_key})`;

const fetchActiveBannerCount = () => getAuthenticatedHttpClient()
  .get(`${getConfig().LMS_BASE_URL}/fbr/announcements/api/v1/active-banners/`)
  .then(({ data }) => (data.results || []).length)
  .catch(() => 0);

const SCOPE_OPTIONS = [
  { value: 'sitewide', title: 'Sitewide', desc: 'All active users on the platform' },
  { value: 'program', title: 'Program', desc: 'Users in a specific program' },
];

const CHANNEL_OPTIONS = [
  { id: 'email', label: 'Email', desc: 'Delivered to inboxes' },
  { id: 'banner', label: 'Banner', desc: 'Top-of-page banner' },
  { id: 'notification', label: 'Notification', desc: 'In-platform tray' },
];

const RECIPIENT_TYPE_OPTIONS = {
  sitewide: [
    { value: 'admin', label: 'Admins' },
    { value: 'instructor', label: 'Instructors' },
    { value: 'trainee', label: 'Trainees' },
  ],
  program: [
    { value: 'instructor', label: 'Instructors' },
    { value: 'trainee', label: 'Trainees' },
  ],
};

const DEFAULT_RECIPIENT_TYPES = {
  sitewide: ['admin', 'instructor', 'trainee'],
  program: ['instructor', 'trainee'],
};

// TinyMCE renders the editable area inside an iframe, so nothing on the page -
// tokens included - reaches it. Its defaults are black ink, which on the dark
// theme's surface left typing invisible. `content_style` is injected into that
// iframe, and the skin and content stylesheet have dark builds shipped with the
// package, so both halves of the editor follow the theme.
//
// The platform reloads the page when the theme is switched, so reading the
// attribute once at render is enough.
const isDarkTheme = () => (typeof document !== 'undefined'
  && document.documentElement.getAttribute('data-paragon-theme-variant') === 'dark');

const tinymceInit = () => {
  const dark = isDarkTheme();
  return {
    height: 280,
    menubar: false,
    plugins: 'paste link image lists',
    toolbar: 'bold italic underline | bullist numlist | link image | removeformat',
    branding: false,
    statusbar: false,
    skin: dark ? 'oxide-dark' : 'oxide',
    content_css: dark ? 'dark' : 'default',
    content_style: dark
      ? 'body { background-color: #131316; color: #E4E4E7; }'
      : 'body { background-color: #FFFFFF; color: #212529; }',
    iframe_aria_text: 'Body',
    setup: (editor) => {
      editor.on('init', () => {
        editor.getBody().setAttribute('aria-required', 'true');
      });
    },
  };
};

const todayIsoDate = () => new Date().toISOString().split('T')[0];

const CreateAnnouncementModal = ({ onClose, onCreated }) => {
  const intl = useIntl();
  const isMobile = useMediaQuery({ maxWidth: breakpoints.small.maxWidth });
  const [subject, setSubject] = useState('');
  const [bodyHtml, setBodyHtml] = useState('');
  const [summary, setSummary] = useState('');
  const [sendEmail, setSendEmail] = useState(true);
  const [sendBanner, setSendBanner] = useState(false);
  const [sendNotification, setSendNotification] = useState(false);
  const [bannerExpiresAt, setBannerExpiresAt] = useState('');
  const [activeBannerCount, setActiveBannerCount] = useState(0);
  const [scope, setScope] = useState('sitewide');
  const [programKey, setProgramKey] = useState('');
  const [recipientTypes, setRecipientTypes] = useState(DEFAULT_RECIPIENT_TYPES.sitewide);
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [programQuery, setProgramQuery] = useState('');
  const [programOptions, setProgramOptions] = useState([]);
  const [programsLoading, setProgramsLoading] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [recipientCount, setRecipientCount] = useState(null);
  const [recipientCountLoading, setRecipientCountLoading] = useState(false);
  const fileInputRef = useRef(null);
  const editorInit = useMemo(tinymceInit, []);
  const previewTimerRef = useRef(null);
  const programAbortRef = useRef(null);
  const programSearchTimerRef = useRef(null);

  useEffect(() => {
    fetchActiveBannerCount().then(setActiveBannerCount);
  }, []);

  useEffect(() => {
    setRecipientTypes(DEFAULT_RECIPIENT_TYPES[scope] || []);
  }, [scope]);

  // Debounced server-side program search: fires whenever the typed query
  // changes while scope === 'program'. Aborts in-flight requests on each new
  // keystroke so stale responses can't overwrite fresh options.
  useEffect(() => {
    if (scope !== 'program') { return undefined; }
    clearTimeout(programSearchTimerRef.current);
    programSearchTimerRef.current = setTimeout(() => {
      if (programAbortRef.current) { programAbortRef.current.abort(); }
      const controller = new AbortController();
      programAbortRef.current = controller;
      setProgramsLoading(true);
      listPrograms({ search: programQuery, pageSize: 20, signal: controller.signal })
        .then(({ data }) => { setProgramOptions(Array.isArray(data?.results) ? data.results : []); })
        .catch((err) => {
          if (err?.name === 'CanceledError' || err?.code === 'ERR_CANCELED') { return; }
          setProgramOptions([]);
        })
        .finally(() => setProgramsLoading(false));
    }, 300);
    return () => clearTimeout(programSearchTimerRef.current);
  }, [scope, programQuery]);

  // Hydrate the selected program's label if `programKey` was set elsewhere
  // (e.g. a future edit flow) but no matching option is in `programOptions`.
  useEffect(() => {
    if (!programKey || selectedProgram) { return; }
    getProgram(programKey)
      .then(({ data }) => setSelectedProgram({ program_key: data.program_key, name: data.name }))
      .catch(() => {});
  }, [programKey, selectedProgram]);

  useEffect(() => {
    const canPreview = scope === 'sitewide' || (scope === 'program' && programKey);

    if (!canPreview || recipientTypes.length === 0) { setRecipientCount(null); return undefined; }

    clearTimeout(previewTimerRef.current);
    previewTimerRef.current = setTimeout(() => {
      setRecipientCountLoading(true);
      previewRecipients(scope, programKey, recipientTypes)
        .then(({ data }) => setRecipientCount(data.count))
        .catch(() => setRecipientCount(null))
        .finally(() => setRecipientCountLoading(false));
    }, 400);

    return () => clearTimeout(previewTimerRef.current);
  }, [scope, programKey, recipientTypes]);

  const bannerAtLimit = activeBannerCount >= 2;
  const needsSummary = sendBanner || sendNotification;

  const isFormReady = (
    subject.trim() !== ''
    && bodyHtml.trim() !== ''
    && (!needsSummary || summary.trim() !== '')
    && (scope !== 'program' || programKey.trim() !== '')
    && recipientTypes.length > 0
    && (!sendBanner || bannerExpiresAt !== '')
  );

  const validate = () => {
    if (!subject.trim()) { return 'Subject is required.'; }
    if (!bodyHtml.trim()) { return 'Body is required.'; }
    if (needsSummary && !summary.trim()) { return 'Summary is required when Banner or Notification is enabled.'; }
    if (scope === 'program' && !programKey.trim()) { return 'Please select a program.'; }
    if (recipientTypes.length === 0) { return 'Please select at least one recipient type.'; }
    if (sendBanner && !bannerExpiresAt) { return 'Banner expiry date is required.'; }
    return null;
  };

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files || []);
    setFiles(prev => [...prev, ...selected]);
    e.target.value = '';
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    const validationError = validate();
    if (validationError) { setError(validationError); return; }

    setSubmitting(true);
    setError('');

    try {
      const payload = {
        subject,
        body_html: bodyHtml,
        summary,
        send_email: sendEmail,
        send_banner: sendBanner,
        send_notification: sendNotification,
        banner_expires_at: sendBanner ? bannerExpiresAt : null,
        scope,
        program_key: scope === 'program' ? programKey : '',
        recipient_types: recipientTypes,
      };

      const { data: created } = await createAnnouncement(payload);

      await Promise.all(files.map(file => uploadAttachment(created.id, file)));

      await sendAnnouncement(created.id);

      onCreated();
    } catch (err) {
      const detail = err?.response?.data?.detail || err?.response?.data?.non_field_errors;
      setError(Array.isArray(detail) ? detail.join(' ') : (detail || 'Failed to send announcement. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  const channelState = { email: sendEmail, banner: sendBanner, notification: sendNotification };
  const channelSetter = { email: setSendEmail, banner: setSendBanner, notification: setSendNotification };

  const handleBannerToggle = () => {
    if (!sendBanner && bannerAtLimit) { return; }
    setSendBanner(v => !v);
  };

  return (
    <ModalDialog
      title="Create Announcement"
      isOpen
      onClose={onClose}
      size="lg"
      isFullscreenOnMobile
      hasCloseButton={!submitting}
      isBlocking={submitting}
    >
      <ModalDialog.Header>
        <ModalDialog.Title>Create Announcement</ModalDialog.Title>
      </ModalDialog.Header>

      <ModalDialog.Body>
        {error && <Alert variant="danger" className="mb-3">{error}</Alert>}

        <p className="small text-muted mb-3">Fields marked with * are required.</p>

        {/* Subject */}
        <div className="ann-field">
          <label htmlFor="ann-subject" className="ann-label">Subject<span aria-hidden="true"> *</span></label>
          <Form.Control
            id="ann-subject"
            aria-required="true"
            type="text"
            value={subject}
            onChange={e => setSubject(e.target.value)}
            placeholder="Announcement subject"
          />
        </div>

        {/* Body */}
        <div className="ann-field">
          <span className="ann-label">Body<span aria-hidden="true"> *</span></span>
          <Editor
            init={editorInit}
            value={bodyHtml}
            onEditorChange={val => setBodyHtml(val)}
          />
        </div>

        {/* Attachments */}
        <div className="ann-field">
          <span className="ann-label">Attachments</span>
          <Button
            variant="outline-secondary"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            + Add Files
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileChange}
            className="d-none"
          />
          {files.length > 0 && (
          <ul className="ann-file-list">
            {files.map((file, index) => (
              <li
                key={`${file.name}-${index}`} // eslint-disable-line react/no-array-index-key
                className="ann-file-item"
              >
                <span className="ann-file-name">
                  {file.name}
                  {' '}
                  <span className="ann-file-size">({(file.size / 1024).toFixed(0)} KB)</span>
                </span>
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="ann-file-remove"
                  aria-label={`Remove ${file.name}`}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
          )}
        </div>

        {/* Channels */}
        <div className="ann-field">
          <span id="ann-channels-label" className="ann-label">Delivery Channels</span>
          {bannerAtLimit && (
          <Alert variant="warning" className="mb-2">
            {intl.formatMessage(messages.bannerLimitReached)}
          </Alert>
          )}
          <div className="ann-channels-grid" role="group" aria-labelledby="ann-channels-label">
            {CHANNEL_OPTIONS.map(ch => {
              const isBannerDisabled = ch.id === 'banner' && bannerAtLimit;
              return (
                <button
                  key={ch.id}
                  type="button"
                  className={[
                    'ann-tile',
                    channelState[ch.id] ? 'ann-tile--selected' : '',
                    isBannerDisabled ? 'ann-tile--disabled' : '',
                  ].filter(Boolean).join(' ')}
                  onClick={ch.id === 'banner' ? handleBannerToggle : () => channelSetter[ch.id](v => !v)}
                  disabled={isBannerDisabled}
                  aria-pressed={Boolean(channelState[ch.id])}
                >
                  <div className="ann-tile-title">{ch.label}</div>
                  <div className="ann-tile-desc">{ch.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Banner expiry (required when banner enabled) */}
        {sendBanner && (
        <div className="ann-field">
          <label htmlFor="ann-banner-expires" className="ann-label">
            Banner Expiry Date<span aria-hidden="true"> *</span>
            {' '}
            <span className="ann-label-note">(banner stops showing after this date)</span>
          </label>
          <DatepickerControl
            renderGroup={false}
            id="ann-banner-expires"
            dataTestId="ann-banner-expires"
            controlName="ann-banner-expires"
            value={bannerExpiresAt}
            minDate={todayIsoDate()}
            required
            onChange={setBannerExpiresAt}
          />
        </div>
        )}

        {/* Summary (conditional) */}
        {needsSummary && (
        <div className="ann-field">
          <label htmlFor="ann-summary" className="ann-label">
            Summary<span aria-hidden="true"> *</span>
            {' '}
            <span className="ann-label-note">(shown in banner / notification; max 280 chars)</span>
          </label>
          <Form.Control
            id="ann-summary"
            aria-required="true"
            aria-describedby="ann-summary-count"
            as="textarea"
            rows={2}
            value={summary}
            onChange={e => setSummary(e.target.value.slice(0, 280))}
            placeholder="Short summary visible in the banner and notification..."
          />
          <small id="ann-summary-count" className="ann-summary-count">{summary.length}/280</small>
        </div>
        )}

        {/* Audience */}
        <div className="ann-field">
          <span id="ann-audience-label" className="ann-label">Audience</span>
          <div className="ann-audience-card">
            <div className="ann-scope-tiles" role="group" aria-labelledby="ann-audience-label">
              {SCOPE_OPTIONS.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  className={`ann-tile${scope === opt.value ? ' ann-tile--selected' : ''}`}
                  onClick={() => setScope(opt.value)}
                  aria-pressed={scope === opt.value}
                >
                  <div className="ann-tile-title">{opt.title}</div>
                  <div className="ann-tile-desc">{opt.desc}</div>
                </button>
              ))}
            </div>

            {scope === 'program' && (
            <div className="ann-program-selector">
              <Form.Autosuggest
                isLoading={programsLoading}
                placeholder="Search programs…"
                value={selectedProgram
                  ? { userProvidedText: programLabel(selectedProgram), selectionValue: programLabel(selectedProgram) }
                  : { userProvidedText: '', selectionValue: '' }}
                onChange={({ userProvidedText, selectionValue }) => {
                  setProgramQuery(userProvidedText ?? '');
                  if (!selectionValue) {
                    setProgramKey('');
                    setSelectedProgram(null);
                    return;
                  }
                  const chosen = programOptions.find(p => programLabel(p) === selectionValue);
                  if (chosen) {
                    setProgramKey(chosen.program_key);
                    setSelectedProgram(chosen);
                  }
                }}
              >
                {programOptions.map(p => (
                  <Form.AutosuggestOption key={p.program_key}>{programLabel(p)}</Form.AutosuggestOption>
                ))}
              </Form.Autosuggest>
            </div>
            )}

            <div className="ann-send-to-row">
              <span id="ann-send-to-label" className="ann-send-to-label">Send to</span>
              <div className="ann-pills" role="group" aria-labelledby="ann-send-to-label">
                {(RECIPIENT_TYPE_OPTIONS[scope] || []).map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    className={`ann-pill${recipientTypes.includes(opt.value) ? ' ann-pill--active' : ''}`}
                    aria-pressed={recipientTypes.includes(opt.value)}
                    onClick={() => setRecipientTypes(
                      prev => (prev.includes(opt.value)
                        ? prev.filter(t => t !== opt.value)
                        : [...prev, opt.value]),
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ModalDialog.Body>

      <ModalDialog.Footer className={isMobile ? 'ann-footer ann-footer--stacked' : 'ann-footer'}>
        <span className="ann-recipient-bar" role="status">
          {recipientCountLoading && 'Calculating recipients...'}
          {!recipientCountLoading && recipientCount !== null && (
            <span>
              <strong>{recipientCount}</strong> user{recipientCount !== 1 ? 's' : ''} will receive this announcement
            </span>
          )}
          {!recipientCountLoading && recipientCount === null && (
            <span className="ann-recipient-muted">Select a scope above to see recipient count</span>
          )}
        </span>
        <ActionRow isStacked={isMobile}>
          <Button variant="outline-primary" onClick={onClose} disabled={submitting}>Cancel</Button>
          <Button variant="primary" onClick={handleSubmit} disabled={submitting || !isFormReady}>
            {submitting ? 'Sending...' : 'Send Announcement'}
          </Button>
        </ActionRow>
      </ModalDialog.Footer>
    </ModalDialog>
  );
};

CreateAnnouncementModal.propTypes = {
  onClose: PropTypes.func.isRequired,
  onCreated: PropTypes.func.isRequired,
};

export default CreateAnnouncementModal;
