const express = require("express");
const router = express.Router();

router.post("/advice", async (req, res) => {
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

    let advice = [];
    let riskLevel = "Low";

    const hr = Number(heartRate);
    const sl = Number(sleep);

    // 🔥 HEART RATE (FIXED LOGIC)
    if (hr >= 120) {
      advice.push("🚨 Your heart rate is dangerously high. Seek immediate medical attention.");
      riskLevel = "High";
    } else if (hr >= 100) {
      advice.push("⚠️ Your heart rate is elevated. Monitor closely.");
      riskLevel = "Moderate";
    } else {
      advice.push("✅ Your heart rate is within a healthy range.");
    }

    // 😴 SLEEP (FIXED LOGIC)
    if (sl <= 4) {
      advice.push("🚨 Extremely low sleep detected. This significantly increases health risk.");
      riskLevel = "High";
    } else if (sl < 6) {
      advice.push("😴 You are not getting enough sleep.");
      riskLevel = "Moderate";
    } else {
      advice.push("✅ Your sleep duration looks adequate.");
    }

    // ❤️ SYMPTOMS
    const symptomCount = [
      chestPain,
      painRadiation,
      shortnessOfBreath,
      coldSweat,
      nausea
    ].filter(Boolean).length;

    if (chestPain) {
      advice.push("🚨 Chest discomfort detected. This is a serious warning sign.");
      riskLevel = "High";
    }

    if (painRadiation) {
      advice.push("⚠️ Pain spreading to arm/jaw/back may indicate a cardiac issue.");
      riskLevel = "High";
    }

    if (shortnessOfBreath) {
      advice.push("⚠️ Breathing difficulty detected.");
    }

    if (coldSweat) {
      advice.push("⚠️ Cold sweats can be associated with cardiac stress.");
    }

    if (nausea) {
      advice.push("⚠️ Nausea may accompany serious conditions.");
    }

    // 🚨 MULTI-SYMPTOM ALERT
    if (symptomCount >= 2) {
      advice.push("🚑 Multiple cardiac symptoms detected. Seek immediate medical attention.");
      riskLevel = "High";
    }

    // 🧠 FINAL SUMMARY
    if (riskLevel === "Low") {
      advice.push("💚 Overall, your health indicators look stable.");
    } else if (riskLevel === "Moderate") {
      advice.push("⚠️ Some risk factors detected. Improve lifestyle and monitor health.");
    } else {
      advice.push("🚨 High risk detected. Consult a doctor immediately.");
    }

    res.json({ riskLevel, advice });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;