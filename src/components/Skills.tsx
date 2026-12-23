import React from 'react';
import { motion } from 'framer-motion';
import { capabilities, coreStrengths, languages } from '@/data/projects';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="border-t border-border py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Skills &amp; Capabilities
            </p>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl lg:text-4xl">
              How I build
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            End-to-end ownership across AI agent workflows, product interfaces, backend systems, and QA reliability.
          </p>
        </div>

        {/* 1 col mobile, 2x2 grid on tablet and desktop */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {capabilities.map((cap, idx) => (
            <motion.div
              key={cap.index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between rounded-xl border border-border bg-card/50 p-6 sm:p-7"
            >
              <div>
                <span className="font-mono text-xs text-muted-foreground">{cap.index}</span>
                <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-foreground">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {cap.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border/70 pt-5">
                {cap.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded border border-border/80 bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Languages & Core Strengths */}
        <div className="mt-8 divide-y divide-border border-y border-border">
          <div className="flex flex-col gap-2.5 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              Languages
            </span>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-foreground/85">
              {languages.map((lang) => (
                <span key={lang}>{lang}</span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              Core Strengths
            </span>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-muted-foreground">
              {coreStrengths.map((strength) => (
                <span key={strength}>{strength}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
