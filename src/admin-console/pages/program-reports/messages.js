import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  overviewDescriptionHeading: {
    id: 'fbrAdmin.programReports.overview.description',
    defaultMessage: 'Description',
    description: 'Heading above the full program description in the expanded program row.',
  },
  breadcrumbLeaf: {
    id: 'fbrAdmin.reports.breadcrumb',
    defaultMessage: 'Program',
    description: 'Breadcrumb leaf label for the Program Report page.',
  },
  pageTitle: {
    id: 'fbrAdmin.reports.title',
    defaultMessage: 'Program',
    description: 'Page title for the Program Reports page.',
  },
  pageSubtitle: {
    id: 'fbrAdmin.reports.subtitle',
    defaultMessage: 'Generate and export a detailed performance report across programs.',
    description: 'Subtitle shown below the Program Report page title.',
  },
  filterProgram: {
    id: 'fbrAdmin.reports.filter.program',
    defaultMessage: 'Program',
    description: 'Label for the Program filter dropdown.',
  },
  filterInstructor: {
    id: 'fbrAdmin.reports.filter.instructor',
    defaultMessage: 'Instructor',
    description: 'Label for the Instructor filter dropdown.',
  },
  filterAllPrograms: {
    id: 'fbrAdmin.reports.filter.allPrograms',
    defaultMessage: 'All Programs',
    description: 'Option to clear the Program filter.',
  },
  filterAllInstructors: {
    id: 'fbrAdmin.reports.filter.allInstructors',
    defaultMessage: 'All Instructors',
    description: 'Option to clear the Instructor filter.',
  },
  filterCity: {
    id: 'fbrAdmin.reports.filter.city',
    defaultMessage: 'City',
    description: 'Label for the City filter dropdown.',
  },
  filterAllCities: {
    id: 'fbrAdmin.reports.filter.allCities',
    defaultMessage: 'All Cities',
    description: 'Option to clear the City filter.',
  },
  filterDateRange: {
    id: 'fbrAdmin.reports.filter.dateRange',
    defaultMessage: 'Date Range',
    description: 'Label for the Date Range filter.',
  },
  filterDateRangeStart: {
    id: 'fbrAdmin.reports.filter.dateRange.start',
    defaultMessage: 'Start date',
    description: 'Accessible label for the Date Range filter\'s start date input.',
  },
  filterDateRangeEnd: {
    id: 'fbrAdmin.reports.filter.dateRange.end',
    defaultMessage: 'End date',
    description: 'Accessible label for the Date Range filter\'s end date input.',
  },
  downloadCsv: {
    id: 'fbrAdmin.reports.downloadCsv',
    defaultMessage: 'Download CSV',
    description: 'Button label for exporting the Program Report table as a CSV file.',
  },
  downloadingCsv: {
    id: 'fbrAdmin.reports.downloadingCsv',
    defaultMessage: 'Downloading\u2026',
    description: 'Button label shown while the Program Report CSV export is in progress.',
  },
  exportError: {
    id: 'fbrAdmin.reports.exportError',
    defaultMessage: 'Something went wrong while exporting the report. Please try again.',
    description: 'Error message shown when the Program Report CSV export fails.',
  },
  applyFilters: {
    id: 'fbrAdmin.reports.filter.apply',
    defaultMessage: 'Apply Filters',
    description: 'Button label to apply the selected filters and refresh the report.',
  },
  clearAllFilters: {
    id: 'fbrAdmin.reports.filter.clearAll',
    defaultMessage: 'Clear all filters',
    description: 'Button label to reset the Program/Instructor/City filters back to their defaults.',
  },
  colProgram: {
    id: 'fbrAdmin.reports.col.program',
    defaultMessage: 'Program',
    description: 'Report table column header for program name.',
  },
  colCity: {
    id: 'fbrAdmin.reports.col.city',
    defaultMessage: 'City',
    description: 'Report table column header for the program city.',
  },
  colInstructors: {
    id: 'fbrAdmin.reports.col.instructors',
    defaultMessage: 'Instructors',
    description: 'Report table column header for the instructor count.',
  },
  colEnrolled: {
    id: 'fbrAdmin.reports.col.enrolled',
    defaultMessage: 'No. of Participants',
    description: 'Report table column header for enrolled learner count.',
  },
  colDescription: {
    id: 'fbrAdmin.reports.col.description',
    defaultMessage: 'Description',
    description: 'Report table column header for the program description.',
  },
  colStartDate: {
    id: 'fbrAdmin.reports.col.startDate',
    defaultMessage: 'Start Date',
    description: 'Report table column header for the program start date.',
  },
  colEndDate: {
    id: 'fbrAdmin.reports.col.endDate',
    defaultMessage: 'End Date',
    description: 'Report table column header for the program end date.',
  },
  programDescriptionAria: {
    id: 'fbrAdmin.reports.col.description.aria',
    defaultMessage: '{program} description: {description}',
    description: 'Accessible label for the truncated program description cell, which reveals the full text in a tooltip.',
  },
  programDescriptionEmpty: {
    id: 'fbrAdmin.reports.col.description.empty',
    defaultMessage: 'No description',
    description: 'Accessible label for a program description cell when the program has no description.',
  },
  colCertificate: {
    id: 'fbrAdmin.reports.col.certificate',
    defaultMessage: 'Certificate',
    description: 'Report table column header for the certificate-awarded count.',
  },
  colStatus: {
    id: 'fbrAdmin.reports.col.status',
    defaultMessage: 'Status',
    description: 'Report table column header for the program status.',
  },
  colAction: {
    id: 'fbrAdmin.reports.col.action',
    defaultMessage: 'Action',
    description: 'Report table column header for the program action.',
  },
  downloadCsvAria: {
    id: 'fbrAdmin.reports.action.downloadCsv.aria',
    defaultMessage: 'Download CSV report for {program}',
    description: 'Accessible label for the per-row Download CSV button in the Program Report table.',
  },
  statusActive: {
    id: 'fbrAdmin.reports.status.active',
    defaultMessage: 'Active',
    description: 'Status badge label for a program that is active.',
  },
  statusDraft: {
    id: 'fbrAdmin.reports.status.draft',
    defaultMessage: 'Draft',
    description: 'Status badge label for a program that is a draft.',
  },
  statusArchived: {
    id: 'fbrAdmin.reports.status.archived',
    defaultMessage: 'Archived',
    description: 'Status badge label for a program that has been archived.',
  },
  statusFreezed: {
    id: 'fbrAdmin.reports.status.freezed',
    defaultMessage: 'Freezed',
    description: 'Status badge label for a program that has been freezed.',
  },
  instructorCountAria: {
    id: 'fbrAdmin.reports.instructorCount.aria',
    defaultMessage: 'View {count, plural, one {# instructor} other {# instructors}} for {program}',
    description: 'Accessible label for the clickable instructor count button in the Program Report table.',
  },
  instructorSheetEyebrow: {
    id: 'fbrAdmin.reports.instructorSheet.eyebrow',
    defaultMessage: 'Instructors',
    description: 'Small eyebrow label shown above the program name in the instructors sheet.',
  },
  instructorsEmptyState: {
    id: 'fbrAdmin.reports.instructorSheet.empty',
    defaultMessage: 'No instructors are assigned to this program.',
    description: 'Empty state shown in the instructors sheet when a program has no instructors.',
  },
  closeInstructorSheet: {
    id: 'fbrAdmin.reports.instructorSheet.close',
    defaultMessage: 'Close instructors panel',
    description: 'Accessible label for the button that closes the instructors sheet.',
  },
  certificateCountAria: {
    id: 'fbrAdmin.reports.certificateCount.aria',
    defaultMessage: 'View {count, plural, one {# certificate} other {# certificates}} awarded for {program}',
    description: 'Accessible label for the clickable certificate count button in the Program Report table.',
  },
  certificateSheetEyebrow: {
    id: 'fbrAdmin.reports.certificateSheet.eyebrow',
    defaultMessage: 'Certificates Awarded',
    description: 'Small eyebrow label shown above the program name in the certificate recipients sheet.',
  },
  certificatesEmptyState: {
    id: 'fbrAdmin.reports.certificateSheet.empty',
    defaultMessage: 'No certificates have been awarded for this program yet.',
    description: 'Empty state shown in the certificate recipients sheet when a program has no recipients.',
  },
  closeCertificateSheet: {
    id: 'fbrAdmin.reports.certificateSheet.close',
    defaultMessage: 'Close certificate recipients panel',
    description: 'Accessible label for the button that closes the certificate recipients sheet.',
  },
  statProgramCount: {
    id: 'fbrAdmin.reports.stat.programCount',
    defaultMessage: 'Programs',
    description: 'Stat card label for the number of programs.',
  },
  statCertificatesAwarded: {
    id: 'fbrAdmin.reports.stat.certificatesAwarded',
    defaultMessage: 'Certificates Awarded',
    description: 'Stat card label for the total number of certificates awarded across programs.',
  },
  emptyState: {
    id: 'fbrAdmin.reports.table.empty',
    defaultMessage: 'No records match the selected filters.',
    description: 'Empty state shown when the report table has no matching rows.',
  },
  rowStatus: {
    id: 'fbrAdmin.reports.table.rowStatus',
    defaultMessage: 'Showing {firstRow} - {lastRow} of {itemCount}.',
    description: 'Status text showing which rows of the report table are currently displayed.',
  },
  paginationLabel: {
    id: 'fbrAdmin.reports.table.paginationLabel',
    defaultMessage: 'Program Report pagination navigation',
    description: 'Accessible label for the Program Report table pagination controls.',
  },
  loadError: {
    id: 'fbrAdmin.reports.loadError',
    defaultMessage: 'Something went wrong while loading the report. Please try again.',
    description: 'Fallback error message shown when the Program Report fails to load.',
  },
  toggleProgramOverviewAria: {
    id: 'fbrAdmin.reports.overview.toggle.aria',
    defaultMessage: 'Toggle program overview for {program}',
    description: 'Accessible name for the expand/collapse control on a Program Report row.',
  },
  overviewLoading: {
    id: 'fbrAdmin.reports.overview.loading',
    defaultMessage: 'Loading program overview…',
    description: 'Loading state shown in the expanded Program Report row while its overview data is fetched.',
  },
  overviewLoadError: {
    id: 'fbrAdmin.reports.overview.loadError',
    defaultMessage: 'Something went wrong while loading the program overview. Please try again.',
    description: 'Error state shown in the expanded Program Report row when its overview data fails to load.',
  },
  overviewTraineesHeading: {
    id: 'fbrAdmin.reports.overview.trainees.heading',
    defaultMessage: '{count, plural, one {# Trainee} other {# Trainees}}',
    description: 'Heading for the trainee roster in the expanded Program Report row.',
  },
  overviewTraineesEmpty: {
    id: 'fbrAdmin.reports.overview.trainees.empty',
    defaultMessage: 'No trainees are enrolled in this program yet.',
    description: 'Empty state for the trainee roster in the expanded Program Report row.',
  },
  viewTraineeProgressAria: {
    id: 'fbrAdmin.reports.overview.viewTraineeProgress.aria',
    defaultMessage: 'View trainee progress for {trainee}',
    description: 'Accessible label for the button that opens a trainee\'s progress sheet.',
  },
  traineeProgressSheetEyebrow: {
    id: 'fbrAdmin.reports.traineeProgressSheet.eyebrow',
    defaultMessage: 'Trainee Progress',
    description: 'Small eyebrow label shown above the trainee name in the trainee progress sheet.',
  },
  closeTraineeProgressSheet: {
    id: 'fbrAdmin.reports.traineeProgressSheet.close',
    defaultMessage: 'Close trainee progress panel',
    description: 'Accessible label for the button that closes the trainee progress sheet.',
  },
  downloadTraineeProgressCsv: {
    id: 'fbrAdmin.reports.traineeProgressSheet.downloadCsv',
    defaultMessage: 'Download {trainee}\u2019s course progress as CSV',
    description: 'Accessible label for the button that exports the trainee progress panel as a CSV file.',
  },
  traineeProgressLoading: {
    id: 'fbrAdmin.reports.traineeProgressSheet.loading',
    defaultMessage: 'Loading trainee progress…',
    description: 'Loading state shown in the trainee progress sheet while its data is fetched.',
  },
  traineeProgressLoadError: {
    id: 'fbrAdmin.reports.traineeProgressSheet.loadError',
    defaultMessage: 'Something went wrong while loading this trainee\'s progress. Please try again.',
    description: 'Error state shown in the trainee progress sheet when its data fails to load.',
  },
  traineeProgressEmptyState: {
    id: 'fbrAdmin.reports.traineeProgressSheet.empty',
    defaultMessage: 'This trainee is not enrolled in any courses yet.',
    description: 'Empty state shown in the trainee progress sheet when the program has no courses.',
  },
  colGrade: {
    id: 'fbrAdmin.reports.traineeProgressSheet.col.grade',
    defaultMessage: 'Grade',
    description: 'Column header for the trainee\'s grade in the trainee progress sheet.',
  },
  colCourseProgress: {
    id: 'fbrAdmin.reports.traineeProgressSheet.col.progress',
    defaultMessage: 'Progress',
    description: 'Column header for the trainee\'s course completion progress in the trainee progress sheet.',
  },
  gradePassed: {
    id: 'fbrAdmin.reports.traineeProgressSheet.grade.passed',
    defaultMessage: 'Passed',
    description: 'Label shown next to a course grade the trainee has passed.',
  },
  metricNotAvailable: {
    id: 'fbrAdmin.reports.traineeProgressSheet.metric.notAvailable',
    defaultMessage: 'Not available',
    description: 'Fallback shown when a course\'s grade or progress could not be computed.',
  },
});

export default messages;
