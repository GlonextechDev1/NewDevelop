"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CircleHelp,
  Eye,
  EyeOff,
  Fingerprint,
  KeyRound,
  Loader2,
  Lock,
  Mic,
  ScanFace,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { DM_Mono, DM_Sans, DM_Serif_Display } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

import logo from "@/assets/logo.svg";
import { ROUTES } from "@/config/routes";
import { LoginSchema, type LoginValues } from "@/lib/schemas/auth";
import { useAuth } from "@/providers/AuthProvider";
import { AuthServiceError, login } from "@/services/authService";

/* ── Fonts ──────────────────────────────────────────────────────────────── */

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});
const serif = DM_Serif_Display({ subsets: ["latin"], weight: ["400"] });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"] });

/* ── Biometric options ──────────────────────────────────────────────────── */

const BIOMETRIC_OPTIONS = [
  { label: "Face ID", icon: ScanFace },
  { label: "Fingerprint", icon: Fingerprint },
  { label: "Voice", icon: Mic },
] as const;

/* ── Reusable field ─────────────────────────────────────────────────────── */

interface FieldProps {
  label: string;
  type?: string;
  placeholder: string;
  rightEl?: React.ReactNode;
  headerRight?: React.ReactNode;
  icon: React.ReactNode;
  error?: string;
  registration: ReturnType<ReturnType<typeof useForm>["register"]>;
}

