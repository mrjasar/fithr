# Moony.si – Technical Architecture & Rebuild Blueprint

**Prepared by:** Manus AI
**Date:** April 29, 2026
**Target Application:** Moony Admin Panel (`moony.si/admin`)

This document outlines the complete reverse-engineered architecture of the Moony.si workforce management and time-tracking application, along with a comprehensive blueprint for rebuilding it using modern web technologies.

---

## 1. Current Architecture Analysis

The existing Moony application is a traditional server-rendered PHP application enhanced with heavy jQuery-based interactivity on the frontend.

### 1.1 Tech Stack (Legacy)
- **Backend:** Custom PHP (likely a bespoke MVC pattern based on the `/application/ajax/admin/` routing structure).
- **Frontend:** HTML5, Bootstrap 3.4, jQuery 3.4.0, jQuery UI 1.11.4.
- **Database:** MySQL/MariaDB (inferred from standard PHP stacks).
- **Key Libraries:**
  - DataTables 1.10.9 (for all list views: Employees, Locations, Quotas, etc.)
  - FullCalendar 3.9.0 + Scheduler 1.9.3 (for the core Planer/Schedule module)
  - Select2 (for searchable dropdowns)
  - Dropzone.js (for file uploads)
  - DateRangePicker & jQuery Timepicker (for time/date inputs)
  - Toastr (for push notifications)
  - Jodit (for WYSIWYG text editing)

### 1.2 Core Modules Discovered
Through live scanning and JavaScript analysis, the following core modules and entities were identified:

1. **Dashboard (`/admin/index/index`)**: Overview of active employees, total employees, and current location statuses.
2. **Timetracker (`/admin/timetracker/index`)**: Daily log of employee arrivals, departures, breaks, and manual overrides.
3. **Planer (`/admin/schedule/planer`)**: The core scheduling interface. A complex grid mapping employees to locations (e.g., Azilni Dom, Onkološki Inštitut) across a monthly calendar.
4. **Archive & Work Reports (`/admin/archive/index`, `/admin/workreports/index`)**: Historical data and generated PDF/Excel reports.
5. **Hours Evidence (`/admin/hours/index`)**: Monthly aggregation of hours worked per employee.
6. **Employees (`/admin/users/employees`)**: CRUD interface for workforce management (roles, emails, primary/secondary locations).
7. **Quota (`/admin/quota/index`)**: Tracking expected hours (Fond ur) vs. actual hours worked to calculate deficits/surpluses.
8. **Codelists (Šifranti)**: Management of system variables including Locations, Facilities, Roles, Competences, Equipment, and Holidays.

### 1.3 Data Model Inference
Based on the UI and AJAX endpoints (`adminjs_analysis.json`), the core relational model includes:
- **Users/Employees**: ID, Name, Role, Email, Primary Location, Secondary Location, Status, Fond Ur (Expected Hours).
- **Locations**: ID, Name, Address, Client (Naročnik), Latitude, Longitude.
- **Shifts/Schedules**: ID, User_ID, Location_ID, Start_Time, End_Time, Shift_Type (Regular, Extra, Event, Sick, Vacation).
- **Time Logs**: ID, User_ID, Location_ID, Check_In, Check_Out, Break_Time, Signature_Status.

---

## 2. Modern Rebuild Blueprint

To modernize Moony.si, we propose moving from the legacy PHP/jQuery monolith to a decoupled architecture using a modern React frontend and a robust Node.js or Python backend.

### 2.1 Recommended Modern Stack
- **Frontend Framework:** Next.js (React) or Vite + React (TypeScript).
- **UI Library:** Tailwind CSS + shadcn/ui (replaces Bootstrap 3).
- **State Management:** React Query (for server state) + Zustand (for UI state).
- **Calendar/Scheduling:** FullCalendar React Wrapper (maintaining the familiar UI but with modern bindings) or a custom CSS Grid implementation for the Planer.
- **Data Tables:** TanStack Table (headless UI) replacing jQuery DataTables.
- **Backend API:** Node.js (Express/NestJS) or Python (FastAPI) providing a RESTful or GraphQL API.
- **Database:** PostgreSQL with Prisma or Drizzle ORM.
- **Authentication:** JWT-based auth replacing PHP sessions.

### 2.2 Proposed Folder Structure (Frontend)

