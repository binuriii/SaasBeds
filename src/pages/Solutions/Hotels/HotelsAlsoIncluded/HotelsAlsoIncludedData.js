// All dashboard names, figures and statuses are illustrative demo data.
// TODO: Update headings and card descriptions with the exact copy from your Hotels document if needed.
export const heading = {
  title: "Also included in every hotel workspace",
  description:
    "Reporting, stock control, staff management, AI guest replies and mobile access built into the same platform.",
};

export const reportsBoard = {
  title: "27 built-in reports",
  description:
    "Daily revenue, occupancy, night audit, housekeeping and tax reports ready to review or export.",
  filters: ["All reports", "By category", "Exportable"],
  categories: [
    { name: "Revenue", tone: "green", count: 7 },
    { name: "Front desk", tone: "pink", count: 6 },
    { name: "Operations", tone: "blue", count: 5 },
    { name: "Finance", tone: "lime", count: 5 },
    { name: "Staff", tone: "white", count: 4 },
  ],
  items: [
    { code: "RV", name: "Daily revenue", category: "Revenue", tone: "green" },
    {
      code: "OC",
      name: "Occupancy & ADR",
      category: "Front desk",
      tone: "pink",
    },
    { code: "NA", name: "Night audit log", category: "Finance", tone: "lime" },
    {
      code: "HK",
      name: "Housekeeping summary",
      category: "Operations",
      tone: "blue",
    },
    {
      code: "TX",
      name: "Folio & tax report",
      category: "Finance",
      tone: "lime",
    },
    { code: "ST", name: "Shift attendance", category: "Staff", tone: "white" },
  ],
};

export const inventory = {
  title: "Inventory & procurement",
  description:
    "Track hotel stock levels, supplier orders and par-level alerts across housekeeping and F&B stores.",
  stores: [
    {
      label: "Housekeeping store",
      detail: "Linens & room amenities",
      inStock: 18,
      parLevel: 20,
      tone: "blue",
    },
    {
      label: "F&B & kitchen stock",
      detail: "Dry & cold storage",
      inStock: 14,
      parLevel: 16,
      tone: "pink",
    },
    {
      label: "Guest consumables",
      detail: "Minibar & welcome kits",
      inStock: 10,
      parLevel: 12,
      tone: "green",
    },
  ],
  tags: ["Low stock alerts: 3", "Open POs: 2"],
};

export const hrm = {
  title: "HRM",
  description:
    "Keep hotel rosters, attendance tracking and monthly payroll connected to daily operations.",
  steps: [
    {
      number: "01",
      label: "Staff & shifts",
      detail: "Department rosters set",
      status: "Active",
      tone: "lime",
    },
    {
      number: "02",
      label: "Attendance",
      detail: "Daily clock-ins tracked",
      status: "Live",
      tone: "pink",
    },
    {
      number: "03",
      label: "Payroll",
      detail: "Monthly payslips ready",
      status: "Synced",
      tone: "green",
    },
  ],
};

export const aiReceptionist = {
  title: "AI Receptionist",
  description:
    "Answer common guest questions and guide direct bookings around the clock without adding desk load.",
  tileValue: "24/7",
  tileLabel: "Instant replies",
  primaryBubble: "Auto answers",
  secondaryBubble: "Direct booking",
  labels: [
    "Instant guest replies",
    "Room & rate guidance",
    "24/7 multilingual support",
  ],
};

export const mobileApp = {
  title: "Mobile app",
  description:
    "Manage room statuses, arrival alerts and quick approvals from anywhere on the property.",
  metrics: [
    { label: "Mobile updates", value: 48 },
    { label: "Live alerts", value: 14 },
  ],
  week: [
    { label: "Mon", primary: 32, secondary: 10 },
    { label: "Tue", primary: 38, secondary: 12 },
    { label: "Wed", primary: 35, secondary: 9 },
    { label: "Thu", primary: 42, secondary: 11 },
    { label: "Fri", primary: 46, secondary: 15 },
    { label: "Sat", primary: 52, secondary: 16 },
    { label: "Sun", primary: 48, secondary: 14 },
  ],
};