function Field({
  label,
  type = "text",
  placeholder,
  rightEl,
  headerRight,
  icon,
  error,
  registration,
}: FieldProps) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: "20px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: headerRight ? "space-between" : "flex-start",
          marginBottom: "8px",
        }}
      >
        <p
          style={{
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: error ? "#dc2626" : "#4a7a68",
            textTransform: "uppercase",
            fontFamily: mono.style.fontFamily,
          }}
        >
          {label}
        </p>
        {headerRight}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          background: focused ? "#ffffff" : error ? "#fef2f2" : "#f0f5f2",
          border: `1.5px solid ${
            error
              ? "rgba(220,38,38,0.4)"
              : focused
                ? "rgba(13,107,82,0.35)"
                : "transparent"
          }`,
          borderRadius: "50px",
          padding: "0 20px",
          height: "54px",
          transition: "all 0.2s",
          boxShadow: error
            ? "0 0 0 4px rgba(220,38,38,0.06)"
            : focused
              ? "0 0 0 4px rgba(13,107,82,0.07)"
              : "none",
        }}
      >
        <span style={{ color: error ? "#dc2626" : "#8aab9e", marginRight: "12px", display: "flex", alignItems: "center" }}>
          {icon}
        </span>
        <input
          type={type}
          placeholder={placeholder}
          {...registration}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            setFocused(false);
            registration.onBlur(e);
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
        {rightEl}
      </div>
      {error && (
        <p
          style={{
            fontSize: "11.5px",
            color: "#dc2626",
            marginTop: "6px",
            paddingLeft: "4px",
            fontWeight: 500,
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
}

/* ── Trust card (bottom-left) ───────────────────────────────────────────── */

function TrustCard() {
  return (
    <div
      className="hidden lg:block"
      style={{
        position: "absolute",
        bottom: "28px",
        left: "28px",
        maxWidth: "320px",
        background: "rgba(255,255,255,0.75)",
        backdropFilter: "blur(12px)",
        borderRadius: "16px",
        padding: "20px",
        border: "1px solid rgba(13,107,82,0.1)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
        <ShieldCheck size={18} color="#0d6b52" />
        <span
          style={{
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.12em",
            color: "#0d6b52",
            textTransform: "uppercase",
            fontFamily: mono.style.fontFamily,
          }}
        >
          Human-Centric Encryption
        </span>
      </div>
      <p
        style={{
          fontSize: "12px",
          color: "#6b9e8a",
          lineHeight: 1.6,
        }}
      >
        Your data is stored in a decentralized clinical vault, accessible only
        through your unique biological signature.
      </p>
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────────────────────── */

export default function LoginPage() {
  const { signInFromAuthUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [btnHover, setBtnHover] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onTouched",
  });

  const onSubmit = async (data: LoginValues) => {
    setServerError(null);
    setIsSubmitting(true);

    try {
      const res = await login(data);
      signInFromAuthUser(res.user);
      window.location.href = ROUTES.dashboard;
    } catch (err) {
      setServerError(
        err instanceof AuthServiceError
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const isDisabled = isSubmitting;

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

      {/* Top nav */}
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "22px 32px",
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
          <Image src={logo} alt="P-P NEXUS" width={28} height={28} />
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
        <Link href={ROUTES.help} style={{ color: "#0a3d2e", display: "flex", alignItems: "center" }}>
          <CircleHelp size={24} strokeWidth={1.5} />
        </Link>
      </nav>

      {/* Main card */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "8px 24px 24px",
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
            padding: "40px 44px 36px",
            width: "100%",
            maxWidth: "500px",
            boxShadow:
              "0 8px 48px rgba(13,92,72,0.09), 0 2px 16px rgba(13,92,72,0.06)",
            border: "1px solid rgba(255,255,255,0.95)",
          }}
        >
          {/* Heading */}
          <h1
            style={{
              fontFamily: serif.style.fontFamily,
              fontSize: "36px",
              fontWeight: 700,
              color: "#0a3d2e",
              textAlign: "center",
              lineHeight: 1.2,
              marginBottom: "12px",
              letterSpacing: "-0.5px",
            }}
          >
            Guardian Access
          </h1>
          <p
            style={{
              fontSize: "14.5px",
              color: "#6b9e8a",
              textAlign: "center",
              lineHeight: 1.6,
              maxWidth: "340px",
              margin: "0 auto 36px",
            }}
          >
            Enter your credentials to secure your clinical environment.
          </p>

          {/* Server error banner */}
          {serverError && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                background: "#fef2f2",
                border: "1px solid rgba(220,38,38,0.2)",
                borderRadius: "50px",
                padding: "12px 20px",
                marginBottom: "20px",
              }}
            >
              <AlertCircle size={16} color="#dc2626" />
              <span
                style={{
                  fontSize: "13px",
                  color: "#dc2626",
                  fontWeight: 500,
                }}
              >
                {serverError}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Identity field */}
            <Field
              label="Identity"
              type="email"
              placeholder="Email or Mobile Number"
              icon={<UserRound size={18} />}
              registration={register("email")}
              error={errors.email?.message}
            />

            {/* Passcode field */}
            <Field
              label="Passcode"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              icon={<Lock size={18} />}
              registration={register("password")}
              error={errors.password?.message}
              headerRight={
                <Link
                  href={ROUTES.forgotPassword}
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#0d8c6a",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                >
                  Forgot Password?
                </Link>
              }
              rightEl={
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#8aab9e",
                    padding: "0 0 0 8px",
                    display: "flex",
                    alignItems: "center",
                  }}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              }
            />

            {/* CTA */}
            <button
              type="submit"
              disabled={isDisabled}
              onMouseEnter={() => setBtnHover(true)}
              onMouseLeave={() => setBtnHover(false)}
              style={{
                width: "100%",
                background: isDisabled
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
                cursor: isDisabled ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                marginTop: "8px",
                marginBottom: "0",
                letterSpacing: "0.08em",
                textTransform: "uppercase" as const,
                opacity: isDisabled ? 0.65 : 1,
                boxShadow:
                  isDisabled || !btnHover
                    ? isDisabled
                      ? "none"
                      : "0 6px 24px rgba(13,92,72,0.28)"
                    : "0 8px 32px rgba(13,92,72,0.4)",
                transform:
                  btnHover && !isDisabled
                    ? "translateY(-1px)"
                    : "translateY(0)",
                transition: "all 0.2s",
                fontFamily: sans.style.fontFamily,
              }}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Signing In…
                </>
              ) : (
                <>
                  Unlock Vault
                  <KeyRound size={18} />
                </>
              )}
            </button>
          </form>

          {/* Biometrics divider */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              margin: "28px 0 20px",
            }}
          >
            <div style={{ flex: 1, height: "1px", background: "#e0eae6" }} />
            <span
              style={{
                fontSize: "9px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: "#9ab5aa",
                textTransform: "uppercase",
                fontFamily: mono.style.fontFamily,
                whiteSpace: "nowrap",
              }}
            >
              Sign in with Biometrics
            </span>
            <div style={{ flex: 1, height: "1px", background: "#e0eae6" }} />
          </div>

          {/* Biometric icons */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              marginBottom: "28px",
            }}
          >
            {BIOMETRIC_OPTIONS.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                disabled
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  border: "2px dashed rgba(13,107,82,0.25)",
                  background: "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#0d8c6a",
                  cursor: "not-allowed",
                  opacity: 0.7,
                  transition: "all 0.2s",
                }}
                aria-label={`${label} (coming soon)`}
              >
                <Icon size={22} strokeWidth={1.5} />
              </button>
            ))}
          </div>

          {/* Sign up link */}
          <p
            style={{
              textAlign: "center",
              fontSize: "14px",
              color: "#6b9e8a",
              marginBottom: "16px",
            }}
          >
            New to the Sanctuary?{" "}
            <Link
              href={ROUTES.register}
              style={{
                fontWeight: 600,
                color: "#0a3d2e",
                borderWidth: "1.5px",
                borderStyle: "solid",
                borderColor: "#0a3d2e",
                borderRadius: "4px",
                padding: "1px 8px",
                textDecoration: "none",
                display: "inline-block",
                marginLeft: "4px",
                transition: "all 0.2s",
              }}
            >
              Create Account
            </Link>
          </p>

          {/* Security footer */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              color: "#9ab5aa",
            }}
          >
            <ShieldCheck size={12} />
            <span
              style={{
                fontSize: "9px",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                fontFamily: mono.style.fontFamily,
              }}
            >
              Secured by Guardian-3 · SOC2 Compliant
            </span>
          </div>
        </div>
      </div>

      {/* Bottom-left trust card */}
      <TrustCard />

      {/* Version label */}
      <div
        className="hidden sm:block"
        style={{
          position: "absolute",
          bottom: "28px",
          right: "28px",
          fontFamily: mono.style.fontFamily,
          fontSize: "9px",
          fontWeight: 600,
          letterSpacing: "0.12em",
          color: "#a0c0b6",
          textTransform: "uppercase",
        }}
      >
        P-P Nexus Ecosystem v4.0.2
      </div>
    </div>
  );
}
