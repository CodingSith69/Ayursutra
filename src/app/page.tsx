"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
    },
  },
};

const sentence = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      delay: 0.5,
      staggerChildren: 0.08,
    },
  },
};

const letter = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function Home() {
  const appName = "AyurSutra";
  return (
    <div className=" flex flex-col items-center justify-center min-h-[calc(100vh-theme(spacing.16))] text-center px-4 overflow-hidden">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center"
      >
        <motion.h1
          variants={sentence}
          initial="hidden"
          animate="visible"
          className="text-6xl md:text-8xl font-bold font-headline text-primary"
        >
          {appName.split("").map((char, index) => (
            <motion.span key={char + "-" + index} variants={letter}>
              {char}
            </motion.span>
          ))}
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="mt-4 text-xl md:text-2xl text-muted-foreground max-w-2xl"
        >
          Manage and track your Panchakarma therapy journey.
        </motion.p>
        <motion.div
          variants={itemVariants}
          className="mt-12 flex flex-col sm:flex-row items-center gap-6"
        >
          <Button asChild size="lg" className="w-64 h-14 text-lg">
            <Link href="/login?role=patient">
              Patient Portal <ArrowRight className="ml-2" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="w-64 h-14 text-lg"
          >
            <Link href="/login?role=practitioner">
              Practitioner Portal <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </motion.div>
        <motion.div variants={itemVariants} className="mt-10">
          <p className="text-muted-foreground">New here?</p>
          <div className="flex gap-4 mt-2">
            <Button asChild variant="link">
              <Link href="/patient/register">Register as a Patient</Link>
            </Button>
            <Button asChild variant="link">
              <Link href="/practitioner/register">Register Your Center</Link>
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
