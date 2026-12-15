import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { IntlProvider } from 'react-intl';

import { useUserTrainings } from '../../pages/users/data/apiHooks';
import UserTrainingsModal from './UserTrainingsModal';

jest.mock('../../pages/users/data/apiHooks', () => ({
  useUserTrainings: jest.fn(),
}));

const USER = { id: 42, name: 'Ayesha Khan' };

const TRAINING = {
  paypeople_id: 17,
  training_name: 'Quasi Judicial Function',
  program_type: null,
  institute: 'Directorate of Training & Research',
  city: 'Lahore',
  country: 'Pakistan',
  from_date: '2003-09-15T00:00:00Z',
  to_date: '2003-09-20T00:00:00Z',
  batch: null,
  status: 'Completed',
  marks: 'NULL',
};

const renderModal = () => render(
  <IntlProvider locale="en">
    <UserTrainingsModal user={USER} onClose={jest.fn()} />
  </IntlProvider>,
);

describe('UserTrainingsModal', () => {
  it('lists the user\'s trainings as received, under their name', () => {
    useUserTrainings.mockReturnValue({ data: [TRAINING], isLoading: false, isError: false });
    renderModal();

    expect(screen.getByRole('dialog', { name: 'Trainings: Ayesha Khan' })).toBeInTheDocument();
    const row = screen.getByRole('row', { name: /Quasi Judicial Function/ });
    expect(row).toHaveTextContent('Directorate of Training & Research');
    expect(row).toHaveTextContent('Completed');
    expect(row).toHaveTextContent('NULL');
    expect(useUserTrainings).toHaveBeenCalledWith(42);
  });

  it('says so when the user has no trainings on record', () => {
    useUserTrainings.mockReturnValue({ data: [], isLoading: false, isError: false });
    renderModal();

    expect(screen.getByText('No trainings on record.')).toBeInTheDocument();
  });

  it('does not claim there are no trainings while they are still loading', () => {
    useUserTrainings.mockReturnValue({ data: undefined, isLoading: true, isError: false });
    renderModal();

    expect(screen.getByText('Loading trainings')).toBeInTheDocument();
    expect(screen.queryByText('No trainings on record.')).not.toBeInTheDocument();
  });

  it('shows an error instead of an empty list when trainings fail to load', () => {
    useUserTrainings.mockReturnValue({ data: undefined, isLoading: false, isError: true });
    renderModal();

    expect(screen.getByText('Unable to load trainings. Please try again later.')).toBeInTheDocument();
    expect(screen.queryByText('No trainings on record.')).not.toBeInTheDocument();
  });

  it('shows training dates as calendar dates', () => {
    const undated = {
      ...TRAINING, paypeople_id: 18, from_date: null, to_date: null,
    };
    useUserTrainings.mockReturnValue({ data: [TRAINING, undated], isLoading: false, isError: false });
    renderModal();

    const [, datedRow, undatedRow] = screen.getAllByRole('row');
    expect(datedRow).toHaveTextContent('9/15/2003');
    expect(datedRow).toHaveTextContent('9/20/2003');
    expect(datedRow).not.toHaveTextContent('T00:00');
    expect(undatedRow).toHaveTextContent('Quasi Judicial Function');
  });
});
