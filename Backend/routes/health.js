const express = require("express");
const router = express.Router();
const Health = require("../models/Health");
const authMiddleware = require("../middleware/authMiddleware");

// ✅ Add Health Data
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const {
      heartRate,
      sleep,
      chestPain,
      painRadiation,
      shortnessOfBreath,
      coldSweat,
      nausea
    } = req.body;

    // 🔍 Debug (optional)
    console.log("RECEIVED:", req.body);

    // ✅ Risk calculation
    let risk = 0;

    if (heartRate > 100) risk += 20;
    if (sleep < 6) risk += 15;

    if (chestPain) risk += 20;
    if (painRadiation) risk += 15;
    if (shortnessOfBreath) risk += 15;
    if (coldSweat) risk += 10;
    if (nausea) risk += 5;

    // ✅ Create new entry
    const newData = new Health({
      userId: req.user,
      date: new Date(),

      heartRate: Number(heartRate),
      sleep: Number(sleep),

      chestPain: chestPain === true,
      painRadiation: painRadiation === true,
      shortnessOfBreath: shortnessOfBreath === true,
      coldSweat: coldSweat === true,
      nausea: nausea === true,

      risk
    });

    await newData.save();

    res.json({
      msg: "Data saved successfully",
      risk,
      data: newData
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get User Data
router.get("/mydata", authMiddleware, async (req, res) => {
  try {
    const data = await Health.find({ userId: req.user }).sort({ date: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete Entry (optional but useful)
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await Health.findByIdAndDelete(req.params.id);
    res.json({ msg: "Entry deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;