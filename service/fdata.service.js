const crypto = require("crypto");
const fdataModel = require("../model/fdata.model");
const { isDbConnected } = require("../db/mongodb");
const {
  readJsonFile,
  writeJsonFile,
  ensureSeedData,
} = require("../data/seed");

const VALID_STATUSES = [
  "pending",
  "approved",
  "in_progress",
  "resolved",
  "rejected",
];

const VALID_PRIORITIES = [
  "Low",
  "Medium",
  "High",
  "Urgent (Emergency)",
];

async function insert(formData, actor) {
  try {
    await ensureSeedData();
    const subject = String(formData?.subject || "").trim();
    const category = String(formData?.category || "IT Support").trim();
    const priority = VALID_PRIORITIES.includes(formData?.priority)
      ? formData.priority
      : "Medium";
    const location = String(formData?.location || "").trim();
    const description = String(formData?.description || "").trim();
    const requestedBy = String(
      actor?.fullName || formData?.requestedBy || actor?.UserName || "Requester"
    ).trim();
    const requestedByUserName = String(actor?.UserName || "").trim();

    if (!subject || !location) {
      return {
        error: true,
        statusCode: 400,
        message: "Subject and location are required.",
      };
    }

    if (subject.length < 3 || subject.length > 200) {
      return {
        error: true,
        statusCode: 400,
        message: "Subject must be between 3 and 200 characters.",
      };
    }

    if (isDbConnected()) {
      const created = await fdataModel.create({
        subject,
        category,
        priority,
        location,
        description,
        requestedBy,
        requestedByUserName,
        status: "pending",
        assignedTechnician: "",
        hodRemark: "",
        techMessage: "",
      });
      return {
        message: "Service request created successfully.",
        error: false,
        data: created,
      };
    }

    const items = readJsonFile("requests.json");
    const now = new Date().toISOString();
    const newItem = {
      _id: crypto.randomBytes(12).toString("hex"),
      subject,
      category,
      priority,
      location,
      description,
      requestedBy,
      requestedByUserName,
      assignedTechnician: "",
      hodRemark: "",
      status: "pending",
      techMessage: "",
      createdAt: now,
      updatedAt: now,
    };
    items.unshift(newItem);
    writeJsonFile("requests.json", items);

    return {
      message: "Service request created successfully.",
      error: false,
      data: newItem,
    };
  } catch (err) {
    console.error("insert request error:", err);
    return {
      error: true,
      statusCode: 500,
      message: "Error occurred while creating request.",
    };
  }
}

async function getall(actor) {
  try {
    await ensureSeedData();
    const role = actor?.role || "";
    const userName = String(actor?.UserName || "").trim().toLowerCase();
    const fullName = String(actor?.fullName || "").trim().toLowerCase();

    let data = [];
    if (isDbConnected()) {
      data = await fdataModel.find().sort({ createdAt: -1 }).lean();
    } else {
      data = readJsonFile("requests.json");
    }

    if (role === "Requester") {
      data = data.filter((item) => {
        const ownerUser = String(item.requestedByUserName || "")
          .trim()
          .toLowerCase();
        const ownerName = String(item.requestedBy || "").trim().toLowerCase();
        if (ownerUser) return ownerUser === userName;
        return ownerName === fullName || ownerName === userName;
      });
    }

    return {
      error: false,
      data,
    };
  } catch (err) {
    console.error("getall requests error:", err);
    return {
      error: true,
      data: [],
      message: "Failed to load requests.",
    };
  }
}

