const express = require("express");
const router = express.Router();
const { addRecord, getAnalysis, getStats } = require("../controllers/recordController");

router.post("/add", addRecord);
router.get("/analysis/:userId", getAnalysis);
router.get("/stats/:userId", getStats);   

module.exports = router;