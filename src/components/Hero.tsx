"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

import { Button } from "@/components/ui/Button";
import { fadeInUp, float, scaleIn } from "@/lib/motion";

function VaultCard() {
  return (
    <motion.div
      variants={float}
      animate="animate"
      className="border-card/80 bg-card relative z-10 w-full max-w-[360px] rounded-3xl border p-6 shadow-lg"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-secondary flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full text-white">
            <ShieldCheck size={18} />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-foreground text-sm font-bold">
              Vault Active
            </span>
            <span className="text-muted-foreground text-[11px]">
              256-bit HIPAA Encryption
            </span>
          </div>
        </div>
        <div className="shrink-0">
          <div className="bg-border h-1.5 w-20 overflow-hidden rounded-full">
            <div
              className="from-primary to-accent h-full rounded-full bg-gradient-to-r transition-[width] duration-1500"
              style={{ width: "72%" }}
            />
          </div>
        </div>
      </div>

      <div className="bg-border my-4.5 h-px" />

      {/* Record 1 */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="text-trust flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-lg bg-trust/12">
            <TrendingUp size={14} />
          </div>
          <span className="text-foreground text-[13px] font-medium">
            Blood Analysis - Q3
          </span>
        </div>
        <Button variant="ghost" size="sm">
          View
        </Button>
      </div>

      <div className="bg-border my-4.5 h-px" />

      {/* Record 2 */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-secondary/10 text-secondary flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-lg">
            <ShieldCheck size={14} />
          </div>
          <span className="text-foreground text-[13px] font-medium">
            Immunization Card
          </span>
        </div>
        <span className="bg-teal-pale text-secondary rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
          Updated
        </span>
      </div>

      {/* Chart */}
      <div className="bg-secondary mt-4.5 overflow-hidden rounded-2xl">
        <div className="flex items-center gap-1.5 px-3.5 pt-3 text-[11px] font-medium text-white/60">
          <RefreshCw size={12} />
          <span>Live Health Metrics</span>
        </div>
        <div className="relative h-[100px]">
          <svg
            viewBox="0 0 280 80"
            preserveAspectRatio="none"
            className="block h-full w-full"
          >
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-accent)"
                  stopOpacity={0.6}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-accent)"
                  stopOpacity={0.05}
                />
              </linearGradient>
            </defs>
            <path
              d="M0,60 C20,50 30,40 50,35 C70,30 80,45 100,30 C120,15 130,20 150,18 C170,16 180,28 200,22 C220,16 240,10 280,15"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M0,60 C20,50 30,40 50,35 C70,30 80,45 100,30 C120,15 130,20 150,18 C170,16 180,28 200,22 C220,16 240,10 280,15 L280,80 L0,80 Z"
              fill="url(#chartGrad)"
            />
            <path
              d="M0,72 C30,68 60,65 90,62 C120,59 150,55 180,50 C210,45 240,42 280,38"
              fill="none"
              stroke="white"
              strokeOpacity={0.3}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute right-3.5 bottom-3.5 rounded-lg bg-white/15 px-3 py-1.5 backdrop-blur-md">
            <span className="text-lg font-bold text-white">9.00</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="bg-background relative overflow-hidden px-6 pt-20 pb-24">
      <div className="bg-radial-accent-soft pointer-events-none absolute -top-30 -right-30 h-[480px] w-[480px] rounded-full" />

      <div className="mx-auto grid max-w-[1200px] items-center gap-16 md:grid-cols-2">
        {/* Left content */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-7"
        >
          <div className="border-secondary/20 bg-secondary/10 text-secondary flex w-fit items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase">
            <ShieldCheck size={14} />
            <span>Clinical Grade Security</span>
          </div>

          <h1 className="text-foreground text-[clamp(38px,5vw,58px)] leading-[1.15] font-extrabold tracking-tight">
            Your health history.{" "}
            <span className="text-primary">In your hands.</span>
          </h1>

          <p className="text-muted-foreground max-w-[440px] text-base leading-relaxed">
            A digital sanctuary designed for families. Securely manage, share,
            and track clinical records with an impenetrable vault that feels
            like home.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Button size="lg" rightIcon={ArrowRight}>
              Get Started
            </Button>
            <Button variant="ghost" size="lg" leftIcon={Eye}>
              Request Records
            </Button>
          </div>
        </motion.div>

        {/* Right visual */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          className="relative flex justify-center max-md:order-first"
        >
          <VaultCard />
          <div className="bg-radial-accent-medium pointer-events-none absolute top-1/2 left-1/2 z-0 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
