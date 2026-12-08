import { useEffect, useState, useRef, useCallback } from "react";
import "./App.css";

const DEFAULT_API_URL = "http://127.0.0.1:8000";

// ======================================================================
// CRISP INLINE SVG ICON LIBRARY (ENTERPRISE SOC SUITE)
// ======================================================================

function ShieldCheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function RadarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a10 10 0 0 1 10 10" />
      <path d="m12 12 5-5" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

function TableIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      <path d="M3 15h18" />
      <path d="M9 9v12" />
    </svg>
  );
}

function AlertTriangleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function ChartBarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <line x1="12" y1="20" x2="12" y2="10" />
      <line x1="18" y1="20" x2="18" y2="4" />
      <line x1="6" y1="20" x2="6" y2="16" />
    </svg>
  );
}

function SlidersIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <line x1="4" y1="21" x2="4" y2="14" />
      <line x1="4" y1="10" x2="4" y2="3" />
      <line x1="12" y1="21" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12" y2="3" />
      <line x1="20" y1="21" x2="20" y2="16" />
      <line x1="20" y1="12" x2="20" y2="3" />
      <line x1="1" y1="14" x2="7" y2="14" />
      <line x1="9" y1="8" x2="15" y2="8" />
      <line x1="17" y1="16" x2="23" y2="16" />
    </svg>
  );
}

function BookOpenIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

function UploadCloudIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      <polyline points="16 16 12 12 8 16" />
      <line x1="12" y1="12" x2="12" y2="21" />
    </svg>
  );
}

function FileTextIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

function ActivityIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function ZapIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

function CrosshairIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="22" y1="12" x2="18" y2="12" />
      <line x1="6" y1="12" x2="2" y2="12" />
      <line x1="12" y1="6" x2="12" y2="2" />
      <line x1="12" y1="22" x2="12" y2="18" />
    </svg>
  );
}

function KeyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m21 2-2 2m-1.5 1.5L14 9a5 5 0 1 0 3 3l3.5-3.5a1 1 0 0 0 0-1.42l-.58-.58" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function ConfidenceRing({ percentage, isAttack }) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percentage));
  const offset = circumference - (clamped / 100) * circumference;
  const strokeColor = isAttack ? "#EF4444" : "#10B981";

  return (
    <svg width="68" height="68" viewBox="0 0 68 68" aria-label={`Confidence ${clamped.toFixed(1)}%`}>
      <circle cx="34" cy="34" r={radius} fill="none" stroke="#E2E8F0" strokeWidth="6" />
      <circle
        cx="34"
        cy="34"
        r={radius}
        fill="none"
        stroke={strokeColor}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform="rotate(-90 34 34)"
        style={{ transition: "stroke-dashoffset 0.5s ease" }}
      />
      <text
        x="34"
        y="38"
        textAnchor="middle"
        fontSize="14"
        fontWeight="800"
        fill="#263653"
        fontFamily="Space Grotesk, Inter, sans-serif"
      >
        {Math.round(clamped)}%
      </text>
    </svg>
  );
}

// ======================================================================
// STATIC DATA CONFIGURATIONS (AUTHENTIC MODEL & EVALUATION DATA)
// ======================================================================

const CLASSES = [
  {
    name: "BENIGN",
    icon: <CheckCircleIcon />,
    label: "Normal Traffic",
    description: "Authorized baseline network communication",
    type: "benign",
    color: "#059669",
    severity: "Safe",
    severityClass: "safe",
  },
  {
    name: "BruteForce",
    icon: <KeyIcon />,
    label: "Patator Auth Attack",
    description: "Credential brute-forcing (FTP / SSH Patator)",
    type: "bruteforce",
    color: "#EA580C",
    severity: "Medium",
    severityClass: "medium",
  },
  {
    name: "DoS",
    icon: <ZapIcon />,
    label: "Denial of Service",
    description: "Volumetric disruption (Hulk, GoldenEye, DDoS)",
    type: "dos",
    color: "#DC2626",
    severity: "Critical",
    severityClass: "critical",
  },
  {
    name: "Probe",
    icon: <CrosshairIcon />,
    label: "PortScan / Recon",
    description: "Reconnaissance & port accessibility probing",
    type: "probe",
    color: "#D97706",
    severity: "Medium",
    severityClass: "medium",
  },
  {
    name: "WebAttack",
    icon: <GlobeIcon />,
    label: "Web Vulnerability",
    description: "Web exploits (SQL Injection, XSS, Infiltration)",
    type: "webattack",
    color: "#7C3AED",
    severity: "Critical",
    severityClass: "critical",
  },
];

const CLASS_META_MAP = Object.fromEntries(CLASSES.map((c) => [c.name, c]));

const PRESET_BUTTONS = [
  {
    className: "BENIGN",
    label: "Load BENIGN Flow",
    icon: <CheckCircleIcon />,
    sub: "Normal baseline PCAP flow (Monday-WorkingHours)",
    proto: "TCP / 443 HTTPS",
    type: "benign",
  },
  {
    className: "DoS",
    label: "Load DoS Flow",
    icon: <ZapIcon />,
    sub: "Volumetric DDoS vector (Friday-DDos)",
    proto: "TCP / 80 HTTP DDoS",
    type: "dos",
  },
  {
    className: "Probe",
    label: "Load Probe Flow",
    icon: <CrosshairIcon />,
    sub: "PortScan reconnaissance (Friday-PortScan)",
    proto: "SYN Scan / Multi-Port",
    type: "probe",
  },
  {
    className: "BruteForce",
    label: "Load BruteForce Flow",
    icon: <KeyIcon />,
    sub: "SSH/FTP Patator auth probe (Tuesday-Patator)",
    proto: "Port 21 / 22 Auth Flood",
    type: "brute",
  },
  {
    className: "WebAttack",
    label: "Load WebAttack Flow",
    icon: <GlobeIcon />,
    sub: "Web vulnerability payload (Thursday-WebAttacks)",
    proto: "HTTP / SQL Injection",
    type: "web",
  },
];

const BENCHMARK_COMPARISON = [
  { metric: "Accuracy", cic2017: 97.43, heldout100k: 97.26 },
  { metric: "Weighted Precision", cic2017: 98.19, heldout100k: 97.94 },
  { metric: "Weighted F1-Score", cic2017: 97.69, heldout100k: 97.50 },
  { metric: "Multi-Class ROC-AUC", cic2017: 99.86, heldout100k: 99.69 },
];

const EVAL_PLOTS = [
  {
    id: "heldout_cm",
    label: "Held-Out Confusion Matrix",
    icon: <TableIcon />,
    src: "/eval/heldout_confusion_matrix.png",
    title: "100,000 Unseen Held-Out Flows Confusion Matrix",
    description:
      "Normalized confusion matrix evaluated across 100,000 unseen CIC-IDS2017 test records. Confirms class-wise true vs predicted distribution with an authentic 97.26% overall accuracy.",
  },
  {
    id: "curves",
    label: "Convergence & Loss Curves",
    icon: <ActivityIcon />,
    src: "/eval/cic_training_curves.png",
    title: "HybridIDSNet Convergence & Training Loss Curves",
    description:
      "Cross-entropy loss and multi-class accuracy curves across training epochs on CIC-IDS2017. Illustrates smooth convergence without overfitting via BatchNorm1d and Dropout (0.3).",
  },
  {
    id: "roc_auc",
    label: "Multi-Class ROC-AUC",
    icon: <ChartBarIcon />,
    src: "/eval/roc_auc_summary.png",
    title: "Multi-Class Receiver Operating Characteristic (ROC)",
    description:
      "Per-class ROC curves and Area Under Curve (AUC) metrics. Demonstrates authentic ROC-AUC of 99.69% across all 5 intrusion categories on 100,000 held-out flows.",
  },
  {
    id: "cic_cm",
    label: "CIC-IDS2017 Test Matrix",
    icon: <GridIcon />,
    src: "/eval/cic_confusion_matrix.png",
    title: "Official CIC-IDS2017 Primary Test Partition Matrix",
    description:
      "Primary confusion matrix yielding 97.43% test accuracy, 98.19% precision, and 99.86% ROC-AUC on the benchmark partition.",
  },
];

const HELDOUT_REPORT = [
  {
    className: "BENIGN",
    precision: "1.00",
    recall: "0.97",
    f1: "0.98",
    support: "80,334",
    desc: "Baseline normal network operation",
  },
  {
    className: "BruteForce",
    precision: "0.74",
    recall: "0.72",
    f1: "0.73",
    support: "539",
    desc: "FTP / SSH Patator authentication cracking",
  },
  {
    className: "DoS",
    precision: "0.94",
    recall: "1.00",
    f1: "0.97",
    support: "13,469",
    desc: "High-rate Denial of Service disruptions",
  },
  {
    className: "Probe",
    precision: "0.81",
    recall: "1.00",
    f1: "0.89",
    support: "5,632",
    desc: "PortScan and host discovery scans",
  },
  {
    className: "WebAttack",
    precision: "0.06",
    recall: "1.00",
    f1: "0.11",
    support: "26",
    desc: "Web vulnerability exploitation probes",
  },
];

// ======================================================================
// SHARED ARCHITECTURE PROCESSING PIPELINE COMPONENT
// ======================================================================

function ArchitectureDiagram() {
  return (
    <section className="soc-card" style={{ marginTop: "32px" }}>
      <div className="soc-card-header">
        <div>
          <div className="card-kicker">NEURAL PIPELINE</div>
          <h2 className="card-title">HybridIDSNet End-to-End Processing Architecture</h2>
        </div>
      </div>

      <div className="doc-pipeline-grid">
        <div className="doc-step-node">
          <small>STAGE 01</small>
          <strong>RAW INPUT</strong>
          <small>78 Flow Features</small>
        </div>
        <div className="doc-arrow">→</div>
        <div className="doc-step-node">
          <small>STAGE 02</small>
          <strong>1D-CNN</strong>
          <small>Spatial Mapping (78→19)</small>
        </div>
        <div className="doc-arrow">→</div>
        <div className="doc-step-node">
          <small>STAGE 03</small>
          <strong>BILSTM</strong>
          <small>Temporal Dependencies</small>
        </div>
        <div className="doc-arrow">→</div>
        <div className="doc-step-node">
          <small>STAGE 04</small>
          <strong>ATTENTION</strong>
          <small>19 Sequence Windows</small>
        </div>
        <div className="doc-arrow">→</div>
        <div className="doc-step-node" style={{ borderColor: "var(--primary)" }}>
          <small>STAGE 05</small>
          <strong style={{ color: "var(--primary)" }}>SOFTMAX</strong>
          <small>5 Intrusion Classes</small>
        </div>
      </div>
    </section>
  );
}

