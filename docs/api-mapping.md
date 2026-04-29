# Legacy AJAX → modern REST mapping

The original Moony admin posts to ~80 individual PHP files under
`/application/ajax/admin/*.php`. The full list is in
`moony_arch/adminjs_analysis.json`. The new API consolidates these into
RESTful resources living under `/api/v1/*`. Use the table below as the
porting reference.

> Some PHP files (`addNewBlog`, `addNewProduct`, `addNewCategory`,
> `addShippingType`, etc.) are residue from another app the same author
> reused as a scaffold. They are **not** part of the Moony domain and
> are **not** ported.

## Users / employees / admins

| Legacy | Method | Modern |
|---|---|---|
| `addNewAdmin.php` | POST | `/api/v1/users` body `{ role: COMPANY_ADMIN }` |
| `addNewUser.php` | POST | `/api/v1/users` body `{ role: EMPLOYEE }` |
| `addNewEmployees.php` (mobile/employee scope) | POST | `/api/v1/employees/self` |
| `changeEmployeeStatus.php` | PATCH | `/api/v1/employees/:id` `{ workStatus }` |
| `sendAccess.php` | POST | `/api/v1/users/:id/send-access` |
| `addNewUserLocation.php` | POST | `/api/v1/employees/:id/locations` |
| `addNewArchiveUser.php` | POST | `/api/v1/employees/:id/archive` |
| `deleteArchiveUserFromLocation.php` | DELETE | `/api/v1/employees/:id/archive/:locationId` |

## Shifts / planner

| Legacy | Method | Modern |
|---|---|---|
| `addEmployeeShift.php`, `addEmployeeShift2.php` | POST | `/api/v1/shifts` |
| `changeEmployeeShift.php` | PATCH | `/api/v1/shifts/:id` |
| `deleteEmployeeShift.php` | DELETE | `/api/v1/shifts/:id` |
| `addNewLocationSchedule.php` | POST | `/api/v1/locations/:id/schedules` |
| `editLocationSchedule.php` | PATCH | `/api/v1/locations/:id/schedules/:id` |
| `addNewLocationScheduleUser.php` | POST | `/api/v1/locations/:id/schedules/:id/employees` |
| `addNewScheduleUser.php` | POST | `/api/v1/shifts/bulk-assign` |
| `copyShiftsByCompany.php` | POST | `/api/v1/shifts/copy` |
| `addNewUserEvent.php` | POST | `/api/v1/special-events` |
| `deleteEmployeeSpecialEvent.php` | DELETE | `/api/v1/special-events/:id` |
| `deleteSpecialEvent` (client-only) | — | (calls above) |
| `lockMonth.php` | POST | `/api/v1/shifts/lock` body `{ year, month }` |
| `archiveMonth.php` | POST | `/api/v1/archives` body `{ year, month }` |
| `deleteMonth.php` | DELETE | `/api/v1/archives/:id` |
| `printLocationSchedule.php` | GET | `/api/v1/locations/:id/schedule.pdf` |
| `printLocationScheduleNoNames.php` | GET | `/api/v1/locations/:id/schedule.pdf?names=false` |

## Time tracking

| Legacy | Method | Modern |
|---|---|---|
| `addNewHoursByHand.php`, `addNewUserHours.php` | POST | `/api/v1/time-entries` |
| `updateHours.php` | PATCH | `/api/v1/time-entries/:id` |
| `changeHour.php`, `changeHourSession.php` | PATCH | `/api/v1/time-entries/:id` |
| `addBreakByHand.php`, `addBreakByHandStatus` | POST | `/api/v1/time-entries/:id/break` |
| `endShift.php` | POST | `/api/v1/time-entries/:id/end` |
| `getStartAndEndHour.php` | GET | `/api/v1/time-entries?from&to` |
| `calculateTotalHours.php` | GET | `/api/v1/reports/hours?year=&month=&employee=` |
| `showUsersHours.php` | GET | `/api/v1/employees/:id/hours?year=&month=` |
| `showUsersEvents.php` | GET | `/api/v1/employees/:id/events?year=&month=` |

## Codelists (Šifranti)

| Legacy | Method | Modern |
|---|---|---|
| `addNewLocation.php` | POST | `/api/v1/locations` |
| `addNewFacility.php` | POST | `/api/v1/facilities` |
| `addNewFond.php` | POST | `/api/v1/fonds` |
| `addNewEmployeeRole.php` | POST | `/api/v1/job-roles` |
| `addNewSignatureRole.php` | POST | `/api/v1/signature-roles` |
| `addNewCodes.php` | POST | `/api/v1/competences` (Kompetence, "code" is overloaded) |
| `deleteElement.php` | DELETE | `/api/v1/<resource>/:id` (generic) |

## Notifications & announcements

| Legacy | Method | Modern |
|---|---|---|
| `addNewNotification.php` | POST | `/api/v1/email-notifications` |
| `sendNotifications.php` | POST | `/api/v1/email-notifications/:id/send` |
| `addNewTip.php` | POST | `/api/v1/tips` |
| `openSendEmailModal.php`, `openSendEmailPreview.php` | (client-only modal data) | `/api/v1/email-notifications/preview?ids=…` |
| `sendEmails.php`, `downloadSendEmail.php`, `exportSendEmails` | POST | `/api/v1/archives/:id/send` |

## Payouts (HR ledgers)

| Legacy | Method | Modern |
|---|---|---|
| `addNewUserOvertimePayout.php` | POST | `/api/v1/employees/:id/overtime-payouts` |
| `addNewUserVacationPayout.php` | POST | `/api/v1/employees/:id/vacation-payouts` |
| `addNewUserStimulationPayout.php` | POST | `/api/v1/employees/:id/stimulation-payouts` |
| `showUserOvertimePayouts.php` | GET | `/api/v1/employees/:id/overtime-payouts` |
| `showUserVacationPayouts.php` | GET | `/api/v1/employees/:id/vacation-payouts` |
| `showUserStimulationPayouts.php` | GET | `/api/v1/employees/:id/stimulation-payouts` |

## Files / exports

| Legacy | Method | Modern |
|---|---|---|
| `downloadFile.php` | GET | `/api/v1/files/:id` (with auth) |
| `downloadSingleExcel.php` | GET | `/api/v1/reports/hours.xlsx?...` |
| `exportEmployeeExcel`, `exportPDF` (client) | — | `/api/v1/employees.xlsx` etc. |
| `checkWorkReportPassword.php` | POST | `/api/v1/work-reports/:id/unlock` |

## Misc

| Legacy | Method | Modern |
|---|---|---|
| `selectSubcategories.php`, `updateCopyToSelect.php` | (client helpers) | replaced by tRPC/REST list endpoints |
| `showImagesDetails.php` | GET | `/api/v1/files/:id` |
| `showEmployeesEquipment.php` (mobile) | GET | `/api/v1/employees/:id/equipment` |
| `addNewLocationArchiveUser.php` | POST | `/api/v1/employees/:id/archive-locations` |

## Out-of-domain residue (not ported)

These look like leftover code from a different app the engineer reused:
- `addNewBlog`, `addNewCategory`, `addNewSubcategory`, `addNewProduct`,
  `addNewFaq`, `addNewTexts`, `addNewContractor`, `addShippingType`,
  `calculateDiscount`, `calculateTotalPrice*`.

These have no UI in the live admin we crawled.
