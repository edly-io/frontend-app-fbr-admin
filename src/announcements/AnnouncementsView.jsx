import React, {
  useCallback, useEffect, useRef, useState,
} from 'react';
import PropTypes from 'prop-types';
import {
  Button, DataTable, Form, Icon, IconButton, Tooltip,
} from '@openedx/paragon';
import { Edit as EditIcon, Visibility } from '@openedx/paragon/icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPlus, faChevronDown, faChevronUp,
} from '@fortawesome/free-solid-svg-icons';
import { useIntl } from '@edx/frontend-platform/i18n';
import { DismissibleOverlay, UserIdentity } from '@edly-io/frontend-component-fbr';
import { listAnnouncements, getAnnouncementRecipients } from './api';
import CreateAnnouncementModal from './CreateAnnouncementModal';
import ViewAnnouncementModal from './ViewAnnouncementModal';
import EditBannerExpiryModal from './EditBannerExpiryModal';
import { formatCalendarDate, formatDateTime } from '../admin-console/utils/date';
import shellMessages from '../admin-console/messages';
import './AnnouncementsView.css';

const CHANNEL_LABELS = { send_email: 'Email', send_banner: 'Banner', send_notification: 'Notification' };
const CHANNELS = Object.keys(CHANNEL_LABELS);
const SCOPE_LABELS = { sitewide: 'Sitewide', program: 'Program', course: 'Course' };

const ROLE_DISPLAY = {
  super_admin: 'Super Admin',
  middle_admin: 'Middle Admin',
  data_admin: 'Data Admin',
  instructor: 'Instructor',
  trainee: 'Trainee',
};

const DELIVERY_CLASS = {
  sent: 'ann-delivery--sent',
  failed: 'ann-delivery--failed',
  skipped: 'ann-delivery--skipped',
  pending: 'ann-delivery--pending',
};

const DeliveryBadge = ({ status }) => {
  const cls = DELIVERY_CLASS[status] || DELIVERY_CLASS.pending;
  return <span className={`ann-tag ${cls}`}>{status}</span>;
};
DeliveryBadge.propTypes = { status: PropTypes.string.isRequired };

const ChannelTags = ({ item }) => (
  <span>
    {CHANNELS.filter(ch => item[ch]).map(ch => (
      <span key={ch} className="ann-tag ann-tag--channel">{CHANNEL_LABELS[ch]}</span>
    ))}
    {!CHANNELS.some(ch => item[ch]) && <span className="ann-tag--empty">—</span>}
  </span>
);
ChannelTags.propTypes = { item: PropTypes.shape({}).isRequired };

const StatusBadge = ({ status }) => {
  const isSent = status === 'sent';
  return (
    <span className={`ann-badge ${isSent ? 'ann-badge--sent' : 'ann-badge--draft'}`}>
      <span className={`ann-status-dot ${isSent ? 'ann-status-dot--sent' : 'ann-status-dot--draft'}`} />
      {isSent ? 'Sent' : 'Draft'}
    </span>
  );
};
StatusBadge.propTypes = { status: PropTypes.string.isRequired };

const BANNER_STATUS_META = {
  active: { label: 'Banner Active', cls: 'ann-banner-status--active' },
  expired: { label: 'Banner Expired', cls: 'ann-banner-status--expired' },
};

const BannerStatusBadge = ({ bannerStatus }) => {
  const meta = BANNER_STATUS_META[bannerStatus];
  if (!meta) { return null; }
  return <span className={`ann-banner-status ${meta.cls}`}>{meta.label}</span>;
};
BannerStatusBadge.propTypes = { bannerStatus: PropTypes.string };
BannerStatusBadge.defaultProps = { bannerStatus: null };

const FILTER_OPTIONS = [
  { value: '', label: 'All' },
  { value: 'banner_active', label: 'Banner Active' },
  { value: 'banner_expired', label: 'Banner Expired' },
];

