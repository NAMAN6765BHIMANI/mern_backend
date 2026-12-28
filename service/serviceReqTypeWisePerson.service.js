const crypto = require("crypto");
const LoginModel = require("../model/Login.model");
const ServiceRequestTypeWisePersonModel = require("../model/ServiceRequestTypeWisePerson.model");
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../Middelware/auth");
const { isDbConnected } = require("../db/mongodb");
const {
  readJsonFile,
  writeJsonFile,
  hashPassword,
  ensureSeedData,
} = require("../data/seed");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const USERNAME_REGEX = /^[a-zA-Z0-9._-]{3,40}$/;

function verifyPassword(plainPassword, storedPassword) {
  if (!storedPassword) return false;
  if (storedPassword.startsWith("scrypt:")) {
    const parts = storedPassword.split(":");
    if (parts.length !== 3) return false;
    const [, salt, storedHex] = parts;
    const derived = crypto.scryptSync(plainPassword, salt, 64);
    const storedBuf = Buffer.from(storedHex, "hex");
    if (derived.length !== storedBuf.length) return false;
    return crypto.timingSafeEqual(derived, storedBuf);
  }
  return storedPassword === plainPassword;
}

function sanitizeUser(u) {
  return {
    _id: u._id || u.UserName,
    fullName: u.fullName || u.UserName,
    email: u.email || "",
    phone: u.phone || "",
    department: u.department || "IT Support",
    role: u.role || "Requester",
    userName: u.UserName,
    createdAt: u.createdAt || null,
  };
}

async function getUsers(roleFilter = "") {
  try {
    await ensureSeedData();
    const normalizedRole = String(roleFilter || "").trim();
    if (isDbConnected()) {
      const query = normalizedRole ? { role: normalizedRole } : {};
      const rows = await LoginModel.find(query)
        .select("-Password")
        .sort({ createdAt: -1 });
      return {
        error: false,
        data: rows.map(sanitizeUser),
      };
    }

    const localUsers = readJsonFile("users.json");
    const filtered = normalizedRole
      ? localUsers.filter(
          (u) => (u.role || "").toLowerCase() === normalizedRole.toLowerCase()
        )
      : localUsers;
    return {
      error: false,
      data: filtered.map(sanitizeUser),
    };
  } catch (err) {
    console.error("getUsers error:", err);
    return { error: true, data: [], message: "Failed to load users." };
  }
}

async function getall() {
  try {
    const data = await ServiceRequestTypeWisePersonModel.find();
    return { error: false, data };
  } catch (err) {
    console.log(err);
    return { error: true, data: [] };
  }
}

async function getbyId(id) {
  try {
    const data = await ServiceRequestTypeWisePersonModel.findOne({
      ServiceRequestTypeWisePersonID: id,
    });
    return { error: false, data, message: "data retrieved" };
  } catch (err) {
    return { error: true, message: "some error occurred" };
  }
}

async function insert(formData) {
  try {
    const {
      ServiceRequestTypeWisePersonID,
      ServiceRequestTypeID,
      StaffID,
      FromDate,
      ToDate,
      Description,
      UserID,
      Created,
      Modified,
    } = formData;

    await ServiceRequestTypeWisePersonModel.create({
      ServiceRequestTypeWisePersonID,
      ServiceRequestTypeID,
      StaffID,
      FromDate,
      ToDate,
      Description,
      UserID,
      Created,
      Modified,
    });
    return { message: "inserted success!", error: false };
  } catch (err) {
    console.log(err);
    return { error: true, message: "error occurred" };
  }
}

async function update(formData, id) {
  try {
    await ServiceRequestTypeWisePersonModel.findOneAndUpdate(
      { ServiceRequestTypeWisePersonID: id },
      formData
    );
    return { error: false, message: "data updated" };
  } catch (err) {
    console.log(err);
    return { error: true, err };
  }
}

