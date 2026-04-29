# Data model

UUIDs everywhere (matches the original). Every tenant-scoped table carries
`companyId`. All timestamps are `timestamptz`.

## Entities

### Company (tenant)
- id, name, address, postalCode, city
- nightStart (time, default 22:00), nightEnd (time, default 06:00)
- logoUrl
- createdAt, updatedAt

### User (login identity)
- id, companyId
- email (unique), passwordHash
- firstName, lastName, phone
- role: SUPERADMIN | COMPANY_ADMIN | MANAGER | EMPLOYEE
- accessSentAt (when invite email went out)
- createdAt, updatedAt

### Employee (HR profile, 1:1 with User when role ≥ EMPLOYEE)
- id, userId, companyId
- personnelNumber (Kadrovska številka)
- jobRoleId → JobRole
- primaryLocationId, secondaryLocationId → Location
- businessUnit (Poslovna enota — string for now; can normalize later)
- dailyHours (Št. ur dnevno; 4/6/8/12)
- monthlyQuotaPercent (% fond-a ur, nullable)
- monthlyQuotaFixed (fixed Št.ur, nullable)  -- one of the two is set
- gpsRequired (boolean, default true)
- competences (m:n via EmployeeCompetence)
- equipment (m:n via EmployeeEquipment)
- additionalLocations (m:n via EmployeeLocation, "Dodatne lokacije *za urnik")
- dependentFamilyMembers (int)
- oldVacationDays (int), currentVacationDays (int), overtimeHoursBalance (decimal — signed)
- disabled (Invalidnost, boolean)
- seniorWorker (Starejši delavec, boolean)
- status: ACTIVE | INACTIVE | ARCHIVED
- workStatus: AT_WORK | ABSENT | ON_BREAK | …
- createdAt, updatedAt

### Location (worksite)
- id, companyId
- name (Ime), address (Naslov)
- businessUnit, customerName (Naročnik)
- latitude, longitude (numeric(10,7))
- geofenceRadiusM (int, default 100)
- sortOrder (drag handle)

### Facility (Objekt)
- id, companyId, name

### Fond (monthly hour fund)
- id, companyId, year, month, hours
- unique(companyId, year, month)

### JobRole (Delovno mesto)
- id, companyId, name

### SignatureRole (Vloga podpisnika)
- id, companyId, name

### Competence (Kompetenca)
- id, companyId, name, note
### EmployeeCompetence — join

### Equipment (Oprema)
- id, companyId, name, note
### EmployeeEquipment — join

### Holiday (Praznik)
- id, companyId (or null for global preload), date, name

### Shift (planer cell)
- id, companyId, locationId, employeeId
- date, startTime, endTime
- shiftType: NORMAL | NIGHT | HOLIDAY | OVERTIME | FORCE_MAJEURE | NZP | OTHER
- isLocked (Zaključi)
- note

### TimeEntry (časovni sledilnik record)
- id, companyId, employeeId, locationId
- date
- arrivalAt (Prihod, timestamptz, nullable)
- breakStartAt, breakEndAt (Odmor)
- departureAt (Odhod)
- arrivalLat, arrivalLng, arrivalAccuracyM
- departureLat, departureLng, departureAccuracyM
- arrivalDistanceFromLocationM
- manualClose (Ročno zaključi, boolean)
- signatureStatus: NOT_REQUIRED | PENDING | SIGNED
- signedById (User), signedAt
- status: PRESENT | ABSENT | LEFT_EARLY | …

### Absence (Odsotnost)
- id, companyId, employeeId
- type: SICK_LEAVE | VACATION | NZP | UNPAID | OTHER
- startDate, endDate
- hours
- note, attachmentUrl

### VacationLedger
- id, companyId, employeeId
- kind: OLD | CURRENT
- year, month
- opening, movement, closing (all decimals)

### OvertimeLedger
- mirrors VacationLedger but for overtime hours

### VacationPayout / OvertimePayout
- id, companyId, employeeId, year, month, amount

### EmailNotification (Email obvestila)
- id, companyId, subject, body, sentAt
- recipients (m:n via EmailNotificationRecipient → Employee)

### Tip (Obvestila — in-app announcement)
- id, companyId (nullable for cross-tenant), title, body, publishedAt, kind

### Archive (monthly hour-record archive)
- id, companyId, year, month
- pdfUrl
- emailedAt, emailedSuccess (bool)

### WorkReport (Poročila o delu)
- id, companyId, year, month, fileUrl

### AccessLog (Zgodovina prijav)
- id, companyId, userId, email, ip, userAgent, occurredAt

### AuditLog (Dnevnik urejanja)
- id, companyId, actorUserId
- entityType (e.g. "Employee"), entityId
- changedFields (jsonb — array of field names)
- before, after (jsonb)
- occurredAt

## Indexes

Tenant filter is the hot path:
- every tenant-scoped table has a partial index `(companyId, …)`
- `TimeEntry (companyId, date)` and `Shift (companyId, date, locationId)`
- `AccessLog (companyId, occurredAt desc)`
- `AuditLog (companyId, entityType, entityId, occurredAt desc)`
