# LeadFlow CRM — Enterprise Lead Management System

LeadFlow CRM is a production-ready, enterprise-grade Lead Management System (CRM) designed to handle lead pipelines, follow-up workflows, reporting metrics, activity audit logs, and document storage. It mimics premium CRM software like HubSpot, Freshsales, and Zoho CRM.

---

## 🏗️ Architecture & Technology Stack

The project splits clean separation of concerns into a decoupled SPA architecture:

### 1. Frontend (React SPA)
*   **Core:** React (Vite environment)
*   **UI System:** Material UI (MUI v9) for professional, clean component design. Employs a custom light-slate theme with clean blue accents.
*   **State Management:** Redux Toolkit (Slices for Auth and Notifications) providing global state distribution.
*   **Routing:** React Router DOM (v7) incorporating lazy loading and role-based Route Guards.
*   **Form & Validation:** React Hook Form bound with Yup validation for safe, instant user feedback.
*   **Visual Charts:** Chart.js with React-Chartjs-2 for reporting dashboards.
*   **API Client:** Axios instance with lazy store injection to resolve circular imports and handle `401 Unauthenticated` interceptor logouts.

### 2. Backend (REST API)
*   **Framework:** Laravel 12 utilizing modern REST principles.
*   **Authentication:** Token-based security via Laravel Sanctum.
*   **Database:** MySQL with relational referential integrity and Soft Deletes.
*   **Permissions:** Custom Role-Based Access Control (RBAC) mapping 16 granular permissions to 6 primary user roles.
*   **Exports:** Custom chunk-based native stream CSV generation for high performance.
*   **Storage:** Public local symlinked driver handling documents and lead business cards.

---

## 🔑 Demo Access Accounts

Open the frontend URL and log in using any of the following accounts (all use the password `password`):

| Role Name | Demo Username | Privileges |
| :--- | :--- | :--- |
| **Super Admin** | `superadmin@leadflow.com` | Complete system configuration & user/role overrides |
| **Admin** | `admin@leadflow.com` | Standard admin access to user management & settings |
| **Sales Manager** | `manager@leadflow.com` | View all leads, team follow-ups, and reports |
| **Sales Executive** | `sales@leadflow.com` | Access assigned leads, follow-ups, and notes |
| **Marketing** | `marketing@leadflow.com` | Create leads, track sources, and view insights |
| **Viewer** | `viewer@leadflow.com` | Read-only dashboard and search index |

---

## 🚀 Step-by-Step Setup Guide

> [!NOTE]
> To keep the project repository clean and lightweight, it is shipped **without third-party dependencies** (the `node_modules` and `vendor` folders are excluded). You can easily install them using the automated script or manually as described below.