const RecipientsLog = ({ announcementId, sendEmail, sendNotification }) => {
  const [recipients, setRecipients] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    getAnnouncementRecipients(announcementId)
      .then(({ data }) => setRecipients(data))
      .catch(() => setError('Failed to load recipients.'))
      .finally(() => setLoading(false));
  }, [announcementId]);

  if (loading) {
    return (
      <div className="ann-log-cell">
        <span className="ann-log-loading-text">Loading send log...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="ann-log-cell">
        <span className="ann-log-error-text">{error}</span>
      </div>
    );
  }

  if (!recipients) { return null; }

  const cols = ['NAME', 'USERNAME', 'EMAIL'];
  if (sendEmail) { cols.push('EMAIL DELIVERY'); }
  if (sendNotification) { cols.push('NOTIFICATION'); }

  return (
    <div className="ann-log-inner">
      <p className="ann-log-title">
        Send Log — {recipients.count} recipient{recipients.count !== 1 ? 's' : ''}
      </p>
      {recipients.count === 0 ? (
        <p className="ann-log-empty">No recipients recorded.</p>
      ) : (
        <div className="ann-log-scroll">
          <table className="ann-log-table">
            <thead>
              <tr className="ann-log-thead-row">
                {cols.map(col => (
                  <th key={col} className="ann-log-th">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recipients.results.map((r, idx) => (
                <tr
                  key={r.id}
                  className={idx < recipients.results.length - 1 ? 'ann-log-tr' : 'ann-log-tr--last'}
                >
                  <td className="ann-log-td ann-log-td--name">{r.full_name || '—'}</td>
                  <td className="ann-log-td ann-log-td--username">{r.username}</td>
                  <td className="ann-log-td ann-log-td--email">{r.email || '—'}</td>
                  {sendEmail && <td className="ann-log-td"><DeliveryBadge status={r.email_status} /></td>}
                  {sendNotification && <td className="ann-log-td"><DeliveryBadge status={r.notification_status} /></td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

RecipientsLog.propTypes = {
  announcementId: PropTypes.string.isRequired,
  sendEmail: PropTypes.bool.isRequired,
  sendNotification: PropTypes.bool.isRequired,
};

// Cells reproduce the markup the hand-written table used, so the rows read as
// before. Only a sent announcement has a send log, so only a sent row offers
// the expand affordance; Paragon holds the open/closed state through
// `row.getToggleRowExpandedProps()`. They sit at module scope so react-table
// keeps the same component type across renders and updates each cell rather
// than remounting it, which would close an open tooltip in the actions column.
const SubjectCell = ({ row }) => {
  const item = row.original;
  if (item.status !== 'sent') {
    return <span className="ann-td-subject">{item.subject}</span>;
  }
  const { onClick, ...toggleProps } = row.getToggleRowExpandedProps();
  return (
    <button
      type="button"
      className="ann-td-subject ann-td-subject--toggle"
      onClick={onClick}
      {...toggleProps}
      aria-expanded={Boolean(row.isExpanded)}
    >
      {item.subject}
      <FontAwesomeIcon
        icon={row.isExpanded ? faChevronUp : faChevronDown}
        className="ann-td-subject-chevron"
      />
    </button>
  );
};

const ScopeCell = ({ row }) => {
  const item = row.original;
  return (
    <>
      {SCOPE_LABELS[item.scope] || item.scope}
      {item.scope === 'program' && item.program_key && (
        <div className="ann-scope-sub">{item.program_key}</div>
      )}
      {item.scope === 'course' && item.course_id && (
        <div className="ann-scope-sub">{item.course_id}</div>
      )}
    </>
  );
};

const ChannelsCell = ({ row }) => {
  const item = row.original;
  return (
    <>
      <ChannelTags item={item} />
      {item.banner_status && (
        <div className="ann-banner-status-row">
          <BannerStatusBadge bannerStatus={item.banner_status} />
          {item.banner_expires_at && (
            <span className="ann-banner-expiry">
              {item.banner_status === 'expired' ? 'Expired' : 'Expires'}{' '}
              {/* Banner expiry is stored as end-of-day UTC; show the calendar day the admin picked. */}
              {formatCalendarDate(item.banner_expires_at)}
            </span>
          )}
        </div>
      )}
    </>
  );
};

const CreatedByCell = ({ row }) => (row.original.sent_by_name ? (
  <UserIdentity
    name={row.original.sent_by_name}
    badges={[ROLE_DISPLAY[row.original.sent_by_role]].filter(Boolean)}
    size="compact"
    showAvatar
  />
) : '—');

const ActionsCell = ({ row, column }) => {
  const item = row.original;
  const { onView, onEditExpiry } = column.actions;
  return (
    <div className="ann-action-group d-flex align-items-center justify-content-center">
      <DismissibleOverlay
        placement="top"
        overlay={<Tooltip id={`tooltip-view-${item.id}`}>View details</Tooltip>}
      >
        <IconButton
          src={Visibility}
          iconAs={Icon}
          size="sm"
          alt={`View details for ${item.subject}`}
          onClick={() => onView(item)}
        />
      </DismissibleOverlay>
      {item.send_banner && item.status === 'sent' && (
        item.banner_status === 'expired' ? (
          <DismissibleOverlay
            placement="top"
            overlay={<Tooltip id={`tooltip-expired-${item.id}`}>Banner has expired and cannot be modified</Tooltip>}
          >
            {/* A disabled control emits no pointer events, so the tooltip needs
                a wrapper that still does. */}
            <span>
              <IconButton
                src={EditIcon}
                iconAs={Icon}
                size="sm"
                alt={`Banner expired for ${item.subject}`}
                disabled
              />
            </span>
          </DismissibleOverlay>
        ) : (
          <DismissibleOverlay
            placement="top"
            overlay={<Tooltip id={`tooltip-edit-${item.id}`}>Edit banner expiry</Tooltip>}
          >
            <IconButton
              src={EditIcon}
              iconAs={Icon}
              size="sm"
              alt={`Edit banner expiry for ${item.subject}`}
              onClick={() => onEditExpiry(item)}
            />
          </DismissibleOverlay>
        )
      )}
    </div>
  );
};
const StatusCell = ({ row }) => <StatusBadge status={row.original.status} />;

const SentAtCell = ({ row }) => formatDateTime(row.original.sent_at) || '—';

const RecipientsSubRow = ({ row }) => (
  <RecipientsLog
    announcementId={row.original.id}
    sendEmail={!!row.original.send_email}
    sendNotification={!!row.original.send_notification}
  />
);

const announcementShape = PropTypes.shape({
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  subject: PropTypes.string,
  status: PropTypes.string,
  scope: PropTypes.string,
  program_key: PropTypes.string,
  course_id: PropTypes.string,
  banner_status: PropTypes.string,
  banner_expires_at: PropTypes.string,
  sent_at: PropTypes.string,
  sent_by_name: PropTypes.string,
  sent_by_role: PropTypes.string,
  send_banner: PropTypes.bool,
  send_email: PropTypes.bool,
  send_notification: PropTypes.bool,
});

const rowOf = PropTypes.shape({ original: announcementShape.isRequired }).isRequired;

SubjectCell.propTypes = {
  row: PropTypes.shape({
    original: announcementShape.isRequired,
    isExpanded: PropTypes.bool,
    getToggleRowExpandedProps: PropTypes.func.isRequired,
  }).isRequired,
};
ScopeCell.propTypes = { row: rowOf };
ChannelsCell.propTypes = { row: rowOf };
CreatedByCell.propTypes = { row: rowOf };
StatusCell.propTypes = { row: rowOf };
SentAtCell.propTypes = { row: rowOf };
RecipientsSubRow.propTypes = { row: rowOf };
ActionsCell.propTypes = {
  row: rowOf,
  column: PropTypes.shape({
    actions: PropTypes.shape({
      onView: PropTypes.func.isRequired,
      onEditExpiry: PropTypes.func.isRequired,
    }).isRequired,
  }).isRequired,
};

const PAGE_SIZE = 25;

const AnnouncementsView = ({ sectionLabel }) => {
  const intl = useIntl();
  const [announcements, setAnnouncements] = useState([]);
  const [count, setCount] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [viewItem, setViewItem] = useState(null);
  const [editExpiryItem, setEditExpiryItem] = useState(null);
  // `searchInput` keeps the textbox responsive; `search` is the debounced
  // value that feeds the API and the useCallback deps.
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const searchTimerRef = useRef(null);
  const abortRef = useRef(null);

  const fetchAnnouncements = useCallback(async ({ pageIndex: nextIndex } = {}) => {
    const targetIndex = nextIndex ?? 0;
    if (abortRef.current) { abortRef.current.abort(); }
    const controller = new AbortController();
    abortRef.current = controller;
    setIsLoading(true);
    setError('');
    try {
      const { data } = await listAnnouncements({
        search, filter, page: targetIndex + 1, pageSize: PAGE_SIZE, signal: controller.signal,
      });
      const results = Array.isArray(data) ? data : (data?.results ?? []);
      const total = Array.isArray(data) ? data.length : (data?.count ?? results.length);
      setAnnouncements(results);
      setCount(total);
      setPageIndex(targetIndex);
    } catch (err) {
      if (err?.name === 'CanceledError' || err?.code === 'ERR_CANCELED') { return; }
      setError(err?.response?.data?.detail || 'Unable to load announcements.');
    } finally {
      setIsLoading(false);
    }
  }, [search, filter]);

  useEffect(() => { fetchAnnouncements({ pageIndex: 0 }); }, [fetchAnnouncements]);

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchInput(val);
    clearTimeout(searchTimerRef.current);
    searchTimerRef.current = setTimeout(() => setSearch(val), 350);
  };

  const handleCreated = () => { setShowCreate(false); fetchAnnouncements({ pageIndex: 0 }); };

  // The widths the old `th`s carried inline now travel with the column.
  const columns = [
    { Header: 'SUBJECT', accessor: 'subject', Cell: SubjectCell },
    {
      Header: 'SCOPE', id: 'scope', Cell: ScopeCell, cellClassName: 'ann-col--scope ann-td-scope', headerClassName: 'ann-col--scope',
    },
    {
      Header: 'CHANNELS', id: 'channels', Cell: ChannelsCell, cellClassName: 'ann-col--channels', headerClassName: 'ann-col--channels',
    },
    {
      Header: 'STATUS',
      id: 'status',
      Cell: StatusCell,
      cellClassName: 'ann-col--status',
      headerClassName: 'ann-col--status',
    },
    {
      Header: 'SENT AT',
      id: 'sent_at',
      Cell: SentAtCell,
      cellClassName: 'ann-col--sent ann-td-date',
      headerClassName: 'ann-col--sent',
    },
    {
      Header: 'CREATED BY', id: 'created_by', Cell: CreatedByCell, cellClassName: 'ann-col--creator', headerClassName: 'ann-col--creator',
    },
    {
      Header: 'ACTIONS',
      id: 'actions',
      Cell: ActionsCell,
      actions: { onView: setViewItem, onEditExpiry: setEditExpiryItem },
      cellClassName: 'ann-col--actions',
      headerClassName: 'ann-col--actions ann-th--center',
    },
  ];

  return (
    <>
      <nav className="ann-breadcrumb" aria-label={intl.formatMessage(shellMessages.breadcrumbLabel)}>
        <ol className="list-unstyled d-flex flex-wrap align-items-center m-0 p-0">
          <li>
            {sectionLabel}
            <span className="ann-breadcrumb-sep" aria-hidden="true">/</span>
          </li>
          <li className="ann-breadcrumb-active" aria-current="page">Announcements</li>
        </ol>
      </nav>

      <div className="ann-view-header d-flex flex-column flex-md-row align-items-start justify-content-md-between">
        <h1 className="ann-view-title">Announcements</h1>
        <Button variant="primary" size="sm" onClick={() => setShowCreate(true)} className="ann-create-btn">
          <FontAwesomeIcon icon={faPlus} className="ann-create-btn-icon" />
          Create Announcement
        </Button>
      </div>
      <p className="ann-view-desc">
        Send sitewide announcements via email, banner, or notification.
      </p>

      {error && <div className="ann-error-banner">{error}</div>}

      <div className="ann-toolbar">
        <Form.Control
          type="search"
          value={searchInput}
          onChange={handleSearchChange}
          placeholder="Search by subject…"
          aria-label="Search by subject"
          className="ann-search-input"
        />
        <div className="ann-filter-pills" role="group" aria-label="Filter by status">
          {FILTER_OPTIONS.map(opt => (
            <button
              key={opt.value}
              type="button"
              className={`ann-filter-pill${filter === opt.value ? ' ann-filter-pill--active' : ''}`}
              aria-pressed={filter === opt.value}
              onClick={() => setFilter(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <span className="sr-only" role="status">
        {!isLoading && `${count} announcement${count === 1 ? '' : 's'}`}
      </span>

      <div className="ann-table-wrap">
        <DataTable
          key={`${filter}-${search}`}
          isExpandable
          isPaginated
          manualPagination
          isLoading={isLoading}
          fetchData={fetchAnnouncements}
          pageCount={Math.max(1, Math.ceil(count / PAGE_SIZE))}
          itemCount={count}
          data={announcements}
          columns={columns}
          initialState={{ pageIndex, pageSize: PAGE_SIZE }}
          renderRowSubComponent={RecipientsSubRow}
        >
          <DataTable.Table />
          <DataTable.EmptyTable content={search || filter ? 'No announcements match your filters.' : 'No announcements yet.'} />
          <DataTable.TableFooter />
        </DataTable>
      </div>

      {showCreate && (
        <CreateAnnouncementModal onClose={() => setShowCreate(false)} onCreated={handleCreated} />
      )}
      {viewItem && (
        <ViewAnnouncementModal item={viewItem} onClose={() => setViewItem(null)} />
      )}
      {editExpiryItem && (
        <EditBannerExpiryModal
          item={editExpiryItem}
          onClose={() => setEditExpiryItem(null)}
          onSaved={() => { setEditExpiryItem(null); fetchAnnouncements({ pageIndex }); }}
        />
      )}
    </>
  );
};

AnnouncementsView.propTypes = { sectionLabel: PropTypes.string };
AnnouncementsView.defaultProps = { sectionLabel: 'Communications' };

export default AnnouncementsView;
