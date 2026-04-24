import { useState, useEffect } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Filler,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Filler);

const BOOL_QUESTIONS = [
  { key: "chestPain",         label: "Are you experiencing pressure, burning, or tightness in your chest?" },
 { key: "painRadiation",     label: "Is the pain spreading to your left arm, jaw, neck, or back?" },
{ key: "shortnessOfBreath", label: "Are you experiencing sudden shortness of breath?" },
{ key: "coldSweat",         label: "Are you having cold sweats without any clear reason?" },
{ key: "nausea",            label: "Are you feeling nauseous or experiencing vomiting?" },
];

const defaultForm = {
  heartRate: "",
  sleep: "",
  chestPain: null,
  painRadiation: null,
  shortnessOfBreath: null,
  coldSweat: null,
  nausea: null,
};

export default function Dashboard() {
  const [form, setForm] = useState(defaultForm);
  const [data, setData] = useState([]);
  const [advice, setAdvice] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const token = localStorage.getItem("token");

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/health/mydata", {
      headers: { Authorization: token },
    });
    setData(res.data);
  };

  const handleSubmit = async () => {
    const boolsFilled = BOOL_QUESTIONS.every((q) => form[q.key] !== null);
    if (!form.heartRate || !form.sleep || !boolsFilled) {
      alert("Please answer all the questions before proceeding.");
      return;
    }
    await axios.post("http://localhost:5000/api/health/add", form, {
      headers: { Authorization: token },
    });
    setForm(defaultForm);
    fetchData();
  };

  const deleteData = async (id) => {
    await axios.delete(`http://localhost:5000/api/health/${id}`);
    fetchData();
  };

  const getAdvice = async () => {
const latest = [...data].sort(
  (a, b) => new Date(b.date) - new Date(a.date)
)[0];
    if (!latest) return alert("Please enter some basic information first.");
    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/ai/advice", latest);
      setAdvice(res.data.advice);
    } catch {
      alert("We couldn’t generate advice. Please try again");
    } finally {
      setLoading(false);
    }
  };

