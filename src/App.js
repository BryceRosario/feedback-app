import { useState, useEffect } from "react";

const ENDPOINT = "https://5iys3ribte.execute-api.eu-north-1.amazonaws.com/submit-feedback";

/* ─── Dark mode hook ──────────────────────────────────────── */
function useDarkMode() {
  const [dark, setDark] = useState(
    () => window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e) => setDark(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return dark;
}

/* ─── Favicon + page title ────────────────────────────────── */
function useBranding() {
  useEffect(() => {
    document.title = "Feedback — We're Listening";
    const existing = document.querySelector("link[rel~='icon']");
    const link = existing || document.createElement("link");
    link.rel = "icon";
    link.type = "image/svg+xml";
    link.href =
      "data:image/svg+xml," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
          <rect width="32" height="32" rx="8" fill="#0d9488"/>
          <path d="M6 8h20a2 2 0 012 2v10a2 2 0 01-2 2H10l-5 4V10a2 2 0 012-2z"
                fill="white" opacity="0.95"/>
          <rect x="10" y="13" width="12" height="1.5" rx="1" fill="#0d9488"/>
          <rect x="10" y="16.5" width="8" height="1.5" rx="1" fill="#0d9488"/>
        </svg>`
      );
    if (!existing) document.head.appendChild(link);
  }, []);
}

/* ─── Animated checkmark ──────────────────────────────────── */
function AnimatedCheck() {
  return (
    <svg width="64" height="64" viewBox="0 0 52 52" fill="none">
      <style>{`
        @keyframes circleIn {
          from { stroke-dashoffset: 166; }
          to   { stroke-dashoffset: 0; }
        }
        @keyframes checkIn {
          from { stroke-dashoffset: 48; }
          to   { stroke-dashoffset: 0; }
        }
        .chk-circle {
          stroke-dasharray: 166;
          stroke-dashoffset: 166;
          animation: circleIn 0.5s cubic-bezier(0.65,0,0.45,1) forwards;
        }
        .chk-path {
          stroke-dasharray: 48;
          stroke-dashoffset: 48;
          animation: checkIn 0.3s cubic-bezier(0.65,0,0.45,1) 0.45s forwards;
        }
      `}</style>
      <circle className="chk-circle" cx="26" cy="26" r="25"
        fill="none" stroke="#0d9488" strokeWidth="2.5" />
      <path className="chk-path"
        d="M14.5 26.5l8 8 15-15"
        fill="none" stroke="#0d9488" strokeWidth="3.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── Progress bar ────────────────────────────────────────── */
function ProgressBar({ active }) {
  return (
    <div style={{
      position: "absolute", top: 0, left: 0, right: 0,
      height: "3px", borderRadius: "20px 20px 0 0",
      overflow: "hidden",
      opacity: active ? 1 : 0,
      transition: "opacity 0.3s ease",
    }}>
      <style>{`
        @keyframes progress {
          0%   { transform: translateX(-100%); }
          50%  { transform: translateX(30%); }
          100% { transform: translateX(100%); }
        }
        .prog-inner {
          height: 100%;
          width: 60%;
          background: linear-gradient(90deg, #0d9488, #5eead4, #0d9488);
          animation: progress 1.4s ease-in-out infinite;
        }
      `}</style>
      <div className="prog-inner" />
    </div>
  );
}

/* ─── Floating label field ────────────────────────────────── */
function FloatingField({ id, label, type = "text", value, onChange, disabled, dark, as: Tag = "input", rows }) {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;

  return (
    <div style={{ position: "relative", marginTop: "6px" }}>
      <label htmlFor={id} style={{
        position: "absolute",
        left: "14px",
        top: lifted ? "-9px" : Tag === "textarea" ? "14px" : "13px",
        fontSize: lifted ? "0.72rem" : "0.95rem",
        fontWeight: lifted ? "600" : "400",
        color: focused ? "#0d9488" : dark ? "#94a3b8" : "#64748b",
        background: lifted ? (dark ? "#1e293b" : "#ffffff") : "transparent",
        padding: lifted ? "0 4px" : "0",
        pointerEvents: "none",
        transition: "all 0.18s cubic-bezier(0.4,0,0.2,1)",
        zIndex: 1,
        letterSpacing: lifted ? "0.04em" : "0",
        textTransform: lifted ? "uppercase" : "none",
      }}>
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        type={type}
        value={value}
        rows={rows}
        onChange={onChange}
        disabled={disabled}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          padding: Tag === "textarea" ? "20px 14px 10px" : "18px 14px 8px",
          borderRadius: "10px",
          border: `1.5px solid ${focused ? "#0d9488" : dark ? "#334155" : "#e2e8f0"}`,
          fontSize: "0.95rem",
          color: dark ? "#e2e8f0" : "#1e293b",
          background: dark ? "#1e293b" : "#f8fafc",
          outline: "none",
          transition: "all 0.2s ease",
          boxSizing: "border-box",
          boxShadow: focused
            ? `0 0 0 3px ${dark ? "rgba(13,148,136,0.25)" : "#ccfbf1"}`
            : "none",
          resize: Tag === "textarea" ? "vertical" : undefined,
          minHeight: Tag === "textarea" ? "130px" : undefined,
          lineHeight: Tag === "textarea" ? "1.6" : undefined,
          fontFamily: "inherit",
        }}
      />
    </div>
  );
}

/* ─── Spinner ─────────────────────────────────────────────── */
function Spinner() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5"
      style={{ animation: "spin 0.75s linear infinite" }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <path strokeLinecap="round" d="M12 2a10 10 0 0 1 10 10" opacity="0.3" />
      <path strokeLinecap="round" d="M12 2a10 10 0 0 1 10 10" />
    </svg>
  );
}

/* ─── Main App ────────────────────────────────────────────── */
export default function App() {
  const dark = useDarkMode();
  useBranding();

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`Server responded with ${res.status}`);
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    }
  };

  const handleReset = () => { setStatus("idle"); setErrorMsg(""); };

  /* ── Derived theme values ── */
  const bg        = dark ? "#0f172a" : "#f8fafc";
  const cardBg    = dark ? "#1e293b" : "#ffffff";
  const titleClr  = dark ? "#f1f5f9" : "#0f172a";
  const subClr    = dark ? "#94a3b8" : "#64748b";
  const iconBg    = dark ? "rgba(13,148,136,0.2)" : "#ccfbf1";
  const cardShadow = dark
    ? "0 4px 6px rgba(0,0,0,0.4), 0 24px 48px rgba(0,0,0,0.5)"
    : "0 4px 6px -1px rgba(0,0,0,0.07), 0 24px 48px -8px rgba(0,0,0,0.10)";
  const errBg     = dark ? "rgba(190,18,60,0.15)" : "#fff1f2";
  const errBorder = dark ? "rgba(190,18,60,0.4)"  : "#fecdd3";
  const errClr    = dark ? "#fda4af" : "#be123c";
  const blob1Bg   = dark
    ? "radial-gradient(circle, rgba(13,148,136,0.12) 0%, transparent 70%)"
    : "radial-gradient(circle, #99f6e420 0%, transparent 70%)";
  const blob2Bg   = dark
    ? "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)"
    : "radial-gradient(circle, #e0f2fe30 0%, transparent 70%)";

  return (
    <div style={{
      minHeight: "100vh", background: bg,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
      padding: "24px 16px", position: "relative", overflow: "hidden",
      transition: "background 0.3s ease",
    }}>
      {/* Blobs */}
      <div style={{ position:"fixed", top:"-120px", right:"-120px", width:"480px", height:"480px", borderRadius:"50%", background: blob1Bg, pointerEvents:"none" }} />
      <div style={{ position:"fixed", bottom:"-100px", left:"-100px", width:"400px", height:"400px", borderRadius:"50%", background: blob2Bg, pointerEvents:"none" }} />

      <div style={{
        background: cardBg, borderRadius: "20px", boxShadow: cardShadow,
        padding: "40px 36px", width: "100%", maxWidth: "480px",
        position: "relative", zIndex: 1, overflow: "hidden",
        transition: "background 0.3s ease, box-shadow 0.3s ease",
      }}>
        {/* Progress bar */}
        <ProgressBar active={status === "loading"} />

        {/* Header */}
        <div style={{ display:"flex", alignItems:"center", gap:"14px", marginBottom:"32px" }}>
          <div style={{ width:"46px", height:"46px", borderRadius:"12px", background: iconBg, color:"#0d9488", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M7 8h10M7 12h6m-6 4h10M5 4h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" />
            </svg>
          </div>
          <div>
            <h1 style={{ margin:0, fontSize:"1.35rem", fontWeight:"700", color: titleClr, letterSpacing:"-0.02em" }}>
              Share your feedback
            </h1>
            <p style={{ margin:"2px 0 0", fontSize:"0.85rem", color: subClr }}>
              We read every message. Seriously.
            </p>
          </div>
        </div>

        {/* ── Success ── */}
        {status === "success" && (
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center", padding:"16px 0 8px", gap:"14px" }}>
            <AnimatedCheck />
            <h2 style={{ margin:0, fontSize:"1.4rem", fontWeight:"700", color: titleClr }}>
              Thank you!
            </h2>
            <p style={{ margin:0, color: subClr, lineHeight:"1.6", maxWidth:"300px", fontSize:"0.95rem" }}>
              Your feedback has been received. We appreciate you taking the time.
            </p>
            <button
              onClick={handleReset}
              onMouseEnter={(e) => Object.assign(e.target.style, { background:"#0d9488", color:"#fff" })}
              onMouseLeave={(e) => Object.assign(e.target.style, { background:"transparent", color:"#0d9488" })}
              style={{ marginTop:"8px", padding:"10px 24px", borderRadius:"9px", border:"1.5px solid #0d9488", background:"transparent", color:"#0d9488", fontSize:"0.9rem", fontWeight:"600", cursor:"pointer", fontFamily:"inherit", transition:"all 0.2s ease" }}>
              Send another
            </button>
          </div>
        )}

        {/* ── Form ── */}
        {status !== "success" && (
          <form onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", gap:"24px" }} noValidate>

            <FloatingField id="name" label="Full Name"
              value={form.name} onChange={handleChange}
              disabled={status === "loading"} dark={dark} />

            <FloatingField id="email" label="Email Address" type="email"
              value={form.email} onChange={handleChange}
              disabled={status === "loading"} dark={dark} />

            <FloatingField id="message" label="Your Message" as="textarea" rows={5}
              value={form.message} onChange={handleChange}
              disabled={status === "loading"} dark={dark} />

            {/* Error */}
            {status === "error" && (
              <div style={{ display:"flex", alignItems:"center", gap:"10px", padding:"12px 14px", background: errBg, border:`1.5px solid ${errBorder}`, borderRadius:"10px", color: errClr, fontSize:"0.875rem" }}>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ flexShrink:0 }}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                </svg>
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={status === "loading"}
              style={{
                padding:"13px 20px", borderRadius:"11px", border:"none",
                background: status === "loading"
                  ? (dark ? "#334155" : "#94a3b8")
                  : "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)",
                color:"#ffffff", fontFamily:"inherit",
                fontSize:"0.95rem", fontWeight:"600",
                cursor: status === "loading" ? "not-allowed" : "pointer",
                transition:"all 0.2s ease",
                boxShadow: status === "loading" ? "none" : "0 4px 14px rgba(13,148,136,0.35)",
                letterSpacing:"-0.01em", width:"100%",
              }}
              onMouseEnter={(e) => {
                if (status !== "loading") Object.assign(e.target.style, {
                  background:"linear-gradient(135deg, #0f766e 0%, #134e4a 100%)",
                  transform:"translateY(-1px)",
                  boxShadow:"0 6px 20px rgba(13,148,136,0.45)",
                });
              }}
              onMouseLeave={(e) => {
                if (status !== "loading") Object.assign(e.target.style, {
                  background:"linear-gradient(135deg, #0d9488 0%, #0f766e 100%)",
                  transform:"none",
                  boxShadow:"0 4px 14px rgba(13,148,136,0.35)",
                });
              }}>
              <span style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"8px" }}>
                {status === "loading" ? (
                  <><Spinner /> Sending…</>
                ) : (
                  <>Send Feedback
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </>
                )}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}