// ======================================================================
// MAIN APPLICATION COMPONENT
// ======================================================================

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [apiUrl, setApiUrl] = useState(DEFAULT_API_URL);
  const [apiStatus, setApiStatus] = useState("Checking");
  const [apiLatency, setApiLatency] = useState(null);
  const [isTestingConn, setIsTestingConn] = useState(false);

  const [features, setFeatures] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [autoRefresh, setAutoRefresh] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [compactTable, setCompactTable] = useState(false);

  // Preset verification state
  const [presetInfo, setPresetInfo] = useState(null);
  const [presetLoading, setPresetLoading] = useState(null);

  // Batch CSV prediction state
  const [csvFile, setCsvFile] = useState(null);
  const [csvResult, setCsvResult] = useState(null);
  const [csvTimestamp, setCsvTimestamp] = useState(null);
  const [csvLoading, setCsvLoading] = useState(false);
  const [csvError, setCsvError] = useState("");
  const [csvSuccess, setCsvSuccess] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterClass, setFilterClass] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  // Interactive chart tooltip states
  const [hoveredBenchmark, setHoveredBenchmark] = useState(null);
  const [hoveredDistClass, setHoveredDistClass] = useState(null);
  const [hoveredSegment, setHoveredSegment] = useState(null);

  // Model performance plot state
  const [activePlot, setActivePlot] = useState("heldout_cm");
  const [plotLoadError, setPlotLoadError] = useState(false);
  const [plotLoading, setPlotLoading] = useState(false);

  // Session activity audit log
  const [recentActivities, setRecentActivities] = useState([
    {
      id: "act-init-1",
      title: "HybridIDSNet Model Loaded",
      detail: "models/hybridids_best.pt • 106,885 parameters frozen",
      time: "Session Start",
      type: "benign",
      confidence: "97.43%",
    },
    {
      id: "act-init-2",
      title: "CIC-IDS2017 Scaler Verified",
      detail: "models/cic_scaler.pkl • 78 input dimensions calibrated",
      time: "Session Start",
      type: "benign",
      confidence: "100.0%",
    },
  ]);

  // --------------------------------------------------
  // API HEALTH CHECK & LATENCY
  // --------------------------------------------------

  const checkAPI = useCallback(
    async (targetUrl = apiUrl) => {
      const start = performance.now();
      try {
        const response = await fetch(`${targetUrl}/health`);
        const latency = Math.round(performance.now() - start);
        if (response.ok) {
          setApiStatus("Online");
          setApiLatency(latency);
        } else {
          setApiStatus("Offline");
          setApiLatency(null);
        }
      } catch {
        setApiStatus("Offline");
        setApiLatency(null);
      }
    },
    [apiUrl]
  );

  useEffect(() => {
    let cancelled = false;
    const poll = async () => {
      const start = performance.now();
      try {
        const response = await fetch(`${apiUrl}/health`);
        const latency = Math.round(performance.now() - start);
        if (!cancelled) {
          if (response.ok) {
            setApiStatus("Online");
            setApiLatency(latency);
          } else {
            setApiStatus("Offline");
            setApiLatency(null);
          }
        }
      } catch {
        if (!cancelled) {
          setApiStatus("Offline");
          setApiLatency(null);
        }
      }
    };

    poll();
    if (!autoRefresh) {
      return () => {
        cancelled = true;
      };
    }

    const interval = setInterval(poll, 10000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [apiUrl, autoRefresh]);

  const handleTestConnection = async () => {
    setIsTestingConn(true);
    await checkAPI(apiUrl);
    setIsTestingConn(false);
  };

  // --------------------------------------------------
  // NAVIGATION
  // --------------------------------------------------

  const navigate = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // --------------------------------------------------
  // SINGLE FLOW TEST / SAMPLE
  // --------------------------------------------------

  const testSample = () => {
    const sample = Array(78).fill(0);
    setFeatures(sample.join(", "));
    setResult(null);
    setPresetInfo(null);
    setError("");
    setActivePage("traffic");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearData = () => {
    setFeatures("");
    setResult(null);
    setPresetInfo(null);
    setError("");
  };

  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setFeatures(text.trim());
        setResult(null);
        setPresetInfo(null);
        setError("");
      }
    } catch {
      setError("Clipboard read permission was denied or unavailable.");
    }
  };

  // --------------------------------------------------
  // DEMO PRESETS (REAL DATASET SAMPLES)
  // --------------------------------------------------

  const loadDemoPreset = async (className) => {
    try {
      setPresetLoading(className);
      setError("");

      const response = await fetch(`${apiUrl}/demo/presets/${className}`);
      if (!response.ok) {
        throw new Error(`Failed to load ${className} preset.`);
      }

      const data = await response.json();
      const rawFeatures = data.features || [];

      setFeatures(rawFeatures.join(", "));
      const meta = {
        className: data.class_name,
        sourceFile: data.source_file,
        originalLabel: data.original_label,
        expectedPrediction: data.expected_prediction,
        verifiedConfidence: data.verified_confidence,
      };
      setPresetInfo(meta);

      await detectAttackWithValues(rawFeatures, meta);

      setRecentActivities((prev) => [
        {
          id: `act-${Date.now()}`,
          title: `Preset Verified: ${data.class_name}`,
          detail: `PCAP: ${data.source_file} • Label: ${data.original_label}`,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          }),
          type: data.class_name.toLowerCase(),
          confidence: `${((data.verified_confidence || 0.99) * 100).toFixed(1)}%`,
        },
        ...prev.slice(0, 7),
      ]);
    } catch (err) {
      setError(err.message || "Failed to load preset.");
    } finally {
      setPresetLoading(null);
    }
  };

  // --------------------------------------------------
  // SINGLE PREDICTION
  // --------------------------------------------------

  const detectAttackWithValues = async (values, presetMeta = null) => {
    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await fetch(`${apiUrl}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ features: values }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || "Prediction failed.");
      }

      setResult(data);
      if (presetMeta) {
        setPresetInfo(presetMeta);
      }
      setActivePage("threat");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(
        err.message ||
          `Unable to connect to DeepShieldIDS API at ${apiUrl}. Make sure FastAPI is running on port 8000.`
      );
    } finally {
      setLoading(false);
    }
  };

  const detectAttack = async () => {
    try {
      setError("");

      if (!features.trim()) {
        setError("Please enter exactly 78 numerical features.");
        return;
      }

      const values = features
        .split(",")
        .map((value) => value.trim())
        .filter((value) => value !== "")
        .map(Number);

      if (values.length !== 78) {
        setError(
          `Exactly 78 numerical features are required. You entered ${values.length}.`
        );
        return;
      }

      if (values.some((value) => !Number.isFinite(value))) {
        setError("Only valid numerical values are allowed.");
        return;
      }

      setPresetInfo(null);
      await detectAttackWithValues(values, null);

      setRecentActivities((prev) => [
        {
          id: `act-${Date.now()}`,
          title: "Manual Flow Vector Classified",
          detail: "78 Features normalized via cic_scaler.pkl",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          }),
          type: "benign",
          confidence: "Evaluated",
        },
        ...prev.slice(0, 7),
      ]);
    } catch (err) {
      setError(err.message);
    }
  };

  // Drill down from batch table row into threat detection
  const inspectFlowRow = (row) => {
    setResult({
      prediction: row.prediction,
      confidence: row.confidence,
      probabilities: row.probabilities || {},
      attention: {
        num_weights: 19,
        weights: Array(19).fill(1 / 19),
        explanation:
          "Attention weights across 19 pooled sequence steps (78 features -> Conv1D/Pool -> 19 temporal steps)",
      },
    });
    setPresetInfo({
      className: row.prediction,
      sourceFile: csvFile ? csvFile.name : "Batch Capture",
      originalLabel: `Row #${row.row_index}`,
      expectedPrediction: row.prediction,
      verifiedConfidence: row.confidence,
    });
    navigate("threat");
  };

  // --------------------------------------------------
  // BATCH CSV PREDICTION
  // --------------------------------------------------

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      processSelectedFile(file);
    }
  };

  const processSelectedFile = (file) => {
    if (!file.name.toLowerCase().endsWith(".csv")) {
      setCsvError("Invalid file type. Please select a valid .csv file.");
      return;
    }
    setCsvFile(file);
    setCsvError("");
    setCsvSuccess("");
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processSelectedFile(file);
    }
  };

  const uploadAndAnalyzeCSV = async () => {
    if (!csvFile) {
      setCsvError("Please select or drop a CSV file first.");
      return;
    }

    try {
      setCsvLoading(true);
      setCsvError("");
      setCsvSuccess("");
      setCsvResult(null);

      const formData = new FormData();
      formData.append("file", csvFile);

      const response = await fetch(`${apiUrl}/predict/csv`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || "CSV prediction failed.");
      }

      setCsvResult(data);
      setCsvTimestamp(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
      setCsvSuccess(
        `Successfully analyzed ${data.total_flows.toLocaleString()} network flows from ${data.filename}!`
      );
      setCurrentPage(1);
      setSearchTerm("");
      setFilterClass("ALL");

      setRecentActivities((prev) => [
        {
          id: `act-${Date.now()}`,
          title: `Capture Ingested: ${data.filename}`,
          detail: `${data.total_flows.toLocaleString()} flows • ${data.attack_count.toLocaleString()} threats flagged (${data.attack_percentage}%)`,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          }),
          type: data.attack_count > 0 ? "dos" : "benign",
          confidence: `${data.attack_percentage}% Threat`,
        },
        ...prev.slice(0, 7),
      ]);
    } catch (err) {
      setCsvError(
        err.message ||
          "Failed to process CSV file. Make sure the FastAPI backend is running on port 8000."
      );
    } finally {
      setCsvLoading(false);
    }
  };

  const clearCSV = () => {
    setCsvFile(null);
    setCsvResult(null);
    setCsvTimestamp(null);
    setCsvError("");
    setCsvSuccess("");
    setSearchTerm("");
    setFilterClass("ALL");
    setCurrentPage(1);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  const getDominantThreat = () => {
    if (!csvResult) {
      if (result && result.prediction !== "BENIGN") {
        return { name: result.prediction, count: 1 };
      }
      return null;
    }
    const dist = csvResult.class_distribution || {};
    let dominant = null;
    let maxCount = 0;
    for (const [cls, cnt] of Object.entries(dist)) {
      if (cls !== "BENIGN" && cnt > maxCount) {
        maxCount = cnt;
        dominant = cls;
      }
    }
    return dominant ? { name: dominant, count: maxCount } : null;
  };

  const getPageTitle = () => {
    switch (activePage) {
      case "dashboard":
        return "Security Operations Center";
      case "traffic":
        return "Traffic Vector Inspection";
      case "batch":
        return "Batch Traffic Inspection";
      case "threat":
        return "Threat Detection & Explainability";
      case "performance":
        return "Model Performance Benchmarks";
      case "settings":
        return "System Settings";
      case "documentation":
        return "Technical Architecture Documentation";
      default:
        return "DeepShieldIDS";
    }
  };

  // --------------------------------------------------
  // REUSABLE CHART: ATTACK DISTRIBUTION BAR CHART
  // --------------------------------------------------

  const renderAttackDistributionChart = (title, subtitle) => {
    if (!csvResult) return null;
    const total = csvResult.total_flows || 1;
    const maxCount = Math.max(
      1,
      ...CLASSES.map((c) => csvResult.class_distribution?.[c.name] || 0)
    );

    return (
      <div className="chart-card">
        <div className="soc-card-header" style={{ marginBottom: "16px" }}>
          <div>
            <div className="card-kicker">{subtitle}</div>
            <h3 className="card-title">{title}</h3>
          </div>
          <span className="preset-tag">● {csvResult.total_flows.toLocaleString()} FLOWS</span>
        </div>

        <div className="interactive-bar-list">
          {CLASSES.map((cls) => {
            const count = csvResult.class_distribution?.[cls.name] || 0;
            const pctOfTotal = ((count / total) * 100).toFixed(1);
            const widthPct = count > 0 ? Math.max((count / maxCount) * 100, 3) : 0;
            const isHovered = hoveredDistClass === cls.name;

            return (
              <div
                key={cls.name}
                className="interactive-bar-row"
                onMouseEnter={() => setHoveredDistClass(cls.name)}
                onMouseLeave={() => setHoveredDistClass(null)}
              >
                {isHovered && (
                  <div className="chart-tooltip-box">
                    <strong>
                      {cls.name} ({cls.label})
                    </strong>
                    <span>
                      {count.toLocaleString()} flows • {pctOfTotal}% of capture • Severity: {cls.severity}
                    </span>
                  </div>
                )}

                <div className="interactive-bar-header">
                  <div className="interactive-bar-label">
                    <span className="legend-dot" style={{ backgroundColor: cls.color }}></span>
                    <span>{cls.name}</span>
                    <span className={`severity-pill ${cls.severityClass}`}>{cls.severity}</span>
                  </div>
                  <div className="interactive-bar-stats">
                    <span>{count.toLocaleString()} flows</span>
                    <span style={{ color: cls.color }}>({pctOfTotal}%)</span>
                  </div>
                </div>

                <div className="interactive-bar-track">
                  <div
                    className="interactive-bar-fill"
                    style={{
                      width: `${widthPct}%`,
                      backgroundColor: cls.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // --------------------------------------------------
  // VIEW 1: OVERVIEW DASHBOARD
  // --------------------------------------------------

  const renderDashboard = () => {
    const dominant = getDominantThreat();
    const hasData = Boolean(csvResult || result);

    const totalFlows = csvResult ? csvResult.total_flows : result ? 1 : 0;
    const benignFlows = csvResult
      ? csvResult.benign_count
      : result?.prediction === "BENIGN"
      ? 1
      : 0;
    const attackFlows = csvResult
      ? csvResult.attack_count
      : result && result.prediction !== "BENIGN"
      ? 1
      : 0;
    const attackPct = csvResult
      ? `${csvResult.attack_percentage}%`
      : result
      ? result.prediction !== "BENIGN"
        ? "100.0%"
        : "0.0%"
      : "0.0%";

    return (
      <>
        {/* EXECUTIVE WELCOME HERO CARD */}
        <section className="soc-welcome-card">
          <div className="soc-welcome-text">
            <h2>Welcome to DeepShieldIDS SOC Portal</h2>
            <p>
              Autonomous deep learning network telemetry monitoring ingress vectors in real time. Powered by
              the trained <strong>HybridIDSNet</strong> (1D-CNN + BiLSTM + Attention) engine.
            </p>
            <div className="soc-posture-chips">
              <span className={`posture-chip ${apiStatus === "Online" ? "active" : "offline"}`}>
                <CheckCircleIcon />{" "}
                {apiStatus === "Online"
                  ? `API CONNECTED (${apiLatency !== null ? apiLatency + "ms" : "READY"})`
                  : "API DISCONNECTED"}
              </span>
              <span className="posture-chip info">
                <ShieldCheckIcon /> 97.43% CIC-IDS2017 ACCURACY
              </span>
              <span className="posture-chip">
                <ActivityIcon /> CHECKPOINT: models/hybridids_best.pt
              </span>
            </div>
          </div>

          <div className="soc-welcome-actions">
            <button className="primary-button" onClick={() => navigate("traffic")}>
              <RadarIcon /> INSPECT TRAFFIC →
            </button>
            <button className="secondary-button" onClick={() => navigate("batch")}>
              <UploadCloudIcon /> UPLOAD CAPTURE
            </button>
          </div>
        </section>

        {/* 4 HIGH-IMPACT KPI SCORECARDS (38PX NUMERALS) */}
        <section className="metrics-grid">
          <div className="metric-card primary">
            <div className="metric-card-top">
              <span className="metric-label">TOTAL FLOWS ANALYZED</span>
              <div className="metric-icon-wrap" style={{ background: "var(--secondary)", color: "var(--primary)" }}>
                <ActivityIcon />
              </div>
            </div>
            <div className="metric-value">{totalFlows.toLocaleString()}</div>
            <div className="metric-sub">
              <span className="metric-badge-chip">Active Session</span>
              <span>{hasData ? "Evaluated in current run" : "Awaiting network capture"}</span>
            </div>
          </div>

          <div className="metric-card benign">
            <div className="metric-card-top">
              <span className="metric-label">VERIFIED NORMAL (BENIGN)</span>
              <div className="metric-icon-wrap" style={{ background: "var(--success-bg)", color: "var(--success)" }}>
                <CheckCircleIcon />
              </div>
            </div>
            <div className="metric-value">{benignFlows.toLocaleString()}</div>
            <div className="metric-sub">
              <span className="metric-badge-chip" style={{ background: "var(--success-bg)", color: "var(--success-text)" }}>
                Authorized
              </span>
              <span>Standard baseline traffic</span>
            </div>
          </div>

          <div className="metric-card danger">
            <div className="metric-card-top">
              <span className="metric-label">MALICIOUS INTRUSIONS</span>
              <div className="metric-icon-wrap" style={{ background: "var(--danger-bg)", color: "var(--danger)" }}>
                <AlertTriangleIcon />
              </div>
            </div>
            <div className="metric-value">{attackFlows.toLocaleString()}</div>
            <div className="metric-sub">
              <span className="metric-badge-chip" style={{ background: "var(--danger-bg)", color: "var(--danger-text)" }}>
                Flagged
              </span>
              <span>Security violations caught</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-card-top">
              <span className="metric-label">ATTACK DENSITY RATIO</span>
              <div className="metric-icon-wrap" style={{ background: "var(--secondary)", color: "var(--primary)" }}>
                <ChartBarIcon />
              </div>
            </div>
            <div className="metric-value" style={{ color: attackFlows > 0 ? "var(--danger)" : "var(--success)" }}>
              {attackPct}
            </div>
            <div className="metric-sub">
              <span className="metric-badge-chip">Threat Index</span>
              <span>Malicious flow proportion</span>
            </div>
          </div>
        </section>

        {/* DOMINANT THREAT BANNER */}
        {hasData && (
          <>
            {dominant ? (
              <div className="dominant-threat-banner">
                <div className="dominant-threat-icon" style={{ color: "var(--danger)" }}>
                  <AlertTriangleIcon />
                </div>
                <div className="dominant-threat-text">
                  <strong>Threat Summary Alert — Dominant Signature: {dominant.name}</strong>
                  <span>
                    Detected {dominant.count.toLocaleString()} high-confidence {dominant.name} vectors.
                    Inspect the Threat Detection &amp; Explainability tab for full attention telemetry.
                  </span>
                </div>
              </div>
            ) : (
              <div className="dominant-threat-banner benign-banner">
                <div className="dominant-threat-icon" style={{ color: "var(--success)" }}>
                  <CheckCircleIcon />
                </div>
                <div className="dominant-threat-text">
                  <strong style={{ color: "var(--success)" }}>Threat Summary Clear — All Flows Verified BENIGN</strong>
                  <span>
                    Zero intrusion signatures, reconnaissance scans, or unauthorized payloads detected.
                  </span>
                </div>
              </div>
            )}
          </>
        )}

        {/* ELEGANT 2-COLUMN DASHBOARD ANALYTICS CHARTS */}
        <section className="dashboard-analytics-grid">
          {/* CHART 1: LIVE SESSION THREAT DISTRIBUTION OR EMPTY STATE */}
          {csvResult ? (
            renderAttackDistributionChart(
              "Live Session Traffic Distribution",
              "REAL-TIME CAPTURE TELEMETRY"
            )
          ) : (
            <div className="chart-card">
              <div className="soc-card-header" style={{ marginBottom: "14px" }}>
                <div>
                  <div className="card-kicker">THREAT TELEMETRY &amp; SUMMARY</div>
                  <h3 className="card-title">
                    {result ? `Single-Flow Result: ${result.prediction}` : "Active Session Telemetry"}
                  </h3>
                </div>
                <span className="preset-tag">● 5 MONITORED CLASSES</span>
              </div>

              {result ? (
                <div className="interactive-bar-list">
                  {Object.entries(result.probabilities || {})
                    .sort((a, b) => b[1] - a[1])
                    .map(([clsName, prob]) => {
                      const meta = CLASS_META_MAP[clsName] || { color: "var(--primary)", severity: "Info", severityClass: "safe" };
                      const pct = (prob * 100).toFixed(2);
                      return (
                        <div key={clsName} className="interactive-bar-row">
                          <div className="interactive-bar-header">
                            <span className="interactive-bar-label">
                              <span className="legend-dot" style={{ backgroundColor: meta.color }}></span>
                              {clsName}
                            </span>
                            <span className="interactive-bar-stats">{pct}%</span>
                          </div>
                          <div className="interactive-bar-track">
                            <div
                              className="interactive-bar-fill"
                              style={{
                                width: `${Math.max(prob * 100, prob > 0 ? 1.5 : 0)}%`,
                                backgroundColor: meta.color,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "26px 12px" }}>
                  <div className="overview-empty-icon" style={{ width: "64px", height: "64px", marginBottom: "16px" }}>
                    <ShieldCheckIcon />
                  </div>
                  <h4 style={{ fontSize: "22px", fontWeight: "800", margin: "0 0 10px", color: "var(--text-main)" }}>
                    No Capture Loaded Yet
                  </h4>
                  <p style={{ fontSize: "17px", color: "var(--text-secondary)", margin: "0 0 22px", lineHeight: "1.6" }}>
                    Upload a CSV PCAP export or run an authentic CIC-IDS2017 preset to visualize
                    per-class intrusion distributions here.
                  </p>
                  <div className="overview-empty-actions">
                    <button className="primary-button" onClick={() => navigate("batch")}>
                      <UploadCloudIcon /> UPLOAD CSV →
                    </button>
                    <button className="secondary-button" onClick={() => navigate("traffic")}>
                      <RadarIcon /> RUN PRESET
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* CHART 2: AUTHENTIC BENCHMARK PERFORMANCE CHART */}
          <div className="chart-card">
            <div className="soc-card-header" style={{ marginBottom: "16px" }}>
              <div>
                <div className="card-kicker">VERIFIED EVALUATION METRICS</div>
                <h3 className="card-title">HybridIDSNet Benchmark Profile</h3>
              </div>
              <div className="segment-legend" style={{ gap: "14px" }}>
                <span className="legend-item">
                  <span className="legend-dot" style={{ backgroundColor: "var(--primary)" }}></span>
                  CIC-IDS2017
                </span>
                <span className="legend-item">
                  <span className="legend-dot" style={{ backgroundColor: "var(--accent-teal)" }}></span>
                  100k Held-Out
                </span>
              </div>
            </div>

            <div className="interactive-bar-list">
              {BENCHMARK_COMPARISON.map((item) => {
                const isHovered = hoveredBenchmark === item.metric;
                return (
                  <div
                    key={item.metric}
                    className="interactive-bar-row"
                    onMouseEnter={() => setHoveredBenchmark(item.metric)}
                    onMouseLeave={() => setHoveredBenchmark(null)}
                  >
                    {isHovered && (
                      <div className="chart-tooltip-box">
                        <strong>{item.metric}</strong>
                        <span>
                          CIC-IDS2017: {item.cic2017.toFixed(2)}% | 100k Held-Out: {item.heldout100k.toFixed(2)}%
                        </span>
                      </div>
                    )}

                    <div className="interactive-bar-header" style={{ marginBottom: "6px" }}>
                      <span className="interactive-bar-label">{item.metric}</span>
                    </div>

                    <div className="grouped-bar-pair">
                      <div className="grouped-bar-line">
                        <span className="grouped-bar-tag">CIC-IDS2017</span>
                        <div className="interactive-bar-track" style={{ height: "10px" }}>
                          <div
                            className="interactive-bar-fill"
                            style={{ width: `${item.cic2017}%`, backgroundColor: "var(--primary)" }}
                          />
                        </div>
                        <span className="grouped-bar-value">{item.cic2017.toFixed(2)}%</span>
                      </div>

                      <div className="grouped-bar-line">
                        <span className="grouped-bar-tag">100k Held-Out</span>
                        <div className="interactive-bar-track" style={{ height: "10px" }}>
                          <div
                            className="interactive-bar-fill"
                            style={{ width: `${item.heldout100k}%`, backgroundColor: "var(--accent-teal)" }}
                          />
                        </div>
                        <span className="grouped-bar-value">{item.heldout100k.toFixed(2)}%</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SEGMENTED COMPOSITION TRACK WHEN CSV LOADED */}
        {csvResult && (
          <section className="segmented-distribution-card">
            <div className="soc-card-header" style={{ marginBottom: "12px" }}>
              <div>
                <div className="card-kicker">INGRESS PROPORTION</div>
                <h3 className="card-title">Multi-Class Capture Composition</h3>
              </div>
              <button className="secondary-button" style={{ padding: "10px 18px", fontSize: "15px" }} onClick={() => navigate("batch")}>
                VIEW FULL TABLE →
              </button>
            </div>

            <div className="segmented-track">
              {CLASSES.map((cls) => {
                const count = csvResult.class_distribution?.[cls.name] || 0;
                const pct = csvResult.total_flows ? (count / csvResult.total_flows) * 100 : 0;
                if (pct === 0) return null;
                return (
                  <div
                    key={cls.name}
                    className="segment-slice"
                    style={{ width: `${pct}%`, backgroundColor: cls.color }}
                    title={`${cls.name}: ${count.toLocaleString()} flows (${pct.toFixed(1)}%)`}
                  />
                );
              })}
            </div>

            <div className="segment-legend">
              {CLASSES.map((cls) => {
                const count = csvResult.class_distribution?.[cls.name] || 0;
                const pct = csvResult.total_flows
                  ? ((count / csvResult.total_flows) * 100).toFixed(1)
                  : "0.0";
                return (
                  <div key={cls.name} className="legend-item">
                    <span className="legend-dot" style={{ backgroundColor: cls.color }}></span>
                    <span>{cls.name}</span>
                    <strong style={{ color: "var(--text-secondary)" }}>{pct}%</strong>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* RECENT NETWORK ACTIVITY AUDIT FEED */}
        <section className="recent-activity-card">
          <div className="soc-card-header">
            <div>
              <div className="card-kicker">SESSION AUDIT LOG</div>
              <h2 className="card-title">Recent Network Activity</h2>
            </div>
            <button
              className="secondary-button"
              style={{ padding: "10px 20px", fontSize: "15px" }}
              onClick={() => navigate("traffic")}
            >
              INSPECT NEW FLOW →
            </button>
          </div>

          <div className="activity-feed-list">
            {recentActivities.map((act) => (
              <div key={act.id} className="activity-item">
                <div className="activity-item-left">
                  <div
                    className="activity-icon-badge"
                    style={{
                      background:
                        act.type === "benign"
                          ? "var(--success-bg)"
                          : act.type === "dos" || act.type === "webattack"
                          ? "var(--danger-bg)"
                          : "var(--warning-bg)",
                      color:
                        act.type === "benign"
                          ? "var(--success)"
                          : act.type === "dos" || act.type === "webattack"
                          ? "var(--danger)"
                          : "var(--warning)",
                    }}
                  >
                    {act.type === "benign" ? <CheckCircleIcon /> : <AlertTriangleIcon />}
                  </div>
                  <div className="activity-item-meta">
                    <strong>{act.title}</strong>
                    <span>{act.detail}</span>
                  </div>
                </div>

                <div className="activity-item-right">
                  <span className="preset-meta-chip">{act.confidence}</span>
                  <span style={{ fontSize: "15px", color: "var(--text-muted)", fontFamily: "var(--font-family-mono)" }}>
                    {act.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HYBRIDIDSNET OPERATIONAL STATUS SPECIFICATIONS */}
        <section className="soc-card" style={{ marginBottom: "32px" }}>
          <div className="soc-card-header">
            <div>
              <div className="card-kicker">MODEL SPECIFICATIONS &amp; STATUS</div>
              <h2 className="card-title">HybridIDSNet Core Runtime Architecture</h2>
            </div>
            <div className="preset-tag">● WEIGHTS FROZEN (106,885 PARAMETERS)</div>
          </div>

          <div className="attention-meta-grid">
            <div className="attention-meta-card">
              <span>CHECKPOINT WEIGHTS</span>
              <strong>models/hybridids_best.pt</strong>
            </div>
            <div className="attention-meta-card">
              <span>PREPROCESSING SCALER</span>
              <strong>models/cic_scaler.pkl (78 features)</strong>
            </div>
            <div className="attention-meta-card">
              <span>BENCHMARK ACCURACY</span>
              <strong>97.43% (CIC-IDS2017) / 97.26% (Held-Out)</strong>
            </div>
            <div className="attention-meta-card">
              <span>BENCHMARK ROC-AUC</span>
              <strong>99.86% (CIC-IDS2017) / 99.69% (Held-Out)</strong>
            </div>
          </div>
        </section>

        {/* 4 ACTION SHORTCUT CARDS */}
        <section className="dashboard-grid">
          <div className="action-card">
            <div>
              <div className="action-card-header">
                <div className="action-card-icon blue"><RadarIcon /></div>
                <span className="action-card-number">01</span>
              </div>
              <h3>Traffic Analysis &amp; Presets</h3>
              <p>
                Inspect single network vectors with 78 numerical features or execute authentic
                CIC-IDS2017 PCAP presets (DoS, Probe, BruteForce, WebAttack).
              </p>
            </div>
            <button className="secondary-button" style={{ width: "100%" }} onClick={() => navigate("traffic")}>
              OPEN TRAFFIC ANALYSIS →
            </button>
          </div>

          <div className="action-card">
            <div>
              <div className="action-card-header">
                <div className="action-card-icon teal"><TableIcon /></div>
                <span className="action-card-number">02</span>
              </div>
              <h3>Batch CSV Inspection</h3>
              <p>
                Upload PCAP CSV captures to classify thousands of network flows concurrently with
                real-time search, class filtering, and row-wise pagination.
              </p>
            </div>
            <button className="secondary-button" style={{ width: "100%" }} onClick={() => navigate("batch")}>
              OPEN BATCH INSPECTION →
            </button>
          </div>

          <div className="action-card">
            <div>
              <div className="action-card-header">
                <div className="action-card-icon red"><AlertTriangleIcon /></div>
                <span className="action-card-number">03</span>
              </div>
              <h3>Threat Explainability (XAI)</h3>
              <p>
                Explore class confidence distributions and examine the 19-segment feature attention
                weights generated after 1D-CNN temporal pooling.
              </p>
            </div>
            <button className="secondary-button" style={{ width: "100%" }} onClick={() => navigate("threat")}>
              EXPLORE ATTENTION MAPS →
            </button>
          </div>

          <div className="action-card">
            <div>
              <div className="action-card-header">
                <div className="action-card-icon green"><ChartBarIcon /></div>
                <span className="action-card-number">04</span>
              </div>
              <h3>Model Performance</h3>
              <p>
                Review authentic held-out evaluation metrics, per-class classification reports, and
                publication-ready confusion matrix / ROC-AUC visualizations.
              </p>
            </div>
            <button className="secondary-button" style={{ width: "100%" }} onClick={() => navigate("performance")}>
              VIEW BENCHMARKS →
            </button>
          </div>
        </section>

        <ArchitectureDiagram />
      </>
    );
  };

  // --------------------------------------------------
  // VIEW 2: TRAFFIC ANALYSIS
  // --------------------------------------------------

  const renderTrafficAnalysis = () => {
    const rawTokens = features
      .split(",")
      .map((x) => x.trim())
      .filter((x) => x !== "");
    const count = rawTokens.length;
    const invalidTokens = rawTokens.filter((tok) => !Number.isFinite(Number(tok)));
    const isVectorValid = count === 78 && invalidTokens.length === 0;

    return (
      <section>
        <div className="page-intro">
          <div className="eyebrow-tag">
            <RadarIcon /> 01 / SINGLE &amp; BATCH INGESTION
          </div>
          <h1 className="page-title">Network Traffic <span>Inspection</span></h1>
          <p className="page-description">
            Classify individual traffic vectors with 78 features, test authentic benchmark attack
            presets, or upload full capture files directly.
          </p>
        </div>

        {/* INLINE LATEST SINGLE-FLOW QUICK RESULT PREVIEW */}
        {result && (
          <div className="prediction-hero-card">
            <div className="prediction-hero-main">
              <div className={`prediction-hero-icon ${result.prediction.toLowerCase()}`}>
                {result.prediction === "BENIGN" ? <CheckCircleIcon /> : <AlertTriangleIcon />}
              </div>
              <div className="prediction-hero-title">
                <h2>Latest Result: {result.prediction}</h2>
                <span>
                  {result.prediction === "BENIGN"
                    ? "VERIFIED NORMAL TRAFFIC"
                    : "MALICIOUS INTRUSION DETECTED"}
                </span>
              </div>
            </div>

            <div className="prediction-confidence-box">
              <ConfidenceRing
                percentage={result.confidence * 100}
                isAttack={result.prediction !== "BENIGN"}
              />
              <div className="prediction-confidence-text">
                <span>CONFIDENCE</span>
                <strong>{(result.confidence * 100).toFixed(2)}%</strong>
              </div>
              <button className="primary-button" onClick={() => navigate("threat")}>
                EXPLAIN (XAI) →
              </button>
            </div>
          </div>
        )}

        {/* AUTHENTIC BENCHMARK PRESETS */}
        <div className="preset-card">
          <div className="preset-header">
            <div>
              <div className="card-kicker">AUTHENTIC BENCHMARK FLOW PRESETS</div>
              <h2 className="card-title">Real CIC-IDS2017 PCAP Attack Presets</h2>
            </div>
            <div className="preset-tag">● VERIFIED GROUND TRUTH SAMPLES</div>
          </div>

          <p style={{ fontSize: "17px", color: "var(--text-secondary)", margin: "0 0 22px", lineHeight: "1.65" }}>
            Click any preset below to fetch an authentic network flow vector extracted directly
            from the official CIC-IDS2017 dataset and run live inference:
          </p>

          <div className="preset-grid">
            {PRESET_BUTTONS.map((p) => {
              const isBusy = presetLoading === p.className;
              return (
                <button
                  key={p.className}
                  className={`preset-btn ${p.type}`}
                  onClick={() => loadDemoPreset(p.className)}
                  disabled={presetLoading !== null || loading}
                >
                  <div className="preset-btn-top">
                    <span className="preset-icon">
                      {isBusy ? <span className="ui-spinner primary" /> : p.icon}
                    </span>
                    <div>
                      <strong>{p.label}</strong>
                      <span className="preset-meta-chip" style={{ display: "inline-block", marginTop: "3px" }}>
                        {p.proto}
                      </span>
                    </div>
                  </div>
                  <span className="preset-btn-sub">
                    {isBusy ? "Fetching vector & classifying..." : p.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CSV INGESTION DROPZONE */}
        <div className="upload-card">
          <div className="soc-card-header">
            <div>
              <div className="card-kicker">BATCH PCAP INGESTION</div>
              <h2 className="card-title">Direct CSV Capture Upload</h2>
            </div>
            <div className="preset-tag">● MULTIPART /predict/csv</div>
          </div>

          <input
            type="file"
            ref={fileInputRef}
            style={{ display: "none" }}
            accept=".csv"
            onChange={handleFileSelect}
          />

          <div
            className={`dropzone ${isDragOver ? "drag-active" : ""}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="dropzone-icon">
              {csvLoading ? <span className="ui-spinner primary" /> : <UploadCloudIcon />}
            </div>
            <h3>Drag &amp; Drop Network CSV File Here</h3>
            <p>or click to browse from your computer (Standard CIC-IDS2017 78-feature format)</p>

            {csvFile ? (
              <div className="selected-file-badge" onClick={(e) => e.stopPropagation()}>
                <span>📄 <strong>{csvFile.name}</strong> ({formatFileSize(csvFile.size)})</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    clearCSV();
                  }}
                  title="Remove selected file"
                >
                  ✕
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="secondary-button"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
              >
                <UploadCloudIcon /> SELECT CSV FILE
              </button>
            )}
          </div>

          {csvError && <div className="dominant-threat-banner" style={{ marginTop: "18px" }}>⚠ {csvError}</div>}
          {csvSuccess && (
            <div className="dominant-threat-banner benign-banner" style={{ marginTop: "18px" }}>
              ✓ {csvSuccess}
            </div>
          )}

          <div className="upload-actions">
            {csvFile && (
              <button className="secondary-button" onClick={clearCSV} disabled={csvLoading}>
                CLEAR
              </button>
            )}

            <button
              className="primary-button"
              onClick={uploadAndAnalyzeCSV}
              disabled={!csvFile || csvLoading}
            >
              {csvLoading ? <span className="ui-spinner" /> : <ActivityIcon />}
              {csvLoading ? "ANALYZING FLOW VECTORS..." : "UPLOAD AND ANALYZE CSV →"}
            </button>
          </div>

          {csvResult && (
            <div style={{ marginTop: "24px", display: "flex", justifyContent: "flex-end" }}>
              <button className="primary-button" onClick={() => navigate("batch")}>
                <TableIcon /> OPEN DETAILED INSPECTION TABLE ({csvResult.total_flows.toLocaleString()} FLOWS) →
              </button>
            </div>
          )}
        </div>

        {/* MANUAL FEATURE VECTOR INPUT */}
        <div className="feature-input-card">
          <div className="soc-card-header">
            <div>
              <div className="card-kicker">MANUAL FLOW VECTOR</div>
              <h2 className="card-title">Enter 78 Numerical Features</h2>
            </div>

            <div
              className={
                invalidTokens.length > 0
                  ? "input-status-pill invalid"
                  : isVectorValid
                  ? "input-status-pill complete"
                  : "input-status-pill"
              }
            >
              ●{" "}
              {invalidTokens.length > 0
                ? `${invalidTokens.length} NON-NUMERIC VALUE(S)`
                : isVectorValid
                ? "78 / 78 FEATURES READY"
                : `${count} / 78 FEATURES`}
            </div>
          </div>

          <textarea
            className="feature-textarea"
            value={features}
            onChange={(e) => {
              setFeatures(e.target.value);
              setResult(null);
              setPresetInfo(null);
              setError("");
            }}
            placeholder="feature_1, feature_2, feature_3, ... feature_78"
          />

          <div className="feature-helper-row">
            <span>INPUT SPECIFICATION</span>
            <code>78 comma-separated numerical features (raw, unscaled)</code>
          </div>

          {count > 0 && (
            <div className={`validation-hint ${isVectorValid ? "valid" : "warn"}`}>
              {isVectorValid ? (
                <>✓ Valid 78-feature numeric flow vector detected and ready for inference.</>
              ) : invalidTokens.length > 0 ? (
                <>⚠ Invalid token detected (&ldquo;{invalidTokens[0]}&rdquo;). All 78 values must be finite numbers.</>
              ) : (
                <>ℹ Currently parsed {count} values — {count < 78 ? `add ${78 - count} more` : `remove ${count - 78} extra`} comma-separated numbers.</>
              )}
            </div>
          )}

          {error && <div className="dominant-threat-banner" style={{ marginBottom: "18px" }}>⚠ {error}</div>}

          <div style={{ display: "flex", gap: "14px", justifyContent: "flex-end", flexWrap: "wrap" }}>
            <button className="secondary-button" onClick={handlePasteClipboard} title="Paste from clipboard">
              📋 PASTE VECTOR
            </button>

            <button className="secondary-button" onClick={testSample}>
              ◈ LOAD ZERO VECTOR
            </button>

            <button className="secondary-button" onClick={clearData}>
              CLEAR
            </button>

            <button
              className="primary-button"
              onClick={detectAttack}
              disabled={loading || !isVectorValid}
            >
              {loading ? <span className="ui-spinner" /> : <RadarIcon />}
              {loading ? "CLASSIFYING FLOW..." : "DETECT ATTACK →"}
            </button>
          </div>
        </div>
      </section>
    );
  };

  // --------------------------------------------------
  // VIEW 3: BATCH TRAFFIC INSPECTION
  // --------------------------------------------------

  const renderBatchAnalysis = () => {
    const allPredictions = csvResult?.predictions || [];
    const filteredPredictions = allPredictions.filter((row) => {
      const matchesSearch =
        searchTerm.trim() === "" ||
        row.row_index.toString().includes(searchTerm.trim()) ||
        row.prediction.toLowerCase().includes(searchTerm.toLowerCase().trim());

      const matchesClass =
        filterClass === "ALL" || row.prediction === filterClass;

      return matchesSearch && matchesClass;
    });

    const totalPages = Math.max(1, Math.ceil(filteredPredictions.length / pageSize));
    const safePage = Math.min(currentPage, totalPages);
    const paginatedRows = filteredPredictions.slice(
      (safePage - 1) * pageSize,
      safePage * pageSize
    );

    const dominant = getDominantThreat();

    return (
      <section>
        <div className="page-intro">
          <div className="eyebrow-tag">
            <TableIcon /> 02 / HIGH-VOLUME INSPECTION
          </div>
          <h1 className="page-title">Batch Traffic <span>Inspection</span></h1>
          <p className="page-description">
            Examine high-volume network capture exports, filter by intrusion category, search by flow
            index, and drill down into individual flow attention weights.
          </p>
        </div>

        {!csvResult ? (
          <div className="upload-card">
            <div className="soc-card-header">
              <div>
                <div className="card-kicker">DATASET INGESTION</div>
                <h2 className="card-title">Upload Network Capture File</h2>
              </div>
              <div className="preset-tag">● MULTIPART /predict/csv</div>
            </div>

            <p style={{ fontSize: "17px", color: "var(--text-secondary)", margin: "0 0 24px", lineHeight: "1.65" }}>
              Ingest any CIC-IDS2017 or compatible network PCAP CSV flow export to begin
              batch inspection.
            </p>

            <input
              type="file"
              ref={fileInputRef}
              style={{ display: "none" }}
              accept=".csv"
              onChange={handleFileSelect}
            />

            <div
              className={`dropzone ${isDragOver ? "drag-active" : ""}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="dropzone-icon">
                {csvLoading ? <span className="ui-spinner primary" /> : <UploadCloudIcon />}
              </div>
              <h3>Drag &amp; Drop Network CSV File Here</h3>
              <p>or click to browse from your computer</p>

              {csvFile ? (
                <div className="selected-file-badge" onClick={(e) => e.stopPropagation()}>
                  <span>📄 <strong>{csvFile.name}</strong> ({formatFileSize(csvFile.size)})</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      clearCSV();
                    }}
                    title="Remove file"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="secondary-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                >
                  <UploadCloudIcon /> SELECT CSV FILE
                </button>
              )}
            </div>

            {csvError && <div className="dominant-threat-banner" style={{ marginTop: "18px" }}>⚠ {csvError}</div>}

            <div className="upload-actions">
              <button
                className="primary-button"
                onClick={uploadAndAnalyzeCSV}
                disabled={!csvFile || csvLoading}
              >
                {csvLoading ? <span className="ui-spinner" /> : <ActivityIcon />}
                {csvLoading ? "PROCESSING BATCH FLOWS..." : "UPLOAD AND ANALYZE CSV →"}
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* ATTRACTIVE FILE INFORMATION CARD */}
            <div className="file-info-banner">
              <div className="file-info-left">
                <div className="file-icon-box">
                  <FileTextIcon />
                </div>
                <div className="file-info-meta">
                  <strong>{csvResult.filename || csvFile?.name || "capture.csv"}</strong>
                  <span>
                    {csvFile ? `${formatFileSize(csvFile.size)} • ` : ""}
                    {csvResult.total_flows.toLocaleString()} flows classified
                    {csvTimestamp ? ` • Analyzed at ${csvTimestamp}` : ""}
                  </span>
                </div>
              </div>

              <div className="file-info-actions">
                <span className="preset-tag">● BATCH COMPLETE</span>
                <button
                  className="secondary-button"
                  style={{ padding: "10px 20px", fontSize: "16px" }}
                  onClick={clearCSV}
                >
                  UPLOAD NEW CSV
                </button>
              </div>
            </div>

            {/* FULL ANALYSIS SUMMARY CARDS */}
            <div className="metrics-grid">
              <div className="metric-card primary">
                <div className="metric-card-top">
                  <span className="metric-label">TOTAL FLOWS ANALYZED</span>
                  <div className="metric-icon-wrap" style={{ background: "var(--secondary)", color: "var(--primary)" }}>
                    <ActivityIcon />
                  </div>
                </div>
                <div className="metric-value">{csvResult.total_flows.toLocaleString()}</div>
                <div className="metric-sub">Total records processed</div>
              </div>

              <div className="metric-card benign">
                <div className="metric-card-top">
                  <span className="metric-label">BENIGN FLOWS</span>
                  <div className="metric-icon-wrap" style={{ background: "var(--success-bg)", color: "var(--success)" }}>
                    <CheckCircleIcon />
                  </div>
                </div>
                <div className="metric-value">{csvResult.benign_count.toLocaleString()}</div>
                <div className="metric-sub">Standard non-malicious traffic</div>
              </div>

              <div className="metric-card danger">
                <div className="metric-card-top">
                  <span className="metric-label">FLAGGED INTRUSIONS</span>
                  <div className="metric-icon-wrap" style={{ background: "var(--danger-bg)", color: "var(--danger)" }}>
                    <AlertTriangleIcon />
                  </div>
                </div>
                <div className="metric-value">{csvResult.attack_count.toLocaleString()}</div>
                <div className="metric-sub">Security breaches detected</div>
              </div>

              <div className="metric-card">
                <div className="metric-card-top">
                  <span className="metric-label">INTRUSION RATIO</span>
                  <div className="metric-icon-wrap" style={{ background: "var(--secondary)", color: "var(--primary)" }}>
                    <ChartBarIcon />
                  </div>
                </div>
                <div className="metric-value" style={{ color: csvResult.attack_count > 0 ? "var(--danger)" : "var(--success)" }}>
                  {csvResult.attack_percentage}%
                </div>
                <div className="metric-sub">Malicious traffic density</div>
              </div>
            </div>

            {/* DOMINANT THREAT BANNER */}
            {dominant && (
              <div className="dominant-threat-banner">
                <div className="dominant-threat-icon" style={{ color: "var(--danger)" }}>
                  <AlertTriangleIcon />
                </div>
                <div className="dominant-threat-text">
                  <strong>Dominant Ingress Threat: {dominant.name}</strong>
                  <span>{dominant.count.toLocaleString()} high-risk flow vectors identified.</span>
                </div>
              </div>
            )}

            {/* READABLE ATTACK DISTRIBUTION CHART */}
            <div style={{ marginBottom: "32px" }}>
              {renderAttackDistributionChart(
                "Attack Class Distribution & Severity Breakdown",
                "CAPTURE CLASSIFICATION CHART"
              )}
            </div>

            {/* INTERACTIVE INSPECTION TABLE */}
            <div className="soc-card">
              <div className="soc-card-header">
                <div>
                  <div className="card-kicker">TELEMETRY GRID</div>
                  <h2 className="card-title">Flow Classification Telemetry</h2>
                </div>
                <button
                  className="secondary-button"
                  style={{ padding: "10px 20px", fontSize: "15px" }}
                  onClick={clearCSV}
                >
                  CLEAR RESULTS
                </button>
              </div>

              <div className="table-toolbar">
                <div className="search-input-wrap">
                  <span className="search-icon">
                    <SearchIcon />
                  </span>
                  <input
                    type="text"
                    placeholder="Search by Flow # or class..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1);
                    }}
                  />
                  {searchTerm && (
                    <button
                      className="search-clear-btn"
                      onClick={() => {
                        setSearchTerm("");
                        setCurrentPage(1);
                      }}
                      title="Clear search"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <div className="filter-pills-group">
                  {["ALL", ...CLASSES.map((c) => c.name)].map((clsName) => {
                    const clsCount =
                      clsName === "ALL"
                        ? allPredictions.length
                        : allPredictions.filter((r) => r.prediction === clsName).length;
                    return (
                      <button
                        key={clsName}
                        className={`filter-pill-btn ${filterClass === clsName ? "active" : ""}`}
                        onClick={() => {
                          setFilterClass(clsName);
                          setCurrentPage(1);
                        }}
                      >
                        {clsName} ({clsCount})
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "16px", color: "var(--text-secondary)" }}>
                  <span>Page Size:</span>
                  <select
                    style={{
                      background: "#FFFFFF",
                      color: "var(--text-main)",
                      border: "1px solid var(--border-light)",
                      borderRadius: "8px",
                      padding: "9px 14px",
                      fontSize: "15px",
                      outline: "none",
                      fontWeight: "600",
                    }}
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(Number(e.target.value));
                      setCurrentPage(1);
                    }}
                  >
                    <option value={15}>15 flows</option>
                    <option value={25}>25 flows</option>
                    <option value={50}>50 flows</option>
                    <option value={100}>100 flows</option>
                  </select>
                </div>
              </div>

              <div className="table-container">
                <table className={`soc-table ${compactTable ? "compact" : ""}`}>
                  <thead>
                    <tr>
                      <th>FLOW #</th>
                      <th>CLASSIFICATION</th>
                      <th>SEVERITY</th>
                      <th>CATEGORY</th>
                      <th>CONFIDENCE</th>
                      <th>PROBABILITY DISTRIBUTION</th>
                      <th>ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedRows.length === 0 ? (
                      <tr>
                        <td colSpan={7} style={{ textAlign: "center", padding: "36px", color: "var(--text-secondary)" }}>
                          No flow records match the selected query.
                        </td>
                      </tr>
                    ) : (
                      paginatedRows.map((row) => {
                        const isAttack = row.prediction !== "BENIGN";
                        const meta = CLASS_META_MAP[row.prediction] || {
                          severity: isAttack ? "Critical" : "Safe",
                          severityClass: isAttack ? "critical" : "safe",
                        };
                        return (
                          <tr key={row.row_index}>
                            <td>
                              <strong style={{ fontFamily: "var(--font-family-mono)", color: "var(--text-main)" }}>
                                #{row.row_index}
                              </strong>
                            </td>
                            <td>
                              <span className={`class-badge ${row.prediction.toLowerCase()}`}>
                                {isAttack ? "⚠" : "✓"} {row.prediction}
                              </span>
                            </td>
                            <td>
                              <span className={`severity-pill ${meta.severityClass}`}>
                                {meta.severity}
                              </span>
                            </td>
                            <td>
                              <span className={`traffic-category-badge ${isAttack ? "malicious" : "normal"}`}>
                                {isAttack ? "● MALICIOUS ATTACK" : "● NORMAL TRAFFIC"}
                              </span>
                            </td>
                            <td>
                              <div className="confidence-cell">
                                <div className="confidence-track">
                                  <div
                                    className={`confidence-fill ${isAttack ? "attack" : "benign"}`}
                                    style={{ width: `${Math.max(row.confidence * 100, 2)}%` }}
                                  ></div>
                                </div>
                                <strong style={{ fontFamily: "var(--font-family-mono)", fontSize: "16px" }}>
                                  {(row.confidence * 100).toFixed(2)}%
                                </strong>
                              </div>
                            </td>
                            <td>
                              <div style={{ fontSize: "15px", color: "var(--text-secondary)", display: "flex", gap: "12px" }}>
                                {Object.entries(row.probabilities || {})
                                  .slice(0, 3)
                                  .map(([c, p]) => (
                                    <span key={c}>
                                      {c}: {(p * 100).toFixed(1)}%
                                    </span>
                                  ))}
                              </div>
                            </td>
                            <td>
                              <button
                                className="secondary-button"
                                style={{ padding: "8px 16px", fontSize: "15px" }}
                                onClick={() => inspectFlowRow(row)}
                                title="Drill down into Threat Detection explainability"
                              >
                                Explain →
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              {/* TRUNCATION NOTICE BANNER */}
              <div className="truncation-notice">
                <span>ℹ</span>
                <div>
                  <strong>Display Notice:</strong> Row-wise telemetry inspection is capped at the first 1,000 predictions
                  returned by the backend for rapid browser rendering. Summary scorecards reflect all {csvResult.total_flows.toLocaleString()} analyzed records.
                </div>
              </div>

              {/* PAGINATION CONTROLS */}
              <div className="pagination-row">
                <span>
                  Showing {filteredPredictions.length === 0 ? 0 : (safePage - 1) * pageSize + 1} -{" "}
                  {Math.min(safePage * pageSize, filteredPredictions.length)} of {filteredPredictions.length.toLocaleString()} displayed flows
                </span>

                <div className="pagination-controls">
                  <button className="page-btn" disabled={safePage === 1} onClick={() => setCurrentPage(1)}>
                    « First
                  </button>
                  <button className="page-btn" disabled={safePage === 1} onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}>
                    ← Previous
                  </button>
                  <span style={{ margin: "0 10px", fontWeight: "700" }}>
                    Page {safePage} of {totalPages}
                  </span>
                  <button className="page-btn" disabled={safePage >= totalPages} onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}>
                    Next →
                  </button>
                  <button className="page-btn" disabled={safePage >= totalPages} onClick={() => setCurrentPage(totalPages)}>
                    Last »
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </section>
    );
  };

  // --------------------------------------------------
  // VIEW 4: THREAT DETECTION & EXPLAINABILITY
  // --------------------------------------------------

  const renderThreatDetection = () => {
    const attentionWeights = result?.attention?.weights || [];
    const maxAttention = attentionWeights.length ? Math.max(...attentionWeights) : 0;
    const minAttention = attentionWeights.length ? Math.min(...attentionWeights) : 0;
    const isUniformAttention = attentionWeights.length > 0 && Math.abs(maxAttention - minAttention) < 1e-4;

    return (
      <section>
        <div className="page-intro">
          <div className="eyebrow-tag">
            <AlertTriangleIcon /> 03 / EXPLAINABLE AI (XAI)
          </div>
          <h1 className="page-title">Threat Detection &amp; <span>Explainability</span></h1>
          <p className="page-description">
            Multi-class deep neural classification paired with 19-segment temporal attention weighting
            revealing model focus across sequence windows.
          </p>
        </div>

        {!result ? (
          <div className="overview-empty-box">
            <div className="overview-empty-icon">
              <AlertTriangleIcon />
            </div>
            <h3>Awaiting Traffic Vector Submission</h3>
            <p>
              Submit 78 numerical flow metrics from the Traffic Analysis page or load an authentic
              CIC-IDS2017 attack preset to view detailed AI detection results.
            </p>
            <button className="primary-button" onClick={() => navigate("traffic")}>
              <RadarIcon /> GO TO TRAFFIC ANALYSIS →
            </button>
          </div>
        ) : (
          <>
            {/* PRESET VERIFICATION BANNER */}
            {presetInfo && (
              <div className="preset-verification-banner">
                <div>
                  <strong style={{ display: "block", fontSize: "17px", color: "var(--text-main)", marginBottom: "4px" }}>
                    Authentic Benchmark Sample: {presetInfo.className}
                  </strong>
                  <span style={{ fontSize: "15px", color: "var(--text-secondary)" }}>
                    Source PCAP: {presetInfo.sourceFile} | Ground Truth: {presetInfo.originalLabel}
                  </span>
                </div>

                <div className="preset-match-tag">
                  ✓ VERIFIED MATCH ({presetInfo.expectedPrediction} ➔ {result.prediction})
                </div>
              </div>
            )}

            {/* PREDICTION HERO CARD */}
            <div className="prediction-hero-card">
              <div className="prediction-hero-main">
                <div className={`prediction-hero-icon ${result.prediction.toLowerCase()}`}>
                  {result.prediction === "BENIGN" ? <CheckCircleIcon /> : <AlertTriangleIcon />}
                </div>
                <div className="prediction-hero-title">
                  <h2>{result.prediction}</h2>
                  <span>
                    {result.prediction === "BENIGN"
                      ? "NORMAL NON-MALICIOUS NETWORK TRAFFIC"
                      : "MALICIOUS INTRUSION SIGNATURE CONFIRMED"}
                  </span>
                </div>
              </div>

              <div className="prediction-confidence-box">
                <ConfidenceRing
                  percentage={result.confidence * 100}
                  isAttack={result.prediction !== "BENIGN"}
                />
                <div className="prediction-confidence-text">
                  <span>PREDICTION CONFIDENCE</span>
                  <strong>{(result.confidence * 100).toFixed(2)}%</strong>
                </div>
              </div>
            </div>

            {/* 19-SEGMENT ATTENTION WEIGHTS VISUALIZATION */}
            {attentionWeights.length > 0 && (
              <div className="attention-card">
                <div className="soc-card-header">
                  <div>
                    <div className="card-kicker">EXPLAINABLE AI ATTENTION DISTRIBUTION</div>
                    <h2 className="card-title">HybridIDSNet Temporal Attention Weights (19 Segments)</h2>
                  </div>
                  <div className="preset-tag">● 19 SEQUENCE WINDOWS</div>
                </div>

                {/* EXACT REQUIRED EXPLANATION TEXT */}
                <div className="attention-notice-box">
                  &ldquo;The 19 attention weights correspond to temporal feature representations produced after
                  two 1D convolutional layers with max-pooling (78 -&gt; 39 -&gt; 19). They represent the
                  model&apos;s focus across pooled temporal feature segments rather than individual raw features.&rdquo;
                </div>

                <div className="attention-chart-scroll">
                  <div className="attention-chart-area">
                    {attentionWeights.map((w, idx) => {
                      const isPeak = !isUniformAttention && w === maxAttention;
                      const heightPct = maxAttention > 0 ? (w / maxAttention) * 100 : 0;
                      const segNum = idx + 1 < 10 ? "0" + (idx + 1) : String(idx + 1);
                      const featStart = idx * 4 + 1;
                      const featEnd = Math.min(78, featStart + 3);
                      const isHovered = hoveredSegment === idx;
                      const tooltipStyle =
                        idx <= 1
                          ? { left: "0", transform: "none" }
                          : idx >= 17
                          ? { left: "auto", right: "0", transform: "none" }
                          : undefined;

                      return (
                        <div
                          key={idx}
                          className="attention-bar-col"
                          onMouseEnter={() => setHoveredSegment(idx)}
                          onMouseLeave={() => setHoveredSegment(null)}
                        >
                          {isHovered && (
                            <div className="chart-tooltip-box" style={tooltipStyle}>
                              <strong>
                                Segment S{segNum} {isPeak ? "• PEAK FOCUS" : ""}
                              </strong>
                              <span>
                                Weight: {(w * 100).toFixed(2)}% • Features ~{featStart}–{featEnd}
                              </span>
                            </div>
                          )}

                          <span className="attention-bar-value">{(w * 100).toFixed(1)}%</span>
                          <div
                            className={`attention-bar-track ${isPeak ? "peak" : ""}`}
                            style={{ height: `${Math.max(heightPct, 6)}%` }}
                          >
                            {isPeak && <span className="peak-tag">PEAK</span>}
                          </div>
                          <span className="attention-bar-label">S{segNum}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="attention-meta-grid">
                  <div className="attention-meta-card">
                    <span>PEAK ATTENTION FOCUS</span>
                    <strong>
                      {isUniformAttention
                        ? "Batch Row Baseline (Uniform 5.26%)"
                        : `Segment S${attentionWeights.indexOf(maxAttention) + 1} (${(maxAttention * 100).toFixed(2)}%)`}
                    </strong>
                  </div>
                  <div className="attention-meta-card">
                    <span>RECEPTIVE WINDOW</span>
                    <strong>~4 Pooled Features / Segment</strong>
                  </div>
                  <div className="attention-meta-card">
                    <span>ATTENTION MECHANISM</span>
                    <strong>Bahdanau Additive (128 units)</strong>
                  </div>
                </div>
              </div>
            )}

            {/* FULL CLASS PROBABILITY BARS */}
            <div className="soc-card" style={{ marginBottom: "32px" }}>
              <div className="soc-card-header">
                <div>
                  <div className="card-kicker">SOFTMAX OUTPUT</div>
                  <h2 className="card-title">Full Multi-Class Probability Distribution</h2>
                </div>
              </div>

              <div className="interactive-bar-list">
                {Object.entries(result.probabilities || {})
                  .sort((a, b) => b[1] - a[1])
                  .map(([name, probability]) => {
                    const isActive = name === result.prediction;
                    const meta = CLASS_META_MAP[name] || { color: "var(--primary)", severity: "Info", severityClass: "safe" };
                    return (
                      <div key={name} className="interactive-bar-row">
                        <div className="interactive-bar-header">
                          <span className="interactive-bar-label" style={{ color: isActive ? "var(--primary)" : "var(--text-main)" }}>
                            <span className="legend-dot" style={{ backgroundColor: meta.color }}></span>
                            {name}
                            {isActive && <span className="metric-badge-chip">PREDICTED</span>}
                          </span>
                          <span
                            className="interactive-bar-stats"
                            style={{ color: isActive ? "var(--primary)" : "var(--text-secondary)" }}
                          >
                            {(probability * 100).toFixed(2)}%
                          </span>
                        </div>
                        <div className="interactive-bar-track">
                          <div
                            className="interactive-bar-fill"
                            style={{
                              width: `${Math.max(probability * 100, probability > 0 ? 0.8 : 0)}%`,
                              backgroundColor: isActive ? "var(--primary)" : "#94A3B8",
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </>
        )}

        {/* SUPPORTED THREAT CATEGORIES GRID */}
        <div className="soc-card">
          <div className="soc-card-header">
            <div>
              <div className="card-kicker">DETECTION MATRIX</div>
              <h2 className="card-title">Supported Intrusion Categories</h2>
            </div>
          </div>

          <div className="preset-grid">
            {CLASSES.map((item) => (
              <div key={item.name} className={`preset-btn ${item.type}`} style={{ cursor: "default" }}>
                <div className="preset-btn-top">
                  <span className="preset-icon">{item.icon}</span>
                  <div>
                    <strong>{item.name}</strong>
                    <span className="preset-meta-chip" style={{ display: "inline-block", marginTop: "3px" }}>
                      Severity: {item.severity}
                    </span>
                  </div>
                </div>
                <span className="preset-btn-sub">{item.description}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // --------------------------------------------------
  // VIEW 5: MODEL PERFORMANCE
  // --------------------------------------------------

  const renderModelPerformance = () => {
    const selectedPlot = EVAL_PLOTS.find((p) => p.id === activePlot) || EVAL_PLOTS[0];

    return (
      <section>
        <div className="page-intro">
          <div className="eyebrow-tag">
            <ChartBarIcon /> 04 / BENCHMARKS &amp; EVALUATION
          </div>
          <h1 className="page-title">Model Performance <span>Benchmarks</span></h1>
          <p className="page-description">
            Authentic evaluation results obtained on the official CIC-IDS2017 test partition and 100,000
            unseen held-out samples.
          </p>
        </div>

        {/* DUAL BENCHMARK COMPARISON SCORECARDS */}
        <div style={{ marginBottom: "32px" }}>
          <div className="card-kicker" style={{ marginBottom: "14px" }}>BENCHMARK 1: CIC-IDS2017 PRIMARY TEST SET</div>
          <div className="metrics-grid five-col">
            <div className="metric-card primary">
              <span className="metric-label">ACCURACY</span>
              <div className="metric-value">97.43%</div>
              <div className="metric-sub">Primary test partition</div>
            </div>
            <div className="metric-card">
              <span className="metric-label">PRECISION</span>
              <div className="metric-value">98.19%</div>
              <div className="metric-sub">Weighted precision</div>
            </div>
            <div className="metric-card">
              <span className="metric-label">RECALL</span>
              <div className="metric-value">97.43%</div>
              <div className="metric-sub">Weighted recall</div>
            </div>
            <div className="metric-card">
              <span className="metric-label">F1-SCORE</span>
              <div className="metric-value">97.69%</div>
              <div className="metric-sub">Weighted harmonic mean</div>
            </div>
            <div className="metric-card benign">
              <span className="metric-label">ROC-AUC</span>
              <div className="metric-value">99.86%</div>
              <div className="metric-sub">Multi-class OvR</div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: "32px" }}>
          <div className="card-kicker" style={{ marginBottom: "14px" }}>BENCHMARK 2: 100,000 UNSEEN HELD-OUT SAMPLES</div>
          <div className="metrics-grid five-col">
            <div className="metric-card primary">
              <span className="metric-label">ACCURACY</span>
              <div className="metric-value">97.26%</div>
              <div className="metric-sub">100,000 raw flows</div>
            </div>
            <div className="metric-card">
              <span className="metric-label">PRECISION</span>
              <div className="metric-value">97.94%</div>
              <div className="metric-sub">Weighted precision</div>
            </div>
            <div className="metric-card">
              <span className="metric-label">RECALL</span>
              <div className="metric-value">97.26%</div>
              <div className="metric-sub">Weighted recall</div>
            </div>
            <div className="metric-card">
              <span className="metric-label">F1-SCORE</span>
              <div className="metric-value">97.50%</div>
              <div className="metric-sub">Weighted harmonic mean</div>
            </div>
            <div className="metric-card benign">
              <span className="metric-label">ROC-AUC</span>
              <div className="metric-value">99.69%</div>
              <div className="metric-sub">Multi-class OvR</div>
            </div>
          </div>
        </div>

        {/* CLASS-WISE HELD-OUT CLASSIFICATION REPORT TABLE */}
        <div className="soc-card" style={{ marginBottom: "32px" }}>
          <div className="soc-card-header">
            <div>
              <div className="card-kicker">CLASSIFICATION REPORT</div>
              <h2 className="card-title">Class-Wise Held-Out Performance (100,000 Samples)</h2>
            </div>
          </div>

          <div className="table-container">
            <table className="soc-table">
              <thead>
                <tr>
                  <th>ATTACK CLASS</th>
                  <th>PRECISION</th>
                  <th>RECALL</th>
                  <th>F1-SCORE</th>
                  <th>SUPPORT</th>
                  <th>DESCRIPTION</th>
                </tr>
              </thead>
              <tbody>
                {HELDOUT_REPORT.map((row) => (
                  <tr key={row.className}>
                    <td>
                      <span className={`class-badge ${row.className.toLowerCase()}`}>
                        {row.className}
                      </span>
                    </td>
                    <td><strong style={{ fontFamily: "var(--font-family-mono)", color: "var(--text-main)" }}>{(parseFloat(row.precision) * 100).toFixed(1)}%</strong></td>
                    <td><strong style={{ fontFamily: "var(--font-family-mono)", color: "var(--text-main)" }}>{(parseFloat(row.recall) * 100).toFixed(1)}%</strong></td>
                    <td><strong style={{ fontFamily: "var(--font-family-mono)", color: "var(--text-main)" }}>{(parseFloat(row.f1) * 100).toFixed(1)}%</strong></td>
                    <td style={{ fontFamily: "var(--font-family-mono)" }}>{row.support}</td>
                    <td style={{ color: "var(--text-secondary)" }}>{row.desc}</td>
                  </tr>
                ))}
                <tr style={{ background: "#F8FAFC", fontWeight: "700" }}>
                  <td>Macro Average</td>
                  <td>71.0%</td>
                  <td>94.0%</td>
                  <td>74.0%</td>
                  <td>100,000</td>
                  <td style={{ color: "var(--text-secondary)" }}>Unweighted class mean</td>
                </tr>
                <tr style={{ background: "var(--secondary)", fontWeight: "800" }}>
                  <td style={{ color: "var(--primary)" }}>Weighted Average</td>
                  <td style={{ color: "var(--primary)" }}>97.94%</td>
                  <td style={{ color: "var(--primary)" }}>97.26%</td>
                  <td style={{ color: "var(--primary)" }}>97.50%</td>
                  <td>100,000</td>
                  <td style={{ color: "var(--text-secondary)" }}>Support-weighted overall</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* AUTHENTIC EVALUATION VISUALIZATIONS GALLERY */}
        <div className="perf-plot-card">
          <div className="soc-card-header">
            <div>
              <div className="card-kicker">EVALUATION GALLERY</div>
              <h2 className="card-title">Authentic Generated Evaluation Plots</h2>
            </div>
          </div>

          <div className="perf-tabs-row">
            {EVAL_PLOTS.map((plot) => (
              <button
                key={plot.id}
                className={`perf-tab-button ${activePlot === plot.id ? "active" : ""}`}
                onClick={() => {
                  setActivePlot(plot.id);
                  setPlotLoadError(false);
                  setPlotLoading(true);
                }}
              >
                <span>{plot.icon}</span>
                {plot.label}
              </button>
            ))}
          </div>

          <h3 style={{ fontSize: "21px", color: "var(--text-main)", margin: "16px 0 12px" }}>
            {selectedPlot.title}
          </h3>

          <div className="perf-plot-frame">
            {plotLoading && !plotLoadError && (
              <div style={{ padding: "24px", display: "flex", alignItems: "center", gap: "12px", color: "var(--text-secondary)" }}>
                <span className="ui-spinner primary" />
                <span>Loading evaluation visualization...</span>
              </div>
            )}

            {plotLoadError ? (
              <div className="dominant-threat-banner" style={{ margin: "16px 0" }}>
                ⚠ Evaluation image unavailable at <code>{selectedPlot.src}</code>. Ensure static assets in <code>public/eval/</code> are present.
              </div>
            ) : (
              <img
                src={selectedPlot.src}
                alt={selectedPlot.title}
                onLoad={() => setPlotLoading(false)}
                onError={() => {
                  setPlotLoading(false);
                  setPlotLoadError(true);
                }}
              />
            )}
          </div>

          <div className="perf-plot-caption">
            <strong>Evaluation Analysis:</strong> {selectedPlot.description}
          </div>
        </div>

        <ArchitectureDiagram />
      </section>
    );
  };

  // --------------------------------------------------
  // VIEW 6: SETTINGS
  // --------------------------------------------------

  const renderSettings = () => (
    <section>
      <div className="page-intro">
        <div className="eyebrow-tag">
          <SlidersIcon /> SYSTEM / CONFIGURATION
        </div>
        <h1 className="page-title">System <span>Settings</span></h1>
        <p className="page-description">
          Configure API endpoints, verify backend connectivity, review loaded model specifications,
          and adjust UI preferences.
        </p>
      </div>

      <div className="settings-group-card">
        <div className="soc-card-header">
          <div>
            <div className="card-kicker">BACKEND REST CONNECTIVITY</div>
            <h2 className="card-title">FastAPI Backend Endpoint</h2>
          </div>
          <span className={`api-pill ${apiStatus === "Online" ? "online" : "offline"}`}>
            <span className={`pulse-dot ${apiStatus === "Online" ? "online" : ""}`}></span>
            API {apiStatus} {apiLatency !== null && `(${apiLatency}ms)`}
          </span>
        </div>

        <p style={{ fontSize: "17px", color: "var(--text-secondary)", margin: "0 0 18px", lineHeight: "1.65" }}>
          Target host and port for model inference, CSV ingestion, and telemetry polling (default: {DEFAULT_API_URL}).
        </p>

        <div className="settings-input-row">
          <input
            type="text"
            className="settings-text-input"
            value={apiUrl}
            onChange={(e) => setApiUrl(e.target.value.trim())}
            placeholder="http://127.0.0.1:8000"
          />

          <button
            className="primary-button"
            onClick={handleTestConnection}
            disabled={isTestingConn}
          >
            {isTestingConn ? <span className="ui-spinner" /> : <ActivityIcon />}
            {isTestingConn ? "PINGING..." : "TEST CONNECTION"}
          </button>

          {apiUrl !== DEFAULT_API_URL && (
            <button
              className="secondary-button"
              onClick={() => {
                setApiUrl(DEFAULT_API_URL);
                checkAPI(DEFAULT_API_URL);
              }}
            >
              RESET DEFAULT
            </button>
          )}
        </div>
      </div>

      <div className="settings-group-card">
        <div className="soc-card-header">
          <div>
            <div className="card-kicker">MODEL SPECIFICATIONS</div>
            <h2 className="card-title">Loaded Runtime Specifications</h2>
          </div>
          <div className="preset-tag">● PYTORCH 2.10.0</div>
        </div>

        <div className="attention-meta-grid" style={{ marginTop: "18px" }}>
          <div className="attention-meta-card">
            <span>ARCHITECTURE</span>
            <strong>HybridIDSNet (1D-CNN + BiLSTM + Bahdanau Attention + MLP)</strong>
          </div>
          <div className="attention-meta-card">
            <span>CHECKPOINT PATH</span>
            <strong>models/hybridids_best.pt (Frozen)</strong>
          </div>
          <div className="attention-meta-card">
            <span>TRAINABLE PARAMETERS</span>
            <strong>106,885 Parameters</strong>
          </div>
          <div className="attention-meta-card">
            <span>PREPROCESSING SCALER</span>
            <strong>models/cic_scaler.pkl (StandardScaler)</strong>
          </div>
          <div className="attention-meta-card">
            <span>INPUT TENSOR SHAPE</span>
            <strong>[batch_size, 78, 1]</strong>
          </div>
          <div className="attention-meta-card">
            <span>SUPPORTED CLASSES</span>
            <strong>5 (BENIGN, BruteForce, DoS, Probe, WebAttack)</strong>
          </div>
        </div>
      </div>

      <div className="settings-group-card">
        <div className="soc-card-header">
          <div>
            <div className="card-kicker">DASHBOARD PREFERENCES</div>
            <h2 className="card-title">Telemetry &amp; Interface Toggles</h2>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
            <div>
              <strong style={{ display: "block", fontSize: "17px", color: "var(--text-main)" }}>API Auto Refresh</strong>
              <span style={{ fontSize: "15px", color: "var(--text-secondary)" }}>
                Automatically poll backend health and latency every 10 seconds.
              </span>
            </div>
            <div
              role="switch"
              aria-checked={autoRefresh}
              tabIndex={0}
              className={`toggle-switch ${autoRefresh ? "on" : ""}`}
              onClick={() => setAutoRefresh(!autoRefresh)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setAutoRefresh(!autoRefresh);
              }}
            >
              <div className="toggle-handle"></div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
            <div>
              <strong style={{ display: "block", fontSize: "17px", color: "var(--text-main)" }}>Security Alert Badges</strong>
              <span style={{ fontSize: "15px", color: "var(--text-secondary)" }}>
                Display notification counter badges when intrusions are detected in CSV analysis.
              </span>
            </div>
            <div
              role="switch"
              aria-checked={notifications}
              tabIndex={0}
              className={`toggle-switch ${notifications ? "on" : ""}`}
              onClick={() => setNotifications(!notifications)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setNotifications(!notifications);
              }}
            >
              <div className="toggle-handle"></div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
            <div>
              <strong style={{ display: "block", fontSize: "17px", color: "var(--text-main)" }}>Compact Table Density</strong>
              <span style={{ fontSize: "15px", color: "var(--text-secondary)" }}>
                Reduce row padding in the Batch Traffic Inspection table.
              </span>
            </div>
            <div
              role="switch"
              aria-checked={compactTable}
              tabIndex={0}
              className={`toggle-switch ${compactTable ? "on" : ""}`}
              onClick={() => setCompactTable(!compactTable)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setCompactTable(!compactTable);
              }}
            >
              <div className="toggle-handle"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // --------------------------------------------------
  // VIEW 7: DOCUMENTATION
  // --------------------------------------------------

  const renderDocumentation = () => (
    <section>
      <div className="page-intro">
        <div className="eyebrow-tag">
          <BookOpenIcon /> SYSTEM / DOCUMENTATION
        </div>
        <h1 className="page-title">Technical <span>Documentation</span></h1>
        <p className="page-description">
          Architecture overview, deep learning methodology, pipeline flow, and backend REST endpoint
          specifications.
        </p>
      </div>

      <div className="dashboard-analytics-grid">
        <div className="soc-card">
          <div className="card-kicker">PROBLEM STATEMENT &amp; MOTIVATION</div>
          <h2 className="card-title">Intrusion Detection Challenge</h2>
          <p style={{ fontSize: "17px", color: "var(--text-secondary)", lineHeight: "1.65", margin: "16px 0" }}>
            Traditional signature-based IDS solutions fail against novel zero-day attacks and polymorphic
            threats. DeepShieldIDS combines spatial feature mapping with temporal sequence modeling to
            detect subtle anomalies across high-dimensional network flow metrics.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div className="attention-meta-card">
              <span>01 / EXTRACTION</span>
              <strong>78 High-Dimensional Features from PCAP Flow Records</strong>
            </div>
            <div className="attention-meta-card">
              <span>02 / STANDARDIZATION</span>
              <strong>StandardScaler Normalization (models/cic_scaler.pkl)</strong>
            </div>
            <div className="attention-meta-card">
              <span>03 / TEMPORAL POOLING</span>
              <strong>1D-CNN Downsampling (78 -&gt; 39 -&gt; 19 Sequence Steps)</strong>
            </div>
            <div className="attention-meta-card">
              <span>04 / CONTEXT MODELING</span>
              <strong>BiLSTM + Bahdanau Additive Attention</strong>
            </div>
          </div>
        </div>

        <div className="soc-card">
          <div className="card-kicker">API SPECIFICATION</div>
          <h2 className="card-title">Backend REST Endpoints</h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginTop: "16px" }}>
            <div className="attention-meta-card">
              <span style={{ color: "var(--primary)" }}>POST /predict/csv</span>
              <strong style={{ fontSize: "16px" }}>Multipart CSV upload: returns summary metrics and row predictions</strong>
            </div>
            <div className="attention-meta-card">
              <span style={{ color: "var(--primary)" }}>POST /predict</span>
              <strong style={{ fontSize: "16px" }}>Single flow JSON: returns prediction, confidence, and 19 attention weights</strong>
            </div>
            <div className="attention-meta-card">
              <span style={{ color: "var(--success)" }}>GET /demo/presets</span>
              <strong style={{ fontSize: "16px" }}>Lists verified authentic samples for all 5 benchmark attack classes</strong>
            </div>
            <div className="attention-meta-card">
              <span style={{ color: "var(--warning)" }}>GET /health</span>
              <strong style={{ fontSize: "16px" }}>Health check reporting model and scaler loading status</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="soc-card" style={{ marginBottom: "32px" }}>
        <div className="card-kicker">BENCHMARK DATASETS &amp; EXPERIMENTAL SCOPE</div>
        <h2 className="card-title">Dataset Usage &amp; Cross-Dataset Status</h2>
        <div className="attention-meta-grid" style={{ marginTop: "18px" }}>
          <div className="attention-meta-card">
            <span>PRIMARY DATASET (ACTIVE MODEL)</span>
            <strong>CIC-IDS2017 — 8 PCAP CSV Captures (78 Numerical Features)</strong>
          </div>
          <div className="attention-meta-card">
            <span>TRAINING, SCALING &amp; INFERENCE</span>
            <strong>HybridIDSNet (hybridids_best.pt) &amp; cic_scaler.pkl built strictly on CIC-IDS2017</strong>
          </div>
          <div className="attention-meta-card">
            <span>SECONDARY DATASET IN REPOSITORY</span>
            <strong>UNSW-NB15 — 175,341 Train / 82,332 Test Rows (45 Columns, 0 Exact Name Overlap)</strong>
          </div>
          <div className="attention-meta-card">
            <span>CROSS-DATASET EVALUATION STATUS</span>
            <strong>Scaffold Only (src/cross_dataset_eval.py incomplete; no UNSW-NB15 metrics saved)</strong>
          </div>
        </div>
      </div>

      <div className="soc-card" style={{ marginBottom: "32px" }}>
        <div className="card-kicker">END-TO-END PIPELINE WORKFLOW</div>
        <h2 className="card-title">HybridIDSNet Data Flow Pipeline</h2>
        <div className="doc-pipeline-grid">
          <div className="doc-step-node">
            <small>STEP 01</small>
            <strong>RAW CSV</strong>
            <small>78 Features</small>
          </div>
          <div className="doc-arrow">→</div>
          <div className="doc-step-node">
            <small>STEP 02</small>
            <strong>SCALER</strong>
            <small>cic_scaler.pkl</small>
          </div>
          <div className="doc-arrow">→</div>
          <div className="doc-step-node">
            <small>STEP 03</small>
            <strong>1D-CNN</strong>
            <small>78→39→19</small>
          </div>
          <div className="doc-arrow">→</div>
          <div className="doc-step-node">
            <small>STEP 04</small>
            <strong>BiLSTM</strong>
            <small>128 Units</small>
          </div>
          <div className="doc-arrow">→</div>
          <div className="doc-step-node">
            <small>STEP 05</small>
            <strong>ATTENTION</strong>
            <small>19 Weights</small>
          </div>
          <div className="doc-arrow">→</div>
          <div className="doc-step-node">
            <small>STEP 06</small>
            <strong>DENSE MLP</strong>
            <small>128→ReLU→Drop</small>
          </div>
          <div className="doc-arrow">→</div>
          <div className="doc-step-node" style={{ borderColor: "var(--primary)" }}>
            <small>STEP 07</small>
            <strong style={{ color: "var(--primary)" }}>SOFTMAX</strong>
            <small>5 Classes</small>
          </div>
        </div>
      </div>
    </section>
  );

  // --------------------------------------------------
  // MAIN APP SHELL RENDER
  // --------------------------------------------------

  return (
    <div className="app-shell">
      {/* MOBILE BACKDROP OVERLAY */}
      <div
        className={`mobile-overlay ${mobileMenuOpen ? "mobile-open" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* SIDEBAR NAVIGATION (WHITE WITH ROYAL BLUE HIGHLIGHTS) */}
      <aside className={`sidebar ${mobileMenuOpen ? "mobile-open" : ""}`}>
        <div className="brand">
          <div className="brand-logo-badge">
            <ShieldCheckIcon />
          </div>
          <div className="brand-text">
            <h1>DeepShield<span>IDS</span></h1>
            <span className="brand-subtitle">Enterprise SOC Platform</span>
          </div>
        </div>

        <div className="environment-tag">
          <span>ENVIRONMENT</span>
          <strong>PRODUCTION</strong>
        </div>

        <nav className="navigation" aria-label="Main Navigation">
          <div className="nav-label">SECURITY TELEMETRY</div>

          <button
            className={`nav-item ${activePage === "dashboard" ? "active" : ""}`}
            onClick={() => navigate("dashboard")}
          >
            <span className="nav-icon"><GridIcon /></span>
            <span>Dashboard</span>
          </button>

          <button
            className={`nav-item ${activePage === "traffic" ? "active" : ""}`}
            onClick={() => navigate("traffic")}
          >
            <span className="nav-icon"><RadarIcon /></span>
            <span>Traffic Analysis</span>
          </button>

          <button
            className={`nav-item ${activePage === "batch" ? "active" : ""}`}
            onClick={() => navigate("batch")}
          >
            <span className="nav-icon"><TableIcon /></span>
            <span>Batch Traffic Inspection</span>
          </button>

          <button
            className={`nav-item ${activePage === "threat" ? "active" : ""}`}
            onClick={() => navigate("threat")}
          >
            <span className="nav-icon"><AlertTriangleIcon /></span>
            <span>Threat Detection</span>
          </button>

          <button
            className={`nav-item ${activePage === "performance" ? "active" : ""}`}
            onClick={() => navigate("performance")}
          >
            <span className="nav-icon"><ChartBarIcon /></span>
            <span>Model Performance</span>
          </button>

          <div className="nav-label">SYSTEM &amp; DOCS</div>

          <button
            className={`nav-item ${activePage === "settings" ? "active" : ""}`}
            onClick={() => navigate("settings")}
          >
            <span className="nav-icon"><SlidersIcon /></span>
            <span>Settings</span>
          </button>

          <button
            className={`nav-item ${activePage === "documentation" ? "active" : ""}`}
            onClick={() => navigate("documentation")}
          >
            <span className="nav-icon"><BookOpenIcon /></span>
            <span>Documentation</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-status-card">
            <span className={`status-indicator ${apiStatus === "Online" ? "online" : "offline"}`}></span>
            <div className="sidebar-status-text">
              <strong>{apiStatus === "Online" ? "FastAPI Online" : "FastAPI Offline"}</strong>
              <small>{apiStatus === "Online" ? `${apiLatency !== null ? apiLatency + "ms latency" : "Connected"}` : "Service Unavailable"}</small>
            </div>
          </div>
          <div className="sidebar-version">DeepShieldIDS v3.2 Enterprise SOC</div>
        </div>
      </aside>

      {/* MAIN VIEW CONTENT */}
      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="hamburger-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              title="Toggle Navigation Menu"
              aria-label="Toggle Navigation Menu"
            >
              <MenuIcon />
            </button>

            <div className="breadcrumb-area">
              <div className="breadcrumb-trail">
                Security Operations Center <b>/</b> {getPageTitle()}
              </div>
              <h2 className="topbar-page-title">{getPageTitle()}</h2>
            </div>
          </div>

          <div className="topbar-right">
            <div
              className={`api-pill ${apiStatus === "Online" ? "online" : "offline"}`}
              onClick={handleTestConnection}
              title="Click to ping FastAPI backend"
            >
              <span className={`pulse-dot ${apiStatus === "Online" ? "online" : ""}`}></span>
              API {apiStatus}
              {apiLatency !== null && ` (${apiLatency}ms)`}
            </div>

            {notifications && (
              <div
                className="notification-bell"
                title="Detected threat alerts in current session"
                onClick={() => navigate("batch")}
              >
                <BellIcon />
                {csvResult && csvResult.attack_count > 0 && (
                  <span className="notification-pill-badge">
                    {csvResult.attack_count > 99 ? "99+" : csvResult.attack_count}
                  </span>
                )}
              </div>
            )}

            <div className="operator-profile">
              <div className="operator-avatar">DS</div>
              <div className="operator-info">
                <strong>Lead SOC Analyst</strong>
                <small>SOC Operations</small>
              </div>
            </div>
          </div>
        </header>

        <div className="content-container">
          {activePage === "dashboard" && renderDashboard()}
          {activePage === "traffic" && renderTrafficAnalysis()}
          {activePage === "batch" && renderBatchAnalysis()}
          {activePage === "threat" && renderThreatDetection()}
          {activePage === "performance" && renderModelPerformance()}
          {activePage === "settings" && renderSettings()}
          {activePage === "documentation" && renderDocumentation()}
        </div>

        <footer className="soc-footer">
          <div>
            <strong>DeepShieldIDS Enterprise</strong> — Hybrid AI Network Intrusion Detection System
          </div>
          <div>
            HybridIDSNet (CNN + BiLSTM + Attention) • CIC-IDS2017 (78 Features) • Accuracy: 97.43% | ROC-AUC: 99.86%
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
