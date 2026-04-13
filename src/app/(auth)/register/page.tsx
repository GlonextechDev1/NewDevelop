"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Shield,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { DM_Mono, DM_Sans, DM_Serif_Display } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { Fragment, useState } from "react";
import { useForm } from "react-hook-form";

import logo from "@/assets/logo.svg";
import { ROUTES } from "@/config/routes";
import { RegisterSchema, type RegisterValues } from "@/lib/schemas/auth";
import { useAuth } from "@/providers/AuthProvider";
import { AuthServiceError, register as registerUser } from "@/services/authService";

/* ── Fonts ──────────────────────────────────────────────────────────────── */

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});
const serif = DM_Serif_Display({ subsets: ["latin"], weight: ["400"] });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"] });

/* ── Types ──────────────────────────────────────────────────────────────── */

type Step = 1 | 2 | 3 | 4;

/* ── Step indicator ─────────────────────────────────────────────────────── */

const STEPS: { label: string; step: Step }[] = [
  { label: "ACCOUNT", step: 1 },
  { label: "IDENTITY", step: 2 },
  { label: "BIOMETRICS", step: 3 },
  { label: "SYNC", step: 4 },
];

function StepIndicator({ current }: { current: Step }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        gap: 0,
        marginBottom: "36px",
      }}
    >
      {STEPS.map(({ label, step }, i) => {
        const done = step < current;
        const active = step === current;
        return (
          <Fragment key={step}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: active || done ? "#0d6b52" : "#e8eeeb",
                  border: active || done ? "none" : "2px solid #d0ddd8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: active || done ? "#ffffff" : "#9ab5aa",
                  fontSize: "14px",
                  fontWeight: 700,
                  fontFamily: mono.style.fontFamily,
                  boxShadow: active
                    ? "0 4px 16px rgba(13,107,82,0.3)"
                    : "none",
                  transition: "all 0.3s",
                }}
              >
                {step}
              </div>
              <span
                style={{
                  fontSize: "9px",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: active ? "#0d6b52" : "#a0b8b0",
                  fontFamily: mono.style.fontFamily,
                  textTransform: "uppercase",
                }}
              >
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                style={{
                  height: "2px",
                  width: "80px",
                  marginTop: "19px",
                  background: step < current ? "#0d6b52" : "#e0eae6",
                  transition: "background 0.3s",
                }}
              />
            )}
          </Fragment>
        );
      })}
    </div>
  );
}

/* ── Reusable input field ───────────────────────────────────────────────── */

interface FieldProps {
  label: string;
  type?: string;
  placeholder: string;
  hint?: string;
  rightEl?: React.ReactNode;
  inputMode?:
    | "none"
    | "text"
    | "tel"
    | "url"
    | "email"
    | "numeric"
    | "decimal"
    | "search";
  error?: string;
  registration: ReturnType<ReturnType<typeof useForm>["register"]>;
}

function Field({
  label,
  type = "text",
  placeholder,
  hint,
  rightEl,
  inputMode,
  error,
  registration,
}: FieldProps) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: "20px" }}>
      <p
        style={{
          fontSize: "10px",
          fontWeight: 700,
          letterSpacing: "0.14em",
          color: error ? "#dc2626" : "#4a7a68",
          textTransform: "uppercase",
          fontFamily: mono.style.fontFamily,
          marginBottom: "8px",
        }}
      >
        {label}
      </p>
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
        <input
          type={type}
          placeholder={placeholder}
          inputMode={inputMode}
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
      {hint && !error && (
        <p
          style={{
            fontSize: "11.5px",
            color: "#8aab9e",
            marginTop: "7px",
            paddingLeft: "4px",
            fontStyle: "italic",
          }}
        >
          {hint}
        </p>
      )}
    </div>
  );
}

/* ── Neural network SVG panel ───────────────────────────────────────────── */

