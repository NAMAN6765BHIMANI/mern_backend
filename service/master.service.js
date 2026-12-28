const crypto = require("crypto");
const MasterRecordModel = require("../model/MasterRecord.model");
const { isDbConnected } = require("../db/mongodb");
const {
  readJsonFile,
  writeJsonFile,
  ensureSeedData,
} = require("../data/seed");

async function listByType(masterType) {
  try {
    await ensureSeedData();
    if (isDbConnected()) {
      const data = await MasterRecordModel.find({ masterType }).sort({
        createdAt: -1,
      });
      return { error: false, data };
    }
    const items = readJsonFile("masters.json").filter(
      (item) => item.masterType === masterType
    );
    return { error: false, data: items };
  } catch (err) {
    console.error("master list error:", err);
    return { error: true, data: [], message: "Failed to load records." };
  }
}

async function createRecord(masterType, payload) {
  try {
    await ensureSeedData();
    const clean = {
      masterType: String(masterType).trim(),
      name: String(payload?.name || "").trim(),
      code: String(payload?.code || "").trim(),
      description: String(payload?.description || "").trim(),
      category: String(payload?.category || "").trim(),
      department: String(payload?.department || "").trim(),
      priority: String(payload?.priority || "").trim(),
      sla: String(payload?.sla || "").trim(),
      ext: String(payload?.ext || "").trim(),
      person: String(payload?.person || "").trim(),
      role: String(payload?.role || "").trim(),
      level: String(payload?.level || "Level 1").trim(),
      zone: String(payload?.zone || "").trim(),
      status: String(payload?.status || "Active").trim(),
    };

    if (!clean.name && !clean.person) {
      return { error: true, message: "Name is required." };
    }

    if (isDbConnected()) {
      const created = await MasterRecordModel.create(clean);
      return { error: false, message: "Record created.", data: created };
    }

    const items = readJsonFile("masters.json");
    const record = {
      _id: crypto.randomBytes(12).toString("hex"),
      ...clean,
      createdAt: new Date().toISOString(),
    };
    items.unshift(record);
    writeJsonFile("masters.json", items);
    return { error: false, message: "Record created.", data: record };
  } catch (err) {
    console.error("master create error:", err);
    return { error: true, message: "Failed to create record." };
  }
}

async function updateRecord(id, payload) {
  try {
    await ensureSeedData();
    const allowed = [
      "name",
      "code",
      "description",
      "category",
      "department",
      "priority",
      "sla",
      "ext",
      "person",
      "role",
      "level",
      "zone",
      "status",
    ];
    const updates = {};
    for (const key of allowed) {
      if (payload && payload[key] !== undefined) {
        updates[key] = String(payload[key]).trim();
      }
    }

    if (isDbConnected()) {
      const updated = await MasterRecordModel.findOneAndUpdate(
        { _id: id },
        { $set: updates },
        { new: true }
      );
      if (!updated) return { error: true, message: "Record not found." };
      return { error: false, message: "Record updated.", data: updated };
    }

    const items = readJsonFile("masters.json");
    const idx = items.findIndex((item) => item._id === id);
    if (idx === -1) return { error: true, message: "Record not found." };
    items[idx] = { ...items[idx], ...updates };
    writeJsonFile("masters.json", items);
    return { error: false, message: "Record updated.", data: items[idx] };
  } catch (err) {
    console.error("master update error:", err);
    return { error: true, message: "Failed to update record." };
  }
}

async function deleteRecord(id) {
  try {
    await ensureSeedData();
    if (isDbConnected()) {
      const result = await MasterRecordModel.deleteOne({ _id: id });
      if (result.deletedCount === 0) {
        return { error: true, message: "Record not found." };
      }
      return { error: false, message: "Record deleted." };
    }

    const items = readJsonFile("masters.json");
    const filtered = items.filter((item) => item._id !== id);
    if (filtered.length === items.length) {
      return { error: true, message: "Record not found." };
    }
    writeJsonFile("masters.json", filtered);
    return { error: false, message: "Record deleted." };
  } catch (err) {
    console.error("master delete error:", err);
    return { error: true, message: "Failed to delete record." };
  }
}

module.exports = { listByType, createRecord, updateRecord, deleteRecord };
