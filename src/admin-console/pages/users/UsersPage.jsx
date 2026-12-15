import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Alert, Toast } from '@openedx/paragon';
import { useIntl } from '@edx/frontend-platform/i18n';
import { getProfileMfeUserUrl } from '../../data/api';
import { useAdminConsoleBootstrap } from '../../data/apiHooks';
import {
  useUsers, useSuperAdminAccessProbe, useUserDetailMutation, useUpdateUserStatus,
} from './data/apiHooks';
import { mapProfileToUserDetail } from './data/api';
import { getApiErrorMessage } from '../../utils/apiErrors';
import { TABS, DEFAULT_USERS_ROWS_PER_PAGE, STATUS_FILTER_ALL } from './constants';
import UsersToolbar from './UsersToolbar';
import UsersFilters from './UsersFilters';
import UsersTable from './UsersTable';
import AddUserModal from '../../components/user-modals/AddUserModal';
import BulkImportUsersModal from '../../components/user-modals/BulkImportUsersModal';
import RecentImportsModal from '../../components/user-modals/RecentImportsModal';
import ViewUserModal from '../../components/user-modals/ViewUserModal';
import UserTrainingsModal from '../../components/user-modals/UserTrainingsModal';
import AuditLogTable from '../../../shared/AuditLogTable';
import messages from './messages';
import shellMessages from '../../messages';
import ViewToggle from '../../components/view-toggle/ViewToggle';

const TAB_LABEL_MESSAGES = {
  all: messages.tabAll,
  'super-admins': messages.tabSuperAdmins,
  'middle-admins': messages.tabMiddleAdmins,
  'data-admins': messages.tabDataAdmins,
  instructors: messages.tabInstructors,
  trainees: messages.tabTrainees,
};

/**
 * Users page: role tabs + search + status filter over a server-paginated user
 * list, row actions (view/edit/deactivate) and the Add User / Bulk Import /
 * View User modals.
 *
 * Every filter - tab, search and status - is a query param on the list
 * endpoint, so the count and the pagination describe the filtered set.
 *
 * "Deactivate/Activate" calls PATCH /v1/users/{id}/status/ and uses
 * `statusOverrides` for an optimistic update while the request is in flight.
 */
