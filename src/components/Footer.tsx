import React from 'react';
import { profile } from '@/data/projects';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-7 sm:py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-muted-foreground">
          © {currentYear} {profile.name} · {profile.location}
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
          <a
            href={`mailto:${profile.email}`}
            className="py-0.5 transition-colors hover:text-foreground"
          >
            Email
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="py-0.5 transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="py-0.5 transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-0.5 transition-colors hover:text-foreground"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
