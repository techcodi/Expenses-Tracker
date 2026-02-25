import {
  BookOpen,
  Building2,
  Car,
  ChartArea,
  ChartBarDecreasingIcon,
  Clapperboard,
  DollarSign,
  Pen,
  Pill,
  Pin,
  Salad,
  Search,
  Trash2,
  Zap,
  Menu,
  X,
  ArrowLeft,
  LayoutDashboard,
  Tag,
  LogOut,
  Plus,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

const USERS = [
  { username: "alex", password: "1234", name: "Alex Johnson", avatar: "AJ" },
  { username: "demo", password: "demo", name: "Demo User", avatar: "DU" },
];

const LABELS = [
  {
    id: "food",
    name: "Food & Dining",
    emoji: <Salad size={18} color="#f97316" />,
    color: "#f97316",
  },
  {
    id: "transport",
    name: "Transport",
    emoji: <Car size={18} color="#3b82f6" />,
    color: "#3b82f6",
  },
  {
    id: "shopping",
    name: "Shopping",
    emoji: <Building2 size={18} color="#ec4899" />,
    color: "#ec4899",
  },
  {
    id: "bills",
    name: "Bills & Utilities",
    emoji: <Zap size={18} color="#eab308" />,
    color: "#eab308",
  },
  {
    id: "health",
    name: "Health",
    emoji: <Pill size={18} color="#22c55e" />,
    color: "#22c55e",
  },
  {
    id: "entertainment",
    name: "Entertainment",
    emoji: <Clapperboard size={18} color="#a855f7" />,
    color: "#a855f7",
  },
  { id: "education", name: "Education", emoji: "📚", color: "#06b6d4" },
  { id: "other", name: "Other", emoji: "📌", color: "#6b7280" },
];

const getLabelById = (id) =>
  LABELS.find((l) => l.id === id) || LABELS[LABELS.length - 1];

const SEED = [
  {
    id: 1,
    title: "Grocery run",
    amount: 87.5,
    label: "food",
    date: "2026-02-20",
    note: "Weekly groceries",
  },
  {
    id: 2,
    title: "Netflix",
    amount: 15.99,
    label: "entertainment",
    date: "2026-02-18",
    note: "",
  },
  {
    id: 3,
    title: "Uber ride",
    amount: 12.4,
    label: "transport",
    date: "2026-02-17",
    note: "Airport trip",
  },
  {
    id: 4,
    title: "Electricity",
    amount: 134.0,
    label: "bills",
    date: "2026-02-15",
    note: "Monthly bill",
  },
  {
    id: 5,
    title: "Gym",
    amount: 49.99,
    label: "health",
    date: "2026-02-12",
    note: "",
  },
  {
    id: 6,
    title: "Books",
    amount: 32.0,
    label: "education",
    date: "2026-02-10",
    note: "React design patterns",
  },
];

function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  useEffect(() => {
    const handler = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return size;
}

function useToast() {
  const [toasts, setToasts] = useState([]);
  const add = (msg, type = "ok") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, msg, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 2800);
  };
  return { toasts, add };
}

function Toast({ toasts }) {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 80,
        right: 16,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        zIndex: 9999,
        pointerEvents: "none",
      }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          style={{
            background:
              t.type === "error"
                ? "#ef4444"
                : t.type === "warn"
                  ? "#f59e0b"
                  : "#1a1a1a",
            color: "#fff",
            padding: "11px 18px",
            borderRadius: 12,
            fontSize: 13,
            fontWeight: 500,
            boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
            animation: "slideIn 0.3s cubic-bezier(.34,1.56,.64,1)",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span>
            {t.type === "error" ? "✕" : t.type === "warn" ? "⚠" : "✓"}
          </span>
          {t.msg}
        </div>
      ))}
    </div>
  );
}

