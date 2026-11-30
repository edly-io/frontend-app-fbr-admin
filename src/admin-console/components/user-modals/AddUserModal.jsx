import React, {
  useEffect, useMemo, useRef, useState,
} from 'react';
import PropTypes from 'prop-types';
import {
  ActionRow, Alert, Button, Form, ModalDialog,
} from '@openedx/paragon';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faHome, faUserCircle } from '@fortawesome/free-solid-svg-icons';
import { useIntl } from '@edx/frontend-platform/i18n';
import {
  useAdminConsoleBootstrap, useCreateUserMutation, useAssignUserRoleMutation, useCreateBatchMutation,
} from '../../data/apiHooks';
import { ROLE_LABELS } from '../../pages/users/constants';
import {
  ROLE_OPTIONS,
  TRAINEE_TYPES,
  getCreateFieldsForRole,
  toCreatePayload,
  toAssignPayload,
  getFieldInputValue,
  getFieldInputMaxLength,
  getRowKey,
  normalizeFieldInputValue,
  normalizeValue,
  getPakistanMobileSubscriber,
  isValidPakistanMobile,
  getSubmissionErrorState,
} from './addUserModalFields';
import messages from '../messages';
import './user-modals-styles.scss';

const DEFAULT_BOOTSTRAP = {
  callerProfile: { roles: [], city: null, creatable_roles: ['instructor', 'trainee'] },
  cities: [],
  batches: [],
};

const messageDescriptorPropType = PropTypes.shape({
  id: PropTypes.string,
  defaultMessage: PropTypes.string,
  description: PropTypes.string,
});

const getRoleContextText = (intl, role, traineeType, isCityLocked) => {
  if (role === 'trainee') {
    return traineeType === 'stp'
      ? intl.formatMessage(messages.contextTraineeStp)
      : intl.formatMessage(messages.contextTraineeDstIst);
  }
  if (role === 'instructor') { return intl.formatMessage(messages.contextInstructor); }
  if (role === 'data_admin' && isCityLocked) { return intl.formatMessage(messages.contextDataAdminCityLocked); }
  return intl.formatMessage(messages.contextGenericAccount, {
    role: ROLE_LABELS[role] || intl.formatMessage(messages.roleFallbackUser),
  });
};

const FieldRow = ({
  fields, values, onChange, errors, cities, batches, onCreateBatch, canCreateBatch,
}) => {
  const intl = useIntl();

  return (
    <div className="add-user-modal__field-row">
      {fields.map((field) => {
        const err = errors[field.id];
        const label = intl.formatMessage(field.labelMessage);
        const placeholder = field.placeholderMessage ? intl.formatMessage(field.placeholderMessage) : undefined;
        let input;

        if (field.type === 'select' && field.id === 'city') {
          input = (
            <Form.Control id={field.id} as="select" value={values[field.id] || ''} onChange={e => onChange(field.id, e.target.value)} isInvalid={!!err} aria-required={field.required || undefined}>
              <option value="">{placeholder}</option>
              {cities.map(city => <option key={city.id} value={city.id}>{city.name}</option>)}
            </Form.Control>
          );
        } else if (field.type === 'select' && field.id === 'batch') {
          input = (
            <div className="add-user-modal__batch-input">
              <Form.Control id={field.id} as="select" value={values[field.id] || ''} onChange={e => onChange(field.id, e.target.value)} isInvalid={!!err} aria-required={field.required || undefined}>
                <option value="">{placeholder}</option>
                {batches.map(batch => <option key={batch.id} value={batch.id}>{batch.name}</option>)}
              </Form.Control>
              {canCreateBatch && (
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={onCreateBatch}
                  className="add-user-modal__batch-new-btn"
                >
                  {intl.formatMessage(messages.batchNewButton)}
                </Button>
              )}
            </div>
          );
        } else if (field.type === 'textarea') {
          input = (
            <Form.Control
              id={field.id}
              as="textarea"
              value={values[field.id] || ''}
              onChange={e => onChange(field.id, e.target.value)}
              placeholder={placeholder}
              rows={3}
              isInvalid={!!err}
              aria-required={field.required || undefined}
              className="add-user-modal__textarea"
            />
          );
        } else {
          const isCnicField = field.id === 'cnic';
          const isMobileField = field.id === 'mobile' || field.id === 'emergencyContactPhone';
          input = (
            <Form.Control
              id={field.id}
              type={isCnicField || isMobileField ? 'text' : field.type}
              value={getFieldInputValue(field, values[field.id])}
              onChange={e => onChange(field.id, normalizeFieldInputValue(field, e.target.value))}
              placeholder={placeholder}
              inputMode={isCnicField || isMobileField ? 'numeric' : undefined}
              maxLength={getFieldInputMaxLength(field)}
              isInvalid={!!err}
              aria-required={field.required || undefined}
            />
          );
        }

        return (
          <Form.Group
            key={field.id}
            data-field-id={field.id}
            className={`add-user-modal__field-group ${field.full ? 'add-user-modal__field-group--full' : ''}`}
          >
            <Form.Label className="x-small font-weight-bold text-uppercase add-user-modal__field-label">
              {label}
              {field.required && <span className="add-user-modal__required-mark" aria-hidden="true">*</span>}
            </Form.Label>
            {input}
            {field.helperMessage && <Form.Text muted>{intl.formatMessage(field.helperMessage)}</Form.Text>}
            {err && <Form.Control.Feedback type="invalid">{err}</Form.Control.Feedback>}
          </Form.Group>
        );
      })}
    </div>
  );
};

