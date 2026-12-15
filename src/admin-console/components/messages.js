import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  viewUserProfileTabsLabel: {
    id: 'fbrAdmin.viewUserModal.profileTabs',
    defaultMessage: 'Profile',
    description: 'Accessible name of the group of profile buttons in the View User dialog.',
  },
  requiredFieldsNote: {
    id: 'fbrAdmin.userModal.requiredFieldsNote',
    defaultMessage: 'Fields marked with * are required.',
    description: 'Note at the top of the Add User / Approve Sign-in form explaining the required-field marker.',
  },
  requiredFieldsSr: {
    id: 'fbrAdmin.userModal.requiredSr',
    defaultMessage: 'required',
    description: 'Screen reader text after a required choice group label.',
  },
  // ─── Add User / Assign Role modal ─────────────────────────────────────────
  addUserEyebrowCreate: {
    id: 'fbrAdmin.addUserModal.eyebrow.create',
    defaultMessage: 'NEW RECORD',
    description: 'Small eyebrow label shown above the Add User modal title when creating a user.',
  },
  addUserEyebrowAssignment: {
    id: 'fbrAdmin.addUserModal.eyebrow.assignment',
    defaultMessage: 'SIGN-IN APPROVAL',
    description: 'Small eyebrow label shown above the Add User modal title when approving a sign-in.',
  },
  addUserTitleCreate: {
    id: 'fbrAdmin.addUserModal.title.create',
    defaultMessage: 'Add User',
    description: 'Add User modal title when creating a user.',
  },
  addUserTitleAssignment: {
    id: 'fbrAdmin.addUserModal.title.assignment',
    defaultMessage: 'Approve Sign-in',
    description: 'Add User modal title when approving a sign-in.',
  },
  addUserSubtitleCreate: {
    id: 'fbrAdmin.addUserModal.subtitle.create',
    defaultMessage: 'Create a new account and send credentials by WhatsApp',
    description: 'Add User modal subtitle when creating a user.',
  },
  addUserSubtitleAssignment: {
    id: 'fbrAdmin.addUserModal.subtitle.assignment',
    defaultMessage: 'Create an FBR profile and assign access',
    description: 'Add User modal subtitle when approving a sign-in.',
  },
  roleSectionLabel: {
    id: 'fbrAdmin.addUserModal.role.label',
    defaultMessage: 'ROLE',
    description: 'Label for the role selector section of the Add User modal.',
  },
  traineeTypeSectionLabel: {
    id: 'fbrAdmin.addUserModal.traineeType.label',
    defaultMessage: 'TRAINEE TYPE',
    description: 'Label for the trainee type selector section of the Add User modal.',
  },
  roleSuperAdminLabel: {
    id: 'fbrAdmin.addUserModal.role.superAdmin.label',
    defaultMessage: 'Super Admin',
    description: 'Role option label for Super Admin.',
  },
  roleSuperAdminDesc: {
    id: 'fbrAdmin.addUserModal.role.superAdmin.desc',
    defaultMessage: 'Platform-wide',
    description: 'Role option description for Super Admin.',
  },
  roleMiddleAdminLabel: {
    id: 'fbrAdmin.addUserModal.role.middleAdmin.label',
    defaultMessage: 'Middle Admin',
    description: 'Role option label for Middle Admin.',
  },
  roleMiddleAdminDesc: {
    id: 'fbrAdmin.addUserModal.role.middleAdmin.desc',
    defaultMessage: 'City scope',
    description: 'Role option description for Middle Admin.',
  },
  roleDataAdminLabel: {
    id: 'fbrAdmin.addUserModal.role.dataAdmin.label',
    defaultMessage: 'Data Admin',
    description: 'Role option label for Data Admin.',
  },
  roleDataAdminDesc: {
    id: 'fbrAdmin.addUserModal.role.dataAdmin.desc',
    defaultMessage: 'Operations',
    description: 'Role option description for Data Admin.',
  },
  roleInstructorLabel: {
    id: 'fbrAdmin.addUserModal.role.instructor.label',
    defaultMessage: 'Instructor',
    description: 'Role option label for Instructor.',
  },
  roleInstructorDesc: {
    id: 'fbrAdmin.addUserModal.role.instructor.desc',
    defaultMessage: 'Trainer',
    description: 'Role option description for Instructor.',
  },
  roleTraineeLabel: {
    id: 'fbrAdmin.addUserModal.role.trainee.label',
    defaultMessage: 'Trainee',
    description: 'Role option label for Trainee.',
  },
  roleTraineeDesc: {
    id: 'fbrAdmin.addUserModal.role.trainee.desc',
    defaultMessage: 'Learner',
    description: 'Role option description for Trainee.',
  },
  traineeTypeStpLabel: {
    id: 'fbrAdmin.addUserModal.traineeType.stp.label',
    defaultMessage: 'STP',
    description: 'Trainee type option label for STP.',
  },
  traineeTypeStpDesc: {
    id: 'fbrAdmin.addUserModal.traineeType.stp.desc',
    defaultMessage: 'Specialised training programme',
    description: 'Trainee type option description for STP.',
  },
  traineeTypeDstIstLabel: {
    id: 'fbrAdmin.addUserModal.traineeType.dstIst.label',
    defaultMessage: 'DST / IST',
    description: 'Trainee type option label for DST / IST.',
  },
  traineeTypeDstIstDesc: {
    id: 'fbrAdmin.addUserModal.traineeType.dstIst.desc',
    defaultMessage: 'Domain / in-service training',
    description: 'Trainee type option description for DST / IST.',
  },
  fieldFullNameLabel: {
    id: 'fbrAdmin.addUserModal.field.fullName.label',
    defaultMessage: 'FULL NAME',
    description: 'Add User modal field label for full name.',
  },
  fieldFullNamePlaceholder: {
    id: 'fbrAdmin.addUserModal.field.fullName.placeholder',
    defaultMessage: 'e.g. Asma Khan',
    description: 'Add User modal field placeholder for full name.',
  },
  fieldEmailLabel: {
    id: 'fbrAdmin.addUserModal.field.email.label',
    defaultMessage: 'EMAIL',
    description: 'Add User modal field label for email.',
  },
  fieldEmailPlaceholder: {
    id: 'fbrAdmin.addUserModal.field.email.placeholder',
    defaultMessage: 'name@fbr.gov.pk',
    description: 'Add User modal field placeholder for email.',
  },
  fieldCnicLabel: {
    id: 'fbrAdmin.addUserModal.field.cnic.label',
    defaultMessage: 'CNIC',
    description: 'Add User modal field label for CNIC.',
  },
  fieldCnicPlaceholder: {
    id: 'fbrAdmin.addUserModal.field.cnic.placeholder',
    defaultMessage: '13 digits without dashes',
    description: 'Add User modal field placeholder for CNIC.',
  },
  fieldCnicHelper: {
    id: 'fbrAdmin.addUserModal.field.cnic.helper',
    defaultMessage: 'Use 13 digits, no dashes.',
    description: 'Add User modal helper text for CNIC.',
  },
  fieldMobileLabel: {
    id: 'fbrAdmin.addUserModal.field.mobile.label',
    defaultMessage: 'MOBILE',
    description: 'Add User modal field label for mobile.',
  },
  fieldMobilePlaceholder: {
    id: 'fbrAdmin.addUserModal.field.mobile.placeholder',
    defaultMessage: '+92 3XX XXXXXXX',
    description: 'Add User modal field placeholder for mobile.',
  },
  fieldFieldOrganisationLabel: {
    id: 'fbrAdmin.addUserModal.field.fieldOrganisation.label',
    defaultMessage: 'FIELD ORGANISATION',
    description: 'Add User modal field label for field organisation.',
  },
  fieldFieldOrganisationPlaceholder: {
    id: 'fbrAdmin.addUserModal.field.fieldOrganisation.placeholder',
    defaultMessage: 'e.g. RTO Lahore / FBR Training Academy',
    description: 'Add User modal field placeholder for field organisation.',
  },
  fieldCityLabel: {
    id: 'fbrAdmin.addUserModal.field.city.label',
    defaultMessage: 'CITY',
    description: 'Add User modal field label for city.',
  },
  fieldCityPlaceholder: {
    id: 'fbrAdmin.addUserModal.field.city.placeholder',
    defaultMessage: 'Select city...',
    description: 'Add User modal field placeholder for city.',
  },
  fieldEmergencyContactNameLabel: {
    id: 'fbrAdmin.addUserModal.field.emergencyContactName.label',
    defaultMessage: 'EMERGENCY CONTACT NAME',
    description: 'Add User modal field label for emergency contact name.',
  },
  fieldEmergencyContactPhoneLabel: {
    id: 'fbrAdmin.addUserModal.field.emergencyContactPhone.label',
    defaultMessage: 'EMERGENCY CONTACT PHONE',
    description: 'Add User modal field label for emergency contact phone.',
  },
  fieldEducationDegreeLabel: {
    id: 'fbrAdmin.addUserModal.field.educationDegree.label',
    defaultMessage: 'EDUCATION DEGREE',
    description: 'Add User modal field label for education degree.',
  },
  fieldEducationInstituteLabel: {
    id: 'fbrAdmin.addUserModal.field.educationInstitute.label',
    defaultMessage: 'EDUCATION INSTITUTE',
    description: 'Add User modal field label for education institute.',
  },
  fieldEducationYearLabel: {
    id: 'fbrAdmin.addUserModal.field.educationYear.label',
    defaultMessage: 'EDUCATION YEAR',
    description: 'Add User modal field label for education year.',
  },
  fieldFieldOfExpertiseLabel: {
    id: 'fbrAdmin.addUserModal.field.fieldOfExpertise.label',
    defaultMessage: 'FIELD OF EXPERTISE',
    description: 'Add User modal field label for field of expertise.',
  },
  fieldFieldOfExpertisePlaceholder: {
    id: 'fbrAdmin.addUserModal.field.fieldOfExpertise.placeholder',
    defaultMessage: 'e.g. Inland Revenue',
    description: 'Add User modal field placeholder for field of expertise.',
  },
  fieldDateOfBirthLabel: {
    id: 'fbrAdmin.addUserModal.field.dateOfBirth.label',
    defaultMessage: 'DATE OF BIRTH',
    description: 'Add User modal field label for date of birth.',
  },
  fieldDesignationLabel: {
    id: 'fbrAdmin.addUserModal.field.designation.label',
    defaultMessage: 'DESIGNATION',
    description: 'Add User modal field label for designation.',
  },
  fieldDesignationPlaceholder: {
    id: 'fbrAdmin.addUserModal.field.designation.placeholder',
    defaultMessage: 'e.g. Assistant Commissioner IR',
    description: 'Add User modal field placeholder for designation.',
  },
  fieldBpsGradeLabel: {
    id: 'fbrAdmin.addUserModal.field.bpsGrade.label',
    defaultMessage: 'BPS GRADE',
    description: 'Add User modal field label for BPS grade.',
  },
  fieldBpsGradePlaceholder: {
    id: 'fbrAdmin.addUserModal.field.bpsGrade.placeholder',
    defaultMessage: '17',
    description: 'Add User modal field placeholder for BPS grade.',
  },
  fieldBatchLabel: {
    id: 'fbrAdmin.addUserModal.field.batch.label',
    defaultMessage: 'BATCH',
    description: 'Add User modal field label for batch.',
  },
  fieldBatchPlaceholder: {
    id: 'fbrAdmin.addUserModal.field.batch.placeholder',
    defaultMessage: 'Select batch...',
    description: 'Add User modal field placeholder for batch.',
  },
  fieldServiceHistoryLabel: {
    id: 'fbrAdmin.addUserModal.field.serviceHistory.label',
    defaultMessage: 'SERVICE HISTORY',
    description: 'Add User modal field label for service history.',
  },
  fieldServiceHistoryPlaceholder: {
    id: 'fbrAdmin.addUserModal.field.serviceHistory.placeholder',
    defaultMessage: 'Previous postings, if available',
    description: 'Add User modal field placeholder for service history.',
  },
  fieldHostelPreferenceLabel: {
    id: 'fbrAdmin.addUserModal.field.hostelPreference.label',
    defaultMessage: 'HOSTEL PREFERENCE',
    description: 'Add User modal field label for hostel preference.',
  },
  fieldHostelPreferencePlaceholder: {
    id: 'fbrAdmin.addUserModal.field.hostelPreference.placeholder',
    defaultMessage: 'Hostel Required / Own Accommodation',
    description: 'Add User modal field placeholder for hostel preference.',
  },
  fieldLanguagesAwardsPublicationsLabel: {
    id: 'fbrAdmin.addUserModal.field.languagesAwardsPublications.label',
    defaultMessage: 'LANGUAGES, AWARDS, PUBLICATIONS',
    description: 'Add User modal field label for languages, awards and publications.',
  },
  contextTraineeStp: {
    id: 'fbrAdmin.addUserModal.context.traineeStp',
    defaultMessage: 'STP trainee account',
    description: 'Context note shown for STP trainee accounts.',
  },
  contextTraineeDstIst: {
    id: 'fbrAdmin.addUserModal.context.traineeDstIst',
    defaultMessage: 'DST / IST trainee account',
    description: 'Context note shown for DST / IST trainee accounts.',
  },
  contextInstructor: {
    id: 'fbrAdmin.addUserModal.context.instructor',
    defaultMessage: 'Instructor account',
    description: 'Context note shown for instructor accounts.',
  },
  contextDataAdminCityLocked: {
    id: 'fbrAdmin.addUserModal.context.dataAdminCityLocked',
    defaultMessage: 'Data Admin city will be locked to your city',
    description: 'Context note shown for data admin accounts created by a middle admin.',
  },
  contextGenericAccount: {
    id: 'fbrAdmin.addUserModal.context.genericAccount',
    defaultMessage: '{role} account',
    description: 'Generic context note shown for a role, e.g. "Super Admin account".',
  },
  roleFallbackUser: {
    id: 'fbrAdmin.addUserModal.context.roleFallback',
    defaultMessage: 'User',
    description: 'Fallback role name used in the generic context note when the role is unknown.',
  },
  sectionInformation: {
    id: 'fbrAdmin.addUserModal.section.information',
    defaultMessage: 'INFORMATION',
    description: 'Section header shown above the create-user field rows.',
  },
  sectionSignInApproval: {
    id: 'fbrAdmin.addUserModal.section.signInApproval',
    defaultMessage: 'SIGN-IN APPROVAL',
    description: 'Section header shown above the sign-in approval summary.',
  },
  sectionSignInApprovalNote: {
    id: 'fbrAdmin.addUserModal.section.signInApprovalNote',
    defaultMessage: 'Role only; profile details can be completed later.',
    description: 'Note shown next to the sign-in approval section header.',
  },
  assignmentSummary: {
    id: 'fbrAdmin.addUserModal.assignmentSummary',
    defaultMessage: 'This approval will create an FBR profile for {email} and assign the selected role.',
    description: 'Summary text shown in the sign-in approval flow, naming the user being approved.',
  },
  noCitiesWarning: {
    id: 'fbrAdmin.addUserModal.warning.noCities',
    defaultMessage: 'No cities are available yet. Add cities before creating Middle Admin or Data Admin accounts.',
    description: 'Warning shown when no cities are configured but one is required for the selected role.',
  },
  noBatchesWarning: {
    id: 'fbrAdmin.addUserModal.warning.noBatches',
    defaultMessage: 'No batches are available yet. Add batches before creating STP trainee accounts.',
    description: 'Warning shown when no batches are configured but one is required for STP trainees.',
  },
  batchHintStpOnly: {
    id: 'fbrAdmin.addUserModal.hint.batchStpOnly',
    defaultMessage: 'Batch is required only for STP trainees.',
    description: 'Hint clarifying that batch is only required for STP trainees.',
  },
  cancelButton: {
    id: 'fbrAdmin.addUserModal.button.cancel',
    defaultMessage: 'Cancel',
    description: 'Button label to cancel and close the Add User modal.',
  },
  createUserButton: {
    id: 'fbrAdmin.addUserModal.button.createUser',
    defaultMessage: 'Create User',
    description: 'Button label to submit the create-user form.',
  },
  approveUserButton: {
    id: 'fbrAdmin.addUserModal.button.approveUser',
    defaultMessage: 'Approve User',
    description: 'Button label to submit the sign-in approval form.',
  },
  savingButton: {
    id: 'fbrAdmin.addUserModal.button.saving',
    defaultMessage: 'Saving...',
    description: 'Button label shown while the Add User form is submitting.',
  },
  batchNewButton: {
    id: 'fbrAdmin.addUserModal.batch.newButton',
    defaultMessage: '+ New batch',
    description: 'Button next to the Batch dropdown for inline batch creation.',
  },
  batchNewInputLabel: {
    id: 'fbrAdmin.addUserModal.batch.newInputLabel',
    defaultMessage: 'New batch name',
    description: 'Label for the name input when creating a new batch inline.',
  },
  batchNewInputPlaceholder: {
    id: 'fbrAdmin.addUserModal.batch.newInputPlaceholder',
    defaultMessage: 'e.g. Batch 2026-A',
    description: 'Placeholder for the new-batch name input.',
  },
  batchNewSaveButton: {
    id: 'fbrAdmin.addUserModal.batch.newSaveButton',
    defaultMessage: 'Create batch',
    description: 'Button to submit the inline new-batch form.',
  },
  fieldRequiredError: {
    id: 'fbrAdmin.addUserModal.error.fieldRequired',
    defaultMessage: 'This field is required',
    description: 'Validation error shown when a required field is left empty.',
  },
  cnicFormatError: {
    id: 'fbrAdmin.addUserModal.error.cnicFormat',
    defaultMessage: 'CNIC must be 13 digits without dashes',
    description: 'Validation error shown when the CNIC is not 13 digits.',
  },
  mobileFormatError: {
    id: 'fbrAdmin.addUserModal.error.mobileFormat',
    defaultMessage: 'Mobile must start with 3 and contain 10 digits after +92',
    description: 'Validation error shown when the mobile number is invalid.',
  },
  emergencyPhoneFormatError: {
    id: 'fbrAdmin.addUserModal.error.emergencyPhoneFormat',
    defaultMessage: 'Emergency phone must start with 3 and contain 10 digits after +92',
    description: 'Validation error shown when the emergency contact phone number is invalid.',
  },
  bpsGradeNumericError: {
    id: 'fbrAdmin.addUserModal.error.bpsGradeNumeric',
    defaultMessage: 'Enter a numeric grade',
    description: 'Validation error shown when the BPS grade is not numeric.',
  },
  noBatchesAvailableError: {
    id: 'fbrAdmin.addUserModal.error.noBatchesAvailable',
    defaultMessage: 'No batches are available yet',
    description: 'Validation error shown when submitting an STP trainee with no batches configured.',
  },
  correctHighlightedFieldsError: {
    id: 'fbrAdmin.addUserModal.error.correctHighlightedFields',
    defaultMessage: 'Please correct the highlighted fields.',
    description: 'Generic API error message shown when field-level validation errors are returned.',
  },
  unableToCreateUserError: {
    id: 'fbrAdmin.addUserModal.error.unableToCreate',
    defaultMessage: 'Unable to create user.',
    description: 'Fallback error message when creating a user fails.',
  },
  unableToApproveUserError: {
    id: 'fbrAdmin.addUserModal.error.unableToApprove',
    defaultMessage: 'Unable to approve user.',
    description: 'Fallback error message when approving a sign-in fails.',
  },

  // ─── Bulk Import Users modal ──────────────────────────────────────────────
  bulkImportEyebrow: {
    id: 'fbrAdmin.bulkImportModal.eyebrow',
    defaultMessage: 'BULK IMPORT',
    description: 'Small eyebrow label shown above the Bulk Import modal title.',
  },
  bulkImportTitle: {
    id: 'fbrAdmin.bulkImportModal.title',
    defaultMessage: 'Import Users',
    description: 'Bulk Import modal title.',
  },
  bulkImportSubtitle: {
    id: 'fbrAdmin.bulkImportModal.subtitle',
    defaultMessage: 'Upload a CSV to validate or create trainees and instructors.',
    description: 'Bulk Import modal subtitle.',
  },
  bulkImportCityNotice: {
    id: 'fbrAdmin.bulkImportModal.cityNotice',
    defaultMessage: 'All users will be added to {city}. The city column in the file is ignored.',
    description: 'Bulk Import notice for admins whose imports always go to their own city.',
  },
  bulkImportNoPermission: {
    id: 'fbrAdmin.bulkImportModal.noPermission',
    defaultMessage: 'You do not have permission to import trainees or instructors.',
    description: 'Warning shown when the caller cannot import any role.',
  },
  bulkImportTypeLabel: {
    id: 'fbrAdmin.bulkImportModal.importType.label',
    defaultMessage: 'Import Type',
    description: 'Label for the role selector in the Bulk Import modal.',
  },
  bulkImportRoleTrainees: {
    id: 'fbrAdmin.bulkImportModal.role.trainees',
    defaultMessage: 'Trainees',
    description: 'Bulk import role option label for trainees.',
  },
  bulkImportRoleInstructors: {
    id: 'fbrAdmin.bulkImportModal.role.instructors',
    defaultMessage: 'Instructors',
    description: 'Bulk import role option label for instructors.',
  },
  bulkImportSuperAdminCityHint: {
    id: 'fbrAdmin.bulkImportModal.superAdminCityHint',
    defaultMessage: 'Users are added to the city in each row\'s city column. The city must already exist.',
    description: 'Bulk Import notice for Super Admins, whose users go to the city in each CSV row.',
  },
  bulkImportNoCityWarning: {
    id: 'fbrAdmin.bulkImportModal.noCityWarning',
    defaultMessage: 'Your account has no city, so you can\'t import users. Ask a Super Admin to set your city.',
    description: 'Bulk Import warning for an admin below Super Admin whose account has no city.',
  },
  bulkImportFileLimits: {
    id: 'fbrAdmin.bulkImportModal.fileLimits',
    defaultMessage: '{extension} files only · Max {size} KB · Up to {rows} rows',
    description: 'Help text under the CSV file input: accepted file type, maximum size and maximum data rows.',
  },
  bulkImportExpectedColumns: {
    id: 'fbrAdmin.bulkImportModal.expectedColumns',
    defaultMessage: 'Expected columns ({required} required, {optional} optional)',
    description: 'Button that opens the list of CSV columns for the selected import type.',
  },
  bulkImportIgnoredColumn: {
    id: 'fbrAdmin.bulkImportModal.ignoredColumn',
    defaultMessage: '(ignored)',
    description: 'Shown after the city column for admins whose imports always go to their own city.',
  },
  bulkImportRequiredColumns: {
    id: 'fbrAdmin.bulkImportModal.requiredColumns',
    defaultMessage: 'Required',
    description: 'Label for the CSV columns that must have a value.',
  },
  bulkImportOptionalColumns: {
    id: 'fbrAdmin.bulkImportModal.optionalColumns',
    defaultMessage: 'Optional',
    description: 'Label for the CSV columns that may be left empty.',
  },
  downloadSampleButton: {
    id: 'fbrAdmin.bulkImportModal.button.downloadSample',
    defaultMessage: 'Download Sample CSV',
    description: 'Button label to download a sample CSV file for the selected role.',
  },
  downloadingButton: {
    id: 'fbrAdmin.bulkImportModal.button.downloading',
    defaultMessage: 'Downloading...',
    description: 'Button label shown while the sample CSV is downloading.',
  },
  csvFileLabel: {
    id: 'fbrAdmin.bulkImportModal.csvFile.label',
    defaultMessage: 'CSV File',
    description: 'Accessible name of the hidden CSV file input in the Bulk Import modal.',
  },
  chooseCsvFileButton: {
    id: 'fbrAdmin.bulkImportModal.chooseCsvFile',
    defaultMessage: 'Choose CSV file',
    description: 'Button that opens the file picker for the CSV to import.',
  },
  noFileChosen: {
    id: 'fbrAdmin.bulkImportModal.noFileChosen',
    defaultMessage: 'No file chosen',
    description: 'Shown next to the Choose CSV file button before a file is picked.',
  },
  userTrainingsTitle: {
    id: 'fbrAdmin.userTrainings.title',
    defaultMessage: 'Trainings: {name}',
    description: 'Title of the dialog listing one user\'s PayPeople training records.',
  },
  userTrainingsLoading: {
    id: 'fbrAdmin.userTrainings.loading',
    defaultMessage: 'Loading trainings',
    description: 'Screen-reader text while a user\'s training records load.',
  },
  userTrainingsLoadError: {
    id: 'fbrAdmin.userTrainings.loadError',
    defaultMessage: 'Unable to load trainings. Please try again later.',
    description: 'Shown when a user\'s training records could not be loaded.',
  },
  userTrainingsEmpty: {
    id: 'fbrAdmin.userTrainings.empty',
    defaultMessage: 'No trainings on record.',
    description: 'Shown when the user has no PayPeople training records.',
  },
  userTrainingsClose: {
    id: 'fbrAdmin.userTrainings.close',
    defaultMessage: 'Close',
    description: 'Button label to close the dialog listing a user\'s training records.',
  },
  userTrainingsColumnTraining: {
    id: 'fbrAdmin.userTrainings.column.training',
    defaultMessage: 'Training',
    description: 'Column header: training name.',
  },
  userTrainingsColumnProgramType: {
    id: 'fbrAdmin.userTrainings.column.programType',
    defaultMessage: 'Program type',
    description: 'Column header: training program type.',
  },
  userTrainingsColumnInstitute: {
    id: 'fbrAdmin.userTrainings.column.institute',
    defaultMessage: 'Institute',
    description: 'Column header: institute that ran the training.',
  },
  userTrainingsColumnCity: {
    id: 'fbrAdmin.userTrainings.column.city',
    defaultMessage: 'City',
    description: 'Column header: city where the training took place.',
  },
  userTrainingsColumnCountry: {
    id: 'fbrAdmin.userTrainings.column.country',
    defaultMessage: 'Country',
    description: 'Column header: country where the training took place.',
  },
  userTrainingsColumnFrom: {
    id: 'fbrAdmin.userTrainings.column.from',
    defaultMessage: 'From',
    description: 'Column header: training start date.',
  },
  userTrainingsColumnTo: {
    id: 'fbrAdmin.userTrainings.column.to',
    defaultMessage: 'To',
    description: 'Column header: training end date.',
  },
  userTrainingsColumnBatch: {
    id: 'fbrAdmin.userTrainings.column.batch',
    defaultMessage: 'Batch',
    description: 'Column header: training batch.',
  },
  userTrainingsColumnStatus: {
    id: 'fbrAdmin.userTrainings.column.status',
    defaultMessage: 'Status',
    description: 'Column header: training status.',
  },
  userTrainingsColumnMarks: {
    id: 'fbrAdmin.userTrainings.column.marks',
    defaultMessage: 'Marks',
    description: 'Column header: marks obtained in the training.',
  },
  closeButton: {
    id: 'fbrAdmin.bulkImportModal.button.close',
    defaultMessage: 'Close',
    description: 'Button label to close the Bulk Import modal.',
  },
  importUsersButton: {
    id: 'fbrAdmin.bulkImportModal.button.importUsers',
    defaultMessage: 'Import users',
    description: 'Button label to submit a real (non-dry-run) bulk import.',
  },
  runValidationButton: {
    id: 'fbrAdmin.bulkImportModal.button.runValidation',
    defaultMessage: 'Validate',
    description: 'Button label to validate the bulk import file without creating users.',
  },
  processingButton: {
    id: 'fbrAdmin.bulkImportModal.button.processing',
    defaultMessage: 'Processing...',
    description: 'Button label shown while a bulk import is submitting.',
  },
  importInProgress: {
    id: 'fbrAdmin.bulkImportModal.job.inProgress',
    defaultMessage: 'Importing… this can take a couple of minutes. You can close this window; the import keeps running.',
    description: 'Shown while a bulk import job runs in the background.',
  },
  importAllCreated: {
    id: 'fbrAdmin.bulkImportModal.job.allCreated',
    defaultMessage: 'All {total} users created.',
    description: 'Outcome of a bulk import job where every row was created.',
  },
  importPartlyCreated: {
    id: 'fbrAdmin.bulkImportModal.job.partlyCreated',
    defaultMessage: '{created} of {total} users created, {failed} failed.',
    description: 'Outcome of a bulk import job where some rows failed.',
  },
  importJobFailed: {
    id: 'fbrAdmin.bulkImportModal.job.failed',
    defaultMessage: 'The import did not finish. Check Recent imports or the user list.',
    description: 'Shown when a bulk import job crashed or was lost.',
  },
  recentImportsTitle: {
    id: 'fbrAdmin.recentImports.title',
    defaultMessage: 'Recent imports',
    description: 'Title of the Recent imports dialog.',
  },
  recentImportsLoading: {
    id: 'fbrAdmin.recentImports.loading',
    defaultMessage: 'Loading recent imports',
    description: 'Screen-reader text while recent imports load.',
  },
  recentImportsEmpty: {
    id: 'fbrAdmin.recentImports.empty',
    defaultMessage: 'No imports yet.',
    description: 'Shown when the admin has no bulk imports.',
  },
  recentImportsColumnDate: {
    id: 'fbrAdmin.recentImports.column.date',
    defaultMessage: 'Started',
    description: 'Recent imports column: when the import started.',
  },
  recentImportsColumnFile: {
    id: 'fbrAdmin.recentImports.column.file',
    defaultMessage: 'File',
    description: 'Recent imports column: the name of the uploaded CSV file.',
  },
  recentImportsColumnType: {
    id: 'fbrAdmin.recentImports.column.type',
    defaultMessage: 'Type',
    description: 'Recent imports column: trainees or instructors.',
  },
  recentImportsColumnStatus: {
    id: 'fbrAdmin.recentImports.column.status',
    defaultMessage: 'Status',
    description: 'Recent imports column: the import status.',
  },
  recentImportsColumnCreated: {
    id: 'fbrAdmin.recentImports.column.created',
    defaultMessage: 'Users created',
    description: 'Recent imports column: users created out of rows.',
  },
  recentImportsColumnDetails: {
    id: 'fbrAdmin.recentImports.column.details',
    defaultMessage: 'Details',
    description: 'Recent imports column holding the View button.',
  },
  recentImportsStatusAllCreated: {
    id: 'fbrAdmin.recentImports.status.allCreated',
    defaultMessage: 'All created',
    description: 'Outcome of an import that created every user in the file.',
  },
  recentImportsStatusPartlyCreated: {
    id: 'fbrAdmin.recentImports.status.partlyCreated',
    defaultMessage: 'Partly created',
    description: 'Outcome of an import where some rows failed.',
  },
  recentImportsStatusNoneCreated: {
    id: 'fbrAdmin.recentImports.status.noneCreated',
    defaultMessage: 'None created',
    description: 'Outcome of an import where every row failed.',
  },
  recentImportsStatusDidNotFinish: {
    id: 'fbrAdmin.recentImports.status.didNotFinish',
    defaultMessage: 'Did not finish',
    description: 'Outcome of an import that crashed or was lost.',
  },
  recentImportsStatusInProgress: {
    id: 'fbrAdmin.recentImports.status.inProgress',
    defaultMessage: 'In progress',
    description: 'Status of an import still running.',
  },
  recentImportsCreatedOfTotal: {
    id: 'fbrAdmin.recentImports.createdOfTotal',
    defaultMessage: '{created} of {total}',
    description: 'Users created out of the rows in the file.',
  },
  recentImportsViewButton: {
    id: 'fbrAdmin.recentImports.button.view',
    defaultMessage: 'View',
    description: 'Button to open one import and see its failed rows.',
  },
  recentImportsViewButtonContext: {
    id: 'fbrAdmin.recentImports.button.viewContext',
    defaultMessage: 'import started {started}',
    description: 'Screen-reader-only text after "View" saying which import the button opens.',
  },
  recentImportsJobDetails: {
    id: 'fbrAdmin.recentImports.jobDetails',
    defaultMessage: '{type} · Started {started}',
    description: 'Line under an opened import\'s file name: what was imported and when.',
  },
  recentImportsBackButton: {
    id: 'fbrAdmin.recentImports.button.back',
    defaultMessage: 'Back to recent imports',
    description: 'Button to go back from one import to the list.',
  },
  resultModeLabel: {
    id: 'fbrAdmin.bulkImportModal.result.mode',
    defaultMessage: 'Mode',
    description: 'Result summary card label for the import mode.',
  },
  resultModeDryRun: {
    id: 'fbrAdmin.bulkImportModal.result.modeDryRun',
    defaultMessage: 'Validation',
    description: 'Result summary value shown when the import was a dry run.',
  },
  resultTotalRows: {
    id: 'fbrAdmin.bulkImportModal.result.totalRows',
    defaultMessage: 'Total rows',
    description: 'Result summary card label for the total number of CSV rows.',
  },
  resultValidRows: {
    id: 'fbrAdmin.bulkImportModal.result.validRows',
    defaultMessage: 'Valid rows',
    description: 'Result summary card label for the number of valid rows in a dry run.',
  },
  resultFailed: {
    id: 'fbrAdmin.bulkImportModal.result.failed',
    defaultMessage: 'Failed',
    description: 'Result summary card label for the number of failed rows.',
  },
  resultColumnRow: {
    id: 'fbrAdmin.bulkImportModal.result.column.row',
    defaultMessage: 'ROW',
    description: 'Result table column header for the CSV row number.',
  },
  resultColumnEmail: {
    id: 'fbrAdmin.bulkImportModal.result.column.email',
    defaultMessage: 'EMAIL',
    description: 'Result table column header for the row email.',
  },
  resultColumnCity: {
    id: 'fbrAdmin.bulkImportModal.result.column.city',
    defaultMessage: 'CITY',
    description: 'Result table column header for the city the row user is created in.',
  },
  resultColumnStatus: {
    id: 'fbrAdmin.bulkImportModal.result.column.status',
    defaultMessage: 'STATUS',
    description: 'Result table column header for the row status.',
  },
  resultColumnErrors: {
    id: 'fbrAdmin.bulkImportModal.result.column.errors',
    defaultMessage: 'ERRORS',
    description: 'Result table column header for row errors.',
  },
  resultStatusError: {
    id: 'fbrAdmin.bulkImportModal.result.status.error',
    defaultMessage: 'Error',
    description: 'Result row status badge label for a failed row.',
  },
  resultStatusValid: {
    id: 'fbrAdmin.bulkImportModal.result.status.valid',
    defaultMessage: 'Valid',
    description: 'Result row status badge label for a valid row in a dry run.',
  },
  emptyValue: {
    id: 'fbrAdmin.bulkImportModal.emptyValue',
    defaultMessage: '—',
    description: 'Placeholder dash shown for an empty result table cell.',
  },
  chooseFileError: {
    id: 'fbrAdmin.bulkImportModal.error.chooseFile',
    defaultMessage: 'Please choose a CSV file.',
    description: 'Validation error shown when submitting without selecting a CSV file.',
  },
  unableToDownloadSampleError: {
    id: 'fbrAdmin.bulkImportModal.error.unableToDownloadSample',
    defaultMessage: 'Unable to download sample CSV.',
    description: 'Fallback error message when downloading the sample CSV fails.',
  },
  unableToImportUsersError: {
    id: 'fbrAdmin.bulkImportModal.error.unableToImportUsers',
    defaultMessage: 'Unable to import users.',
    description: 'Fallback error message when the bulk import fails.',
  },

  // ─── Add role modal ──────────────────────────────────────────────────────
  addInstructorRoleTitle: {
    id: 'fbrAdmin.addRoleModal.title.instructor',
    defaultMessage: 'Add instructor role',
    description: 'Title for the form that adds an instructor role to a trainee.',
  },
  addTraineeRoleTitle: {
    id: 'fbrAdmin.addRoleModal.title.trainee',
    defaultMessage: 'Add trainee role',
    description: 'Title for the form that adds a trainee role to an instructor.',
  },
  addRoleSubtitle: {
    id: 'fbrAdmin.addRoleModal.subtitle',
    defaultMessage: 'Complete the additional profile information for {name}.',
    description: 'Instructions shown under the Add role form title.',
  },
  addRoleCityLabel: {
    id: 'fbrAdmin.addRoleModal.field.city.label',
    defaultMessage: 'City',
    description: 'Label for the city selector in the Add role form.',
  },
  addRoleCityPlaceholder: {
    id: 'fbrAdmin.addRoleModal.field.city.placeholder',
    defaultMessage: 'Select a city',
    description: 'Placeholder for the city selector in the Add role form.',
  },
  addRoleFieldOfExpertiseLabel: {
    id: 'fbrAdmin.addRoleModal.field.fieldOfExpertise.label',
    defaultMessage: 'Field of expertise',
    description: 'Label for the instructor expertise field.',
  },
  addRoleLanguagesLabel: {
    id: 'fbrAdmin.addRoleModal.field.languagesAwardsPublications.label',
    defaultMessage: 'Languages, awards and publications',
    description: 'Label for the optional languages, awards and publications field.',
  },
  addRoleTraineeTypeLabel: {
    id: 'fbrAdmin.addRoleModal.field.traineeType.label',
    defaultMessage: 'Trainee type',
    description: 'Label for the trainee type selector.',
  },
  addRoleDateOfBirthLabel: {
    id: 'fbrAdmin.addRoleModal.field.dateOfBirth.label',
    defaultMessage: 'Date of birth',
    description: 'Label for the trainee date of birth field.',
  },
  addRoleDesignationLabel: {
    id: 'fbrAdmin.addRoleModal.field.designation.label',
    defaultMessage: 'Designation',
    description: 'Label for the trainee designation field.',
  },
  addRoleBpsGradeLabel: {
    id: 'fbrAdmin.addRoleModal.field.bpsGrade.label',
    defaultMessage: 'BPS grade',
    description: 'Label for the trainee BPS grade field.',
  },
  addRoleBatchLabel: {
    id: 'fbrAdmin.addRoleModal.field.batch.label',
    defaultMessage: 'Batch',
    description: 'Label for the STP batch selector.',
  },
  addRoleBatchPlaceholder: {
    id: 'fbrAdmin.addRoleModal.field.batch.placeholder',
    defaultMessage: 'Select a batch',
    description: 'Placeholder for the STP batch selector.',
  },
  addRoleServiceHistoryLabel: {
    id: 'fbrAdmin.addRoleModal.field.serviceHistory.label',
    defaultMessage: 'Service history',
    description: 'Label for the optional trainee service history field.',
  },
  addRoleHostelPreferenceLabel: {
    id: 'fbrAdmin.addRoleModal.field.hostelPreference.label',
    defaultMessage: 'Hostel preference',
    description: 'Label for the optional trainee hostel preference field.',
  },
  addRoleCitiesLoading: {
    id: 'fbrAdmin.addRoleModal.city.loading',
    defaultMessage: 'Loading cities...',
    description: 'Loading text shown while cities are fetched.',
  },
  addRoleCitiesError: {
    id: 'fbrAdmin.addRoleModal.city.error',
    defaultMessage: 'Unable to load cities.',
    description: 'Error shown when cities cannot be fetched.',
  },
  addRoleBatchesLoading: {
    id: 'fbrAdmin.addRoleModal.batch.loading',
    defaultMessage: 'Loading batches...',
    description: 'Loading text shown while batches are fetched.',
  },
  addRoleBatchesError: {
    id: 'fbrAdmin.addRoleModal.batch.error',
    defaultMessage: 'Unable to load batches for this city.',
    description: 'Error shown when city-scoped batches cannot be fetched.',
  },
  addRoleRequiredError: {
    id: 'fbrAdmin.addRoleModal.error.required',
    defaultMessage: 'This field is required.',
    description: 'Validation error for a required Add role field.',
  },
  addRoleBpsGradeError: {
    id: 'fbrAdmin.addRoleModal.error.bpsGrade',
    defaultMessage: 'BPS grade must be at least 1.',
    description: 'Validation error for an invalid BPS grade.',
  },
  addRoleFallbackError: {
    id: 'fbrAdmin.addRoleModal.error.fallback',
    defaultMessage: 'Unable to add the role.',
    description: 'Fallback error shown when adding a role fails.',
  },
  addRoleCancelButton: {
    id: 'fbrAdmin.addRoleModal.button.cancel',
    defaultMessage: 'Cancel',
    description: 'Button that returns to the user detail without adding a role.',
  },
  addRoleSubmitButton: {
    id: 'fbrAdmin.addRoleModal.button.submit',
    defaultMessage: 'Add role',
    description: 'Button that submits the Add role form.',
  },
  addRoleSavingButton: {
    id: 'fbrAdmin.addRoleModal.button.saving',
    defaultMessage: 'Adding role...',
    description: 'Button label shown while an Add role request is pending.',
  },
  addInstructorRoleAction: {
    id: 'fbrAdmin.viewUserModal.button.addInstructorRole',
    defaultMessage: 'Add instructor role',
    description: 'Action shown for a trainee who can also become an instructor.',
  },
  addTraineeRoleAction: {
    id: 'fbrAdmin.viewUserModal.button.addTraineeRole',
    defaultMessage: 'Add trainee role',
    description: 'Action shown for an instructor who can also become a trainee.',
  },
  addInstructorRoleSuccess: {
    id: 'fbrAdmin.viewUserModal.success.instructorRole',
    defaultMessage: 'Instructor role added successfully.',
    description: 'Success message after an instructor role is added.',
  },
  addTraineeRoleSuccess: {
    id: 'fbrAdmin.viewUserModal.success.traineeRole',
    defaultMessage: 'Trainee role added successfully.',
    description: 'Success message after a trainee role is added.',
  },

  // ─── View User modal ──────────────────────────────────────────────────────
  viewUserSectionProfileInfo: {
    id: 'fbrAdmin.viewUserModal.section.profileInformation',
    defaultMessage: 'PROFILE INFORMATION',
    description: 'Section header for the base profile information in the View User modal.',
  },
  viewUserSectionInstructorProfile: {
    id: 'fbrAdmin.viewUserModal.section.instructorProfile',
    defaultMessage: 'INSTRUCTOR PROFILE',
    description: 'Section header for the instructor-specific profile fields.',
  },
  viewUserSectionTraineeProfile: {
    id: 'fbrAdmin.viewUserModal.section.traineeProfile',
    defaultMessage: 'TRAINEE PROFILE',
    description: 'Section header for the trainee-specific profile fields.',
  },
  viewUserTabInstructor: {
    id: 'fbrAdmin.viewUserModal.tab.instructor',
    defaultMessage: 'Instructor Profile',
    description: 'Tab label to switch to the instructor profile view.',
  },
  viewUserTabTrainee: {
    id: 'fbrAdmin.viewUserModal.tab.trainee',
    defaultMessage: 'Trainee Profile',
    description: 'Tab label to switch to the trainee profile view.',
  },
  viewUserFieldEmail: {
    id: 'fbrAdmin.viewUserModal.field.email',
    defaultMessage: 'Email',
    description: 'Detail label for the user email in the View User modal.',
  },
  viewUserFieldMobile: {
    id: 'fbrAdmin.viewUserModal.field.mobile',
    defaultMessage: 'Mobile',
    description: 'Detail label for the user mobile number in the View User modal.',
  },
  viewUserFieldCnic: {
    id: 'fbrAdmin.viewUserModal.field.cnic',
    defaultMessage: 'CNIC',
    description: 'Detail label for the user CNIC in the View User modal.',
  },
  viewUserFieldStatus: {
    id: 'fbrAdmin.viewUserModal.field.status',
    defaultMessage: 'Status',
    description: 'Detail label for the user status in the View User modal.',
  },
  viewUserFieldCity: {
    id: 'fbrAdmin.viewUserModal.field.city',
    defaultMessage: 'City',
    description: 'Detail label for the user city in the View User modal.',
  },
  viewUserFieldOrganisation: {
    id: 'fbrAdmin.viewUserModal.field.organisation',
    defaultMessage: 'Field Organisation',
    description: 'Detail label for the field organisation in the View User modal.',
  },
  viewUserFieldEmergencyContact: {
    id: 'fbrAdmin.viewUserModal.field.emergencyContact',
    defaultMessage: 'Emergency Contact',
    description: 'Detail label for the emergency contact name in the View User modal.',
  },
  viewUserFieldEmergencyPhone: {
    id: 'fbrAdmin.viewUserModal.field.emergencyPhone',
    defaultMessage: 'Emergency Phone',
    description: 'Detail label for the emergency contact phone in the View User modal.',
  },
  viewUserFieldEducationDegree: {
    id: 'fbrAdmin.viewUserModal.field.educationDegree',
    defaultMessage: 'Education Degree',
    description: 'Detail label for the education degree in the View User modal.',
  },
  viewUserFieldEducationInstitute: {
    id: 'fbrAdmin.viewUserModal.field.educationInstitute',
    defaultMessage: 'Education Institute',
    description: 'Detail label for the education institute in the View User modal.',
  },
  viewUserFieldEducationYear: {
    id: 'fbrAdmin.viewUserModal.field.educationYear',
    defaultMessage: 'Education Year',
    description: 'Detail label for the education year in the View User modal.',
  },
  viewUserFieldFieldOfExpertise: {
    id: 'fbrAdmin.viewUserModal.field.fieldOfExpertise',
    defaultMessage: 'Field of Expertise',
    description: 'Detail label for the field of expertise in the View User modal.',
  },
  viewUserFieldLanguagesAwardsPublications: {
    id: 'fbrAdmin.viewUserModal.field.languagesAwardsPublications',
    defaultMessage: 'Languages, Awards, Publications',
    description: 'Detail label for languages, awards and publications in the View User modal.',
  },
  viewUserFieldTraineeType: {
    id: 'fbrAdmin.viewUserModal.field.traineeType',
    defaultMessage: 'Trainee Type',
    description: 'Detail label for the trainee type in the View User modal.',
  },
  viewUserFieldBatch: {
    id: 'fbrAdmin.viewUserModal.field.batch',
    defaultMessage: 'Batch',
    description: 'Detail label for the batch in the View User modal.',
  },
  viewUserFieldDateOfBirth: {
    id: 'fbrAdmin.viewUserModal.field.dateOfBirth',
    defaultMessage: 'Date of Birth',
    description: 'Detail label for the date of birth in the View User modal.',
  },
  viewUserFieldDesignation: {
    id: 'fbrAdmin.viewUserModal.field.designation',
    defaultMessage: 'Designation',
    description: 'Detail label for the designation in the View User modal.',
  },
  viewUserFieldBpsGrade: {
    id: 'fbrAdmin.viewUserModal.field.bpsGrade',
    defaultMessage: 'BPS Grade',
    description: 'Detail label for the BPS grade in the View User modal.',
  },
  viewUserFieldHostelPreference: {
    id: 'fbrAdmin.viewUserModal.field.hostelPreference',
    defaultMessage: 'Hostel Preference',
    description: 'Detail label for the hostel preference in the View User modal.',
  },
  viewUserFieldServiceHistory: {
    id: 'fbrAdmin.viewUserModal.field.serviceHistory',
    defaultMessage: 'Service History',
    description: 'Detail label for the service history in the View User modal.',
  },
  viewUserTraineeTypeStp: {
    id: 'fbrAdmin.viewUserModal.traineeType.stp',
    defaultMessage: 'STP',
    description: 'Display value for the STP trainee type.',
  },
  viewUserTraineeTypeDstIst: {
    id: 'fbrAdmin.viewUserModal.traineeType.dstIst',
    defaultMessage: 'DST / IST',
    description: 'Display value for the DST / IST trainee type.',
  },
  viewUserEditButton: {
    id: 'fbrAdmin.viewUserModal.button.edit',
    defaultMessage: 'Edit User',
    description: 'Button label to edit the currently viewed user.',
  },
  viewUserCloseButton: {
    id: 'fbrAdmin.viewUserModal.button.close',
    defaultMessage: 'Close',
    description: 'Button label to close the View User modal.',
  },
});

export default messages;