// ─── LOGIN ─────────────────────────────────────────────────────
function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      const user = USERS.find(
        (u) =>
          u.username === username.trim().toLowerCase() &&
          u.password === password,
      );
      if (user) {
        onLogin(user);
      } else {
        setError("Invalid credentials. Try alex / 1234");
        setLoading(false);
      }
    }, 700);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg,#f5f2ee 0%,#e8e3dd 100%)",
        padding: 20,
      }}
    >
      <div
        style={{
          position: "fixed",
          top: -120,
          right: -120,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "rgba(249,115,22,0.08)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "fixed",
          bottom: -80,
          left: -80,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "rgba(59,130,246,0.07)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          background: "#fff",
          borderRadius: 24,
          boxShadow: "0 24px 80px rgba(0,0,0,0.1)",
          overflow: "hidden",
          animation: "popIn 0.45s cubic-bezier(.34,1.56,.64,1)",
        }}
      >
        <div
          style={{
            height: 5,
            background: "linear-gradient(90deg,#f97316,#ec4899,#3b82f6)",
          }}
        />
        <div style={{ padding: "40px 40px 36px" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 56,
                height: 56,
                background: "#1a1a1a",
                borderRadius: 16,
                fontSize: 26,
                marginBottom: 14,
              }}
            >
              💸
            </div>
            <h1
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: 30,
                fontWeight: 400,
                color: "#1a1a1a",
                letterSpacing: "-0.5px",
              }}
            >
              Spendwise
            </h1>
            <p style={{ color: "#888", fontSize: 13, marginTop: 4 }}>
              Your personal expense tracker
            </p>
          </div>
          <form onSubmit={submit}>
            {[
              {
                label: "Username",
                val: username,
                set: setUsername,
                type: "text",
                ph: "e.g. alex",
              },
              {
                label: "Password",
                val: password,
                set: setPassword,
                type: showPw ? "text" : "password",
                ph: "••••••••",
              },
            ].map((f, i) => (
              <div key={i} style={{ marginBottom: i === 0 ? 16 : 20 }}>
                <label
                  style={{
                    display: "block",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#555",
                    marginBottom: 6,
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                  }}
                >
                  {f.label}
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    value={f.val}
                    onChange={(e) => f.set(e.target.value)}
                    placeholder={f.ph}
                    type={f.type}
                    style={{
                      width: "100%",
                      padding: i === 1 ? "12px 42px 12px 14px" : "12px 14px",
                      borderRadius: 10,
                      border: "1.5px solid #e5e5e5",
                      fontSize: 14,
                      outline: "none",
                      background: "#fafafa",
                      fontFamily: "inherit",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#f97316")}
                    onBlur={(e) => (e.target.style.borderColor = "#e5e5e5")}
                  />
                  {i === 1 && (
                    <button
                      type="button"
                      onClick={() => setShowPw(!showPw)}
                      style={{
                        position: "absolute",
                        right: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontSize: 16,
                        color: "#aaa",
                      }}
                    >
                      {showPw ? "🙈" : "👁"}
                    </button>
                  )}
                </div>
              </div>
            ))}
            {error && (
              <div
                style={{
                  background: "#fef2f2",
                  border: "1px solid #fecaca",
                  borderRadius: 8,
                  padding: "10px 14px",
                  fontSize: 13,
                  color: "#dc2626",
                  marginBottom: 16,
                }}
              >
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "13px",
                borderRadius: 10,
                background: loading ? "#ccc" : "#1a1a1a",
                color: "#fff",
                fontSize: 14,
                fontWeight: 600,
                border: "none",
                cursor: loading ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              {loading ? "Signing in..." : "Sign in →"}
            </button>
          </form>
          <div
            style={{
              marginTop: 20,
              padding: "14px",
              background: "#f9f9f9",
              borderRadius: 10,
              fontSize: 12,
              color: "#888",
              textAlign: "center",
            }}
          >
            💡 Demo: <strong style={{ color: "#555" }}>alex</strong> /{" "}
            <strong style={{ color: "#555" }}>1234</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── EXPENSE FORM MODAL ────────────────────────────────────────
function ExpenseModal({ initial, onSave, onClose, isMobile }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [amount, setAmount] = useState(initial?.amount || "");
  const [label, setLabel] = useState(initial?.label || "food");
  const [date, setDate] = useState(
    initial?.date || new Date().toISOString().slice(0, 10),
  );
  const [note, setNote] = useState(initial?.note || "");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!title.trim()) e.title = "Title is required";
    if (!amount || isNaN(amount) || Number(amount) <= 0)
      e.amount = "Enter a valid amount";
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    onSave({
      title: title.trim(),
      amount: parseFloat(amount),
      label,
      date,
      note: note.trim(),
    });
  };

  const inp = (err) => ({
    padding: "11px 13px",
    borderRadius: 10,
    fontSize: 14,
    border: `1.5px solid ${err ? "#fca5a5" : "#e5e5e5"}`,
    background: err ? "#fff5f5" : "#fafafa",
    outline: "none",
    width: "100%",
    fontFamily: "inherit",
    transition: "border-color 0.2s",
  });

  // On mobile, slide up from bottom as sheet
  const modalStyle = isMobile
    ? {
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        zIndex: 1000,
      }
    : {
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 20,
      };

  const panelStyle = isMobile
    ? {
        background: "#fff",
        borderRadius: "24px 24px 0 0",
        width: "100%",
        maxHeight: "92vh",
        overflowY: "auto",
        paddingBottom: "env(safe-area-inset-bottom, 16px)",
        animation: "slideUp 0.3s cubic-bezier(.34,1.56,.64,1)",
      }
    : {
        background: "#fff",
        borderRadius: 24,
        width: "100%",
        maxWidth: 460,
        boxShadow: "0 32px 80px rgba(0,0,0,0.2)",
        animation: "popIn 0.3s cubic-bezier(.34,1.56,.64,1)",
        overflow: "hidden",
      };

  return (
    <div
      style={modalStyle}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div style={panelStyle}>
        {isMobile && (
          <div
            style={{
              width: 40,
              height: 4,
              background: "#e5e5e5",
              borderRadius: 99,
              margin: "12px auto 0",
            }}
          />
        )}
        {!isMobile && (
          <div
            style={{
              height: 4,
              background: "linear-gradient(90deg,#f97316,#ec4899)",
            }}
          />
        )}
        <div
          style={{ padding: isMobile ? "20px 20px 12px" : "28px 28px 24px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 20,
            }}
          >
            <h2
              style={{
                fontFamily: "'Instrument Serif',serif",
                fontSize: 22,
                fontWeight: 400,
              }}
            >
              {initial ? "Edit expense" : "New expense"}
            </h2>
            <button
              onClick={onClose}
              style={{
                background: "#f5f5f5",
                border: "none",
                width: 32,
                height: 32,
                borderRadius: 8,
                cursor: "pointer",
                color: "#888",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ✕
            </button>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label
              style={{
                display: "block",
                fontSize: 11,
                fontWeight: 700,
                color: "#888",
                marginBottom: 5,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              What for?
            </label>
            <input
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setErrors((p) => ({ ...p, title: "" }));
              }}
              placeholder="e.g. Coffee with Sarah"
              style={inp(errors.title)}
              onFocus={(e) => (e.target.style.borderColor = "#f97316")}
              onBlur={(e) =>
                (e.target.style.borderColor = errors.title
                  ? "#fca5a5"
                  : "#e5e5e5")
              }
            />
            {errors.title && (
              <p style={{ color: "#ef4444", fontSize: 11, marginTop: 4 }}>
                {errors.title}
              </p>
            )}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              marginBottom: 14,
            }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#888",
                  marginBottom: 5,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Amount ($)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setErrors((p) => ({ ...p, amount: "" }));
                }}
                placeholder="0.00"
                style={inp(errors.amount)}
                onFocus={(e) => (e.target.style.borderColor = "#f97316")}
                onBlur={(e) =>
                  (e.target.style.borderColor = errors.amount
                    ? "#fca5a5"
                    : "#e5e5e5")
                }
              />
              {errors.amount && (
                <p style={{ color: "#ef4444", fontSize: 11, marginTop: 4 }}>
                  {errors.amount}
                </p>
              )}
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#888",
                  marginBottom: 5,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                style={inp(false)}
                onFocus={(e) => (e.target.style.borderColor = "#f97316")}
                onBlur={(e) => (e.target.style.borderColor = "#e5e5e5")}
              />
            </div>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label
              style={{
                display: "block",
                fontSize: 11,
                fontWeight: 700,
                color: "#888",
                marginBottom: 8,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Label
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
              {LABELS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => setLabel(l.id)}
                  style={{
                    padding: "6px 12px",
                    borderRadius: 99,
                    fontSize: 12,
                    fontWeight: 500,
                    border: `1.5px solid ${label === l.id ? l.color : "#e5e5e5"}`,
                    background: label === l.id ? l.color + "18" : "#fafafa",
                    color: label === l.id ? l.color : "#888",
                    cursor: "pointer",
                    transition: "all 0.15s",
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  <span>{l.emoji}</span>
                  {l.name.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>
          <div style={{ marginBottom: 22 }}>
            <label
              style={{
                display: "block",
                fontSize: 11,
                fontWeight: 700,
                color: "#888",
                marginBottom: 5,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Note{" "}
              <span style={{ fontWeight: 400, textTransform: "none" }}>
                (optional)
              </span>
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              placeholder="Any extra details..."
              style={{ ...inp(false), resize: "vertical", minHeight: 60 }}
              onFocus={(e) => (e.target.style.borderColor = "#f97316")}
              onBlur={(e) => (e.target.style.borderColor = "#e5e5e5")}
            />
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={onClose}
              style={{
                flex: 1,
                padding: "12px",
                borderRadius: 10,
                border: "1.5px solid #e5e5e5",
                background: "#fff",
                color: "#555",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              style={{
                flex: 2,
                padding: "12px",
                borderRadius: 10,
                border: "none",
                background: "#1a1a1a",
                color: "#fff",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {initial ? "Save changes" : "Add expense"} →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DeleteConfirm({ expense, onConfirm, onClose, isMobile }) {
  const modalStyle = isMobile
    ? {
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        zIndex: 1000,
      }
    : {
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 20,
      };
  const panelStyle = isMobile
    ? {
        background: "#fff",
        borderRadius: "24px 24px 0 0",
        width: "100%",
        padding: "24px 24px 36px",
        animation: "slideUp 0.3s cubic-bezier(.34,1.56,.64,1)",
      }
    : {
        background: "#fff",
        borderRadius: 20,
        width: "100%",
        maxWidth: 360,
        padding: "28px",
        boxShadow: "0 32px 80px rgba(0,0,0,0.2)",
        animation: "popIn 0.25s ease",
        textAlign: "center",
      };

  return (
    <div
      style={modalStyle}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div style={panelStyle}>
        {isMobile && (
          <div
            style={{
              width: 40,
              height: 4,
              background: "#e5e5e5",
              borderRadius: 99,
              margin: "0 auto 20px",
            }}
          />
        )}
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🗑️</div>
          <h3
            style={{
              fontFamily: "'Instrument Serif',serif",
              fontSize: 20,
              fontWeight: 400,
              marginBottom: 6,
            }}
          >
            Delete expense?
          </h3>
          <p style={{ color: "#888", fontSize: 13, marginBottom: 22 }}>
            <strong style={{ color: "#1a1a1a" }}>"{expense.title}"</strong> — $
            {expense.amount.toFixed(2)}
            <br />
            This cannot be undone.
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={onClose}
              style={{
                flex: 1,
                padding: "11px",
                borderRadius: 10,
                border: "1.5px solid #e5e5e5",
                background: "#fff",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                color: "#555",
              }}
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              style={{
                flex: 1,
                padding: "11px",
                borderRadius: 10,
                border: "none",
                background: "#ef4444",
                color: "#fff",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── BREAKDOWN PANEL (used in sidebar & mobile sheet) ─────────
function BreakdownPanel({ expenses, filterLabel, setFilterLabel }) {
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const byLabel = LABELS.map((l) => ({
    ...l,
    sum: expenses
      .filter((e) => e.label === l.id)
      .reduce((s, e) => s + e.amount, 0),
  }))
    .filter((l) => l.sum > 0)
    .sort((a, b) => b.sum - a.sum);

  return (
    <>
      <div style={{ marginBottom: 20 }}>
        <p
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: "#aaa",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          Breakdown
        </p>
        {byLabel.length === 0 ? (
          <p style={{ color: "#ccc", fontSize: 13 }}>No data yet</p>
        ) : (
          byLabel.map((l) => {
            const pct = total > 0 ? (l.sum / total) * 100 : 0;
            return (
              <div key={l.id} style={{ marginBottom: 12 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 4,
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      color: "#555",
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    <span>{l.emoji}</span>
                    {l.name.split(" ")[0]}
                  </span>
                  <span
                    style={{ fontSize: 12, fontWeight: 700, color: "#1a1a1a" }}
                  >
                    ${l.sum.toFixed(2)}
                  </span>
                </div>
                <div
                  style={{
                    height: 6,
                    background: "#f5f2ee",
                    borderRadius: 99,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${pct}%`,
                      background: l.color,
                      borderRadius: 99,
                      transition: "width 0.5s ease",
                    }}
                  />
                </div>
                <p
                  style={{
                    fontSize: 10,
                    color: "#ccc",
                    textAlign: "right",
                    marginTop: 2,
                  }}
                >
                  {pct.toFixed(1)}%
                </p>
              </div>
            );
          })
        )}
      </div>

      <div>
        <p
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: "#aaa",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          Filter by Label
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
          {LABELS.map((l) => {
            const count = expenses.filter((e) => e.label === l.id).length;
            if (!count) return null;
            return (
              <button
                key={l.id}
                onClick={() =>
                  setFilterLabel(filterLabel === l.id ? "all" : l.id)
                }
                style={{
                  padding: "5px 11px",
                  borderRadius: 99,
                  fontSize: 11,
                  fontWeight: 600,
                  border: `1.5px solid ${filterLabel === l.id ? l.color : "#ede9e4"}`,
                  background: filterLabel === l.id ? l.color + "18" : "#fafafa",
                  color: filterLabel === l.id ? l.color : "#888",
                  cursor: "pointer",
                  transition: "all 0.15s",
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                {l.emoji} {l.name.split(" ")[0]}{" "}
                <span style={{ opacity: 0.6 }}>({count})</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────
function MainApp({ user, onLogout, toast }) {
  const { width } = useWindowSize();
  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;
  const isDesktop = width >= 1024;

  const [expenses, setExpenses] = useState(SEED);
  const [modal, setModal] = useState(null);
  const [filterLabel, setFilterLabel] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [search, setSearch] = useState("");
  const [mobileTab, setMobileTab] = useState("expenses"); // expenses | stats
  const [sideSheet, setSideSheet] = useState(false); // mobile breakdown sheet
  const [menuOpen, setMenuOpen] = useState(false);
  const nextId = useRef(100);

  const filtered = expenses
    .filter((e) => filterLabel === "all" || e.label === filterLabel)
    .filter(
      (e) =>
        !search ||
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.note.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      if (sortBy === "date") return b.date.localeCompare(a.date);
      if (sortBy === "amount") return b.amount - a.amount;
      return a.title.localeCompare(b.title);
    });

  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const filteredTotal = filtered.reduce((s, e) => s + e.amount, 0);

  const addExpense = (data) => {
    setExpenses((p) => [{ id: nextId.current++, ...data }, ...p]);
    setModal(null);
    toast("Expense added! 🎉");
  };
  const editExpense = (data) => {
    setExpenses((p) =>
      p.map((e) => (e.id === modal.expense.id ? { ...e, ...data } : e)),
    );
    setModal(null);
    toast("Expense updated ✓");
  };
  const deleteExpense = () => {
    setExpenses((p) => p.filter((e) => e.id !== modal.expense.id));
    setModal(null);
    toast("Expense deleted", "warn");
  };

  // ── TOPBAR
  const Topbar = () => (
    <header
      style={{
        background: "#fff",
        borderBottom: "1px solid #ede9e4",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: isMobile ? "0 16px" : "0 24px",
          height: isMobile ? 56 : 60,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
          <span
            style={{
              fontFamily: "'Instrument Serif',serif",
              fontSize: isMobile ? 18 : 21,
              fontWeight: 400,
              letterSpacing: "-0.3px",
              color: "#1a1a1a",
            }}
          >
            💸 Spendwise
          </span>
        </div>

        {!isMobile && (
          <div style={{ position: "relative", flex: "0 0 220px" }}>
            <span
              style={{
                position: "absolute",
                left: 11,
                top: "50%",
                transform: "translateY(-50%)",
                color: "#bbb",
              }}
            >
              <Search size={14} />
            </span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              style={{
                width: "100%",
                padding: "7px 12px 7px 30px",
                borderRadius: 99,
                border: "1.5px solid #ede9e4",
                fontSize: 12,
                outline: "none",
                background: "#fafafa",
                fontFamily: "inherit",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#f97316")}
              onBlur={(e) => (e.target.style.borderColor = "#ede9e4")}
            />
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {!isMobile && (
            <>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: "#1a1a1a",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                {user.avatar}
              </div>
              <span style={{ fontSize: 13, fontWeight: 500, color: "#555" }}>
                {isTablet ? user.avatar : user.name}
              </span>
              <button
                onClick={onLogout}
                style={{
                  padding: "6px 10px",
                  borderRadius: 8,
                  border: "1.5px solid #ede9e4",
                  background: "#fff",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#888",
                  cursor: "pointer",
                }}
              >
                Sign out
              </button>
            </>
          )}
          {isMobile && (
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                border: "1.5px solid #ede9e4",
                background: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              {menuOpen ? (
                <X size={18} color="#555" />
              ) : (
                <Menu size={18} color="#555" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {isMobile && menuOpen && (
        <div
          style={{
            background: "#fff",
            borderTop: "1px solid #ede9e4",
            padding: "12px 16px 16px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 0",
              borderBottom: "1px solid #f5f2ee",
              marginBottom: 10,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: "#1a1a1a",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              {user.avatar}
            </div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: "#1a1a1a" }}>
                {user.name}
              </p>
              <p style={{ fontSize: 11, color: "#aaa" }}>Personal account</p>
            </div>
          </div>
          <div style={{ position: "relative", marginBottom: 12 }}>
            <span
              style={{
                position: "absolute",
                left: 11,
                top: "50%",
                transform: "translateY(-50%)",
                color: "#bbb",
              }}
            >
              <Search size={14} />
            </span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search expenses..."
              style={{
                width: "100%",
                padding: "9px 12px 9px 32px",
                borderRadius: 10,
                border: "1.5px solid #ede9e4",
                fontSize: 13,
                outline: "none",
                background: "#fafafa",
                fontFamily: "inherit",
              }}
            />
          </div>
          <button
            onClick={() => {
              onLogout();
              setMenuOpen(false);
            }}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: 10,
              border: "1.5px solid #ede9e4",
              background: "#fff",
              color: "#ef4444",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>
      )}
    </header>
  );

  // ── STATS CARDS
  const StatsCards = () => {
    const top =
      expenses.length > 0
        ? [...expenses].sort((a, b) => b.amount - a.amount)[0]
        : null;
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(3,1fr)",
          gap: isMobile ? 10 : 14,
          marginBottom: isMobile ? 16 : 24,
        }}
      >
        {[
          {
            label: "Total Spent",
            value: `$${total.toFixed(2)}`,
            sub: `${expenses.length} expenses`,
            accent: "#f97316",
          },
          {
            label: "Filtered",
            value: `$${filteredTotal.toFixed(2)}`,
            sub: `${filtered.length} shown`,
            accent: "#3b82f6",
          },
          !isMobile && {
            label: "Avg / Expense",
            value: `$${expenses.length ? (total / expenses.length).toFixed(2) : "0.00"}`,
            sub: "per transaction",
            accent: "#22c55e",
          },
        ]
          .filter(Boolean)
          .map((c, i) => (
            <div
              key={i}
              style={{
                background: "#fff",
                borderRadius: isMobile ? 14 : 16,
                padding: isMobile ? "14px 14px" : "18px 20px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              }}
            >
              <p
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: "#aaa",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                {c.label}
              </p>
              <p
                style={{
                  fontFamily: "'Instrument Serif',serif",
                  fontSize: isMobile ? 20 : 24,
                  fontWeight: 400,
                  color: "#1a1a1a",
                  lineHeight: 1,
                }}
              >
                {c.value}
              </p>
              <p style={{ fontSize: 11, color: "#bbb", marginTop: 4 }}>
                {c.sub}
              </p>
            </div>
          ))}
      </div>
    );
  };

  // ── FILTERS ROW
  const FiltersRow = () => (
    <div style={{ marginBottom: 14 }}>
      {/* Label filters - horizontal scroll on mobile */}
      <div
        style={{
          display: "flex",
          gap: 6,
          overflowX: "auto",
          paddingBottom: 8,
          scrollbarWidth: "none",
          WebkitOverflowScrolling: "touch",
          marginBottom: 10,
        }}
      >
        {[
          { id: "all", name: "All", emoji: "✦", color: "#1a1a1a" },
          ...LABELS,
        ].map((l) => (
          <button
            key={l.id}
            onClick={() => setFilterLabel(l.id)}
            style={{
              padding: "6px 13px",
              borderRadius: 99,
              fontSize: 12,
              fontWeight: 600,
              border: `1.5px solid ${filterLabel === l.id ? l.color : "#ede9e4"}`,
              background: filterLabel === l.id ? l.color + "18" : "#fff",
              color: filterLabel === l.id ? l.color : "#888",
              cursor: "pointer",
              transition: "all 0.15s",
              display: "flex",
              alignItems: "center",
              gap: 5,
              flexShrink: 0,
              whiteSpace: "nowrap",
            }}
          >
            <span>{l.emoji}</span>
            {l.name === "All" ? "All" : l.name.split(" ")[0]}
          </button>
        ))}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontSize: 12, color: "#aaa" }}>
          {filtered.length} result{filtered.length !== 1 ? "s" : ""}
        </span>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: 12, color: "#bbb" }}>Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: "5px 8px",
              borderRadius: 8,
              border: "1.5px solid #ede9e4",
              fontSize: 12,
              fontWeight: 600,
              color: "#555",
              background: "#fff",
              cursor: "pointer",
              outline: "none",
              fontFamily: "inherit",
            }}
          >
            <option value="date">Date</option>
            <option value="amount">Amount</option>
            <option value="title">Title</option>
          </select>
        </div>
      </div>
    </div>
  );

  // ── EXPENSE LIST
  const ExpenseList = () => (
    <div
      style={{
        background: "#fff",
        borderRadius: 18,
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        overflow: "hidden",
      }}
    >
      {filtered.length === 0 ? (
        <div style={{ padding: "50px 24px", textAlign: "center" }}>
          <div style={{ fontSize: 36, marginBottom: 10 }}>🧾</div>
          <p
            style={{
              fontFamily: "'Instrument Serif',serif",
              fontSize: 18,
              color: "#ccc",
            }}
          >
            No expenses found
          </p>
          <p style={{ fontSize: 12, color: "#ccc", marginTop: 4 }}>
            Try adjusting your filters
          </p>
        </div>
      ) : (
        filtered.map((e, i) => {
          const lbl = getLabelById(e.label);
          return (
            <div
              key={e.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: isMobile ? 10 : 14,
                padding: isMobile ? "12px 14px" : "14px 20px",
                borderBottom:
                  i < filtered.length - 1 ? "1px solid #f5f2ee" : "none",
              }}
            >
              <div
                style={{
                  width: isMobile ? 36 : 42,
                  height: isMobile ? 36 : 42,
                  borderRadius: isMobile ? 10 : 13,
                  flexShrink: 0,
                  background: lbl.color + "15",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: isMobile ? 16 : 20,
                }}
              >
                {lbl.emoji}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    marginBottom: 2,
                  }}
                >
                  <p
                    style={{
                      fontWeight: 600,
                      fontSize: isMobile ? 13 : 14,
                      color: "#1a1a1a",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {e.title}
                  </p>
                  {!isMobile && (
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        padding: "2px 8px",
                        borderRadius: 99,
                        background: lbl.color + "15",
                        color: lbl.color,
                        flexShrink: 0,
                      }}
                    >
                      {lbl.name.split(" ")[0]}
                    </span>
                  )}
                </div>
                <p style={{ fontSize: 11, color: "#bbb" }}>
                  {e.date}
                  {e.note && !isMobile && (
                    <span style={{ marginLeft: 6, color: "#ccc" }}>
                      · {e.note}
                    </span>
                  )}
                </p>
              </div>
              <p
                style={{
                  fontFamily: "'Instrument Serif',serif",
                  fontSize: isMobile ? 16 : 18,
                  fontWeight: 400,
                  color: "#1a1a1a",
                  flexShrink: 0,
                }}
              >
                ${e.amount.toFixed(2)}
              </p>
              <div
                style={{
                  display: "flex",
                  gap: isMobile ? 4 : 6,
                  flexShrink: 0,
                }}
              >
                <button
                  onClick={() => setModal({ type: "edit", expense: e })}
                  style={{
                    width: isMobile ? 28 : 32,
                    height: isMobile ? 28 : 32,
                    borderRadius: 9,
                    border: "1.5px solid #ede9e4",
                    background: "#fff",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  title="Edit"
                >
                  <Pen color="orange" size={isMobile ? 13 : 15} />
                </button>
                <button
                  onClick={() => setModal({ type: "delete", expense: e })}
                  style={{
                    width: isMobile ? 28 : 32,
                    height: isMobile ? 28 : 32,
                    borderRadius: 9,
                    border: "1.5px solid #ede9e4",
                    background: "#fff",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  title="Delete"
                >
                  <Trash2 color="red" size={isMobile ? 13 : 15} />
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );

  // ── MOBILE BOTTOM NAV
  const MobileNav = () => (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "#fff",
        borderTop: "1px solid #ede9e4",
        display: "flex",
        alignItems: "center",
        zIndex: 40,
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
        height: 60,
      }}
    >
      {[
        {
          id: "expenses",
          icon: <LayoutDashboard size={20} />,
          label: "Expenses",
        },
        { id: "add", icon: <Plus size={22} />, label: "Add", isAction: true },
        { id: "stats", icon: <Tag size={20} />, label: "Stats" },
      ].map((tab) => (
        <button
          key={tab.id}
          onClick={() =>
            tab.isAction ? setModal({ type: "add" }) : setMobileTab(tab.id)
          }
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 3,
            border: "none",
            background: "transparent",
            cursor: "pointer",
            padding: "8px 0",
            color: tab.isAction
              ? "#fff"
              : mobileTab === tab.id
                ? "#f97316"
                : "#bbb",
          }}
        >
          {tab.isAction ? (
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "#1a1a1a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
                marginTop: -20,
              }}
            >
              {tab.icon}
            </div>
          ) : (
            <>
              {tab.icon}
              <span style={{ fontSize: 10, fontWeight: 600 }}>{tab.label}</span>
            </>
          )}
        </button>
      ))}
    </div>
  );

  // ── MOBILE STATS SHEET (bottom sheet)
  const MobileStatsSheet = () => (
    <div style={{ paddingBottom: 80 }}>
      <div style={{ padding: "20px 16px" }}>
        <p
          style={{
            fontFamily: "'Instrument Serif',serif",
            fontSize: 22,
            fontWeight: 400,
            marginBottom: 20,
            color: "#1a1a1a",
          }}
        >
          Your Stats
        </p>
        {/* Biggest expense */}
        {expenses.length > 0 &&
          (() => {
            const top = [...expenses].sort((a, b) => b.amount - a.amount)[0];
            const lbl = getLabelById(top.label);
            return (
              <div
                style={{
                  background: "#1a1a1a",
                  borderRadius: 18,
                  padding: "18px",
                  color: "#fff",
                  marginBottom: 16,
                }}
              >
                <p
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: "#666",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    marginBottom: 12,
                  }}
                >
                  Biggest expense
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 11,
                      background: lbl.color + "25",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 18,
                    }}
                  >
                    {lbl.emoji}
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 13 }}>{top.title}</p>
                    <p style={{ fontSize: 11, color: "#666", marginTop: 2 }}>
                      {top.date}
                    </p>
                  </div>
                  <p
                    style={{
                      marginLeft: "auto",
                      fontFamily: "'Instrument Serif',serif",
                      fontSize: 22,
                    }}
                  >
                    ${top.amount.toFixed(2)}
                  </p>
                </div>
              </div>
            );
          })()}
        <div
          style={{
            background: "#fff",
            borderRadius: 18,
            padding: "18px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          }}
        >
          <BreakdownPanel
            expenses={expenses}
            filterLabel={filterLabel}
            setFilterLabel={(v) => {
              setFilterLabel(v);
              setMobileTab("expenses");
            }}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f2ee",
        paddingBottom: isMobile ? 60 : 0,
      }}
    >
      <Topbar />

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: isMobile
            ? "20px 16px"
            : isTablet
              ? "24px 20px"
              : "32px 24px 60px",
        }}
      >
        {/* ── DESKTOP / TABLET layout */}
        {!isMobile && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isTablet ? "1fr" : "1fr 300px",
              gap: isTablet ? 0 : 28,
              alignItems: "start",
            }}
          >
            <div>
              <StatsCards />
              {/* For tablet, show breakdown inline above list */}
              {isTablet && (
                <div
                  style={{
                    background: "#fff",
                    borderRadius: 18,
                    padding: "18px 20px",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                    marginBottom: 20,
                  }}
                >
                  <BreakdownPanel
                    expenses={expenses}
                    filterLabel={filterLabel}
                    setFilterLabel={setFilterLabel}
                  />
                </div>
              )}
              <FiltersRow />
              <ExpenseList />
              <button
                onClick={() => setModal({ type: "add" })}
                style={{
                  marginTop: 14,
                  width: "100%",
                  padding: "13px",
                  borderRadius: 12,
                  border: "2px dashed #d4cfc9",
                  background: "transparent",
                  color: "#bbb",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#f97316";
                  e.currentTarget.style.color = "#f97316";
                  e.currentTarget.style.background = "#fff7f5";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#d4cfc9";
                  e.currentTarget.style.color = "#bbb";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <span style={{ fontSize: 18 }}>+</span> Add new expense
              </button>
            </div>

            {/* Desktop sidebar */}
            {isDesktop && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  position: "sticky",
                  top: 80,
                }}
              >
                <button
                  onClick={() => setModal({ type: "add" })}
                  style={{
                    width: "100%",
                    padding: "13px 20px",
                    borderRadius: 14,
                    background: "#1a1a1a",
                    color: "#fff",
                    border: "none",
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    boxShadow: "0 4px 20px rgba(0,0,0,0.18)",
                  }}
                >
                  <span style={{ fontSize: 18 }}>+</span> Add Expense
                </button>
                <div
                  style={{
                    background: "#fff",
                    borderRadius: 18,
                    padding: "20px",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  }}
                >
                  <BreakdownPanel
                    expenses={expenses}
                    filterLabel={filterLabel}
                    setFilterLabel={setFilterLabel}
                  />
                </div>
                {expenses.length > 0 &&
                  (() => {
                    const top = [...expenses].sort(
                      (a, b) => b.amount - a.amount,
                    )[0];
                    const lbl = getLabelById(top.label);
                    return (
                      <div
                        style={{
                          background: "#1a1a1a",
                          borderRadius: 18,
                          padding: "20px",
                          color: "#fff",
                        }}
                      >
                        <p
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: "#666",
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                            marginBottom: 12,
                          }}
                        >
                          Biggest expense
                        </p>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                          }}
                        >
                          <div
                            style={{
                              width: 40,
                              height: 40,
                              borderRadius: 11,
                              background: lbl.color + "25",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: 18,
                            }}
                          >
                            {lbl.emoji}
                          </div>
                          <div>
                            <p style={{ fontWeight: 600, fontSize: 13 }}>
                              {top.title}
                            </p>
                            <p
                              style={{
                                fontSize: 11,
                                color: "#666",
                                marginTop: 2,
                              }}
                            >
                              {top.date}
                            </p>
                          </div>
                          <p
                            style={{
                              marginLeft: "auto",
                              fontFamily: "'Instrument Serif',serif",
                              fontSize: 22,
                            }}
                          >
                            ${top.amount.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    );
                  })()}
              </div>
            )}
          </div>
        )}

        {/* ── MOBILE layout */}
        {isMobile && (
          <>
            {mobileTab === "expenses" && (
              <>
                <StatsCards />
                <FiltersRow />
                <ExpenseList />
              </>
            )}
            {mobileTab === "stats" && <MobileStatsSheet />}
          </>
        )}
      </div>

      {isMobile && <MobileNav />}

      {/* Modals */}
      {modal?.type === "add" && (
        <ExpenseModal
          onSave={addExpense}
          onClose={() => setModal(null)}
          isMobile={isMobile}
        />
      )}
      {modal?.type === "edit" && (
        <ExpenseModal
          initial={modal.expense}
          onSave={editExpense}
          onClose={() => setModal(null)}
          isMobile={isMobile}
        />
      )}
      {modal?.type === "delete" && (
        <DeleteConfirm
          expense={modal.expense}
          onConfirm={deleteExpense}
          onClose={() => setModal(null)}
          isMobile={isMobile}
        />
      )}
    </div>
  );
}

// ─── ROOT ──────────────────────────────────────────────────────
export default function App() {
  useEffect(() => {
    if (document.getElementById("xpns-global")) return;
    const el = document.createElement("style");
    el.id = "xpns-global";
    el.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&display=swap');
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      body { background: #f5f2ee; font-family: 'DM Sans', sans-serif; color: #1a1a1a; }
      input, textarea, select { font-family: inherit; }
      ::-webkit-scrollbar { width: 4px; height: 4px; }
      ::-webkit-scrollbar-thumb { background: #d4cfc9; border-radius: 99px; }
      @keyframes fadeUp { from { opacity:0; transform:translateY(14px);} to { opacity:1; transform:translateY(0);} }
      @keyframes popIn { from { opacity:0; transform:scale(0.94);} to { opacity:1; transform:scale(1);} }
      @keyframes slideIn { from { transform:translateX(110%);} to { transform:translateX(0);} }
      @keyframes slideUp { from { transform:translateY(100%);} to { transform:translateY(0);} }
    `;
    document.head.appendChild(el);
  }, []);

  const [user, setUser] = useState(null);
  const { toasts, add: toast } = useToast();

  return (
    <>
      {user ? (
        <MainApp
          user={user}
          onLogout={() => {
            setUser(null);
            toast("Signed out 👋", "warn");
          }}
          toast={toast}
        />
      ) : (
        <LoginPage
          onLogin={(u) => {
            setUser(u);
            toast(`Welcome, ${u.name.split(" ")[0]}! 🎉`);
          }}
        />
      )}
      <Toast toasts={toasts} />
    </>
  );
}
