"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { profile } from "../../data/profile";
import { Button } from "../ui/button";

/**
 * Hero section. variant: "home" | "about" | "project"
 * Black-box: driven entirely by props + imported data, no internal coupling.
 */
export default function Hero({
  variant = "home",
  name = profile.displayName,
  tagline,
  ctaPrimary = { label: "View projects", href: "/projects" },
  ctaSecondary = { label: "Get in touch", href: "/contact" },
  resumeUrl = profile.resumeUrl,
  children,
}) {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  };
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative overflow-hidden">
      {/* Ambient aurora backdrop — no grid lines */}
      <div className="bg-aurora pointer-events-none absolute inset-0 -z-10 opacity-80" />
      <div className="pointer-events-none absolute -top-48 left-1/2 -z-10 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-brand/12 blur-[160px]" />
      <div className="pointer-events-none absolute -bottom-56 -right-32 -z-10 h-[480px] w-[480px] rounded-full bg-accent/14 blur-[150px]" />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.35fr_1fr] lg:px-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start gap-6"
        >
          <motion.h1
            variants={item}
            className="max-w-3xl text-display text-balance"
          >
            {variant === "home" ? (
              <>
                Hi, I&apos;m <span className="text-foreground">{name}</span>.
                <span className="mt-3 block text-balance text-brand">
                  {tagline ?? "I build products for the web."}
                </span>
              </>
            ) : (
              <span>{tagline ?? name}</span>
            )}
          </motion.h1>

          {variant === "home" && (
            <motion.p
              variants={item}
              className="max-w-xl text-body-lg leading-relaxed tracking-normal text-muted-foreground"
            >
              I&apos;m building Koder, Nexis, and Nexoas, with a focus on clear architecture and practical workflows.
            </motion.p>
          )}

          <motion.div variants={item} className="flex flex-wrap gap-3">
            <Button asChild variant="accent" size="lg">
              <Link href={ctaPrimary.href}>
                {ctaPrimary.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href={ctaSecondary.href}>{ctaSecondary.label}</Link>
            </Button>
            {resumeUrl && (
              <Button asChild variant="subtle" size="lg">
                <a href={resumeUrl} download>
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </Button>
            )}
          </motion.div>

          {children && <motion.div variants={item}>{children}</motion.div>}
        </motion.div>

        <motion.div
          variants={item}
          initial="hidden"
          animate="show"
          className="relative mx-auto w-full max-w-sm"
        >
          {/* Soft glow halo behind the portrait */}
          <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-brand/15 blur-3xl" />
          <div className="gradient-border relative aspect-square overflow-hidden rounded-3xl bg-card shadow-elevated">
            <Image
              src={profile.photo}
              alt={name}
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 400px"
              className="object-cover"
            />
            {/* Subtle inner vignette for depth */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
