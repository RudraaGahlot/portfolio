import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react';
import { profile } from '@/data/projects';

const snapshotItems = [
  {
    value: 'Experience',
    label: 'PearSystem Intern',
    detail: 'Oct – Dec 2025 · Auth, chat & bookings',
  },
  {
    value: '03',
    label: 'Shipped AI products',
    detail: 'Elev-AI, FinTrack & AI Interview Mocker',
  },
  {
    value: 'Workflow',
    label: 'AI Agent Orchestration',
    detail: 'Planning, testing & code review',
  },
  {
    value: 'MCA · 2027',
    label: 'Manipal Univ. Jaipur',
    detail: 'BCA, GGSIPU (2021 – 2024)',
  },
];

const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {/* Availability Eyebrow */}
          <div className="mb-6 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 font-mono text-[11px] text-muted-foreground sm:mb-8 sm:gap-2.5 sm:px-3.5 sm:text-xs">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{profile.availability}</span>
            <span className="hidden sm:inline text-border">·</span>
            <span className="hidden sm:inline">{profile.location}</span>
          </div>

          {/* Headline */}
          <h1 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[62px] lg:leading-[1.06]">
            Building AI products from idea to shipped.
          </h1>

          {/* Subtitle / Role & Summary */}
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground sm:text-xs">
            {profile.subtitle}
          </p>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:mt-5 sm:text-base lg:text-[17px]">
            I&apos;m <span className="font-medium text-foreground">{profile.name}</span> —{' '}
            {profile.summary.charAt(0).toLowerCase() + profile.summary.slice(1)}
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={scrollToWork}
              className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
            >
              View selected work
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-md border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-accent sm:w-auto"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md px-3 text-sm text-muted-foreground transition-colors hover:text-foreground sm:w-auto sm:justify-start"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span className="font-mono text-xs text-foreground">Copied email</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0" />
                  <span className="font-mono text-xs truncate">{profile.email}</span>
                </>
              )}
            </button>
          </div>

          {/* Quiet social links */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-muted-foreground sm:mt-7">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 py-1 transition-colors hover:text-foreground"
            >
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 py-1 transition-colors hover:text-foreground"
            >
              LinkedIn
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </motion.div>

        {/* Responsive Snapshot Strip: 1 col mobile, 2x2 tablet, 4 col desktop */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 gap-5 border-t border-border pt-7 sm:mt-16 sm:grid-cols-2 sm:gap-6 sm:pt-8 lg:mt-20 lg:grid-cols-4 lg:gap-8"
        >
          {snapshotItems.map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {item.value}
              </div>
              <div className="text-sm font-medium text-foreground">{item.label}</div>
              <div className="text-[13px] leading-snug text-muted-foreground">{item.detail}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
