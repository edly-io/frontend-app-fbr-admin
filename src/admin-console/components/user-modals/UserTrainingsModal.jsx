import React from 'react';
import PropTypes from 'prop-types';
import {
  ActionRow, Alert, Button, DataTable, ModalDialog, Spinner,
} from '@openedx/paragon';
import { useIntl } from '@edx/frontend-platform/i18n';
import { useUserTrainings } from '../../pages/users/data/apiHooks';
import messages from '../messages';

// PayPeople sends dates without a time zone and the backend stores them as UTC
// midnight; formatting in UTC keeps the calendar date PayPeople sent.
const DATE_FORMAT = { timeZone: 'UTC' };

/**
 * Read-only list of one user's PayPeople training records, values as received.
 * The same columns as the Trainings tab in the profile MFE.
 */
const UserTrainingsModal = ({ user, onClose }) => {
  const intl = useIntl();
  const { data: trainings = [], isLoading, isError } = useUserTrainings(user.id);
  const title = intl.formatMessage(messages.userTrainingsTitle, { name: user.name });
  const formatDate = ({ value }) => (value ? intl.formatDate(value, DATE_FORMAT) : null);

  const columns = [
    { Header: intl.formatMessage(messages.userTrainingsColumnTraining), accessor: 'training_name' },
    { Header: intl.formatMessage(messages.userTrainingsColumnProgramType), accessor: 'program_type' },
    { Header: intl.formatMessage(messages.userTrainingsColumnInstitute), accessor: 'institute' },
    { Header: intl.formatMessage(messages.userTrainingsColumnCity), accessor: 'city' },
    { Header: intl.formatMessage(messages.userTrainingsColumnCountry), accessor: 'country' },
    { Header: intl.formatMessage(messages.userTrainingsColumnFrom), accessor: 'from_date', Cell: formatDate },
    { Header: intl.formatMessage(messages.userTrainingsColumnTo), accessor: 'to_date', Cell: formatDate },
    { Header: intl.formatMessage(messages.userTrainingsColumnBatch), accessor: 'batch' },
    { Header: intl.formatMessage(messages.userTrainingsColumnStatus), accessor: 'status' },
    { Header: intl.formatMessage(messages.userTrainingsColumnMarks), accessor: 'marks' },
  ];

  const renderBody = () => {
    if (isLoading) {
      return <Spinner animation="border" screenReaderText={intl.formatMessage(messages.userTrainingsLoading)} />;
    }
    if (isError) {
      return (
        <Alert variant="danger" className="mb-0">
          {intl.formatMessage(messages.userTrainingsLoadError)}
        </Alert>
      );
    }
    return (
      <DataTable columns={columns} data={trainings} itemCount={trainings.length}>
        <DataTable.Table />
        <DataTable.EmptyTable content={intl.formatMessage(messages.userTrainingsEmpty)} />
      </DataTable>
    );
  };

  return (
    <ModalDialog isOpen onClose={onClose} title={title} size="xl" isFullscreenOnMobile>
      <ModalDialog.Header>
        <ModalDialog.Title>{title}</ModalDialog.Title>
      </ModalDialog.Header>
      <ModalDialog.Body>{renderBody()}</ModalDialog.Body>
      <ModalDialog.Footer>
        <ActionRow>
          <Button variant="tertiary" onClick={onClose}>{intl.formatMessage(messages.userTrainingsClose)}</Button>
        </ActionRow>
      </ModalDialog.Footer>
    </ModalDialog>
  );
};

UserTrainingsModal.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
};

export default UserTrainingsModal;