async function register(formData) {
  try {
    await ensureSeedData();
    const fullName = String(formData?.fullName || "").trim();
    const email = String(formData?.email || "").trim().toLowerCase();
    const phone = String(formData?.phone || "").trim();
    const department = String(formData?.department || "IT Support").trim();
    const role = String(formData?.role || "Requester").trim();
    const userName = String(formData?.userName || "").trim();
    const Password = String(formData?.Password || "");

    if (!fullName || !email || !userName || !Password) {
      return {
        error: true,
        message: "Full name, email, User ID, and password are required.",
      };
    }

    if (fullName.length < 2) {
      return {
        error: true,
        message: "Please enter your full name (at least 2 characters).",
      };
    }

    if (!EMAIL_REGEX.test(email)) {
      return {
        error: true,
        message: "Please enter a valid email address.",
      };
    }

    if (!USERNAME_REGEX.test(userName)) {
      return {
        error: true,
        message:
          "User ID must be 3–40 characters and contain only letters, numbers, dots, underscores, or hyphens.",
      };
    }

    if (Password.length < 6) {
      return {
        error: true,
        message: "Password must be at least 6 characters long.",
      };
    }

    const allowedRoles = ["Requester", "HOD", "Technician"];
    if (!allowedRoles.includes(role)) {
      return {
        error: true,
        message: "Please select a valid account role.",
      };
    }

    const passwordHash = hashPassword(Password);

    if (isDbConnected()) {
      const escapedUser = userName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const existingUser = await LoginModel.findOne({
        UserName: { $regex: `^${escapedUser}$`, $options: "i" },
      });
      if (existingUser) {
        return {
          error: true,
          message: `User ID "${userName}" is already registered. Please choose another.`,
        };
      }

      const existingEmail = await LoginModel.findOne({ email });
      if (existingEmail) {
        return {
          error: true,
          message: `An account with email "${email}" already exists.`,
        };
      }

      const created = await LoginModel.create({
        fullName,
        email,
        phone,
        department,
        role,
        UserName: userName,
        Password: passwordHash,
      });

      const token = jwt.sign(
        {
          id: created._id,
          UserName: created.UserName,
          role: created.role,
          fullName: created.fullName,
        },
        JWT_SECRET,
        { expiresIn: "24h" }
      );

      return {
        error: false,
        message: "Account registered successfully!",
        data: token,
        userName: created.UserName,
        role: created.role,
        fullName: created.fullName,
        department: created.department,
        email: created.email,
      };
    }

    const localUsers = readJsonFile("users.json");
    if (
      localUsers.some(
        (u) => (u.UserName || "").toLowerCase() === userName.toLowerCase()
      )
    ) {
      return {
        error: true,
        message: `User ID "${userName}" is already registered. Please choose another.`,
      };
    }

    if (localUsers.some((u) => (u.email || "").toLowerCase() === email)) {
      return {
        error: true,
        message: `An account with email "${email}" already exists.`,
      };
    }

    const newUser = {
      _id: crypto.randomBytes(12).toString("hex"),
      fullName,
      email,
      phone,
      department,
      role,
      UserName: userName,
      Password: passwordHash,
      createdAt: new Date().toISOString(),
    };
    localUsers.push(newUser);
    writeJsonFile("users.json", localUsers);

    const token = jwt.sign(
      {
        id: newUser._id,
        UserName: newUser.UserName,
        role: newUser.role,
        fullName: newUser.fullName,
      },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    return {
      error: false,
      message: "Account registered successfully!",
      data: token,
      userName: newUser.UserName,
      role: newUser.role,
      fullName: newUser.fullName,
      department: newUser.department,
      email: newUser.email,
    };
  } catch (err) {
    console.error("register error:", err);
    if (err && err.code === 11000) {
      return {
        error: true,
        message: "This User ID or email is already registered.",
      };
    }
    return {
      error: true,
      message: "Registration failed. Please try again.",
    };
  }
}

async function login(formData) {
  await ensureSeedData();
  const identifier =
    formData && formData.userName ? String(formData.userName).trim() : "";
  const Password =
    formData && formData.Password ? String(formData.Password) : "";
  const requestedRole =
    formData && formData.role ? String(formData.role).trim() : "";

  if (!identifier || !Password) {
    return {
      error: true,
      message: "Please enter both User ID / Email and Password.",
    };
  }

  // 1. Check MongoDB if connected
  if (isDbConnected()) {
    try {
      const escaped = identifier.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const data = await LoginModel.findOne({
        $or: [
          { UserName: { $regex: `^${escaped}$`, $options: "i" } },
          { email: identifier.toLowerCase() },
        ],
      });

      if (data && verifyPassword(Password, data.Password)) {
        if (requestedRole && data.role && data.role !== requestedRole) {
          return {
            error: true,
            message: `This account is registered under the ${data.role} role.`,
          };
        }
        const activeRole = data.role || requestedRole || "Requester";
        const token = jwt.sign(
          {
            id: data._id,
            UserName: data.UserName,
            role: activeRole,
            fullName: data.fullName || data.UserName,
          },
          JWT_SECRET,
          { expiresIn: "24h" }
        );
        return {
          data: token,
          userName: data.UserName,
          role: activeRole,
          fullName: data.fullName || data.UserName,
          department: data.department || "General",
          email: data.email || "",
          error: false,
        };
      }
      return { error: true, message: "Invalid User ID / Email or Password." };
    } catch (err) {
      console.error("login db error:", err);
      return { error: true, message: "Unable to sign in. Please try again." };
    }
  }

  // 2. Check locally stored users
  const localUsers = readJsonFile("users.json");
  const lowerId = identifier.toLowerCase();
  const matched = localUsers.find(
    (u) =>
      ((u.UserName || "").toLowerCase() === lowerId ||
        (u.email || "").toLowerCase() === lowerId) &&
      verifyPassword(Password, u.Password)
  );

  if (matched) {
    if (requestedRole && matched.role && matched.role !== requestedRole) {
      return {
        error: true,
        message: `This account is registered under the ${matched.role} role.`,
      };
    }
    const activeRole = matched.role || requestedRole || "Requester";
    const token = jwt.sign(
      {
        id: matched._id || matched.UserName,
        UserName: matched.UserName,
        role: activeRole,
        fullName: matched.fullName || matched.UserName,
      },
      JWT_SECRET,
      { expiresIn: "24h" }
    );
    return {
      data: token,
      userName: matched.UserName,
      role: activeRole,
      fullName: matched.fullName || matched.UserName,
      department: matched.department || "General",
      email: matched.email || "",
      error: false,
    };
  }

  return {
    error: true,
    message: "Invalid User ID / Email or Password.",
  };
}

async function deletebyid(id) {
  try {
    await ServiceRequestTypeWisePersonModel.deleteOne({
      ServiceRequestTypeWisePersonID: id,
    });
    return { message: "delete success!" };
  } catch (err) {
    console.log(err);
    return { error: true, message: "err occurred" };
  }
}

module.exports = {
  getall,
  getbyId,
  insert,
  update,
  deletebyid,
  login,
  register,
  getUsers,
};