const UsersPage = () => {
  const intl = useIntl();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState(STATUS_FILTER_ALL);
  const [batchFilter, setBatchFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(DEFAULT_USERS_ROWS_PER_PAGE);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [statusOverrides, setStatusOverrides] = useState({});

  const [showAddModal, setShowAddModal] = useState(false);
  const [showBulkImportModal, setShowBulkImportModal] = useState(false);
  const [showRecentImportsModal, setShowRecentImportsModal] = useState(false);
  const [assignmentUser, setAssignmentUser] = useState(null);
  const [viewingUser, setViewingUser] = useState(null);
  const [trainingsUser, setTrainingsUser] = useState(null);
  const [viewSourceTab, setViewSourceTab] = useState('all');

  const activeView = searchParams.get('view') || 'list';
  const recordFilter = searchParams.get('record_id') || undefined;
  const handleViewChange = (view) => {
    const next = new URLSearchParams(searchParams);
    next.set('view', view);
    if (view !== 'audit-log') { next.delete('record_id'); }
    setSearchParams(next, { replace: true });
  };
  const handleClearFilter = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('record_id');
    setSearchParams(next, { replace: true });
  };
  const handleAuditHistory = (user) => {
    setViewingUser(null);
    const next = new URLSearchParams(searchParams);
    next.set('view', 'audit-log');
    next.set('record_id', String(user.id));
    setSearchParams(next, { replace: true });
  };

  const { canViewSuperAdminTabs } = useSuperAdminAccessProbe();
  const userDetailMutation = useUserDetailMutation();
  const updateStatusMutation = useUpdateUserStatus();
  const [statusError, setStatusError] = useState('');

  const visibleTabs = useMemo(
    () => TABS.filter(tab => !tab.superAdminOnly || canViewSuperAdminTabs),
    [canViewSuperAdminTabs],
  );
  // `?role=` is the tab, so a link from the dashboard opens on the right one and
  // the tab survives a reload or a shared URL. Derived rather than mirrored into
  // state: a role that is not a visible tab - unknown, or super-admin-only for
  // someone who may not see it - resolves to All on its own, including when the
  // access probe resolves after the first render.
  const activeTab = visibleTabs.find(tab => tab.role === searchParams.get('role'))?.id || 'all';
  const activeRole = visibleTabs.find(tab => tab.id === activeTab)?.role || null;

  const { data: bootstrap } = useAdminConsoleBootstrap();
  const callerProfile = bootstrap?.callerProfile || { roles: [], city: null };
  const batchOptions = bootstrap?.batches ?? [];

  const {
    data, isLoading, isError, error,
  } = useUsers({
    page: currentPage,
    pageSize: rowsPerPage,
    role: activeRole,
    search,
    status: statusFilter,
    batch: batchFilter || undefined,
  });

  const totalUsers = data?.total ?? 0;
  const users = useMemo(
    () => (data?.users ?? []).map(user => (
      statusOverrides[user.id] ? { ...user, status: statusOverrides[user.id] } : user
    )),
    [data, statusOverrides],
  );
  const totalPages = Math.max(1, Math.ceil(totalUsers / rowsPerPage));
  const page = Math.min(currentPage, totalPages);
  const pageUsers = users;
  const start = totalUsers === 0 ? 0 : (page - 1) * rowsPerPage + 1;
  const end = Math.min((page - 1) * rowsPerPage + pageUsers.length, totalUsers);

  const errorMessage = isError
    ? (error?.response?.data?.detail || intl.formatMessage(messages.loadError))
    : '';

  const handleTabChange = (tabId) => {
    const next = new URLSearchParams(searchParams);
    const { role } = visibleTabs.find(tab => tab.id === tabId) || {};
    if (role) { next.set('role', role); } else { next.delete('role'); }
    setSearchParams(next, { replace: true });
    setCurrentPage(1);
  };
  const handleSearchChange = (value) => { setSearch(value); setCurrentPage(1); };
  const handleStatusFilterChange = (value) => { setStatusFilter(value); setCurrentPage(1); };
  const handleBatchFilterChange = (value) => { setBatchFilter(value); setCurrentPage(1); };

  const tabCounts = visibleTabs.reduce((acc, tab) => {
    acc[tab.id] = tab.id === activeTab ? totalUsers : null;
    return acc;
  }, {});

  const tabLabel = intl.formatMessage(TAB_LABEL_MESSAGES[activeTab] || messages.tabAll).toLowerCase();
  const countLabel = intl.formatMessage(messages.usersCount, { count: totalUsers, label: tabLabel });

  const handleAdd = () => {
    setAssignmentUser(null);
    setShowAddModal(true);
  };
  const handleImport = () => { setShowBulkImportModal(true); };
  const handleEdit = (user) => {
    const profileUrl = getProfileMfeUserUrl(user.id);
    if (profileUrl) {
      window.open(profileUrl, '_blank', 'noopener,noreferrer');
    }
  };
  const handleView = async (user, sourceTab = activeTab) => {
    setViewSourceTab(sourceTab);
    const detail = await userDetailMutation.mutateAsync(user);
    setViewingUser(detail);
  };
  const handleDeactivate = (user) => {
    const newStatusValue = user.statusValue === 'active' ? 'deactivated' : 'active';
    const newStatusLabel = user.statusValue === 'active' ? 'Deactivated' : 'Active';

    setStatusOverrides(prev => ({ ...prev, [user.id]: newStatusLabel }));

    updateStatusMutation.mutate(
      { profileId: user.id, status: newStatusValue },
      {
        onSuccess: () => {
          setStatusOverrides(prev => { const next = { ...prev }; delete next[user.id]; return next; });
        },
        onError: (statusChangeError) => {
          setStatusOverrides(prev => { const next = { ...prev }; delete next[user.id]; return next; });
          setStatusError(getApiErrorMessage(statusChangeError, intl.formatMessage(messages.statusChangeError)));
        },
      },
    );
  };
  const handleModalClose = () => {
    setShowAddModal(false);
    setAssignmentUser(null);
  };

  return (
    <>
      <ViewToggle
        views={[
          { id: 'list', label: 'Users' },
          { id: 'audit-log', label: 'Audit Log' },
        ]}
        activeView={activeView}
        onChange={handleViewChange}
        label="Choose a view"
      />

      {activeView === 'audit-log' ? (
        <>
          <h1 className="sr-only">
            {`${intl.formatMessage(messages.pageTitle)}: ${intl.formatMessage(shellMessages.navAuditLog)}`}
          </h1>
          <AuditLogTable
            appLabel="biodata"
            models={['fbrprofile', 'fbrprofilerole', 'biodataeditrequest']}
            recordFilter={recordFilter}
            onClearFilter={handleClearFilter}
          />
        </>
      ) : (
        <>
          <UsersToolbar
            onRecentImports={() => setShowRecentImportsModal(true)}
            onImport={handleImport}
            onAdd={handleAdd}
          />

          <UsersFilters
            visibleTabs={visibleTabs}
            activeTab={activeTab}
            tabCounts={tabCounts}
            onTabChange={handleTabChange}
            search={search}
            onSearchChange={handleSearchChange}
            statusFilter={statusFilter}
            onStatusFilterChange={handleStatusFilterChange}
            batchFilter={batchFilter}
            onBatchFilterChange={handleBatchFilterChange}
            batchOptions={batchOptions}
            countLabel={countLabel}
          />

          {errorMessage && <Alert variant="danger" className="mb-3">{errorMessage}</Alert>}

          <UsersTable
            isLoading={isLoading}
            pageUsers={pageUsers}
            rowNumberOffset={(page - 1) * rowsPerPage}
            openMenuId={openMenuId}
            setOpenMenuId={setOpenMenuId}
            onView={handleView}
            onEdit={handleEdit}
            onViewTrainings={setTrainingsUser}
            onDeactivate={handleDeactivate}
            page={page}
            totalPages={totalPages}
            start={start}
            end={end}
            total={totalUsers}
            rowsPerPage={rowsPerPage}
            onPageChange={setCurrentPage}
            onRowsPerPageChange={(value) => { setRowsPerPage(value); setCurrentPage(1); }}
          />
        </>
      )}

      {showAddModal && (
        <AddUserModal
          onClose={handleModalClose}
          assignmentUser={assignmentUser}
        />
      )}
      {showRecentImportsModal && (
        <RecentImportsModal onClose={() => setShowRecentImportsModal(false)} />
      )}
      {showBulkImportModal && (
        <BulkImportUsersModal onClose={() => setShowBulkImportModal(false)} />
      )}
      {viewingUser && (
        <ViewUserModal
          user={viewingUser}
          callerProfile={callerProfile}
          sourceTab={viewSourceTab}
          onClose={() => setViewingUser(null)}
          onEdit={(user) => { setViewingUser(null); handleEdit(user); }}
          onAuditHistory={handleAuditHistory}
          onUserUpdated={(profile) => {
            setViewingUser(current => mapProfileToUserDetail(current, profile));
          }}
        />
      )}

      {trainingsUser && (
        <UserTrainingsModal user={trainingsUser} onClose={() => setTrainingsUser(null)} />
      )}

      <Toast show={Boolean(statusError)} onClose={() => setStatusError('')}>
        {statusError}
      </Toast>
    </>
  );
};

export default UsersPage;
