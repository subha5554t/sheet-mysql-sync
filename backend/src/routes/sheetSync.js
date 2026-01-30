const express = require("express");
const router = express.Router();
const { syncFromSheet } = require("../services/syncService");

router.post("/from-sheet", async (req, res) => {
  console.log("BODY:", req.body);

  const { row_id, data } = req.body;

  if (!row_id || !data) {
    return res.status(400).json({ error: "Invalid payload" });
  }

  await syncFromSheet(row_id, data);
  res.json({ status: "ok" });
});


router.get("/data", async (req, res) => {
  try {
    const db = require("../db");
    const [rows] = await db.query("SELECT * FROM sheet_data");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB error" });
  }
});


module.exports = router;
