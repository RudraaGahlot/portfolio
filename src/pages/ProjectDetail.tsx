import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import Layout from '@/components/Layout';
import { profile, projects } from '@/data/projects';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const projectIndex = projects.findIndex((p) => p.id === id);
  const project = projectIndex !== -1 ? projects[projectIndex] : null;
  const nextProject = project ? projects[(projectIndex + 1) % projects.length] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <Layout>
        <section className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-start justify-center px-5 pt-24 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">404</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">Case study not found</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            The project you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium transition-colors hover:bg-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to portfolio
          </Link>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="pt-24 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          {/* Back link */}
          <Link
            to="/"
            className="group mb-8 inline-flex min-h-[36px] items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground sm:mb-10"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            All selected work
          </Link>

          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
              <span>{project.index}</span>
              <span className="h-px w-6 bg-border" aria-hidden="true" />
              <span>{project.category}</span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:mt-4 sm:text-lg">
              {project.summary}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:h-10 sm:w-auto sm:px-4"
                >
                  <Github className="h-4 w-4" />
                  View source code
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-accent sm:h-10 sm:w-auto sm:px-4"
                >
                  <Github className="h-4 w-4" />
                  View GitHub profile
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.header>

          {/* Metadata Strip */}
          <div className="mt-10 grid grid-cols-1 gap-5 border-y border-border py-5 sm:mt-12 sm:grid-cols-3 sm:gap-6 sm:py-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Role
              </p>
              <p className="mt-1 text-sm text-foreground">{project.role}</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Core AI
              </p>
              <p className="mt-1 text-sm text-foreground">{project.coreAi}</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Category
              </p>
              <p className="mt-1 text-sm text-foreground">{project.category}</p>
            </div>
          </div>

          {/* Editorial Case Study Body */}
          <div className="mt-12 grid grid-cols-1 gap-10 sm:mt-16 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-10 sm:space-y-12 lg:col-span-8">
              <section>
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  01 · The Problem
                </h2>
                <p className="mt-3 text-sm leading-[1.75] text-foreground/90 sm:mt-4 sm:text-[15px]">
                  {project.problem}
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  02 · Product Approach
                </h2>
                <p className="mt-3 text-sm leading-[1.75] text-foreground/90 sm:mt-4 sm:text-[15px]">
                  {project.solution}
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  03 · AI Workflow &amp; Architecture
                </h2>
                <ul className="mt-3 space-y-3 border-l border-border pl-4 sm:mt-4 sm:pl-5">
                  {project.aiWorkflow.map((item, i) => (
                    <li key={i} className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  04 · Key Product Decisions
                </h2>
                <ul className="mt-3 space-y-3 border-l border-border pl-4 sm:mt-4 sm:pl-5">
                  {project.productDecisions.map((item, i) => (
                    <li key={i} className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Sidebar */}
            <aside className="space-y-8 border-t border-border pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  What Shipped
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="text-sm leading-relaxed text-foreground/85">
                      — {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-border pt-6">
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Stack
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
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
            </aside>
          </div>

          {/* Next Project */}
          {nextProject && (
            <div className="mt-16 border-t border-border pt-8 sm:mt-20 sm:pt-10">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Next case study
              </p>
              <Link
                to={`/project/${nextProject.id}`}
                className="group mt-3 flex items-center justify-between gap-4 py-2"
              >
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl lg:text-3xl">
                    {nextProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{nextProject.subtitle}</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-foreground" />
              </Link>
            </div>
          )}
        </div>
      </article>
    </Layout>
  );
};

export default ProjectDetail;
