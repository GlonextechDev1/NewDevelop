"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Activity,
  AlertCircle,
  AtSign,
  CheckCircle2,
  CircleHelp,
  ExternalLink,
  Fingerprint,
  Globe,
  Link2,
  Loader2,
  Lock,
  Mic,
  RefreshCw,
  ScanFace,
  Shield,
} from "lucide-react";
import { DM_Mono, DM_Sans, DM_Serif_Display } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

import logo from "@/assets/logo.svg";
import { ROUTES } from "@/config/routes";
import { ForgotPasswordSchema, type ForgotPasswordValues } from "@/lib/schemas/auth";
import { AuthServiceError, forgotPassword } from "@/services/authService";

/* ── Fonts ──────────────────────────────────────────────────────────────── */

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});
const serif = DM_Serif_Display({ subsets: ["latin"], weight: ["400"] });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"] });

/* ── Constants ──────────────────────────────────────────────────────────── */


type Screen = "form" | "success" | "error";

/* ── Verification method cards ──────────────────────────────────────────── */

const VERIFICATION_METHODS = [
  { label: "FACE ID", icon: ScanFace },
  { label: "VOICE PRINT", icon: Mic },
  { label: "HAPTIC PULSE", icon: Activity },
] as const;

/* ── Page ────────────────────────────────────────────────────────────────── */