FieldRow.propTypes = {
  fields: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    key: PropTypes.string.isRequired,
    labelMessage: messageDescriptorPropType.isRequired,
    type: PropTypes.string.isRequired,
    placeholderMessage: messageDescriptorPropType,
    helperMessage: messageDescriptorPropType,
    required: PropTypes.bool,
    full: PropTypes.bool,
    group: PropTypes.string,
  })).isRequired,
  values: PropTypes.objectOf(PropTypes.oneOfType([PropTypes.string, PropTypes.number])).isRequired,
  onChange: PropTypes.func.isRequired,
  errors: PropTypes.objectOf(PropTypes.string).isRequired,
  cities: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
  })).isRequired,
  batches: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
  })).isRequired,
  onCreateBatch: PropTypes.func,
  canCreateBatch: PropTypes.bool,
};

FieldRow.defaultProps = {
  onCreateBatch: () => {},
  canCreateBatch: false,
};

const SectionHeader = ({ title, note }) => (
  <div className="add-user-modal__section-header">
    <span className="add-user-modal__section-header-title">
      <FontAwesomeIcon icon={faUserCircle} className="add-user-modal__section-header-icon" />
      {title}
    </span>
    {note && <span className="add-user-modal__section-header-note">{note}</span>}
  </div>
);

SectionHeader.propTypes = {
  title: PropTypes.string.isRequired,
  note: PropTypes.string,
};

SectionHeader.defaultProps = { note: '' };

/**
 * Add User / Assign Role modal, self-contained: loads its own bootstrap data
 * (caller profile, cities, batches, creatable roles) via
 * `useAdminConsoleBootstrap` and submits via `useCreateUserMutation` /
 * `useAssignUserRoleMutation` directly, rather than receiving them as props.
 * This lets both `UsersPage` and `SignupApprovalsPage` mount independent
 * instances of this modal (the monolith rendered a single shared instance).
 *
 * `assignmentUser` (a pending-signup user object) switches the modal into
 * "assignment" mode: role-only, no profile fields.
 */
