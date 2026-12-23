import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { experience, education, leadershipItems } from '@/data/projects';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="border-t border-border py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        {/* Work Experience */}
        <div className="mb-10 sm:mb-12">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Experience
          </p>
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl lg:text-4xl">
            Where I&apos;ve built
          </h2>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {experience.map((item, idx) => (
            <motion.article
              key={`${item.company}-${item.period}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-6 py-8 sm:py-10 md:grid-cols-12 md:gap-8"
            >
              {/* Meta column */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 md:col-span-4 md:flex-col md:items-start md:gap-1.5">
                <span className="font-mono text-xs text-muted-foreground">{item.period}</span>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3 shrink-0" />
                  {item.location}
                </span>
              </div>

              {/* Detail column */}
              <div className="space-y-4 md:col-span-8">
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground sm:text-xl">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-muted-foreground">
                    {item.company}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-foreground/85 sm:text-[15px]">
                  {item.summary}
                </p>

                <ul className="space-y-2.5 border-l border-border pl-4 sm:pl-5">
                  {item.highlights.map((point, i) => (
                    <li
                      key={i}
                      className="text-sm leading-relaxed text-muted-foreground"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Education */}
        <div className="mt-16 sm:mt-20">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Education
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {education.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between rounded-xl border border-border bg-card/50 p-5 sm:p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-muted-foreground">{edu.period}</span>
                    <span className="text-xs text-muted-foreground">{edu.location}</span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold tracking-[-0.015em] text-foreground">
                    {edu.degree}
                  </h3>
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">{edu.institution}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Leadership & Certifications */}
        <div className="mt-14 sm:mt-16">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Leadership &amp; Certifications
          </p>
          <div className="divide-y divide-border border-y border-border">
            {leadershipItems.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-2 py-6 sm:py-7 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </span>
                </div>
                <div className="space-y-1 md:col-span-8">
                  <h3 className="text-sm font-semibold text-foreground sm:text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-muted-foreground sm:text-sm">
                    {item.org}
                  </p>
                  <p className="pt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