export default function ForgotPasswordPage() {
  const [screen, setScreen] = useState<Screen>("form");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focused, setFocused] = useState(false);
  const [btnHover, setBtnHover] = useState(false);

  const {
    register: formRegister,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: { email: "" },
    mode: "onTouched",
  });

  const onSubmit = async (data: ForgotPasswordValues) => {
    setIsSubmitting(true);
    try {
      await forgotPassword(data);
      setSubmittedEmail(data.email.trim());
      setScreen("success");
    } catch (err) {
      if (err instanceof AuthServiceError) {
        setScreen("error");
      } else {
        setScreen("error");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetry = () => setScreen("form");
  const handleSendAnother = () => {
    reset({ email: submittedEmail });
    setScreen("form");
  };

  const emailReg = formRegister("email");
  const hasError = !!errors.email;

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(150deg, #e4f4ef 0%, #eef8f4 35%, #e0f2ec 70%, #e8f5f0 100%)",
        fontFamily: sans.style.fontFamily,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient blobs */}
      <div
        style={{
          position: "absolute",
          top: "-100px",
          left: "-80px",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(160,220,200,0.28) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-80px",
          right: "200px",
          width: "240px",
          height: "240px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(140,210,190,0.2) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Decorative chain-link icon (bottom right) */}
      <div
        className="hidden lg:flex"
        style={{
          position: "absolute",
          bottom: "100px",
          right: "60px",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          border: "2px solid rgba(13,107,82,0.08)",
          alignItems: "center",
          justifyContent: "center",
          color: "rgba(13,107,82,0.12)",
        }}
      >
        <Link2 size={28} strokeWidth={1.2} />
      </div>

      {/* Top nav */}
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 32px",
          position: "relative",
          zIndex: 20,
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
          }}
        >
          <Image src={logo} alt="P-P NEXUS" width={26} height={26} />
          <span
            style={{
              fontFamily: mono.style.fontFamily,
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.14em",
              color: "#0a3d2e",
              textTransform: "uppercase",
            }}
          >
            P-P Nexus
          </span>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <Link
            href={ROUTES.help}
            style={{ color: "#6b9e8a", display: "flex", alignItems: "center" }}
          >
            <CircleHelp size={22} strokeWidth={1.5} />
          </Link>
          <span style={{ color: "#0a3d2e", display: "flex", alignItems: "center" }}>
            <Globe size={22} strokeWidth={1.5} />
          </span>
        </div>
      </nav>

      {/* Breadcrumb + Security badge row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 32px 0",
          margin: "0 auto 16px",
          maxWidth: "680px",
          width: "100%",
          position: "relative",
          zIndex: 10,
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "13px",
          }}
        >
          <span style={{ color: "#8aab9e", fontWeight: 400 }}>Security</span>
          <span style={{ color: "#b0c8c0" }}>›</span>
          <span style={{ color: "#0d8c6a", fontWeight: 600 }}>
            Access Recovery
          </span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "#0a3d2e",
            color: "#ffffff",
            borderRadius: "50px",
            padding: "7px 18px",
            fontSize: "9px",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            fontFamily: mono.style.fontFamily,
          }}
        >
          <Shield size={12} fill="#ffffff" />
          Tier 4 High-Security
        </div>
      </div>

      {/* Main card */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "0 24px 24px",
          position: "relative",
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.85)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderRadius: "28px",
            padding: "44px 48px 40px",
            width: "100%",
            maxWidth: "600px",
            boxShadow:
              "0 8px 48px rgba(13,92,72,0.09), 0 2px 16px rgba(13,92,72,0.06)",
            border: "1px solid rgba(255,255,255,0.95)",
          }}
        >
          {screen === "form" && (
            <>
              {/* Heading */}
              <h1
                style={{
                  fontFamily: serif.style.fontFamily,
                  fontSize: "34px",
                  fontWeight: 700,
                  color: "#0a3d2e",
                  textAlign: "center",
                  lineHeight: 1.2,
                  marginBottom: "14px",
                  letterSpacing: "-0.5px",
                }}
              >
                Restoring your Sanctuary access
              </h1>
              <p
                style={{
                  fontSize: "14.5px",
                  color: "#6b9e8a",
                  textAlign: "center",
                  lineHeight: 1.6,
                  maxWidth: "380px",
                  margin: "0 auto 36px",
                }}
              >
                Confirm your primary identity to begin the encrypted vault
                reconstruction.
              </p>

              {/* Server error banner */}
              {/* (only shows after returning from error screen with form issues) */}

              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                {/* Verification Target field */}
                <div style={{ marginBottom: "28px" }}>
                  <p
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      color: hasError ? "#dc2626" : "#3d5a52",
                      marginBottom: "10px",
                    }}
                  >
                    Verification Target
                  </p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      background: focused
                        ? "#ffffff"
                        : hasError
                          ? "#fef2f2"
                          : "#f0f5f2",
                      border: `1.5px solid ${
                        hasError
                          ? "rgba(220,38,38,0.4)"
                          : focused
                            ? "rgba(13,107,82,0.35)"
                            : "transparent"
                      }`,
                      borderRadius: "50px",
                      padding: "0 20px",
                      height: "54px",
                      transition: "all 0.2s",
                      boxShadow: hasError
                        ? "0 0 0 4px rgba(220,38,38,0.06)"
                        : focused
                          ? "0 0 0 4px rgba(13,107,82,0.07)"
                          : "none",
                    }}
                  >
                    <span
                      style={{
                        color: hasError ? "#dc2626" : "#8aab9e",
                        marginRight: "12px",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <AtSign size={18} />
                    </span>
                    <input
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="Enter recovery email or mobile number"
                      {...emailReg}
                      onFocus={() => setFocused(true)}
                      onBlur={(e) => {
                        setFocused(false);
                        emailReg.onBlur(e);
                      }}
                      style={{
                        flex: 1,
                        border: "none",
                        background: "transparent",
                        outline: "none",
                        fontSize: "15px",
                        color: "#0a3d2e",
                        fontFamily: sans.style.fontFamily,
                        fontWeight: 400,
                      }}
                    />
                  </div>
                  {hasError && (
                    <p
                      style={{
                        fontSize: "11.5px",
                        color: "#dc2626",
                        marginTop: "6px",
                        paddingLeft: "4px",
                        fontWeight: 500,
                      }}
                    >
                      {errors.email?.message}
                    </p>
                  )}
                </div>

                {/* Verification methods divider */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "20px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "9px",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      color: "#6b9e8a",
                      textTransform: "uppercase",
                      fontFamily: mono.style.fontFamily,
                      textAlign: "center",
                    }}
                  >
                    Secure Multi-Factor Verification Required
                  </span>
                </div>

                {/* Verification method cards */}
                <div
                  style={{
                    display: "flex",
                    gap: "12px",
                    marginBottom: "28px",
                    justifyContent: "center",
                  }}
                >
                  {VERIFICATION_METHODS.map(({ label, icon: Icon }) => (
                    <div
                      key={label}
                      style={{
                        flex: "1 1 0",
                        maxWidth: "160px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "10px",
                        padding: "20px 12px",
                        border: "1.5px solid #e0eae6",
                        borderRadius: "16px",
                        background: "rgba(255,255,255,0.6)",
                        cursor: "default",
                        transition: "all 0.2s",
                      }}
                    >
                      <Icon
                        size={28}
                        strokeWidth={1.4}
                        color="#0a3d2e"
                      />
                      <span
                        style={{
                          fontSize: "9px",
                          fontWeight: 700,
                          letterSpacing: "0.12em",
                          color: "#4a7a68",
                          textTransform: "uppercase",
                          fontFamily: mono.style.fontFamily,
                        }}
                      >
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  onMouseEnter={() => setBtnHover(true)}
                  onMouseLeave={() => setBtnHover(false)}
                  style={{
                    width: "100%",
                    background: isSubmitting
                      ? "linear-gradient(135deg, #9ab5aa 0%, #8aa89c 100%)"
                      : btnHover
                        ? "linear-gradient(135deg, #0f7a60 0%, #0c6050 100%)"
                        : "linear-gradient(135deg, #0d6b52 0%, #0a5442 100%)",
                    border: "2px dashed rgba(255,255,255,0.22)",
                    borderRadius: "50px",
                    padding: "18px 24px",
                    color: "#ffffff",
                    fontSize: "15px",
                    fontWeight: 700,
                    cursor: isSubmitting ? "not-allowed" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase" as const,
                    opacity: isSubmitting ? 0.65 : 1,
                    boxShadow:
                      isSubmitting
                        ? "none"
                        : btnHover
                          ? "0 8px 32px rgba(13,92,72,0.4)"
                          : "0 6px 24px rgba(13,92,72,0.28)",
                    transform:
                      btnHover && !isSubmitting
                        ? "translateY(-1px)"
                        : "translateY(0)",
                    transition: "all 0.2s",
                    fontFamily: sans.style.fontFamily,
                    marginBottom: "20px",
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Initializing…
                    </>
                  ) : (
                    "Initialize Recovery"
                  )}
                </button>
              </form>

              {/* Emergency override link */}
              <div style={{ textAlign: "center" }}>
                <Link
                  href="#"
                  style={{
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#0d8c6a",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    transition: "color 0.2s",
                  }}
                >
                  Emergency Override for legal disputes
                  <ExternalLink size={13} />
                </Link>
              </div>
            </>
          )}

          {/* ── Success state (PD-308) ──────────────────────────────── */}
          {screen === "success" && (
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  background: "rgba(5,150,105,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                }}
              >
                <CheckCircle2 size={36} color="#059669" />
              </div>
              <h2
                style={{
                  fontFamily: serif.style.fontFamily,
                  fontSize: "28px",
                  color: "#0a3d2e",
                  marginBottom: "12px",
                }}
              >
                Recovery Initiated
              </h2>
              <p
                style={{
                  fontSize: "14.5px",
                  color: "#6b9e8a",
                  lineHeight: 1.6,
                  maxWidth: "360px",
                  margin: "0 auto 32px",
                }}
              >
                If an account exists for{" "}
                <span style={{ fontWeight: 600, color: "#0a3d2e" }}>
                  {submittedEmail}
                </span>
                , we&apos;ve sent vault recovery instructions. The link
                expires shortly for your security.
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  justifyContent: "center",
                  flexWrap: "wrap",
                }}
              >
                <button
                  type="button"
                  onClick={handleSendAnother}
                  style={{
                    padding: "14px 24px",
                    borderRadius: "50px",
                    border: "1.5px solid #d0ddd8",
                    background: "transparent",
                    color: "#0d6b52",
                    fontSize: "14px",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s",
                    fontFamily: sans.style.fontFamily,
                  }}
                >
                  Try another email
                </button>
                <Link
                  href={ROUTES.login}
                  style={{
                    padding: "14px 24px",
                    borderRadius: "50px",
                    background: "linear-gradient(135deg, #0d6b52, #0a5442)",
                    color: "#ffffff",
                    fontSize: "14px",
                    fontWeight: 600,
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    transition: "all 0.2s",
                    fontFamily: sans.style.fontFamily,
                  }}
                >
                  Back to Sign In
                </Link>
              </div>
            </div>
          )}

          {/* ── Error / retry state (PD-307) ────────────────────────── */}
          {screen === "error" && (
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  background: "#fef2f2",
                  border: "1px solid rgba(220,38,38,0.2)",
                  borderRadius: "16px",
                  padding: "16px 20px",
                  marginBottom: "24px",
                }}
              >
                <AlertCircle
                  size={20}
                  color="#dc2626"
                  style={{ marginTop: "2px", flexShrink: 0 }}
                />
                <div>
                  <p
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#dc2626",
                      marginBottom: "4px",
                    }}
                  >
                    Recovery initialization failed
                  </p>
                  <p style={{ fontSize: "13px", color: "#dc2626", opacity: 0.85, lineHeight: 1.5 }}>
                    Something went wrong. Check your connection and try again,
                    or contact support if the problem continues.
                  </p>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <button
                  type="button"
                  onClick={handleRetry}
                  style={{
                    flex: 1,
                    minWidth: "140px",
                    padding: "16px 24px",
                    borderRadius: "50px",
                    background: "linear-gradient(135deg, #0d6b52, #0a5442)",
                    border: "2px dashed rgba(255,255,255,0.22)",
                    color: "#ffffff",
                    fontSize: "14px",
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase" as const,
                    transition: "all 0.2s",
                    fontFamily: sans.style.fontFamily,
                  }}
                >
                  <RefreshCw size={16} />
                  Try Again
                </button>
                <Link
                  href={ROUTES.login}
                  style={{
                    flex: 1,
                    minWidth: "140px",
                    padding: "16px 24px",
                    borderRadius: "50px",
                    border: "1.5px solid #d0ddd8",
                    background: "transparent",
                    color: "#0d6b52",
                    fontSize: "14px",
                    fontWeight: 600,
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.2s",
                    fontFamily: sans.style.fontFamily,
                  }}
                >
                  Back to Sign In
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom trust feature cards */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "24px",
          padding: "12px 32px 32px",
          maxWidth: "680px",
          margin: "0 auto",
          position: "relative",
          zIndex: 10,
          flexWrap: "wrap",
        }}
      >
        {/* End-to-End Encryption */}
        <div
          style={{
            flex: "1 1 260px",
            maxWidth: "320px",
            display: "flex",
            gap: "14px",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "14px",
              background: "rgba(13,107,82,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Lock size={20} color="#0d6b52" />
          </div>
          <div>
            <p
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#0a3d2e",
                marginBottom: "4px",
              }}
            >
              End-to-End Encryption
            </p>
            <p style={{ fontSize: "12px", color: "#6b9e8a", lineHeight: 1.5 }}>
              Your data remains sealed with your private keys. P-P Nexus never
              sees your raw health data during recovery.
            </p>
          </div>
        </div>

        {/* Biometric Integrity */}
        <div
          style={{
            flex: "1 1 260px",
            maxWidth: "320px",
            display: "flex",
            gap: "14px",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "14px",
              background: "rgba(13,107,82,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Fingerprint size={20} color="#0d6b52" />
          </div>
          <div>
            <p
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#0a3d2e",
                marginBottom: "4px",
              }}
            >
              Biometric Integrity
            </p>
            <p style={{ fontSize: "12px", color: "#6b9e8a", lineHeight: 1.5 }}>
              Verification is hardware-locked. Only your unique physiological
              signature can authorize a vault reset.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
