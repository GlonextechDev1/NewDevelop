"use client";

import { motion } from "framer-motion";
import { FileSearch, Lock, Users } from "lucide-react";

import { fadeInUp, stagger } from "@/lib/motion";

import FeatureCard from "./FeatureCard";

const FEATURES = [
  {
    icon: Lock,
    title: "Secure Vault",
    description:
      "Military-grade encryption ensures that your records are accessible only to you and those you explicitly authorize.",
  },
  {
    icon: Users,
    title: "Family Timeline",
    description:
      "A longitudinal view of your family\u2019s health. Track pediatric milestones and senior care in one beautiful interface.",
  },
  {
    icon: FileSearch,
    title: "Provider Requests",
    description:
      "Automate the retrieval of medical records from any provider nationwide. No more fax machines or lost paperwork.",
  },
];

export default function Features() {
  return (
    <section className="bg-card px-6 py-24">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-14">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex max-w-[580px] flex-col gap-4 text-center"
        >
          <h2 className="text-foreground text-[clamp(28px,4vw,40px)] leading-tight font-extrabold tracking-tight">
            Built for the Clinical Sanctuary
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Beyond storage—P-P NEXUS creates an ecosystem of trust between you,
            your family, and your providers.
          </p>
        </motion.div>

        <motion.div
          variants={stagger(100)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map((f) => (
            <motion.div key={f.title} variants={fadeInUp}>
              <FeatureCard
                icon={f.icon}
                title={f.title}
                description={f.description}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
