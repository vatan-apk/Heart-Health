const mongoose = require("mongoose");

const healthSchema = new mongoose.Schema({
  userId: String,
  date: { type: String, default: () => new Date().toISOString().split("T")[0] },

  // Measurable vitals
  heartRate: Number,          // Resting heart rate (bpm)
  sleep: Number,              // Sleep hours last night

  // Heart attack symptom flags (Yes = true / No = false)
  chestPain: Boolean,         // Chest me dabav, jalan, ya tightness
  painRadiation: Boolean,     // Pain left arm, jaw, neck, ya back tak spread
  shortnessOfBreath: Boolean, // Achanak saans lene me dikkat
  coldSweat: Boolean,         // Thanda pasina bina kisi reason ke
  nausea: Boolean,            // Nausea ya vomiting feel ho raha hai

  // Computed by backend
  risk: Number                // 0-100 risk score based on above fields
});

module.exports = mongoose.model("Health", healthSchema);