const express = require("express");
const { authMiddlwar, requireRole } = require("../Middelware/auth");
const {
  listByType,
  createRecord,
  updateRecord,
  deleteRecord,
} = require("../service/master.service");

const router = express.Router();

router.use(authMiddlwar);

router.get("/:type", async (req, res) => {
  const result = await listByType(req.params.type);
  res.status(result.error ? 500 : 200).json(result);
});

router.post("/:type", requireRole("HOD"), async (req, res) => {
  const result = await createRecord(req.params.type, req.body);
  res.status(result.error ? 400 : 201).json(result);
});

router.patch("/:type/:id", requireRole("HOD"), async (req, res) => {
  const result = await updateRecord(req.params.id, req.body);
  res.status(result.error ? 404 : 200).json(result);
});

router.delete("/:type/:id", requireRole("HOD"), async (req, res) => {
  const result = await deleteRecord(req.params.id);
  res.status(result.error ? 404 : 200).json(result);
});

module.exports = router;