const AddUserModal = ({ onClose, assignmentUser }) => {
  const intl = useIntl();
  const { data: bootstrapData } = useAdminConsoleBootstrap();
  const { callerProfile, cities, batches } = bootstrapData || DEFAULT_BOOTSTRAP;
  const allowedRoles = callerProfile.creatable_roles;

  const createMutation = useCreateUserMutation();
  const assignMutation = useAssignUserRoleMutation();
  const isSubmitting = createMutation.isPending || assignMutation.isPending;

  const isAssignment = !!assignmentUser;
  const visibleRoles = useMemo(() => ROLE_OPTIONS.filter(role => allowedRoles.includes(role.id)), [allowedRoles]);
  const defaultRole = visibleRoles[0]?.id || 'instructor';
  const initialTraineeType = 'stp';
  const [selectedRole, setSelectedRole] = useState(defaultRole);
  const [traineeType, setTraineeType] = useState(initialTraineeType);
  const getAssignmentValues = user => ({
    fullName: [user?.first_name, user?.last_name].filter(Boolean).join(' ') || user?.username || '',
    email: user?.email || '',
  });
  const [values, setValues] = useState(() => (isAssignment ? getAssignmentValues(assignmentUser) : {}));
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const contentRef = useRef(null);
  const apiErrorRef = useRef(null);
  const shouldFocusErrorsRef = useRef(false);

  useEffect(() => {
    setSelectedRole(defaultRole);
  }, [defaultRole]);

  useEffect(() => {
    setTraineeType(initialTraineeType);
    setValues(isAssignment ? getAssignmentValues(assignmentUser) : {});
    setErrors({});
    setApiError('');
    shouldFocusErrorsRef.current = false;
  }, [assignmentUser, initialTraineeType, isAssignment]);

  useEffect(() => {
    if (!isAssignment) {
      setValues({});
      setErrors({});
      setApiError('');
      shouldFocusErrorsRef.current = false;
    }
  }, [isAssignment, selectedRole, traineeType]);

  const isCityLockedCaller = !callerProfile.roles.includes('super_admin');
  // City is a hard requirement for every non-super_admin role — a NULL city
  // silently pulls the user out of city-scoped filters (program enrollable
  // pool, add-instructor dropdown, etc.). Only hidden for the middle / data
  // admin caller flow where the backend auto-assigns the caller's own city.
  const shouldShowCity = selectedRole !== 'super_admin' && !isCityLockedCaller;
  const createFields = getCreateFieldsForRole(selectedRole, traineeType, shouldShowCity);

  // Batch is city-scoped — a batch can only hold trainees of one city. The
  // trainee's resolved city comes from the picker (for super admin) or is
  // auto-locked to the caller's city (for middle / data admin). Filtering the
  // batch dropdown by this city stops mixed-city batches at the source.
  let resolvedCityId = null;
  if (isCityLockedCaller) {
    resolvedCityId = callerProfile.city?.id ?? null;
  } else if (values.city) {
    resolvedCityId = Number(values.city);
  }
  const filteredBatches = useMemo(
    () => (resolvedCityId
      ? batches.filter(b => b.city?.id === resolvedCityId)
      : []),
    [batches, resolvedCityId],
  );

  const [showNewBatch, setShowNewBatch] = useState(false);
  const [newBatchName, setNewBatchName] = useState('');
  const createBatchMutation = useCreateBatchMutation();
  const canCreateBatch = selectedRole === 'trainee'
    && traineeType === 'stp'
    && !!resolvedCityId
    && !isAssignment;

  useEffect(() => {
    // Clear any half-typed batch name and close the inline form when the
    // city changes — the new batch would land in a different city.
    setShowNewBatch(false);
    setNewBatchName('');
  }, [resolvedCityId]);

  const handleOpenNewBatch = () => { setShowNewBatch(true); setNewBatchName(''); };
  const handleCancelNewBatch = () => { setShowNewBatch(false); setNewBatchName(''); };
  const handleSubmitNewBatch = async () => {
    const name = newBatchName.trim();
    if (!name || !resolvedCityId) { return; }
    try {
      const batch = await createBatchMutation.mutateAsync({ name, cityId: resolvedCityId });
      // Auto-select the newly created batch on the form. Not going through
      // handleChange to avoid the use-before-declare ordering trap.
      setValues(prev => ({ ...prev, batch: batch.id }));
      setErrors(prev => ({ ...prev, batch: null }));
      handleCancelNewBatch();
    } catch (err) {
      // Error is surfaced by the mutation state below.
    }
  };
  const newBatchApiError = createBatchMutation.error?.response?.data?.name
    || createBatchMutation.error?.response?.data?.city
    || createBatchMutation.error?.message;
  const contextText = getRoleContextText(intl, selectedRole, traineeType, isCityLockedCaller);
  const assignmentEmail = assignmentUser?.email || assignmentUser?.username;
  let submitLabel = intl.formatMessage(messages.createUserButton);
  if (isSubmitting) {
    submitLabel = intl.formatMessage(messages.savingButton);
  } else if (isAssignment) {
    submitLabel = intl.formatMessage(messages.approveUserButton);
  }
  const visibleFieldIds = useMemo(
    () => createFields.flat().map(field => field.id),
    [createFields],
  );

  useEffect(() => {
    if (!shouldFocusErrorsRef.current || !contentRef.current) {
      return;
    }

    const firstErrorFieldId = visibleFieldIds.find(fieldId => errors[fieldId]);
    if (firstErrorFieldId) {
      const fieldGroup = contentRef.current.querySelector(`[data-field-id="${firstErrorFieldId}"]`);
      const fieldInput = fieldGroup?.querySelector('input, select, textarea');

      fieldGroup?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      fieldInput?.focus({ preventScroll: true });
      shouldFocusErrorsRef.current = false;
      return;
    }

    if (apiError) {
      apiErrorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      shouldFocusErrorsRef.current = false;
      return;
    }

    shouldFocusErrorsRef.current = false;
  }, [apiError, errors, visibleFieldIds]);

  const handleChange = (id, val) => {
    setValues(prev => ({ ...prev, [id]: val }));
    if (errors[id]) { setErrors(prev => ({ ...prev, [id]: null })); }
    if (apiError) { setApiError(''); }
  };

  const validate = () => {
    if (isAssignment) {
      return {};
    }

    const nextErrors = {};
    const fields = createFields.flat();

    fields.forEach((field) => {
      if (field.required && (field.id === 'mobile' || field.id === 'emergencyContactPhone') && !getPakistanMobileSubscriber(values[field.id])) {
        nextErrors[field.id] = intl.formatMessage(messages.fieldRequiredError);
      } else if (field.required && !normalizeValue(values[field.id])) {
        nextErrors[field.id] = intl.formatMessage(messages.fieldRequiredError);
      }
    });
    if (values.cnic && !/^\d{13}$/.test(values.cnic)) {
      nextErrors.cnic = intl.formatMessage(messages.cnicFormatError);
    }
    if (getPakistanMobileSubscriber(values.mobile) && !isValidPakistanMobile(values.mobile)) {
      nextErrors.mobile = intl.formatMessage(messages.mobileFormatError);
    }
    if (
      values.emergencyContactPhone
      && getPakistanMobileSubscriber(values.emergencyContactPhone)
      && !isValidPakistanMobile(values.emergencyContactPhone)
    ) {
      nextErrors.emergencyContactPhone = intl.formatMessage(messages.emergencyPhoneFormatError);
    }
    if (selectedRole === 'trainee' && values.bpsGrade && Number.isNaN(Number(values.bpsGrade))) {
      nextErrors.bpsGrade = intl.formatMessage(messages.bpsGradeNumericError);
    }
    if (selectedRole === 'trainee' && traineeType === 'stp' && batches.length === 0) {
      nextErrors.batch = intl.formatMessage(messages.noBatchesAvailableError);
    }
    return nextErrors;
  };

  const handleSubmit = async () => {
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      shouldFocusErrorsRef.current = true;
      setErrors(nextErrors);
      return;
    }

    setApiError('');
    try {
      if (isAssignment) {
        await assignMutation.mutateAsync({
          assignmentUserId: assignmentUser?.id,
          payload: toAssignPayload(selectedRole),
        });
      } else {
        await createMutation.mutateAsync({
          role: selectedRole,
          payload: toCreatePayload(selectedRole, traineeType, values, shouldShowCity),
        });
      }
      onClose();
    } catch (error) {
      const fallbackMessage = intl.formatMessage(
        isAssignment ? messages.unableToApproveUserError : messages.unableToCreateUserError,
      );
      const { fieldErrors, apiError: nextApiError } = getSubmissionErrorState(error, {
        fallbackMessage,
        correctHighlightedFieldsMessage: intl.formatMessage(messages.correctHighlightedFieldsError),
      });

      if (Object.keys(fieldErrors).length > 0) {
        shouldFocusErrorsRef.current = true;
        setErrors(prev => ({ ...prev, ...fieldErrors }));
      }

      if (nextApiError) {
        shouldFocusErrorsRef.current = true;
      }
      setApiError(nextApiError);
    }
  };

  const title = intl.formatMessage(isAssignment ? messages.addUserTitleAssignment : messages.addUserTitleCreate);
  const subtitle = intl.formatMessage(
    isAssignment ? messages.addUserSubtitleAssignment : messages.addUserSubtitleCreate,
  );
  const eyebrow = intl.formatMessage(isAssignment ? messages.addUserEyebrowAssignment : messages.addUserEyebrowCreate);

  return (
    <ModalDialog
      isOpen
      onClose={onClose}
      title={title}
      size="lg"
      hasCloseButton={!isSubmitting}
      isFullscreenOnMobile
      className="add-user-modal"
    >
      <ModalDialog.Header>
        <p className="add-user-modal__eyebrow">{eyebrow}</p>
        <ModalDialog.Title>{title}</ModalDialog.Title>
        <p className="add-user-modal__subtitle">{subtitle}</p>
      </ModalDialog.Header>

      <ModalDialog.Body ref={contentRef}>
        <p className="add-user-modal__required-note small mb-3">{intl.formatMessage(messages.requiredFieldsNote)}</p>
        <div className="add-user-modal__section">
          <p id="add-user-role-label" className="add-user-modal__section-label">
            {intl.formatMessage(messages.roleSectionLabel)}
            <span className="add-user-modal__required-mark" aria-hidden="true"> *</span>
            <span className="sr-only"> ({intl.formatMessage(messages.requiredFieldsSr)})</span>
          </p>
          <div className="add-user-modal__role-grid" role="group" aria-labelledby="add-user-role-label">
            {visibleRoles.map((role) => {
              const active = selectedRole === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRole(role.id)}
                  aria-pressed={active}
                  className={`add-user-modal__role-btn ${active ? 'add-user-modal__role-btn--active' : ''}`}
                >
                  <p
                    className={`add-user-modal__role-btn-title ${active ? 'add-user-modal__role-btn-title--active' : ''}`}
                  >{intl.formatMessage(role.labelMessage)}
                  </p>
                  <p
                    className={`add-user-modal__role-btn-desc ${active ? 'add-user-modal__role-btn-desc--active' : ''}`}
                  >{intl.formatMessage(role.descMessage)}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {selectedRole === 'trainee' && (
        <div className="add-user-modal__section">
          <p id="add-user-trainee-type-label" className="add-user-modal__section-label">
            {intl.formatMessage(messages.traineeTypeSectionLabel)}
            <span className="add-user-modal__required-mark" aria-hidden="true"> *</span>
            <span className="sr-only"> ({intl.formatMessage(messages.requiredFieldsSr)})</span>
          </p>
          <div className="add-user-modal__trainee-grid" role="group" aria-labelledby="add-user-trainee-type-label">
            {TRAINEE_TYPES.map((type) => {
              const active = traineeType === type.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setTraineeType(type.id)}
                  aria-pressed={active}
                  className={`add-user-modal__trainee-btn ${active ? 'add-user-modal__trainee-btn--active' : ''}`}
                >
                  <p
                    className={`add-user-modal__trainee-btn-title ${active ? 'add-user-modal__trainee-btn-title--active' : ''}`}
                  >{intl.formatMessage(type.labelMessage)}
                  </p>
                  <p
                    className={`add-user-modal__trainee-btn-desc ${active ? 'add-user-modal__trainee-btn-desc--active' : ''}`}
                  >{intl.formatMessage(type.descMessage)}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
        )}

        {apiError && (
        <Alert ref={apiErrorRef} variant="danger" className="mb-3">
          {apiError}
        </Alert>
        )}

        {!isAssignment && shouldShowCity && cities.length === 0 && (
        <Alert variant="warning" className="mb-3">
          {intl.formatMessage(messages.noCitiesWarning)}
        </Alert>
        )}

        {!isAssignment && selectedRole === 'trainee' && traineeType === 'stp' && batches.length === 0 && (
        <Alert variant="warning" className="mb-3">
          {intl.formatMessage(messages.noBatchesWarning)}
        </Alert>
        )}

        {isAssignment ? (
          <>
            <SectionHeader
              title={intl.formatMessage(messages.sectionSignInApproval)}
              note={intl.formatMessage(messages.sectionSignInApprovalNote)}
            />
            <div className="add-user-modal__summary-box">
              <p className="add-user-modal__summary-text">
                {intl.formatMessage(messages.assignmentSummary, { email: <strong key="email">{assignmentEmail}</strong> })}
              </p>
            </div>
          </>
        ) : (
          <>
            <SectionHeader title={intl.formatMessage(messages.sectionInformation)} note={contextText} />
            {createFields.map((row) => (
              <FieldRow
                key={getRowKey(row)}
                fields={row}
                values={values}
                onChange={handleChange}
                errors={errors}
                cities={cities}
                batches={filteredBatches}
                canCreateBatch={canCreateBatch}
                onCreateBatch={handleOpenNewBatch}
              />
            ))}
            {showNewBatch && (
              <div className="add-user-modal__inline-batch">
                <Form.Group className="mb-2">
                  <Form.Label className="x-small font-weight-bold text-uppercase">
                    {intl.formatMessage(messages.batchNewInputLabel)}
                  </Form.Label>
                  <Form.Control
                    value={newBatchName}
                    onChange={(e) => setNewBatchName(e.target.value)}
                    placeholder={intl.formatMessage(messages.batchNewInputPlaceholder)}
                    autoFocus
                  />
                </Form.Group>
                {newBatchApiError && (
                  <Alert variant="danger" className="py-2 mb-2">
                    {String(newBatchApiError)}
                  </Alert>
                )}
                <div className="d-flex" style={{ gap: '.5rem' }}>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleSubmitNewBatch}
                    disabled={createBatchMutation.isPending || !newBatchName.trim()}
                  >
                    {createBatchMutation.isPending
                      ? intl.formatMessage(messages.savingButton)
                      : intl.formatMessage(messages.batchNewSaveButton)}
                  </Button>
                  <Button
                    variant="tertiary"
                    size="sm"
                    onClick={handleCancelNewBatch}
                    disabled={createBatchMutation.isPending}
                  >
                    {intl.formatMessage(messages.cancelButton)}
                  </Button>
                </div>
              </div>
            )}
          </>
        )}

        {!isAssignment && selectedRole === 'trainee' && (
        <div className="add-user-modal__hint">
          <FontAwesomeIcon icon={faHome} />
          <span>{intl.formatMessage(messages.batchHintStpOnly)}</span>
        </div>
        )}

      </ModalDialog.Body>

      <ModalDialog.Footer>
        <ActionRow>
          <Button variant="outline-primary" onClick={onClose} disabled={isSubmitting}>{intl.formatMessage(messages.cancelButton)}</Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={
              isSubmitting
              || visibleRoles.length === 0
              || (!isAssignment && shouldShowCity && cities.length === 0)
              || (!isAssignment && selectedRole === 'trainee' && traineeType === 'stp' && batches.length === 0)
            }
          >
            <FontAwesomeIcon icon={faCheck} className="add-user-modal__submit-icon" />
            {submitLabel}
          </Button>
        </ActionRow>
      </ModalDialog.Footer>
    </ModalDialog>
  );
};

AddUserModal.propTypes = {
  onClose: PropTypes.func.isRequired,
  assignmentUser: PropTypes.shape({
    id: PropTypes.number,
    username: PropTypes.string,
    email: PropTypes.string,
    first_name: PropTypes.string,
    last_name: PropTypes.string,
  }),
};

AddUserModal.defaultProps = {
  assignmentUser: null,
};

export default AddUserModal;
