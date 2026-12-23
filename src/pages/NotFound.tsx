import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import Layout from "@/components/Layout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <Layout>
      <section className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-start justify-center px-6 pt-24">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          404
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-foreground">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          No page exists at <code className="font-mono text-xs text-foreground">{location.pathname}</code>.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to home
        </Link>
      </section>
    </Layout>
  );
};

export default NotFound;
