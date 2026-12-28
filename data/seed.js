const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const LoginModel = require("../model/Login.model");
const fdataModel = require("../model/fdata.model");
const MasterRecordModel = require("../model/MasterRecord.model");
const { isDbConnected } = require("../db/mongodb");

let resolvedDataDir = null;

function getDataDir() {
  if (resolvedDataDir) return resolvedDataDir;

  const preferred =
    process.env.DATA_DIR || path.join(__dirname, "..", "data");
  try {
    if (!fs.existsSync(preferred)) {
      fs.mkdirSync(preferred, { recursive: true });
    }
    const probe = path.join(preferred, ".write-check");
    fs.writeFileSync(probe, "ok", "utf8");
    fs.unlinkSync(probe);
    resolvedDataDir = preferred;
    return resolvedDataDir;
  } catch (_) {
    const fallback = path.join(os.tmpdir(), "service-request-backend-data");
    if (!fs.existsSync(fallback)) {
      fs.mkdirSync(fallback, { recursive: true });
    }
    resolvedDataDir = fallback;
    return resolvedDataDir;
  }
}

function hashPassword(plainPassword) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(plainPassword, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

function readJsonFile(filename) {
  try {
    const filePath = path.join(getDataDir(), filename);
    if (!fs.existsSync(filePath)) return [];
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function writeJsonFile(filename, data) {
  const dir = getDataDir();
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const filePath = path.join(dir, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
}

function buildSeedUsers() {
  const demoPasswordHash = hashPassword("Demo@123");
  const now = new Date();
  const daysAgo = (d) => new Date(now.getTime() - d * 86400000).toISOString();

  return [
    {
      _id: "65f1a0000000000000000001",
      fullName: "Ananya Sharma",
      email: "ananya.sharma@company.com",
      phone: "9876543210",
      department: "Operations",
      role: "Requester",
      UserName: "ananya.sharma",
      Password: demoPasswordHash,
      createdAt: daysAgo(14),
    },
    {
      _id: "65f1a0000000000000000002",
      fullName: "Rohan Patel",
      email: "rohan.patel@company.com",
      phone: "9876543211",
      department: "Administration",
      role: "Requester",
      UserName: "rohan.patel",
      Password: demoPasswordHash,
      createdAt: daysAgo(12),
    },
    {
      _id: "65f1a0000000000000000003",
      fullName: "Vikram Mehta",
      email: "vikram.mehta@company.com",
      phone: "9876543212",
      department: "IT Support",
      role: "HOD",
      UserName: "vikram.mehta",
      Password: demoPasswordHash,
      createdAt: daysAgo(20),
    },
    {
      _id: "65f1a0000000000000000004",
      fullName: "Arjun Verma",
      email: "arjun.verma@company.com",
      phone: "9876543213",
      department: "IT Support",
      role: "Technician",
      UserName: "arjun.verma",
      Password: demoPasswordHash,
      createdAt: daysAgo(18),
    },
    {
      _id: "65f1a0000000000000000005",
      fullName: "Priya Nair",
      email: "priya.nair@company.com",
      phone: "9876543214",
      department: "Maintenance",
      role: "Technician",
      UserName: "priya.nair",
      Password: demoPasswordHash,
      createdAt: daysAgo(16),
    },
  ];
}

function buildSeedMasters() {
  const created = new Date(Date.now() - 10 * 86400000).toISOString();
  const base = {
    name: "",
    code: "",
    description: "",
    category: "",
    department: "",
    priority: "",
    sla: "",
    ext: "",
    person: "",
    role: "",
    level: "Level 1",
    zone: "",
    status: "Active",
    createdAt: created,
  };

  return [
    // Departments
    {
      ...base,
      _id: "65f1b0000000000000000001",
      masterType: "departments",
      name: "IT Support",
      code: "ITS",
      ext: "101",
      description: "Hardware, software, network, and workstation support",
    },
    {
      ...base,
      _id: "65f1b0000000000000000002",
      masterType: "departments",
      name: "Maintenance",
      code: "MNT",
      ext: "102",
      description: "Electrical, HVAC, plumbing, and facility repairs",
    },
    {
      ...base,
      _id: "65f1b0000000000000000003",
      masterType: "departments",
      name: "Housekeeping",
      code: "HSK",
      ext: "103",
      description: "Workspace sanitation, pantry, and meeting room upkeep",
    },
    {
      ...base,
      _id: "65f1b0000000000000000004",
      masterType: "departments",
      name: "Security",
      code: "SEC",
      ext: "104",
      description: "ID badges, CCTV, physical access, and visitor passes",
    },
    {
      ...base,
      _id: "65f1b0000000000000000005",
      masterType: "departments",
      name: "Administration",
      code: "ADM",
      ext: "105",
      description: "Office supplies, logistics, and conference bookings",
    },
    {
      ...base,
      _id: "65f1b0000000000000000006",
      masterType: "departments",
      name: "Operations",
      code: "OPS",
      ext: "106",
      description: "Cross-departmental operational coordination",
    },

    // Statuses
    {
      ...base,
      _id: "65f1b0000000000000000011",
      masterType: "statuses",
      name: "Pending HOD Review",
      code: "PENDING",
      description: "Newly submitted ticket awaiting HOD approval",
    },
    {
      ...base,
      _id: "65f1b0000000000000000012",
      masterType: "statuses",
      name: "Approved & Assigned",
      code: "APPROVED",
      description: "Approved by HOD and assigned to a technician",
    },
    {
      ...base,
      _id: "65f1b0000000000000000013",
      masterType: "statuses",
      name: "In Progress",
      code: "IN_PROGRESS",
      description: "Accepted by technician and actively being worked on",
    },
    {
      ...base,
      _id: "65f1b0000000000000000014",
      masterType: "statuses",
      name: "Resolved",
      code: "RESOLVED",
      description: "Issue resolved with technician closure summary",
    },
    {
      ...base,
      _id: "65f1b0000000000000000015",
      masterType: "statuses",
      name: "Rejected",
      code: "REJECTED",
      description: "Declined by HOD with rejection remark",
    },

    // Service Types
    {
      ...base,
      _id: "65f1b0000000000000000021",
      masterType: "serviceTypes",
      name: "Hardware & Workstation Support",
      code: "HW_SUPPORT",
      description: "Laptops, monitors, docking stations, and peripherals",
    },
    {
      ...base,
      _id: "65f1b0000000000000000022",
      masterType: "serviceTypes",
      name: "Network & Wi-Fi Infrastructure",
      code: "NET_WIFI",
      description: "LAN ports, Wi-Fi access points, VPN, and routers",
    },
    {
      ...base,
      _id: "65f1b0000000000000000023",
      masterType: "serviceTypes",
      name: "HVAC & Electrical Maintenance",
      code: "HVAC_ELEC",
      description: "Air conditioning, lighting, UPS, and power circuits",
    },
    {
      ...base,
      _id: "65f1b0000000000000000024",
      masterType: "serviceTypes",
      name: "Access Control & Security",
      code: "SEC_ACCESS",
      description: "Biometric doors, employee badges, and CCTV requests",
    },

    // Request Types
    {
      ...base,
      _id: "65f1b0000000000000000031",
      masterType: "requestTypes",
      name: "Laptop / Workstation Repair",
      category: "IT Support",
      priority: "High",
      sla: "8 Hours",
    },
    {
      ...base,
      _id: "65f1b0000000000000000032",
      masterType: "requestTypes",
      name: "Wi-Fi / LAN Connectivity Outage",
      category: "IT Support",
      priority: "Urgent (Emergency)",
      sla: "4 Hours",
    },
    {
      ...base,
      _id: "65f1b0000000000000000033",
      masterType: "requestTypes",
      name: "AC / Cooling Unit Malfunction",
      category: "Maintenance",
      priority: "High",
      sla: "12 Hours",
    },
    {
      ...base,
      _id: "65f1b0000000000000000034",
      masterType: "requestTypes",
      name: "Boardroom AV & Projector Setup",
      category: "IT Support",
      priority: "Medium",
      sla: "6 Hours",
    },
    {
      ...base,
      _id: "65f1b0000000000000000035",
      masterType: "requestTypes",
      name: "Lighting & Electrical Fixture Repair",
      category: "Maintenance",
      priority: "Medium",
      sla: "24 Hours",
    },

    // Person Mappings
    {
      ...base,
      _id: "65f1b0000000000000000041",
      masterType: "personMappings",
      name: "Wi-Fi / LAN Connectivity Outage",
      person: "Arjun Verma",
      department: "IT Support",
      level: "Level 1",
      zone: "Block A & B",
    },
    {
      ...base,
      _id: "65f1b0000000000000000042",
      masterType: "personMappings",
      name: "Laptop / Workstation Repair",
      person: "Arjun Verma",
      department: "IT Support",
      level: "Level 1",
      zone: "All Zones",
    },
    {
      ...base,
      _id: "65f1b0000000000000000043",
      masterType: "personMappings",
      name: "AC / Cooling Unit Malfunction",
      person: "Priya Nair",
      department: "Maintenance",
      level: "Level 1",
      zone: "All Floors",
    },
  ];
}

function buildSeedRequests() {
  const now = new Date();
  const hoursAgo = (h) => new Date(now.getTime() - h * 3600000).toISOString();

  return [
    {
      _id: "65f1c0000000000000000001",
      subject: "Boardroom A HDMI projector input not detecting laptops",
      category: "IT Support",
      priority: "High",
      location: "Block B - 3rd Floor, Boardroom A",
      description:
        "The ceiling projector powers on, but the wall HDMI port shows No Signal across three different laptops ahead of tomorrow's quarterly review.",
      requestedBy: "Ananya Sharma",
      requestedByUserName: "ananya.sharma",
      assignedTechnician: "",
      hodRemark: "",
      status: "pending",
      techMessage: "",
      createdAt: hoursAgo(2),
      updatedAt: hoursAgo(2),
    },
    {
      _id: "65f1c0000000000000000002",
      subject: "Intermittent Wi-Fi dropouts in West Wing workstations",
      category: "IT Support",
      priority: "Urgent (Emergency)",
      location: "Block A - 2nd Floor, West Wing",
      description:
        "Multiple team members on the West Wing floor lose Wi-Fi connectivity every 10-15 minutes during video calls.",
      requestedBy: "Ananya Sharma",
      requestedByUserName: "ananya.sharma",
      assignedTechnician: "Arjun Verma (IT Support)",
      hodRemark: "Approved with top priority. Check AP-2W access point logs.",
      status: "approved",
      techMessage: "",
      createdAt: hoursAgo(6),
      updatedAt: hoursAgo(5),
    },
    {
      _id: "65f1c0000000000000000003",
      subject: "HVAC unit water leakage near Server Room corridor",
      category: "Maintenance",
      priority: "High",
      location: "Ground Floor - Server Corridor",
      description:
        "Condensation water is dripping from the ceiling duct right outside the server room door. Needs urgent drain line inspection.",
      requestedBy: "Ananya Sharma",
      requestedByUserName: "ananya.sharma",
      assignedTechnician: "Priya Nair (Maintenance)",
      hodRemark: "Dispatch immediately to prevent floor hazard near server room.",
      status: "in_progress",
      techMessage:
        "Inspecting HVAC condensate tray; flushing blocked drain line now.",
      createdAt: hoursAgo(14),
      updatedAt: hoursAgo(3),
    },
    {
      _id: "65f1c0000000000000000004",
      subject: "New hire workstation setup and VPN configuration",
      category: "IT Support",
      priority: "Medium",
      location: "Block A - 4th Floor, Desk 412",
      description:
        "Configure dual monitors, corporate email profile, and VPN client for new Operations Analyst joining this week.",
      requestedBy: "Ananya Sharma",
      requestedByUserName: "ananya.sharma",
      assignedTechnician: "Arjun Verma (IT Support)",
      hodRemark: "Approved per standard onboarding checklist.",
      status: "resolved",
      techMessage:
        "Dual monitors mounted, corporate profile synced, and VPN tested successfully with requester.",
      createdAt: hoursAgo(48),
      updatedAt: hoursAgo(20),
    },
    {
      _id: "65f1c0000000000000000005",
      subject: "Personal smartphone cracked screen replacement",
      category: "IT Support",
      priority: "Low",
      location: "Block C - 1st Floor, Reception",
      description:
        "Requesting IT bench support to replace the cracked glass on a personal mobile device.",
      requestedBy: "Ananya Sharma",
      requestedByUserName: "ananya.sharma",
      assignedTechnician: "",
      hodRemark:
        "Out of IT support policy scope — maintenance covers company-issued hardware only.",
      status: "rejected",
      techMessage: "",
      createdAt: hoursAgo(72),
      updatedAt: hoursAgo(68),
    },
    {
      _id: "65f1c0000000000000000006",
      subject: "Overhead LED panel flickering in Accounting Cabin",
      category: "Maintenance",
      priority: "Medium",
      location: "Block B - 1st Floor, Cabin 104",
      description:
        "Two ceiling LED panels near the window desk have been flickering continuously since morning.",
      requestedBy: "Rohan Patel",
      requestedByUserName: "rohan.patel",
      assignedTechnician: "",
      hodRemark: "",
      status: "pending",
      techMessage: "",
      createdAt: hoursAgo(4),
      updatedAt: hoursAgo(4),
    },
  ];
}

let seeded = false;

async function ensureSeedData() {
  if (seeded) return;

  try {
    if (isDbConnected()) {
      const [userCount, masterCount, reqCount] = await Promise.all([
        LoginModel.countDocuments(),
        MasterRecordModel.countDocuments(),
        fdataModel.countDocuments(),
      ]);

      if (userCount === 0) {
        const users = buildSeedUsers().map(({ _id, ...u }) => u);
        await LoginModel.insertMany(users);
      }
      if (masterCount === 0) {
        const masters = buildSeedMasters().map(({ _id, ...m }) => m);
        await MasterRecordModel.insertMany(masters);
      }
      if (reqCount === 0) {
        const reqs = buildSeedRequests().map(({ _id, ...r }) => r);
        await fdataModel.insertMany(reqs);
      }
      seeded = true;
      return;
    }

    const users = readJsonFile("users.json");
    if (users.length === 0) {
      writeJsonFile("users.json", buildSeedUsers());
    }

    const masters = readJsonFile("masters.json");
    if (masters.length === 0) {
      writeJsonFile("masters.json", buildSeedMasters());
    }

    const requests = readJsonFile("requests.json");
    if (requests.length === 0) {
      writeJsonFile("requests.json", buildSeedRequests());
    }

    seeded = true;
  } catch (err) {
    console.error("Seed initialization error:", err.message);
  }
}

module.exports = {
  getDataDir,
  readJsonFile,
  writeJsonFile,
  hashPassword,
  ensureSeedData,
  buildSeedUsers,
  buildSeedMasters,
  buildSeedRequests,
};
