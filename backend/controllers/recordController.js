const Record = require("../models/Record");
const analyzeWeakness = require("../utils/analyzer");

// Add Study Record
exports.addRecord = async (req, res) => {
  try {
    const { userId, subject, topic, result, score, difficulty } = req.body;

    const newRecord = new Record({
      userId,
      subject,
      topic,
      result,
      score,
      difficulty
    });

    await newRecord.save();

    res.json({ message: "Record added successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Weakness Analyzer
exports.getAnalysis = async (req, res) => {
  try {
    const { userId } = req.params;

    const records = await Record.find({ userId });

    const analysis = analyzeWeakness(records);

    res.json(analysis);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// Dashboard Stats
exports.getStats = async (req, res) => {
  try {
    const { userId } = req.params;

    const records = await Record.find({ userId });

    const total = records.length;

    let success = 0;
    let fail = 0;

    const subjectStats = {};

    records.forEach(rec => {
      // Success vs Fail
      if (rec.result === "Success") success++;
      else if (rec.result === "Fail") fail++;

      // Subject-wise count
      subjectStats[rec.subject] = (subjectStats[rec.subject] || 0) + 1;
    });

    res.json({
      totalRecords: total,
      success,
      fail,
      subjectStats
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};