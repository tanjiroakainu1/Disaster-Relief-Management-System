export interface KnowledgeEntry {
  id: string;
  keywords: string[];
  surfaces?: string[];
  answer: string;
  suggestions?: string[];
}

export const systemKnowledge: KnowledgeEntry[] = [
  {
    id: 'what-is-drms',
    keywords: ['what is drms', 'what does drms', 'disaster relief management', 'about drms', 'about the system', 'this system'],
    answer: `**DRMS** (Disaster Relief Management System) is a full-stack humanitarian response platform with four role-based portals:

• **Super Admin** — users, roles, settings, categories, records, reports, backup
• **Disaster Response Manager** — incidents, operations, resource approvals, evacuation, teams
• **Relief Operations Officer** — inventory, distributions, donations, beneficiaries
• **Affected Resident / Beneficiary** — assistance requests, status, evacuation info, notifications

The system uses a **red-orange-amber disaster theme**, live analytics, and stores data in your browser's localStorage.`,
    suggestions: ['Disaster workflow', 'Demo credentials', 'What roles exist?'],
  },
  {
    id: 'workflow',
    keywords: ['workflow', 'flow', 'process', 'lifecycle', 'how does it work', 'stages', 'steps', 'end to end', 'journey', 'disaster workflow'],
    answer: `**DRMS Disaster Response Workflow** (7 stages):

1️⃣ **Report Incident** — Manager logs disaster event with severity & location
2️⃣ **Launch Operation** — Relief operation created and linked to incident
3️⃣ **Approve Resources** — Manager approves inventory/resource requests from officers
4️⃣ **Manage Inventory** — Officer tracks stock, receives donations, monitors supply
5️⃣ **Register Beneficiaries** — Affected residents enrolled and assigned to evacuation centers
6️⃣ **Distribute Relief** — Food, water, medical kits scheduled and delivered
7️⃣ **Track & Report** — Progress monitoring, operational reports, audit logs

All stages share live data visible across relevant portals.`,
    suggestions: ['Active incidents', 'Evacuation centers', 'Live system stats'],
  },
  {
    id: 'roles',
    keywords: ['roles', 'role portals', 'four roles', 'which role', 'who can', 'portals', 'user types'],
    answer: `**Four Role Portals in DRMS:**

🔴 **Super Admin** (/super-admin) — Users, roles, settings, disaster categories, all records, reports, backup
🟠 **Disaster Response Manager** (/disaster-response-manager) — Incidents, operations, approve resources, evacuation centers, assign teams, track progress
🟡 **Relief Operations Officer** (/relief-operations-officer) — Inventory, distributions, donations, supply monitoring, beneficiaries, reports
🔵 **Beneficiary** (/beneficiary) — Assistance requests, status tracking, evacuation center view, notifications, schedules

Each role has a dedicated sidebar, dashboard with charts, and scoped modules.`,
    suggestions: ['Demo credentials', 'How to register', 'My dashboard'],
  },
  {
    id: 'credentials',
    keywords: ['demo', 'credentials', 'login', 'password', 'email', 'quick access', 'test account', 'default account', 'demo accounts'],
    answer: `**Demo Credentials (Quick Access):**

| Role | Email | Password |
|------|-------|----------|
| Super Admin | admin@drms.com | admin123 |
| Disaster Response Manager | manager@drms.com | manager123 |
| Relief Operations Officer | officer@drms.com | officer123 |
| Beneficiary | resident@drms.com | resident123 |

Use the **Quick Access** panel on the login page for one-click access, or click "Fill Form" to auto-populate credentials.`,
    suggestions: ['How to register', 'Which portal for me?', 'Quick access panel'],
  },
  {
    id: 'register',
    keywords: ['register', 'sign up', 'create account', 'new account', 'registration'],
    answer: `**How to Register in DRMS:**

1. Go to **Register** (/register)
2. Fill in: Name, Email, Password, Phone, Address, and select your **Role**
3. Submit — you'll be auto-logged in to your role dashboard

Registered accounts are stored locally alongside demo accounts. Beneficiaries can also register to track assistance.`,
    suggestions: ['Available roles', 'Beneficiary signup', 'Demo credentials'],
  },
  {
    id: 'data-storage',
    keywords: ['data stored', 'localstorage', 'persist', 'save', 'refresh', 'where is data', 'database'],
    answer: `**Data Storage in DRMS:**

All system data is stored in your browser's **localStorage** with keys like \`drms_incidents\`, \`drms_inventory\`, \`drms_beneficiaries\`, etc.

Data **persists after refresh** but is browser-specific. Use **Backup & Restore** (Super Admin) to export/import JSON backups.`,
    suggestions: ['Backup & restore', 'Audit logs', 'Live system stats'],
  },
  {
    id: 'relief-ai',
    keywords: ['relief ai', 'chatbot', 'ai assistant', 'emerald ai', 'floating chat', 'quick questions'],
    answer: `**Relief AI** is DRMS's floating intelligent assistant (bottom-right corner):

• Available on **every page** — home, login, register, and all role portals
• **Quick Questions** — role-specific chips for instant answers
• **System knowledge** — modules, workflows, navigation, demo credentials
• **Live data** — real-time counts from incidents, inventory, evacuations
• **World knowledge** — typhoons, earthquakes, NDRRMC, Wikipedia via API

Tap the floating **AI** button to open. Toggle quick questions with the ⚡ icon.`,
    suggestions: ['Demo credentials', 'Live system stats', 'What is DRMS?'],
  },
  {
    id: 'theme',
    keywords: ['theme', 'design', 'color', 'ui', 'red orange', 'disaster theme'],
    answer: `**DRMS Disaster Theme** design language:

• **Primary:** Red (#dc2626) — urgency & emergency
• **Manager:** Orange — coordination & response
• **Officer:** Amber — logistics & supply
• **Beneficiary:** Blue — community & safety
• Gradient buttons, glass cards, responsive sidebar with hamburger menu
• Relief AI chatbot with matching red-orange gradient`,
    suggestions: ['Relief AI chatbot', 'Responsive design', 'Quick access'],
  },
  {
    id: 'incident-statuses',
    keywords: ['incident status', 'active', 'contained', 'resolved', 'severity'],
    answer: `**Incident Status Lifecycle:**

• **Active** — ongoing disaster requiring response
• **Contained** — situation controlled but monitoring continues
• **Resolved** — incident closed, recovery phase

**Severity levels:** low, medium, high, critical

Manage incidents on **Incidents** page (Disaster Response Manager).`,
    suggestions: ['Active incidents count', 'Report incident', 'Assign teams'],
  },
  {
    id: 'evacuation-centers',
    keywords: ['evacuation center', 'evacuation', 'shelter', 'capacity', 'occupancy'],
    answer: `**Evacuation Centers** in DRMS:

• Track name, location, capacity, current occupancy
• Status: **open**, **full**, or **closed**
• Assigned manager per center
• Beneficiaries linked to centers for shelter coordination

Managers update occupancy on **Evacuation Centers** page. Beneficiaries view their assigned center on **Evacuation Center** page.`,
    suggestions: ['Evacuation occupancy', 'Full centers', 'Beneficiary evacuation'],
  },
  {
    id: 'inventory',
    keywords: ['inventory', 'relief goods', 'stock', 'warehouse', 'minimum stock', 'low stock'],
    answer: `**Relief Inventory Management:**

• Categories: Food, Water, Shelter, Medical, etc.
• Each item has quantity, unit, min stock level, warehouse location
• **Supply Monitor** flags items below minimum
• Officers add/update items on **Inventory** page

Low stock triggers alerts to Relief Operations Officers.`,
    suggestions: ['Low stock items', 'Pending donations', 'Record distribution'],
  },
  {
    id: 'assistance-requests',
    keywords: ['assistance request', 'request assistance', 'submit request', 'food assistance', 'medical aid', 'shelter request'],
    answer: `**Assistance Requests** (Beneficiary):

• Types: Food Assistance, Medical Aid, Shelter, and more
• Statuses: **pending** → **approved** → **in-progress** → **completed** / **rejected**
• Submit on **Assistance Requests** page
• Track status on **Assistance Status** page

Managers and officers see all requests in their respective modules.`,
    suggestions: ['My assistance requests', 'Assistance status', 'Submit new request'],
  },
  {
    id: 'distributions',
    keywords: ['distribution', 'relief distribution', 'schedule distribution', 'distributed', 'scheduled'],
    answer: `**Relief Distributions:**

• Link beneficiary to items (rice, water, blankets, etc.)
• Schedule date/time and evacuation center
• Status: **scheduled** or **distributed**
• Officers record on **Distributions** page
• Beneficiaries view on **Schedules** and **Records** pages`,
    suggestions: ['My distributions', 'Record distribution', 'Distribution reports'],
  },
  {
    id: 'donations',
    keywords: ['donation', 'donor', 'track donation', 'received', 'allocated'],
    answer: `**Donation Tracking:**

• Record donor name, item, quantity, unit, received date
• Status: **pending**, **received**, **allocated**
• Officers manage on **Donations** page
• Allocated donations reduce inventory needs`,
    suggestions: ['Pending donations', 'Inventory update', 'Supply monitoring'],
  },
  {
    id: 'resource-approvals',
    keywords: ['approve resource', 'resource approval', 'approve resources'],
    surfaces: ['disaster-response-manager', 'super-admin'],
    answer: `**Resource Approvals** (Disaster Response Manager):

Officers request resources (blankets, medical kits, etc.) for specific operations. Managers review on **Approve Resources** page:

• View requester, resource, quantity, purpose
• **Approve** or **Reject** pending requests
• Approved resources proceed to distribution planning`,
    suggestions: ['Pending resource approvals', 'Inventory levels', 'Relief operations'],
  },
  {
    id: 'response-teams',
    keywords: ['response team', 'assign team', 'deployed', 'search and rescue', 'specialization'],
    answer: `**Response Teams:**

• Teams have name, leader, member count, specialization
• Specializations: Search & Rescue, Medical Response, Supply Distribution
• Status: **available**, **deployed**, **standby**
• Managers assign to incidents on **Assign Teams** page`,
    suggestions: ['Deployed teams', 'Available teams', 'Active incidents'],
  },
  {
    id: 'sa-navigation',
    keywords: ['super admin sidebar', 'admin modules', 'admin navigation'],
    surfaces: ['super-admin'],
    answer: `**Super Admin Sidebar Modules:**

📊 **Dashboard** — system KPIs and charts
👥 **Users** — add, edit, delete user accounts
🔐 **Roles** — view role permissions matrix
⚙️ **Settings** — emergency hotline, alerts, capacity limits
🏷️ **Categories** — disaster types (Typhoon, Earthquake, Flood, Fire)
📋 **All Records** — unified view of all system data
📈 **Reports** — system-wide analytics and exports
💾 **Backup** — export/import JSON backups`,
    suggestions: ['Add new user', 'System settings', 'Live system stats'],
  },
  {
    id: 'drm-navigation',
    keywords: ['manager sidebar', 'response manager navigation', 'manager modules'],
    surfaces: ['disaster-response-manager'],
    answer: `**Disaster Response Manager Sidebar:**

📊 **Dashboard** — incident KPIs, evacuation charts
🌪️ **Incidents** — report and manage disaster events
🚁 **Operations** — relief operation planning
✅ **Approve Resources** — review officer resource requests
🏠 **Evacuation Centers** — capacity and occupancy
👥 **Assign Teams** — deploy response teams to incidents
📈 **Track Progress** — operation completion monitoring
📋 **Reports** — operational analytics`,
    suggestions: ['Report incident', 'Active incidents', 'Evacuation occupancy'],
  },
  {
    id: 'roo-navigation',
    keywords: ['officer sidebar', 'operations officer navigation', 'officer modules'],
    surfaces: ['relief-operations-officer'],
    answer: `**Relief Operations Officer Sidebar:**

📊 **Dashboard** — inventory and distribution KPIs
📦 **Inventory** — relief goods stock management
🚚 **Distributions** — schedule and record distributions
🎁 **Donations** — track incoming donations
📉 **Supply Monitor** — low-stock alerts and trends
📋 **Records** — distribution history
👨‍👩‍👧 **Beneficiaries** — manage affected residents
📈 **Reports** — distribution analytics`,
    suggestions: ['Low stock items', 'Record distribution', 'Manage beneficiaries'],
  },
  {
    id: 'ben-navigation',
    keywords: ['beneficiary sidebar', 'resident navigation', 'beneficiary modules'],
    surfaces: ['beneficiary'],
    answer: `**Beneficiary Sidebar:**

📊 **Dashboard** — your assistance overview
📝 **Requests** — submit new assistance requests
📋 **Status** — track request progress
🏠 **Evacuation Center** — view your assigned shelter
👤 **Profile** — update contact information
🔔 **Notifications** — emergency alerts and updates
📅 **Schedules** — upcoming relief distributions
📜 **Records** — past assistance history`,
    suggestions: ['Submit request', 'My assistance requests', 'Evacuation center info'],
  },
  {
    id: 'quick-access',
    keywords: ['quick access', 'fill form', 'go to dashboard', 'one click login'],
    answer: `**Quick Access Panel** (Login page):

• Shows all 4 demo role cards with email/password
• **Fill Form** — auto-populates the login form
• **Go to Dashboard** — instant login and redirect
• Color-coded by role (red, orange, amber, blue)

Perfect for demos and testing without typing credentials.`,
    suggestions: ['Demo credentials', 'All demo accounts', 'Which portal for me?'],
  },
  {
    id: 'backup-restore',
    keywords: ['backup', 'restore', 'export data', 'import data'],
    surfaces: ['super-admin'],
    answer: `**Backup & Restore** (Super Admin):

• **Create Backup** — exports all DRMS data as JSON
• **Restore** — import a previous backup (overwrites current data)
• Backup records show filename, date, size, status
• Essential before browser cache clears or device changes`,
    suggestions: ['Data storage', 'Audit logs', 'All records'],
  },
  {
    id: 'disaster-categories',
    keywords: ['disaster category', 'categories', 'typhoon category', 'earthquake category'],
    answer: `**Disaster Categories** (Super Admin):

Default categories:
• **Typhoon** — high severity tropical cyclones
• **Earthquake** — critical seismic events
• **Flood** — high severity river/flash flooding
• **Fire** — medium severity urban/wildfire

Add/edit categories on **Categories** page. Used when classifying incidents.`,
    suggestions: ['Report incident', 'Active incidents', 'Disaster workflow'],
  },
  {
    id: 'system-settings',
    keywords: ['system settings', 'emergency hotline', 'alert email', 'auto notify', 'max capacity'],
    surfaces: ['super-admin'],
    answer: `**Disaster Settings** (Super Admin):

• **System Name** — display name for DRMS
• **Emergency Hotline** — default: 911
• **Alert Email** — alerts@drms.gov.ph
• **Auto Notify** — automatic beneficiary alerts
• **Max Evacuation Capacity** — system-wide capacity limit`,
    suggestions: ['Emergency hotline', 'Live system stats', 'Notifications'],
  },
  {
    id: 'audit-logs',
    keywords: ['audit log', 'audit trail', 'activity log', 'who did'],
    answer: `**Audit Logs** track system actions:

• User actions (incident created, user added, etc.)
• Timestamp and details for each entry
• Super Admin views in **All Records** and reports
• Helps accountability during disaster response`,
    suggestions: ['All records', 'System reports', 'Backup data'],
  },
  {
    id: 'notifications',
    keywords: ['notification', 'alert', 'emergency alert', 'typhoon warning'],
    answer: `**Emergency Notifications:**

• Types: **emergency**, **warning**, **info**
• Targeted by role or specific email
• Beneficiaries receive typhoon warnings, distribution schedules
• Officers receive low-stock alerts
• Mark as read on **Notifications** page`,
    suggestions: ['Unread notifications', 'Typhoon warning', 'Distribution schedule'],
  },
  {
    id: 'beneficiary-signup',
    keywords: ['beneficiary signup', 'resident register', 'affected resident'],
    answer: `**Beneficiary Registration:**

1. Register at /register selecting **Affected Resident / Beneficiary**
2. Provide name, email, password, phone, address
3. Access beneficiary portal to submit assistance requests
4. Or use demo: resident@drms.com / resident123

Linked to evacuation center once enrolled by officers.`,
    suggestions: ['Submit request', 'Demo credentials', 'Evacuation center'],
  },
  {
    id: 'report-incident',
    keywords: ['report incident', 'create incident', 'new incident', 'log disaster'],
    surfaces: ['disaster-response-manager'],
    answer: `**Report a New Incident:**

1. Go to **Incidents** page
2. Click **Add Incident**
3. Fill: title, category, location, severity, affected population, description
4. Status defaults to **active**
5. Link relief operations and assign teams

Incident appears on dashboard charts immediately.`,
    suggestions: ['Active incidents', 'Assign teams', 'Relief operations'],
  },
  {
    id: 'add-user',
    keywords: ['add user', 'create user', 'new user', 'manage users'],
    surfaces: ['super-admin'],
    answer: `**Add New User** (Super Admin):

1. Go to **Users** page
2. Click **Add User**
3. Enter name, email, password, role, phone, address
4. User can login immediately with those credentials
5. Edit or delete users from the same page`,
    suggestions: ['Role permissions', 'Demo credentials', 'Manage roles'],
  },
  {
    id: 'role-permissions',
    keywords: ['role permission', 'permissions', 'what can each role', 'access control'],
    answer: `**DRMS Role Permissions:**

🔴 **Super Admin** — full system access, users, settings, backup
🟠 **Disaster Response Manager** — incidents, operations, approvals, evacuation, teams (no user admin)
🟡 **Relief Operations Officer** — inventory, distributions, donations, beneficiaries (no incident creation)
🔵 **Beneficiary** — own requests, profile, notifications, schedules (read-only system data)

View matrix on **Roles** page (Super Admin).`,
    suggestions: ['Which portal for me?', 'Demo credentials', 'Register'],
  },
  {
    id: 'pages-count',
    keywords: ['how many pages', 'modules', 'features', '36 pages', '36 modules'],
    answer: `**DRMS has 36+ pages** across 4 role portals:

• **Super Admin:** 8 modules
• **Disaster Response Manager:** 8 modules
• **Relief Operations Officer:** 8 modules
• **Beneficiary:** 8 modules
• Plus: Home, Login, Register, and **Relief AI** with **290+ quick questions** across all surfaces`,
    suggestions: ['What is DRMS?', 'Role portals', 'Relief AI chatbot'],
  },
  {
    id: 'responsive',
    keywords: ['mobile', 'responsive', 'hamburger', 'sidebar mobile', 'phone'],
    answer: `**Responsive Design** in DRMS:

• Hamburger menu collapses sidebar on mobile
• Data tables switch to card layout below md breakpoint
• Safe-area padding for notched phones
• Floating Relief AI button positioned above home indicator
• Touch-friendly buttons with gradient shine effects`,
    suggestions: ['Relief AI chatbot', 'Dashboard overview', 'Quick access'],
  },
  {
    id: 'wrong-password',
    keywords: ['wrong password', 'login fail', 'cannot login', 'invalid credentials'],
    answer: `**Login Troubleshooting:**

• Use demo credentials from Quick Access panel
• Super Admin: admin@drms.com / admin123
• Check email spelling and role selection
• Registered users must use their own password
• Clear browser cache if session issues persist

Ask Relief AI for "demo credentials" anytime!`,
    suggestions: ['Demo credentials', 'Quick access panel', 'Register instead'],
  },
  {
    id: 'which-portal',
    keywords: ['which portal', 'which role should i', 'what role am i'],
    answer: `**Which Portal Should You Use?**

• **System administrator?** → Super Admin
• **Coordinating disaster response?** → Disaster Response Manager
• **Managing relief supplies & distributions?** → Relief Operations Officer
• **Affected resident needing help?** → Beneficiary

Use Quick Access on login to try each role instantly.`,
    suggestions: ['Demo credentials', 'Role permissions', 'Register'],
  },
  {
    id: 'philippines-disasters',
    keywords: ['philippines disaster', 'typhoon philippines', 'ring of fire', 'bagyo'],
    answer: `**Disasters in the Philippines:**

The Philippines faces ~20 typhoons/year, frequent earthquakes (Ring of Fire), floods, and volcanic activity. DRMS helps agencies coordinate:

• Pre-disaster: evacuation planning, stock pre-positioning
• During: incident tracking, team deployment, center management
• Post-disaster: beneficiary registration, relief distribution, recovery monitoring`,
    suggestions: ['NDRRMC', 'Disaster preparedness', 'What is DRMS?'],
  },
  {
    id: 'ndrrmc',
    keywords: ['ndrrmc', 'national disaster', 'drrm', 'disaster risk reduction'],
    answer: `**NDRRMC** (National Disaster Risk Reduction and Management Council) coordinates Philippine disaster response across national and local levels. DRMS supports similar workflows: incident command, resource logistics, evacuation, and beneficiary assistance tracking.`,
    suggestions: ['Disaster workflow', 'Evacuation centers', 'Humanitarian aid'],
  },
  {
    id: 'sign-in',
    keywords: ['sign in', 'how to sign in', 'login steps', 'sign in steps', 'log in'],
    answer: `**How to Sign In to DRMS:**

1. Go to **Login** (/login) or click **Sign In** from the home page
2. Enter your **email** and **password**
3. Click **Sign In** — you'll be redirected to your role dashboard automatically
4. Or use **Quick Access** cards for one-click demo login

**Dashboard paths after login:**
• Super Admin → /super-admin
• Disaster Response Manager → /disaster-response-manager
• Relief Operations Officer → /relief-operations-officer
• Beneficiary → /beneficiary`,
    suggestions: ['Demo credentials', 'Quick access panel', 'Which portal for me?'],
  },
  {
    id: 'admin-journey',
    keywords: ['admin journey', 'super admin step', 'super admin do step'],
    answer: `**Super Admin Step-by-Step Journey:**

1. **Login** as admin@drms.com
2. **Dashboard** — review system KPIs, incident trends, occupancy charts
3. **Users** — add/edit/delete accounts for all roles
4. **Roles** — review permission matrix
5. **Settings** — configure hotline, alerts, capacity limits
6. **Categories** — manage disaster types (Typhoon, Earthquake, etc.)
7. **All Records** — browse unified system data
8. **Reports** — export analytics
9. **Backup** — create/restore JSON backups`,
    suggestions: ['Add new user', 'System settings', 'Live system stats'],
  },
  {
    id: 'manager-journey',
    keywords: ['manager journey', 'response manager step', 'disaster response manager do step'],
    answer: `**Disaster Response Manager Step-by-Step Journey:**

1. **Login** as manager@drms.com
2. **Dashboard** — monitor active incidents, evacuation occupancy, deployed teams
3. **Incidents** — report new disasters, update status (active → contained → resolved)
4. **Operations** — launch and track relief operations linked to incidents
5. **Approve Resources** — review officer requests for blankets, kits, food
6. **Evacuation Centers** — update occupancy, monitor full centers
7. **Assign Teams** — deploy SAR, medical, logistics teams
8. **Track Progress** — monitor operation completion percentages
9. **Reports** — generate operational analytics`,
    suggestions: ['Report incident', 'Active incidents', 'Approve resources'],
  },
  {
    id: 'officer-journey',
    keywords: ['officer journey', 'operations officer step', 'relief operations officer do step', 'officer first steps'],
    answer: `**Relief Operations Officer Step-by-Step Journey:**

1. **Login** as officer@drms.com
2. **Dashboard** — check inventory levels, pending donations, scheduled distributions
3. **Inventory** — add/update relief goods, set min stock levels
4. **Donations** — record incoming donations from Red Cross, NGOs, community
5. **Supply Monitor** — watch for low-stock alerts
6. **Beneficiaries** — register affected residents, set eligibility
7. **Distributions** — schedule and record relief deliveries
8. **Records** — review distribution history
9. **Reports** — export distribution analytics
10. **Request Resources** — submit approval requests to the manager when stock is low`,
    suggestions: ['Low stock items', 'Record distribution', 'Manage beneficiaries'],
  },
  {
    id: 'beneficiary-journey',
    keywords: ['beneficiary journey', 'beneficiary step', 'beneficiary do step', 'beneficiary first steps'],
    answer: `**Beneficiary Step-by-Step Journey:**

1. **Register** or login as resident@drms.com
2. **Dashboard** — view your assistance overview and quick actions
3. **Assistance Requests** — submit Food, Medical, or Shelter requests
4. **Assistance Status** — track pending → approved → in-progress → completed
5. **Evacuation Center** — view your assigned shelter and capacity info
6. **Notifications** — read typhoon warnings and distribution alerts
7. **Schedules** — see upcoming relief distribution dates
8. **Records** — review past assistance received
9. **Profile** — keep phone, address, and household size updated`,
    suggestions: ['Submit request', 'My assistance requests', 'Evacuation center'],
  },
  {
    id: 'dashboard-charts',
    keywords: ['dashboard charts', 'analytics charts', 'analytics and charts', 'charts on dashboard'],
    answer: `**DRMS Dashboard Analytics:**

Each role dashboard includes interactive charts:
• **Super Admin** — incident trends, evacuation occupancy, user activity, distribution volume
• **Disaster Response Manager** — incident severity breakdown, operation progress, center capacity bars
• **Relief Operations Officer** — inventory by category, donation pipeline, distribution status pie charts
• **Beneficiary** — personal request status, upcoming schedules

All charts update from live localStorage data in real time.`,
    suggestions: ['Live system stats', 'My dashboard', 'System reports'],
  },
  {
    id: 'reports-analytics',
    keywords: ['reports analytics', 'reports and analytics', 'operational reports', 'distribution reports', 'export reports'],
    answer: `**DRMS Reports & Analytics:**

• **Super Admin → Reports** — system-wide incident, beneficiary, inventory summaries
• **Disaster Response Manager → Reports** — operational metrics, team deployment, evacuation stats
• **Relief Operations Officer → Reports** — distribution volumes, donation tracking, beneficiary reach
• Export options available on report pages
• **All Records** (Super Admin) provides a unified data browser`,
    suggestions: ['Live system stats', 'System reports', 'Distribution reports'],
  },
  {
    id: 'edit-user',
    keywords: ['edit user', 'update user', 'modify user account'],
    surfaces: ['super-admin'],
    answer: `**Edit User Account** (Super Admin):

1. Go to **Users** page
2. Find the user in the table
3. Click **Edit** on their row
4. Update name, email, role, phone, or address
5. Save — changes apply immediately on next login`,
    suggestions: ['Add new user', 'Delete user', 'Manage roles'],
  },
  {
    id: 'delete-user',
    keywords: ['delete user', 'remove user', 'deactivate user'],
    surfaces: ['super-admin'],
    answer: `**Delete User** (Super Admin):

1. Go to **Users** page
2. Click **Delete** on the user's row
3. Confirm deletion — the account is removed from localStorage
4. Demo accounts can be re-added; registered users must re-register`,
    suggestions: ['Add new user', 'Edit user', 'Manage roles'],
  },
  {
    id: 'add-category',
    keywords: ['add category', 'new disaster category', 'create category'],
    surfaces: ['super-admin'],
    answer: `**Add Disaster Category** (Super Admin):

1. Go to **Categories** page
2. Click **Add Category**
3. Enter name, severity level (low/medium/high/critical), and description
4. Save — category appears when reporting incidents`,
    suggestions: ['Disaster categories', 'Report incident', 'Edit category'],
  },
  {
    id: 'all-records',
    keywords: ['all records', 'unified records', 'view all data'],
    surfaces: ['super-admin'],
    answer: `**All Records Page** (Super Admin):

A unified browser showing every data type in DRMS:
• Incidents, evacuation centers, inventory, donations
• Beneficiaries, distributions, assistance requests
• Relief operations, response teams, notifications
• Audit logs and resource approvals

Useful for system oversight without switching between role portals.`,
    suggestions: ['Live system stats', 'Audit logs', 'System reports'],
  },
  {
    id: 'restore-backup',
    keywords: ['restore backup', 'import backup', 'restore data'],
    surfaces: ['super-admin'],
    answer: `**Restore from Backup** (Super Admin):

1. Go to **Backup** page
2. Click **Restore** or import a JSON backup file
3. Confirm — all current data is **overwritten** with backup contents
4. Page refreshes with restored data

⚠️ Always create a fresh backup before restoring.`,
    suggestions: ['Create backup', 'Data storage', 'All records'],
  },
  {
    id: 'required-fields',
    keywords: ['required fields', 'required information', 'what information is required'],
    answer: `**Registration Required Fields:**

• **Name** — full name
• **Email** — unique login identifier
• **Password** — account security
• **Role** — Super Admin, Manager, Officer, or Beneficiary
• **Phone** — contact number (especially for beneficiaries)
• **Address** — location for relief coordination

All fields are required on the Register page.`,
    suggestions: ['Registration steps', 'Beneficiary signup', 'Password tips'],
  },
  {
    id: 'password-tips',
    keywords: ['password tips', 'strong password', 'makes a strong password'],
    answer: `**Strong Password Tips for DRMS:**

• Use **12+ characters** with uppercase, lowercase, numbers, symbols
• Avoid common words like "password" or "admin123" for production accounts
• Don't reuse passwords from other sites
• Demo passwords (admin123, etc.) are for testing only
• Change passwords if you suspect unauthorized access`,
    suggestions: ['Password security', 'Registration steps', 'Demo credentials'],
  },
  {
    id: 'update-incident',
    keywords: ['update incident', 'change incident status', 'close incident', 'mark incident resolved', 'contained'],
    surfaces: ['disaster-response-manager'],
    answer: `**Update Incident Status** (Disaster Response Manager):

1. Go to **Incidents** page
2. Click **Edit** on the incident
3. Change status: **active** → **contained** → **resolved**
4. Update severity, affected population, or description as situation evolves
5. Save — dashboard charts update immediately`,
    suggestions: ['Active incidents', 'Report incident', 'Assign teams'],
  },
  {
    id: 'reject-resources',
    keywords: ['reject resource', 'reject approval', 'deny resource request'],
    surfaces: ['disaster-response-manager'],
    answer: `**Reject Resource Request** (Disaster Response Manager):

1. Go to **Approve Resources** page
2. Find the pending request
3. Click **Reject** to deny the resource allocation
4. Officer is notified and can revise or resubmit the request

Approve when resources are available and purpose is justified.`,
    suggestions: ['Pending resource approvals', 'Approve resources', 'Inventory levels'],
  },
  {
    id: 'update-occupancy',
    keywords: ['update occupancy', 'update evacuation occupancy', 'occupancy levels'],
    surfaces: ['disaster-response-manager'],
    answer: `**Update Evacuation Center Occupancy:**

1. Go to **Evacuation Centers** page
2. Click **Edit** on a center
3. Update **occupancy** count and **status** (open/full/closed)
4. Save — dashboard capacity charts reflect changes
5. Status auto-shows **full** when occupancy equals capacity`,
    suggestions: ['Evacuation occupancy', 'Full centers', 'Evacuation centers'],
  },
  {
    id: 'assistance-statuses',
    keywords: ['assistance request status', 'request status stages', 'request statuses', 'pending approved in-progress'],
    answer: `**Assistance Request Status Stages:**

• **Pending** — submitted, awaiting review
• **Approved** — request accepted, relief being prepared
• **In-Progress** — actively being fulfilled
• **Completed** — assistance delivered
• **Rejected** — request declined (may resubmit with more details)

Track yours on **Assistance Status** page.`,
    suggestions: ['My assistance requests', 'Submit request', 'Assistance types'],
  },
  {
    id: 'beneficiary-eligibility',
    keywords: ['beneficiary eligibility', 'eligibility status', 'eligible pending'],
    answer: `**Beneficiary Eligibility Status:**

• **Eligible** — verified and approved for relief distributions
• **Pending** — registered but awaiting officer verification
• **Ineligible** — does not meet current criteria

Officers update eligibility on **Manage Beneficiaries** page. Eligibility affects distribution scheduling.`,
    suggestions: ['Manage beneficiaries', 'Submit request', 'My distributions'],
  },
  {
    id: 'household-size',
    keywords: ['household size', 'family size', 'household members'],
    answer: `**Household Size in DRMS:**

The number of people in your household affects relief allocation:
• Larger households may receive more food packs and supplies
• Update on **Profile** page or during registration
• Officers use household size when scheduling distributions
• Default demo beneficiary (Ana Dela Cruz) has household size 4`,
    suggestions: ['Update profile', 'Food assistance', 'Submit request'],
  },
  {
    id: 'donation-statuses',
    keywords: ['donation status', 'donation statuses', 'pending received allocated'],
    answer: `**Donation Status Types:**

• **Pending** — pledged or in transit, not yet received
• **Received** — physically received at warehouse
• **Allocated** — assigned to specific operations or inventory

Officers update status on **Donations** page as donations progress through the pipeline.`,
    suggestions: ['Track donations', 'Pending donations', 'Inventory update'],
  },
  {
    id: 'schedule-distribution',
    keywords: ['schedule distribution', 'record distribution', 'mark distributed'],
    surfaces: ['relief-operations-officer'],
    answer: `**Schedule & Record Distributions** (Officer):

1. Go to **Distributions** page
2. Click **Add Distribution**
3. Select beneficiary, items (rice, water, blankets), quantity, center, date/time
4. Status: **scheduled** until delivered
5. After delivery, update status to **distributed**
6. Beneficiary sees schedule on **Schedules** page`,
    suggestions: ['Scheduled distributions', 'Manage beneficiaries', 'Distribution records'],
  },
  {
    id: 'typhoon-warning-tips',
    keywords: ['typhoon warning', 'during typhoon', 'signal numbers', 'typhoon signal'],
    answer: `**Typhoon Warning — What To Do:**

• Monitor **Notifications** in DRMS for official alerts
• **Signal No. 1-2:** Prepare go-bag, monitor news
• **Signal No. 3+:** Evacuate low-lying areas, go to assigned center
• Stay indoors away from windows during peak winds
• Call emergency hotline (**911** in DRMS) for life-threatening situations
• After typhoon: wait for all-clear before returning home`,
    suggestions: ['Evacuation tips', 'Go-bag checklist', 'Emergency hotline'],
  },
  {
    id: 'go-bag',
    keywords: ['go-bag', 'go bag', 'emergency kit', 'disaster kit', 'pack'],
    answer: `**Disaster Go-Bag Checklist:**

• Water (1 gallon/person/day) & non-perishable food (3 days)
• Flashlight, batteries, phone charger
• First aid kit & prescription medications
• Important documents (IDs, insurance) in waterproof bag
• Cash, whistle, dust masks
• Clothing, blankets, hygiene supplies
• Register in DRMS so officials can reach you with distribution schedules`,
    suggestions: ['Disaster preparedness', 'Evacuation tips', 'First aid basics'],
  },
  {
    id: 'evacuation-tips',
    keywords: ['evacuation tips', 'evacuating to center', 'when to evacuate', 'evacuate shelter'],
    answer: `**Evacuation Tips:**

• Follow official evacuation orders promptly
• Bring go-bag, IDs, medications, phone charger
• Lock your home but don't delay for belongings
• Use routes advised by local officials
• At the center: register with staff, keep phone charged
• Check DRMS **Evacuation Center** page for your assigned shelter info
• Stay until authorities declare all-clear`,
    suggestions: ['Go-bag checklist', 'Typhoon warning', 'Evacuation center'],
  },
  {
    id: 'register-family',
    keywords: ['register family', 'family members register', 'family beneficiaries'],
    answer: `**Registering Family Members:**

Each affected resident should register separately in DRMS:
1. Each person creates their own account at /register
2. Select **Beneficiary** role
3. Use unique email per person
4. Set accurate **household size** on profile
5. Officers can link family members to the same evacuation center

Children and elderly should be included in household size count.`,
    suggestions: ['Beneficiary signup', 'Household size', 'Submit request'],
  },
  {
    id: 'mark-notification-read',
    keywords: ['mark as read', 'mark notification read', 'read notifications'],
    answer: `**Mark Notifications as Read:**

1. Go to **Notifications** page in your portal
2. Click on a notification to view details
3. Click **Mark as Read** or open the notification
4. Unread count updates on your dashboard
5. Emergency alerts remain visible until acknowledged`,
    suggestions: ['Unread notifications', 'Typhoon warning', 'Emergency alerts'],
  },
  {
    id: 'incident-management-feature',
    keywords: ['incident management', 'how does incident management'],
    answer: `**Incident Management in DRMS:**

Disaster Response Managers report and track incidents with:
• Title, category (Typhoon/Earthquake/Flood/Fire), location
• Severity (low → critical) and affected population count
• Status lifecycle: active → contained → resolved
• Linked relief operations and deployed teams
• Visible on all relevant dashboards and reports`,
    suggestions: ['Report incident', 'Active incidents', 'Disaster workflow'],
  },
  {
    id: 'flood-response',
    keywords: ['flood response', 'flood disaster', 'coordinate flood'],
    answer: `**Flood Response Coordination:**

1. Report flood incident with location and affected population
2. Open evacuation centers in flood-prone areas
3. Deploy logistics teams for sandbags and rescue boats
4. Pre-position water and food at high-ground centers
5. Register displaced residents as beneficiaries
6. Schedule distributions at accessible centers
7. DRMS tracks Marikina-style river overflow scenarios in demo data`,
    suggestions: ['Evacuation centers', 'Report incident', 'Relief distribution'],
  },
  {
    id: 'earthquake-response',
    keywords: ['earthquake response', 'earthquake protocol', 'seismic response'],
    answer: `**Earthquake Response Protocol:**

• **During:** Drop, Cover, Hold On — stay indoors until shaking stops
• **After:** Check for injuries, avoid damaged buildings
• Report incident in DRMS with magnitude and affected areas
• Deploy Search & Rescue and Medical Response teams
• Open evacuation centers for displaced residents
• Track aftershocks and update incident severity as needed`,
    suggestions: ['Search and rescue', 'Assign teams', 'Active incidents'],
  },
  {
    id: 'incident-command',
    keywords: ['incident command', 'ics', 'command system'],
    answer: `**Incident Command System (ICS)** is a standardized hierarchy for disaster response:
• **Command** — overall strategy (Disaster Response Manager in DRMS)
• **Operations** — tactical response (relief operations, team deployment)
• **Planning** — resource tracking and progress monitoring
• **Logistics** — supply chain (Relief Operations Officer in DRMS)
• **Finance/Admin** — documentation and reports

DRMS mirrors ICS workflows across its role portals.`,
    suggestions: ['Disaster workflow', 'Manager journey', 'NDRRMC'],
  },
  {
    id: 'red-cross',
    keywords: ['red cross', 'red cross role', 'red cross help'],
    answer: `**Red Cross in Disaster Relief:**

The Red Cross provides emergency aid, medical assistance, blood supply, and shelter support. In DRMS demo data, **Red Cross Philippines** donated 500 boxes of medical supplies. NGOs and Red Cross donations are tracked on the **Donations** page by Relief Operations Officers.`,
    suggestions: ['Track donations', 'Humanitarian aid', 'Medical aid'],
  },
  {
    id: 'session-persist',
    keywords: ['session saved', 'login session', 'session persist', 'stay logged in'],
    answer: `**Login Session in DRMS:**

Your session is stored in localStorage (drms_user key) and **persists after browser refresh**. You'll stay logged in until you click **Logout** or clear browser data. Sessions are browser-specific — not shared across devices.`,
    suggestions: ['Data storage', 'Sign in steps', 'Demo credentials'],
  },
  {
    id: 'reset-data',
    keywords: ['reset system data', 'clear data', 'reset drms'],
    surfaces: ['super-admin'],
    answer: `**Reset DRMS Data:**

Option 1: **Restore** an empty or initial backup via Backup page
Option 2: Clear browser localStorage keys starting with \`drms_\`
Option 3: Re-run the app — \`initializeDataStore()\` seeds defaults if keys are missing

⚠️ Always backup before resetting. Demo data will reload on fresh initialization.`,
    suggestions: ['Backup & restore', 'Data storage', 'Create backup'],
  },
  {
    id: 'developer-credit',
    keywords: ['who built', 'who developed', 'developer', 'raminder', 'jangao', 'who made', 'who created drms', 'architect', 'lead developer', 'crafted by'],
    answer: `**Raminder Jangao** — Lead Developer & System Architect of DRMS.

🆘 **Disaster Response Edition** (© 2026)

From the red-orange disaster theme and 36 role modules to the floating **Relief AI** chatbot with 290+ quick questions — every portal, evacuation workflow, live analytics chart, and humanitarian data layer was designed and built end-to-end by **Raminder Jangao**.

**Stack:** React 18 · TypeScript · Tailwind CSS · Vite · Relief AI · localStorage

**Highlights:** 4 Role Portals · 290+ AI Quick Questions · 36 Modules · Live Disaster Analytics

*"Building resilient systems that save lives when disasters strike."*`,
    suggestions: ['What is DRMS?', 'Relief AI chatbot', '36 modules'],
  },
];