async function DELETE(id, actor) {
  try {
    await ensureSeedData();
    const role = actor?.role || "";
    const userName = String(actor?.UserName || "").trim().toLowerCase();
    const fullName = String(actor?.fullName || "").trim().toLowerCase();

    if (role !== "HOD" && role !== "Requester") {
      return {
        error: true,
        statusCode: 403,
        message: "Only HOD or the ticket owner (while pending) can delete requests.",
      };
    }

    if (isDbConnected()) {
      const existing = await fdataModel.findOne({ _id: id });
      if (!existing) {
        return { error: true, statusCode: 404, message: "Request not found." };
      }
      if (role === "Requester") {
        const ownerUser = String(existing.requestedByUserName || "")
          .trim()
          .toLowerCase();
        const ownerName = String(existing.requestedBy || "")
          .trim()
          .toLowerCase();
        const isOwner = ownerUser
          ? ownerUser === userName
          : ownerName === fullName || ownerName === userName;
        if (!isOwner) {
          return {
            error: true,
            statusCode: 403,
            message: "You can only cancel your own service requests.",
          };
        }
        if (existing.status !== "pending") {
          return {
            error: true,
            statusCode: 400,
            message: "Only pending requests can be withdrawn by a requester.",
          };
        }
      }
      await fdataModel.deleteOne({ _id: id });
      return { error: false, message: "Request deleted." };
    }

    const items = readJsonFile("requests.json");
    const existing = items.find((item) => item._id === id);
    if (!existing) {
      return { error: true, statusCode: 404, message: "Request not found." };
    }

    if (role === "Requester") {
      const ownerUser = String(existing.requestedByUserName || "")
        .trim()
        .toLowerCase();
      const ownerName = String(existing.requestedBy || "").trim().toLowerCase();
      const isOwner = ownerUser
        ? ownerUser === userName
        : ownerName === fullName || ownerName === userName;
      if (!isOwner) {
        return {
          error: true,
          statusCode: 403,
          message: "You can only cancel your own service requests.",
        };
      }
      if (existing.status !== "pending") {
        return {
          error: true,
          statusCode: 400,
          message: "Only pending requests can be withdrawn by a requester.",
        };
      }
    }

    const filtered = items.filter((item) => item._id !== id);
    writeJsonFile("requests.json", filtered);
    return { error: false, message: "Request deleted." };
  } catch (err) {
    console.error("delete request error:", err);
    return {
      error: true,
      statusCode: 500,
      message: "Error occurred while deleting request.",
    };
  }
}

async function updateStatus(formData, id, actor) {
  try {
    await ensureSeedData();
    const role = actor?.role || "";

    if (role !== "HOD" && role !== "Technician") {
      return {
        error: true,
        statusCode: 403,
        message: "Only HOD or Technician can update ticket status.",
      };
    }

    // Fetch existing record to enforce workflow rules
    let existing = null;
    let items = null;
    let idx = -1;

    if (isDbConnected()) {
      existing = await fdataModel.findOne({ _id: id });
    } else {
      items = readJsonFile("requests.json");
      idx = items.findIndex((item) => item._id === id);
      existing = idx !== -1 ? items[idx] : null;
    }

    if (!existing) {
      return { error: true, statusCode: 404, message: "Request not found." };
    }

    const nextStatus = formData?.status;
    if (nextStatus !== undefined && !VALID_STATUSES.includes(nextStatus)) {
      return {
        error: true,
        statusCode: 400,
        message: `Invalid status: ${nextStatus}`,
      };
    }

    // Role & workflow transition guards
    if (role === "Technician") {
      if (existing.status === "pending") {
        return {
          error: true,
          statusCode: 400,
          message: "Ticket must be approved by HOD before a technician can act on it.",
        };
      }
      if (existing.status === "rejected") {
        return {
          error: true,
          statusCode: 400,
          message: "Rejected tickets cannot be updated by technicians.",
        };
      }
      if (
        nextStatus !== undefined &&
        !["in_progress", "resolved"].includes(nextStatus)
      ) {
        return {
          error: true,
          statusCode: 403,
          message: "Technicians can only set status to In Progress or Resolved.",
        };
      }
    }

    if (role === "HOD") {
      if (
        nextStatus === "approved" &&
        !String(
          formData?.assignedTechnician ?? existing.assignedTechnician ?? ""
        ).trim()
      ) {
        return {
          error: true,
          statusCode: 400,
          message: "Please assign a technician when approving a request.",
        };
      }
      if (
        nextStatus === "rejected" &&
        existing.status !== "pending"
      ) {
        return {
          error: true,
          statusCode: 400,
          message: "Only pending requests can be rejected.",
        };
      }
    }

    const updateFields = { updatedAt: new Date().toISOString() };

    if (nextStatus !== undefined) {
      updateFields.status = nextStatus;
    }
    if (formData?.techMessage !== undefined && (role === "Technician" || role === "HOD")) {
      updateFields.techMessage = String(formData.techMessage).trim();
    }
    if (formData?.assignedTechnician !== undefined) {
      updateFields.assignedTechnician = String(formData.assignedTechnician).trim();
    }
    if (formData?.hodRemark !== undefined && role === "HOD") {
      updateFields.hodRemark = String(formData.hodRemark).trim();
    }

    if (isDbConnected()) {
      const updated = await fdataModel.findOneAndUpdate(
        { _id: id },
        { $set: updateFields },
        { new: true }
      );
      return {
        error: false,
        message: "Status updated successfully.",
        data: updated,
      };
    }

    items[idx] = { ...items[idx], ...updateFields };
    writeJsonFile("requests.json", items);

    return {
      error: false,
      message: "Status updated successfully.",
      data: items[idx],
    };
  } catch (err) {
    console.error("updateStatus error:", err);
    return {
      error: true,
      statusCode: 500,
      message: "Error occurred while updating status.",
    };
  }
}

module.exports = { insert, getall, DELETE, updateStatus };
