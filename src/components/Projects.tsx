import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { profile, projects } from '@/data/projects';

const Projects: React.FC = () => {
  return (
    <section id="work" className="border-t border-border py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Selected Work
            </p>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl lg:text-4xl">
              Shipped AI products
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            End-to-end applications built around concrete user workflows — from LLM orchestration to auth, databases, and payments.
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group py-9 sm:py-11 lg:py-12"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                {/* Identity Column */}
                <div className="flex flex-col justify-between gap-4 lg:col-span-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                      <span>{project.index}</span>
                      <span className="h-px w-6 bg-border" aria-hidden="true" />
                      <span>{project.category}</span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">
                        <Link
                          to={`/project/${project.id}`}
                          className="transition-opacity hover:opacity-80"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">{project.subtitle}</p>
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Source code
                        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                      </a>
                    ) : (
                      <a
                        href={profile.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub profile
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <Link
                      to={`/project/${project.id}`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      Case study
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>

                {/* Details Column */}
                <div className="space-y-5 lg:col-span-8 lg:border-l lg:border-border lg:pl-10">
                  <p className="text-sm leading-relaxed text-foreground/85 sm:text-[15px]">
                    {project.summary}
                  </p>

                  <div className="grid grid-cols-1 gap-4 border-l border-border pl-4 text-[13px] leading-relaxed sm:grid-cols-2 sm:gap-6">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-foreground">
                        Problem
                      </span>
                      <p className="mt-1 text-muted-foreground">{project.problem}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-foreground">
                        Core AI
                      </span>
                      <p className="mt-1 text-muted-foreground">{project.coreAi}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