function NeuralPanel() {
  return (
    <div
      className="hidden lg:block"
      style={{
        position: "absolute",
        right: 0,
        top: "60px",
        width: "260px",
        height: "360px",
        background: "linear-gradient(145deg, #c8ddd8 0%, #b8cec8 100%)",
        borderRadius: "16px 0 0 16px",
        overflow: "hidden",
        opacity: 0.85,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 260 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {(
          [
            [40, 60, 180, 140],
            [80, 120, 200, 80],
            [130, 50, 220, 180],
            [60, 200, 190, 240],
            [100, 280, 240, 200],
            [50, 160, 170, 300],
            [140, 100, 230, 260],
            [90, 240, 210, 140],
            [30, 300, 160, 180],
            [120, 160, 250, 100],
            [70, 80, 200, 320],
            [150, 200, 240, 60],
          ] as const
        ).map(([x1, y1, x2, y2], i) => (
          <line
            key={`l${i}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1"
          />
        ))}
        {(
          [
            [40, 60, 5],
            [80, 120, 4],
            [130, 50, 6],
            [60, 200, 4],
            [100, 280, 5],
            [180, 140, 5],
            [200, 80, 4],
            [220, 180, 6],
            [190, 240, 4],
            [210, 140, 3],
            [240, 200, 5],
            [160, 300, 4],
            [30, 160, 3],
            [150, 100, 4],
            [250, 100, 3],
          ] as const
        ).map(([cx, cy, r], i) => (
          <circle
            key={`n${i}`}
            cx={cx}
            cy={cy}
            r={r}
            fill="rgba(255,255,255,0.4)"
          />
        ))}
        {([[180, 140], [220, 180], [100, 280]] as const).map(
          ([cx, cy], i) => (
            <circle
              key={`h${i}`}
              cx={cx}
              cy={cy}
              r={8}
              fill="none"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="1.5"
            />
          ),
        )}
      </svg>
    </div>
  );
}

/* ── Bottom action icons ────────────────────────────────────────────────── */

function BottomIcons() {
  return (
    <div
      className="hidden sm:flex"
      style={{
        position: "absolute",
        bottom: "24px",
        left: "24px",
        gap: "10px",
      }}
    >
      {[
        <ShieldCheck key="s" size={16} color="#0d6b52" />,
        <UserRound key="p" size={16} />,
      ].map((icon, i) => (
        <div
          key={i}
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "12px",
            background: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(13,107,82,0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#6a9e8a",
            backdropFilter: "blur(8px)",
          }}
        >
          {icon}
        </div>
      ))}
    </div>
  );
}

/* ── Main page ──────────────────────────────────────────────────────────── */

export default function RegisterPage() {
  const { signInFromAuthUser } = useAuth();
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [btnHover, setBtnHover] = useState(false);
  const currentStep: Step = 1;

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false as unknown as true,
    },
    mode: "onTouched",
  });

  const termsChecked = watch("terms");

  const onSubmit = async (data: RegisterValues) => {
    setServerError(null);
    setIsSubmitting(true);

    try {
      const res = await registerUser(data);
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

  const isDisabled = isSubmitting || !termsChecked;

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
          right: "320px",
          width: "240px",
          height: "240px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(140,210,190,0.2) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Neural network panel (right side, desktop only) */}
      <NeuralPanel />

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
        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          <Link
            href={ROUTES.register}
            style={{
              fontSize: "15px",
              fontWeight: 600,
              color: "#0a3d2e",
              textDecoration: "none",
            }}
          >
            Register
          </Link>
          <Link
            href={ROUTES.help}
            style={{
              fontSize: "15px",
              fontWeight: 500,
              color: "#0d8c6a",
              textDecoration: "none",
            }}
          >
            Support
          </Link>
        </div>
        <div style={{ color: "#0a3d2e" }}>
          <Shield size={24} />
        </div>
      </nav>

      {/* Content */}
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
            maxWidth: "520px",
            boxShadow:
              "0 8px 48px rgba(13,92,72,0.09), 0 2px 16px rgba(13,92,72,0.06)",
            border: "1px solid rgba(255,255,255,0.95)",
          }}
        >
          {/* Step indicator */}
          <StepIndicator current={currentStep} />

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
            Create Your Health
            <br />
            Sanctuary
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
            Secure, patient-owned medical records for you and your family.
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
                style={{ fontSize: "13px", color: "#dc2626", fontWeight: 500 }}
              >
                {serverError}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Name row */}
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <div style={{ flex: "1 1 180px" }}>
                <Field
                  label="First Name"
                  placeholder="John"
                  registration={register("firstName")}
                  error={errors.firstName?.message}
                />
              </div>
              <div style={{ flex: "1 1 180px" }}>
                <Field
                  label="Last Name"
                  placeholder="Doe"
                  registration={register("lastName")}
                  error={errors.lastName?.message}
                />
              </div>
            </div>

            {/* Email */}
            <Field
              label="Email Address"
              type="email"
              placeholder="e.g. alex.parker@nexus.care"
              inputMode="email"
              registration={register("email")}
              error={errors.email?.message}
            />

            {/* Password */}
            <Field
              label="Create Secure Password"
              type={showPw ? "text" : "password"}
              placeholder="••••••••••••"
              hint="Use 12+ characters with symbols for maximum health-grade security."
              registration={register("password")}
              error={errors.password?.message}
              rightEl={
                <button
                  type="button"
                  onClick={() => setShowPw((p) => !p)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#8aab9e",
                    padding: "0 0 0 8px",
                    display: "flex",
                    alignItems: "center",
                  }}
                  aria-label={showPw ? "Hide password" : "Show password"}
                >
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              }
            />

            {/* Confirm Password */}
            <Field
              label="Confirm Password"
              type={showConfirm ? "text" : "password"}
              placeholder="Re-enter your password"
              registration={register("confirmPassword")}
              error={errors.confirmPassword?.message}
              rightEl={
                <button
                  type="button"
                  onClick={() => setShowConfirm((p) => !p)}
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
                    showConfirm ? "Hide password" : "Show password"
                  }
                >
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              }
            />

            {/* Terms acknowledgment (PD-301) */}
            <label
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                cursor: "pointer",
                marginBottom: errors.terms ? "6px" : "20px",
                padding: "14px 20px",
                background: "#f0f5f2",
                borderRadius: "50px",
                border: errors.terms
                  ? "1.5px solid rgba(220,38,38,0.3)"
                  : "1.5px solid transparent",
                transition: "all 0.2s",
              }}
            >
              <input
                type="checkbox"
                {...register("terms")}
                style={{
                  width: "18px",
                  height: "18px",
                  marginTop: "1px",
                  accentColor: "#0d6b52",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: "12.5px",
                  color: "#4a7a68",
                  lineHeight: 1.5,
                }}
              >
                I agree to the{" "}
                <Link
                  href="#"
                  style={{
                    fontWeight: 600,
                    color: "#0d6b52",
                    textDecoration: "underline",
                  }}
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="#"
                  style={{
                    fontWeight: 600,
                    color: "#0d6b52",
                    textDecoration: "underline",
                  }}
                >
                  Privacy Policy
                </Link>
              </span>
            </label>
            {errors.terms && (
              <p
                style={{
                  fontSize: "11.5px",
                  color: "#dc2626",
                  marginBottom: "16px",
                  paddingLeft: "20px",
                  fontWeight: 500,
                }}
              >
                {errors.terms.message}
              </p>
            )}

            {/* CTA button */}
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
                fontSize: "16px",
                fontWeight: 600,
                cursor: isDisabled ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                marginBottom: "24px",
                marginTop: "8px",
                boxShadow:
                  isDisabled || !btnHover
                    ? isDisabled
                      ? "none"
                      : "0 6px 24px rgba(13,92,72,0.28)"
                    : "0 8px 32px rgba(13,92,72,0.4)",
                opacity: isDisabled ? 0.65 : 1,
                transform: btnHover && !isDisabled ? "translateY(-1px)" : "translateY(0)",
                transition: "all 0.2s",
                fontFamily: sans.style.fontFamily,
                letterSpacing: "0.01em",
              }}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Creating Account…
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Trust badges */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "24px",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "#f0f8f4",
                borderRadius: "50px",
                padding: "8px 16px",
                border: "1px solid rgba(13,107,82,0.12)",
              }}
            >
              <ShieldCheck size={16} color="#0d6b52" />
              <span
                style={{ fontSize: "12px", fontWeight: 600, color: "#0a3d2e" }}
              >
                Verified by Aura AI
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                color: "#8aab9e",
              }}
            >
              <Lock size={13} />
              <span
                style={{
                  fontSize: "9.5px",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: "#8aab9e",
                  textTransform: "uppercase",
                  fontFamily: mono.style.fontFamily,
                }}
              >
                256-Bit Encryption Active
              </span>
            </div>
          </div>

          {/* Sign-in link */}
          <p
            style={{
              textAlign: "center",
              fontSize: "14px",
              color: "#6b9e8a",
            }}
          >
            Already have an account?{" "}
            <Link
              href={ROUTES.login}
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
              Sign In
            </Link>
          </p>
        </div>
      </div>

      {/* Bottom-left icons */}
      <BottomIcons />

      {/* Version label */}
      <div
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