### ⚡ Automated Setup & Execution (Recommended)
Simply run the [run.bat](file:///d:/LeadFlow-CRM/run.bat) file in the root folder. It will:
1. Detect your local PHP and Node.js environments.
2. Automatically download and install all backend Composer dependencies (`backend/vendor`) and frontend NPM packages (`frontend/node_modules`) if they are missing.
3. Automatically generate the application key, run database migrations, and launch both backend and frontend dev servers.

### 🛠️ Manual Installation
If you prefer to configure the steps manually, follow the guide below:

### Prerequisites
*   **PHP:** Version 8.2 or higher (extensions required: `pdo_mysql`, `openssl`, `mbstring`)
*   **NodeJS:** Version 18.x or higher
*   **Database:** MySQL (compatible with XAMPP or local server)
*   **Composer:** Version 2.x

---

### Step 1: Clone & Configure Backend

1. Navigate to the `/backend` folder.
2. Duplicate the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Open `.env` and set the following database and URL variables:
   ```ini
   APP_URL=http://127.0.0.1:8000
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=leadflow_crm
   DB_USERNAME=root
   DB_PASSWORD=
   SESSION_DRIVER=file
   QUEUE_CONNECTION=sync
   ```
4. Create the MySQL database:
   ```sql
   CREATE DATABASE IF NOT EXISTS leadflow_crm;
   ```
5. Install dependencies:
   ```bash
   composer install
   ```
   *Note: If composer hangs on Windows, ensure config `optimize-autoloader` is set to `false` in `composer.json`.*

6. Generate the Application Key:
   ```bash
   php artisan key:generate
   ```

7. Publish Sanctum assets and link the local storage directories:
   ```bash
   php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider" --tag="sanctum-migrations"
   php artisan storage:link
   ```

8. Migrate the schemas and seed the demo dataset:
   ```bash
   php artisan migrate:fresh --seed
   ```

9. Fire up the local API development server:
   ```bash
   php artisan serve --host=127.0.0.1 --port=8000
   ```
10. **(Optional for Optimized Background Sync)** To process Google Sheets operations in the background without affecting app speed, open a separate terminal and start the Laravel queue worker:
    ```bash
    php artisan queue:work
    ```

---

### Step 2: Configure & Boot Frontend

1. Navigate to the `/frontend` folder.
2. Install npm packages:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open the development link in your browser:
   *   **Application URL:** `http://localhost:5173`

---

## 📊 Google Sheets Setup & Configuration Guide

To configure the Google Sheets lead synchronization, follow these steps:

### 1. Create a Google Cloud Service Account
1. Open the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new Project or select an existing one.
3. Go to **APIs & Services > Library**, search for **Google Sheets API**, and click **Enable**.
4. Go to **APIs & Services > Credentials**.
5. Click **Create Credentials** and select **Service Account**.
6. Enter a name (e.g. `leadflow-sync`), click **Create and Continue**, and skip optional role settings by clicking **Done**.
7. In the Credentials list, click on your newly created Service Account.
8. Go to the **Keys** tab, click **Add Key > Create New Key**, select **JSON**, and click **Create**.
9. A `.json` file containing your credentials will automatically download. Copy the *entire contents* of this file (it starts with `{` and ends with `}`).

### 2. Configure environment variables in `.env`
1. Open `backend/.env`.
2. Add a new variable `GOOGLE_SERVICE_ACCOUNT_JSON` and paste the JSON string as the value. Make sure it is enclosed in double quotes:
   ```ini
   GOOGLE_SERVICE_ACCOUNT_JSON="{"type": "service_account", "project_id": "...", "private_key_id": "...", "private_key": "...", ...}"
   ```

### 3. Share your Google Sheet with the Service Account
> [!IMPORTANT]
> Since the CRM supports **bi-directional (two-way) sync** (leads created, updated, or deleted inside the CRM will instantly update your Google Sheet), the service account requires write permissions.
1. Open the JSON file or look up the `client_email` value inside your `GOOGLE_SERVICE_ACCOUNT_JSON` string (e.g. `leadflow-sync@your-project.iam.gserviceaccount.com`).
2. Open the Google Sheet you want to link.
3. Click the **Share** button in the top right.
4. Add the service account `client_email` address, assign it the **Editor** role (allowing it to write rows), and click **Share**.

### 4. Locate the Spreadsheet ID and Worksheet Name
*   **Spreadsheet ID:** Look at the URL of your Google Sheet. The ID is the long string of characters between `/d/` and `/edit` (e.g., `1aBCdEfGhIjKlMnOpQrStUvWxYz1234567890`).
*   **Worksheet Name:** The tab name at the bottom of your sheet (e.g., `Sheet1` or `Leads`).

### 5. Google Sheet Format & Column Mapping
The synchronization parser automatically matches columns by name (ignoring case, spaces, and converting to snake_case). Set up the first row of your Google Sheet with these exact headers:

| Header Name | Type | Description / Options |
| :--- | :--- | :--- |
| **Name** | String (Required) | Full name of the lead |
| **Company** | String | Business/Company name |
| **Email** | String | Valid email address (used for duplicate checks) |
| **Phone** | String / Number | Phone number (used for duplicate checks) |
| **Budget** | Number | Numeric budget amount (e.g., `5000` or `12500.50`) |
| **Status** | String | Options: `new`, `contacted`, `qualified`, `proposal`, `negotiation`, `won`, `lost` |
| **Priority** | String | Options: `low`, `medium`, `high` |
| **Assigned User**| String | Matches user name or email address inside the CRM |
| **Follow-up Date**| Date | Supported formats: `YYYY-MM-DD` or `YYYY-MM-DD HH:MM:SS` |
| **Tags** | String | Comma-separated tags list (e.g. `enterprise, hot-lead`) |
| **Notes** | String | Default note text imported alongside the lead |
| **Lead Source** | String | Default: `Google Sheet` |
| **Industry** | String | Lead company industry |

---

## 🛠️ Folder Structure & Architecture

### Backend Directory Layout (`/backend`)
*   `app/Http/Controllers/Api/` — API Controllers matching each feature domain.
    *   `AuthController.php` — Handles session registration and user profile queries.
    *   `LeadController.php` — Handles full Leads CRUD, bulk deletions, status updates, note creations, and file uploads.
    *   `FollowupController.php` — Manages task follow-up scheduling, status transitions, and completions.
    *   `DashboardController.php` — Aggregates analytics, KPI statistics, pipeline distributions, and timelines.
    *   `UserController.php` / `RoleController.php` — System role administrative configs.
    *   `ReportController.php` — Custom query aggregates for performance and conversions.
*   `app/Http/Requests/` — Request validation rules mapping parameters safely.
*   `app/Http/Resources/` — JSON API resource wrappers filtering response payloads.
*   `app/Notifications/` — In-app notification payloads written to the database logs.
*   `database/migrations/` — Declarative relational tables schemas.
*   `database/seeders/` — Custom seeds initializing demo data.
*   `routes/api.php` — Decoupled route routes protected with `auth:sanctum` guard.

### Frontend Directory Layout (`/frontend/src`)
*   `assets/` — Images and logo files.
*   `components/layout/` — Main navigation frames (`Sidebar`, `Navbar`, `MainLayout`).
*   `redux/` — Global Redux slice configurations.
    *   `slices/authSlice.js` — Redux authentication states, storage persistence, and login thunks.
    *   `slices/notificationSlice.js` — Notification retrieval, polling, and read actions.
*   `services/api.js` — Axios client utilizing lazy configuration binds to solve circular dependencies.
*   `routes/ProtectedRoute.jsx` — Router guard checking tokens and role permissions.
*   `pages/` — Modular application screens:
    *   `Login/` — Renders the auth card with validations.
    *   `Dashboard/` — Aggregates analytics charts (Line, Doughnut, lists).
    *   `Leads/` / `LeadDetails/` — Full leads CRUD table & custom tabbed timeline details.
    *   `Followups/` — Upcoming follow-up task card lists.
    *   `Reports/` — Filtering metrics charts.
    *   `Users/` / `Roles/` — RBAC configuration grids.
*   `theme.js` — MUI component styling overrides and corporate colors config.

---

## 🔄 Core Application Workflows

### 1. Authentication & API Lazy Injection
```
  [ Login Form ] -> api.post('/login') -> Redux (Token/User saved in LocalStorage)
                                |
                   (setApiStore dynamically calls)
                                |
                     [ Axios Interceptor ]
       (Gets active token from Store without circular module imports)
```

### 2. Role-Based Route Protection
When navigating the app, the client Router matches roles:
```
  Route -> ProtectedRoute (Checks Store User Permissions)
                |
       +--------+--------+
       |                 |
    [Pass]            [Fail]
       |                 |
  Render Page     Redirect to /dashboard
```

### 3. In-App Audit Logs & Timelines
Any mutations triggered by users (e.g. status changes, note creations, files uploaded) write automatically to the `lead_activity_logs` table, displaying a live timeline inside the Lead Details page.
#   l e a d - s y s t e m  
 