import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import {
  ActionRow, Button, Form, ModalDialog,
} from '@openedx/paragon';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCloudUploadAlt, faFile, faTimes } from '@fortawesome/free-solid-svg-icons';
import { uploadDocument, updateDocument } from './api';
import DocumentTypeSelect from './DocumentTypeSelect';
import './DocumentModal.css';

const ALLOWED_EXTENSIONS = [
  'jpg', 'jpeg', 'png', 'gif', 'webp', 'svg',
  'pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx',
  'txt', 'csv', 'rtf', 'zip',
];
const ACCEPT = ALLOWED_EXTENSIONS.map(e => `.${e}`).join(',');

const formatBytes = (bytes) => {
  if (!bytes) { return ''; }
  if (bytes < 1024) { return `${bytes} B`; }
  if (bytes < 1024 * 1024) { return `${(bytes / 1024).toFixed(1)} KB`; }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const DocumentModal = ({ document, onClose, onSaved }) => {
  const isEdit = Boolean(document);
  const fileInputRef = useRef(null);

  const [title, setTitle] = useState(document?.title ?? '');
  const [description, setDescription] = useState(document?.description ?? '');
  const [selectedType, setSelectedType] = useState(
    document?.document_type
      ? { value: document.document_type, label: document.document_type_name }
      : null,
  );
  const [isPublic, setIsPublic] = useState(document?.is_public ?? false);
  const [file, setFile] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);

  useEffect(() => {
    if (!isEdit && fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [isEdit]);

  const applyFile = (picked) => {
    if (!picked) { return; }
    const ext = picked.name.split('.').pop().toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setError(`File type .${ext} is not supported.`);
      return;
    }
    setError('');
    setFile(picked);
    if (!title) { setTitle(picked.name.replace(/\.[^.]+$/, '')); }
  };

  const handleFileChange = (e) => applyFile(e.target.files[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    applyFile(e.dataTransfer.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!title.trim()) { setError('Title is required.'); return; }
    if (!isEdit && !file) { setError('Please select a file to upload.'); return; }

    setIsSaving(true);
    try {
      if (isEdit) {
        const payload = { title: title.trim(), description, is_public: isPublic };
        payload.document_type = selectedType ? selectedType.value : null;
        await updateDocument(document.id, payload);
      } else {
        const formData = new FormData();
        formData.append('title', title.trim());
        formData.append('file', file);
        formData.append('description', description);
        formData.append('is_public', isPublic);
        if (selectedType) { formData.append('document_type', selectedType.value); }
        await uploadDocument(formData);
      }
      onSaved();
    } catch (err) {
      setError(err?.response?.data?.detail || err?.response?.data?.file?.[0] || 'Failed to save document.');
    } finally {
      setIsSaving(false);
    }
  };

  const submitLabel = isEdit ? 'Save Changes' : 'Upload';

  return (
    <ModalDialog
      title={isEdit ? 'Edit Document' : 'Upload Document'}
      isOpen
      onClose={onClose}
      size="lg"
      hasCloseButton
    >
      <ModalDialog.Header>
        <ModalDialog.Title>{isEdit ? 'Edit Document' : 'Upload Document'}</ModalDialog.Title>
      </ModalDialog.Header>

      <ModalDialog.Body>
        <Form id="document-form" onSubmit={handleSubmit}>
          {error && (
            <div className="doc-modal-error" role="alert">{error}</div>
          )}

          {/* ── File picker (create only) ── */}
          {!isEdit && (
            <div className="doc-modal-section">
              {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
              <div
                className={`doc-upload-zone${isDragOver ? ' doc-upload-zone--over' : ''}${file ? ' doc-upload-zone--filled' : ''}`}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={handleDrop}
                role="button"
                tabIndex={0}
                aria-label={file ? `Upload file: ${file.name} selected` : 'Upload file'}
                aria-describedby="doc-upload-hint"
              >
                {file ? (
                  <div className="doc-upload-preview">
                    <FontAwesomeIcon icon={faFile} className="doc-upload-preview-icon" />
                    <div className="doc-upload-preview-info">
                      <span className="doc-upload-preview-name">{file.name}</span>
                      <span className="doc-upload-preview-size">{formatBytes(file.size)}</span>
                    </div>
                    <button
                      type="button"
                      className="doc-upload-clear"
                      onClick={(e) => { e.stopPropagation(); setFile(null); if (fileInputRef.current) { fileInputRef.current.value = ''; } }}
                      aria-label="Remove file"
                    >
                      <FontAwesomeIcon icon={faTimes} />
                    </button>
                  </div>
                ) : (
                  <div className="doc-upload-prompt">
                    <FontAwesomeIcon icon={faCloudUploadAlt} className="doc-upload-icon" />
                    <p className="doc-upload-label">
                      <strong>Click to upload</strong> or drag and drop
                    </p>
                    <p id="doc-upload-hint" className="doc-upload-hint">
                      Images, PDF, Word, Excel, PowerPoint, TXT, CSV, RTF, ZIP
                    </p>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept={ACCEPT}
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </div>
          )}

          <p className="small text-muted mb-3">Fields marked with * are required.</p>

          {/* ── Title ── */}
          <div className="doc-modal-section">
            <Form.Group>
              <Form.Label htmlFor="doc-title">
                Title <span aria-hidden="true" className="doc-required">*</span>
              </Form.Label>
              <Form.Control
                id="doc-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter a display name for this document"
                required
              />
            </Form.Group>
          </div>

          {/* ── Type + Description side by side ── */}
          <div className="doc-modal-row">
            <div className="doc-modal-col">
              <Form.Group controlId="document-type-select">
                <Form.Label>Document Type</Form.Label>
                <DocumentTypeSelect
                  inputId="document-type-select"
                  value={selectedType}
                  onChange={setSelectedType}
                  isDisabled={isSaving}
                />
              </Form.Group>
            </div>
          </div>

          {/* ── Description ── */}
          <div className="doc-modal-section">
            <Form.Group>
              <Form.Label htmlFor="doc-description">Description <span className="doc-optional">(optional)</span></Form.Label>
              <Form.Control
                id="doc-description"
                as="textarea"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief description of this document's contents…"
              />
            </Form.Group>
          </div>

          {/* ── Visibility ── */}
          <div className="doc-modal-section doc-modal-visibility">
            <div className="doc-visibility-toggle-row">
              <span className={`doc-visibility-label${!isPublic ? ' doc-visibility-label--active' : ''}`}>Private</span>
              <button
                type="button"
                role="switch"
                aria-checked={isPublic}
                aria-label="Public"
                aria-describedby="doc-visibility-hint"
                className={`doc-visibility-switch${isPublic ? ' doc-visibility-switch--on' : ''}`}
                onClick={() => setIsPublic((v) => !v)}
              >
                <span className="doc-visibility-knob" />
              </button>
              <span className={`doc-visibility-label${isPublic ? ' doc-visibility-label--active' : ''}`}>Public</span>
            </div>
            <p id="doc-visibility-hint" className="doc-visibility-hint">
              {isPublic
                ? 'Anyone with the link can view this document without logging in.'
                : 'Only FBR users (admins, instructors, trainees) can view this document after logging in.'}
            </p>
          </div>
        </Form>
      </ModalDialog.Body>

      <ModalDialog.Footer>
        <ActionRow>
          <Button variant="outline-primary" onClick={onClose} disabled={isSaving}>Cancel</Button>
          <Button
            variant="primary"
            type="submit"
            form="document-form"
            disabled={isSaving}
          >
            {isSaving ? 'Saving…' : submitLabel}
          </Button>
        </ActionRow>
      </ModalDialog.Footer>
    </ModalDialog>
  );
};

DocumentModal.propTypes = {
  document: PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string,
    description: PropTypes.string,
    document_type: PropTypes.string,
    document_type_name: PropTypes.string,
    is_public: PropTypes.bool,
  }),
  onClose: PropTypes.func.isRequired,
  onSaved: PropTypes.func.isRequired,
};

DocumentModal.defaultProps = {
  document: null,
};

export default DocumentModal;