const latest = [...data].sort(
  (a, b) => new Date(b.date) - new Date(a.date)
)[0];
  const computeScore = (d) => {
    if (!d) return 0;
    let s = 100;
    if (d.heartRate > 100) s -= 20;
    if (d.sleep < 6) s -= 15;
    if (d.chestPain) s -= 20;
    if (d.painRadiation) s -= 15;
    if (d.shortnessOfBreath) s -= 15;
    if (d.coldSweat) s -= 10;
    if (d.nausea) s -= 5;
    return Math.max(s, 0);
  };

  const score = computeScore(latest);
  const scoreColor = score >= 80 ? "#10b981" : score >= 50 ? "#f59e0b" : "#ef4444";
  const riskColor = (latest?.risk ?? 0) < 40 ? "#10b981" : (latest?.risk ?? 0) < 70 ? "#f59e0b" : "#ef4444";

  const symptomCount = latest
    ? [latest.chestPain, latest.painRadiation, latest.shortnessOfBreath, latest.coldSweat, latest.nausea].filter(Boolean).length
    : 0;

  const chartData = {
    labels: data.map((_, i) => `#${i + 1}`),
    datasets: [{
      label: "Heart Rate",
      data: data.map((d) => d.heartRate),
      borderColor: "#6366f1",
      backgroundColor: "rgba(99,102,241,0.08)",
      tension: 0.4,
      fill: true,
      pointBackgroundColor: "#6366f1",
      pointRadius: 4,
      pointHoverRadius: 6,
    }],
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: false }, tooltip: { mode: "index" } },
    scales: {
      x: { grid: { color: "rgba(255,255,255,0.04)" }, ticks: { color: "#94a3b8", font: { size: 11 } } },
      y: { grid: { color: "rgba(255,255,255,0.04)" }, ticks: { color: "#94a3b8", font: { size: 11 } } },
    },
  };

  const symLabels = {
    chestPain: "Chest Pain",
    painRadiation: "Pain Spread",
    shortnessOfBreath: "Breathlessness",
    coldSweat: "Cold Sweat",
    nausea: "Nausea",
  };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

    .ht-root { min-height: 100vh; background: #080c14; color: #e2e8f0; font-family: 'DM Sans', sans-serif; padding: 0 0 60px; }
    .ht-header { padding: 28px 32px 0; margin-bottom: 28px; }
    .ht-title { font-size: 22px; font-weight: 600; letter-spacing: -0.3px; color: #f1f5f9; display: flex; align-items: center; gap: 10px; }
    .ht-title-dot { width: 8px; height: 8px; background: #6366f1; border-radius: 50%; animation: pulse 2s infinite; }
    @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(1.5)} }
    .ht-subtitle { font-size: 13px; color: #475569; margin-top: 4px; font-family: 'DM Mono', monospace; }

    .ht-tabs { display: flex; gap: 4px; padding: 0 32px; margin-bottom: 24px; border-bottom: 1px solid rgba(255,255,255,0.05); }
    .ht-tab { padding: 8px 16px; font-size: 13px; font-weight: 500; color: #475569; cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -1px; transition: all 0.15s; background: none; border-left: none; border-right: none; border-top: none; }
    .ht-tab:hover { color: #94a3b8; }
    .ht-tab.active { color: #6366f1; border-bottom-color: #6366f1; }

    .ht-content { padding: 0 32px; }
    .ht-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 20px; }
    .ht-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; }

    .ht-card { background: #0f1629; border: 1px solid rgba(255,255,255,0.06); border-radius: 14px; padding: 20px; transition: border-color 0.2s; margin-bottom: 0; }
    .ht-card:hover { border-color: rgba(255,255,255,0.1); }
    .ht-card-label { font-size: 11px; font-weight: 500; letter-spacing: 0.8px; text-transform: uppercase; color: #475569; margin-bottom: 8px; }
    .ht-card-value { font-size: 36px; font-weight: 600; font-family: 'DM Mono', monospace; letter-spacing: -1px; line-height: 1; }
    .ht-card-sub { font-size: 12px; color: #475569; margin-top: 6px; }

    .ht-section-label { font-size: 11px; font-weight: 500; letter-spacing: 0.8px; text-transform: uppercase; color: #334155; margin: 18px 0 12px; }
    .ht-divider { height: 1px; background: rgba(255,255,255,0.04); margin: 16px 0; }

    .ht-input-group { display: flex; flex-direction: column; gap: 10px; margin-bottom: 4px; }
    .ht-input-wrap { position: relative; }
    .ht-input-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-size: 14px; color: #475569; pointer-events: none; }
    .ht-input { width: 100%; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 10px; padding: 12px 14px 12px 38px; color: #e2e8f0; font-size: 14px; font-family: 'DM Sans', sans-serif; outline: none; transition: border-color 0.2s, background 0.2s; box-sizing: border-box; }
    .ht-input::placeholder { color: #334155; }
    .ht-input:focus { border-color: rgba(99,102,241,0.5); background: rgba(99,102,241,0.04); }

    .ht-question-block { margin-bottom: 12px; }
    .ht-question-text { font-size: 13px; color: #94a3b8; margin-bottom: 8px; line-height: 1.5; }
    .ht-yn-row { display: flex; gap: 8px; }
    .ht-yn-btn { flex: 1; padding: 9px; border-radius: 8px; font-size: 13px; font-weight: 500; cursor: pointer; border: 1px solid rgba(255,255,255,0.07); background: rgba(255,255,255,0.02); color: #475569; font-family: 'DM Sans', sans-serif; transition: all 0.15s; }
    .ht-yn-btn:hover { background: rgba(255,255,255,0.05); color: #94a3b8; }
    .ht-yn-btn.yes-active { background: rgba(239,68,68,0.12); border-color: rgba(239,68,68,0.3); color: #f87171; }
    .ht-yn-btn.no-active { background: rgba(16,185,129,0.1); border-color: rgba(16,185,129,0.25); color: #34d399; }

    .ht-btn { padding: 13px 20px; border-radius: 10px; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.15s; border: none; width: 100%; font-family: 'DM Sans', sans-serif; }
    .ht-btn-primary { background: #6366f1; color: #fff; }
    .ht-btn-primary:hover { background: #5254cc; transform: translateY(-1px); }
    .ht-btn-primary:active { transform: translateY(0); }
    .ht-btn-primary:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

    .ht-sym-pill { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 500; margin: 3px; }
    .ht-sym-yes { background: rgba(239,68,68,0.12); color: #f87171; }
    .ht-sym-no  { background: rgba(16,185,129,0.08); color: #34d399; }

    .ht-warning-banner { background: rgba(239,68,68,0.08); border: 1px solid rgba(239,68,68,0.2); border-radius: 10px; padding: 12px 16px; font-size: 13px; color: #f87171; margin-bottom: 20px; }

    .ht-table { width: 100%; border-collapse: collapse; }
    .ht-table th { font-size: 11px; font-weight: 500; letter-spacing: 0.6px; text-transform: uppercase; color: #475569; text-align: left; padding: 8px 12px; border-bottom: 1px solid rgba(255,255,255,0.05); }
    .ht-table td { padding: 10px 12px; font-size: 13px; color: #94a3b8; border-bottom: 1px solid rgba(255,255,255,0.03); font-family: 'DM Mono', monospace; }
    .ht-table tr:last-child td { border-bottom: none; }
    .ht-table tr:hover td { background: rgba(255,255,255,0.02); }
    .ht-delete-btn { background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.15); color: #ef4444; border-radius: 6px; padding: 4px 10px; font-size: 11px; cursor: pointer; font-family: 'DM Sans', sans-serif; font-weight: 500; transition: all 0.15s; }
    .ht-delete-btn:hover { background: rgba(239,68,68,0.2); }

    .ht-advice-box { background: rgba(99,102,241,0.06); border: 1px solid rgba(99,102,241,0.15); border-radius: 10px; padding: 14px 16px; font-size: 14px; color: #a5b4fc; line-height: 1.6; margin-top: 14px; }
    .ht-badge { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 500; }
    .ht-score-ring { width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-direction: column; border: 3px solid; margin-right: 16px; flex-shrink: 0; }
    .ht-stat-row { display: flex; gap: 12px; margin-bottom: 14px; }
    .ht-stat-chip { flex: 1; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); border-radius: 8px; padding: 10px 12px; text-align: center; }
    .ht-stat-chip-label { font-size: 10px; color: #475569; text-transform: uppercase; letter-spacing: 0.5px; }
    .ht-stat-chip-val { font-size: 16px; font-weight: 600; font-family: 'DM Mono', monospace; color: #e2e8f0; margin-top: 2px; }
    .mb20 { margin-bottom: 20px; }
  `;

  return (
    <>
      <style>{css}</style>
      <div className="ht-root">

        <div className="ht-header">
          <div className="ht-title">
            <div className="ht-title-dot" />
            HeartTrack
          </div>
          <div className="ht-subtitle">
            {data.length > 0 ? `${data.length} entries recorded` : "No entries yet"}
          </div>
        </div>

        <div className="ht-tabs">
          {["overview", "log", "ai"].map((t) => (
            <button key={t} className={`ht-tab ${activeTab === t ? "active" : ""}`} onClick={() => setActiveTab(t)}>
              {t === "overview" ? "Overview" : t === "log" ? "History" : "AI Advice"}
            </button>
          ))}
        </div>

        <div className="ht-content">

          {/* ── OVERVIEW ── */}
          {activeTab === "overview" && (
            <>
              {latest && symptomCount >= 2 && (
                <div className="ht-warning-banner">
                  ⚠ {symptomCount} cardiac symptoms detected. Please consult a doctor immediately.
                </div>
              )}

              {latest && (
                <div className="ht-grid-3 mb20">
                  <div className="ht-card">
                    <div className="ht-card-label">Heart Rate</div>
                    <div className="ht-card-value" style={{ color: latest.heartRate > 100 ? "#ef4444" : "#6366f1" }}>
                      {latest.heartRate}
                    </div>
                    <div className="ht-card-sub">bpm — resting</div>
                  </div>
                  <div className="ht-card">
                    <div className="ht-card-label">Sleep</div>
                    <div className="ht-card-value" style={{ color: latest.sleep < 6 ? "#f59e0b" : "#06b6d4" }}>
                      {latest.sleep}<span style={{ fontSize: 16, color: "#475569" }}>h</span>
                    </div>
                    <div className="ht-card-sub">last night</div>
                  </div>
                  <div className="ht-card">
                    <div className="ht-card-label">Symptoms</div>
                    <div className="ht-card-value" style={{ color: symptomCount >= 2 ? "#ef4444" : symptomCount === 1 ? "#f59e0b" : "#10b981" }}>
                      {symptomCount}<span style={{ fontSize: 16, color: "#475569" }}>/5</span>
                    </div>
                    <div className="ht-card-sub">cardiac flags</div>
                  </div>
                </div>
              )}

              {latest && (
                <div className="ht-grid-2">
                  <div className="ht-card" style={{ display: "flex", alignItems: "center" }}>
                    <div className="ht-score-ring" style={{ borderColor: scoreColor, color: scoreColor }}>
                      <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 20, fontWeight: 600 }}>{score}</span>
                      <span style={{ fontSize: 10, color: "#475569" }}>/ 100</span>
                    </div>
                    <div>
                      <div className="ht-card-label">Health Score</div>
                      <div style={{ fontSize: 14, color: "#94a3b8" }}>
                        {score >= 80 ? "Excellent condition" : score >= 50 ? "Monitor closely" : "Needs immediate attention"}
                      </div>
                    </div>
                  </div>
                  <div className="ht-card">
                    <div className="ht-card-label">Risk Index</div>
                    <div className="ht-card-value" style={{ color: riskColor }}>
                      {latest.risk ?? "—"}<span style={{ fontSize: 16, color: "#475569" }}>%</span>
                    </div>
                    <span className="ht-badge" style={{
                      background: (latest.risk ?? 0) < 40 ? "rgba(16,185,129,0.1)" : (latest.risk ?? 0) < 70 ? "rgba(245,158,11,0.1)" : "rgba(239,68,68,0.1)",
                      color: riskColor, display: "inline-block", marginTop: 6,
                    }}>
                      {(latest.risk ?? 0) < 40 ? "Low Risk" : (latest.risk ?? 0) < 70 ? "Moderate" : "High Risk"}
                    </span>
                  </div>
                </div>
              )}

              {latest && (
                <div className="ht-card mb20" style={{ marginTop: 20 }}>
                  <div className="ht-card-label" style={{ marginBottom: 10 }}>Symptom Snapshot</div>
                  {Object.entries(symLabels).map(([key, label]) => (
                    <span key={key} className={`ht-sym-pill ${latest[key] ? "ht-sym-yes" : "ht-sym-no"}`}>
                      {latest[key] ? "✕" : "✓"} {label}
                    </span>
                  ))}
                </div>
              )}

              <div className="ht-card mb20" style={{ marginTop: latest ? 20 : 0 }}>
                <div className="ht-card-label" style={{ marginBottom: 16 }}>Heart Rate Trend</div>
                {data.length > 0 ? (
                  <Line data={chartData} options={chartOptions} />
                ) : (
                  <div style={{ height: 100, display: "flex", alignItems: "center", justifyContent: "center", color: "#334155", fontSize: 13 }}>
                    No data yet
                  </div>
                )}
              </div>

              {/* ── FORM ── */}
              <div className="ht-card">
                <div className="ht-card-label" style={{ marginBottom: 14 }}>Log New Entry</div>

                <div className="ht-section-label">Vitals</div>
                <div className="ht-input-group">
                  <div className="ht-input-wrap">
                    <span className="ht-input-icon">♡</span>
                    <input className="ht-input" placeholder="Resting heart rate (bpm)" type="number"
                      value={form.heartRate} onChange={(e) => setForm({ ...form, heartRate: e.target.value })} />
                  </div>
                  <div className="ht-input-wrap">
                    <span className="ht-input-icon">◑</span>
                    <input className="ht-input" placeholder="Sleep hours last night" type="number"
                      value={form.sleep} onChange={(e) => setForm({ ...form, sleep: e.target.value })} />
                  </div>
                </div>

                <div className="ht-divider" />
                <div className="ht-section-label">Cardiac Symptoms</div>

                {BOOL_QUESTIONS.map((q) => (
                  <div className="ht-question-block" key={q.key}>
                    <div className="ht-question-text">{q.label}</div>
                    <div className="ht-yn-row">
                      <button className={`ht-yn-btn ${form[q.key] === true ? "yes-active" : ""}`}
                        onClick={() => setForm({ ...form, [q.key]: true })}>
                        Haan (Yes)
                      </button>
                      <button className={`ht-yn-btn ${form[q.key] === false ? "no-active" : ""}`}
                        onClick={() => setForm({ ...form, [q.key]: false })}>
                        Nahi (No)
                      </button>
                    </div>
                  </div>
                ))}

                <button className="ht-btn ht-btn-primary" onClick={handleSubmit} style={{ marginTop: 8 }}>
                  Save Entry
                </button>
              </div>
            </>
          )}

          {/* ── HISTORY ── */}
          {activeTab === "log" && (
            <div className="ht-card">
              <div className="ht-card-label" style={{ marginBottom: 12 }}>All Entries</div>
              {data.length === 0 ? (
                <div style={{ color: "#334155", fontSize: 13, padding: "20px 0", textAlign: "center" }}>No entries logged yet</div>
              ) : (
                <div style={{ overflowX: "auto" }}>
                  <table className="ht-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>HR</th>
                        <th>Sleep</th>
                        <th>Chest</th>
                        <th>Spread</th>
                        <th>Breath</th>
                        <th>Sweat</th>
                        <th>Nausea</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.map((d, i) => (
                        <tr key={d._id}>
                          <td style={{ color: "#334155" }}>{i + 1}</td>
                          <td>{d.heartRate ?? "—"} bpm</td>
                          <td>{d.sleep ?? "—"}h</td>
                          {["chestPain", "painRadiation", "shortnessOfBreath", "coldSweat", "nausea"].map((k) => (
                            <td key={k}>
                              <span className={`ht-sym-pill ${d[k] ? "ht-sym-yes" : "ht-sym-no"}`}>
                                {d[k] ? "Yes" : "No"}
                              </span>
                            </td>
                          ))}
                          {/* <td>
                            <button className="ht-delete-btn" onClick={() => deleteData(d._id)}>Delete</button>
                          </td> */}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ── AI ── */}
          {activeTab === "ai" && (
            <div className="ht-card">
              <div className="ht-card-label" style={{ marginBottom: 4 }}>AI Health Advisor</div>
              <p style={{ fontSize: 13, color: "#475569", marginBottom: 16 }}>
                Personalized health advice will be provided based on your latest readings.
              </p>

              {latest ? (
                <>
                  <div className="ht-stat-row">
                    <div className="ht-stat-chip">
                      <div className="ht-stat-chip-label">HR</div>
                      <div className="ht-stat-chip-val">{latest.heartRate ?? "—"}</div>
                    </div>
                    <div className="ht-stat-chip">
                      <div className="ht-stat-chip-label">Sleep</div>
                      <div className="ht-stat-chip-val">{latest.sleep ?? "—"}h</div>
                    </div>
                    <div className="ht-stat-chip">
                      <div className="ht-stat-chip-label">Symptoms</div>
                      <div className="ht-stat-chip-val" style={{ color: symptomCount >= 2 ? "#f87171" : "#34d399" }}>
                        {symptomCount}/5
                      </div>
                    </div>
                  </div>
                  <div style={{ marginBottom: 16 }}>
                    {Object.entries(symLabels).map(([key, label]) => (
                      <span key={key} className={`ht-sym-pill ${latest[key] ? "ht-sym-yes" : "ht-sym-no"}`}>
                        {latest[key] ? "✕" : "✓"} {label}
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <div style={{ color: "#334155", fontSize: 13, marginBottom: 16 }}>Log the data</div>
              )}

              <button className="ht-btn ht-btn-primary" onClick={getAdvice} disabled={loading} style={{ opacity: loading ? 0.7 : 1 }}>
                {loading ? "Analyzing..." : "Get AI Advice"}
              </button>

              {advice && <div className="ht-advice-box">{advice}</div>}
            </div>
          )}

        </div>
      </div>
    </>
  );
}
