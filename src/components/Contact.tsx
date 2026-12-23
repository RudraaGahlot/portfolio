import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { profile } from '@/data/projects';

const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="border-t border-border py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end md:gap-8"
        >
          <div className="space-y-5 md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Contact
            </p>
            <h2 className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl">
              Let&apos;s build something useful.
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              Open to AI Product Builder, Full-Stack Software Engineer, and Backend roles. Reach out directly if you&apos;re building AI-powered products and need someone who ships end to end.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
              >
                <Mail className="h-4 w-4" />
                Send an email
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-border bg-card px-4 font-mono text-xs text-foreground transition-colors hover:bg-accent sm:w-auto"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    Copied to clipboard
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <span className="truncate">{profile.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-2 md:col-span-5 md:grid-cols-1 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Direct
              </p>
              <a
                href={profile.phoneHref}
                className="mt-1.5 inline-block text-sm text-foreground transition-colors hover:text-muted-foreground"
              >
                {profile.phone}
              </a>
              <p className="mt-0.5 text-sm text-muted-foreground">{profile.location}</p>
            </div>

            <div>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Profiles
              </p>
              <div className="flex flex-col space-y-1.5 text-sm">
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1 py-0.5 text-foreground transition-colors hover:text-muted-foreground"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1 py-0.5 text-foreground transition-colors hover:text-muted-foreground"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                </a>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1 py-0.5 text-foreground transition-colors hover:text-muted-foreground"
                >
                  Resume (PDF)
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