```text
/src
  /app                  # Next.js App Router (or /pages for Vite)
    /login              # Authentication
    /admin
      /dashboard        # Overview stats
      /timetracker      # Daily time logs
      /planer           # The core scheduler grid
      /hours            # Monthly aggregations
      /employees        # User management
      /quota            # Hours deficit/surplus tracking
      /codelists        # Locations, Roles, Equipment, etc.
  /components
    /ui                 # Reusable buttons, inputs, modals (shadcn)
    /layout             # Sidebar, Header, Breadcrumbs
    /planer             # Complex calendar components
    /tables             # Reusable data tables with sorting/filtering
  /lib
    /api                # Axios/Fetch wrappers for backend communication
    /utils              # Date formatting (date-fns), calculations
  /hooks                # Custom React hooks (e.g., useAuth, useSchedule)
  /types                # TypeScript interfaces (User, Shift, Location)
```

### 2.3 API Endpoint Mapping Strategy

The legacy system uses over 80 individual PHP files for AJAX actions (e.g., `/application/ajax/admin/addNewUser.php`, `/application/ajax/admin/deleteElement.php`).

In the rebuild, these should be consolidated into RESTful resources:

| Legacy Endpoint Pattern | Modern RESTful Route | HTTP Method |
| :--- | :--- | :--- |
| `addNewUser.php`, `deleteElement.php` | `/api/v1/users`, `/api/v1/users/:id` | POST, DELETE |
| `addNewLocation.php`, `editLocation...` | `/api/v1/locations`, `/api/v1/locations/:id` | POST, PUT |
| `addEmployeeShift.php`, `endShift.php` | `/api/v1/shifts`, `/api/v1/shifts/:id/end` | POST, PATCH |
| `showUsersHours.php`, `calculateTotal...` | `/api/v1/reports/hours?month=04&year=2026` | GET |
| `addNewUserVacationPayout.php` | `/api/v1/payouts/vacation` | POST |

### 2.4 Rebuilding the "Planer" (The Hardest Part)
The Planer is the most complex UI component. It is currently a horizontal timeline showing employees on the Y-axis and days of the month on the X-axis, with color-coded shift blocks.

**Implementation Steps:**
1. **Grid Layout:** Use CSS Grid (`display: grid`) rather than HTML tables (`<table>`) for better performance and responsive design.
2. **Virtualization:** Because the grid can have hundreds of employees × 31 days, implement windowing/virtualization (e.g., `@tanstack/react-virtual`) to only render visible rows.
3. **Drag & Drop:** Implement `@dnd-kit/core` to allow dragging shifts between days or employees.
4. **Context Menus:** Build custom right-click or click-to-open popovers for the "Edit Shift", "Delete", and "Copy Week" functionalities currently handled by jQuery modals.

### 2.5 Design System Translation
Based on the extracted CSS (`admin.css`):
- **Colors:** Convert the deep purple sidebar (`#1f1d2c` to `#383261`) and primary blue buttons (`#00448d` to `#00a2d7`) into Tailwind config variables.
- **Typography:** Keep `Muli` font, configure it globally in the new app.
- **Modals:** Replace the custom slide-in modals with standard Radix UI / Dialog components, maintaining the `z-index: 10000` overlay style.

---

## 3. Execution Roadmap

If you decide to execute this rebuild, the recommended phases are:

1. **Phase 1: Foundation & Auth**
   - Setup repository (Vite/Next.js + Tailwind).
   - Implement login screen and JWT authentication.
   - Build the global layout (Sidebar, Topbar, Breadcrumbs).

2. **Phase 2: Core Data Management (CRUD)**
   - Build the Employees (`/users/employees`) data table.
   - Build the Locations (`/codelists/locations`) data table.
   - Implement reusable modal forms for adding/editing these entities.

3. **Phase 3: The Planer & Scheduling**
   - Develop the complex grid view.
   - Connect API endpoints for fetching shifts, adding shifts, and handling absences (sick leave, vacation).

4. **Phase 4: Time Tracking & Reporting**
   - Build the Timetracker view.
   - Implement the Quota logic (calculating expected vs. actual hours).
   - Build PDF/Excel export utilities (using libraries like `jspdf` and `xlsx` or backend generators).

5. **Phase 5: Migration & Testing**
   - Write scripts to migrate data from the legacy MySQL schema to the new schema.
   - Parallel run testing.
