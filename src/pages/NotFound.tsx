import { Helmet } from "react-helmet-async";
import { ArrowRight, Home } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.webp";

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found | SnapIt Events</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <main className="relative min-h-[75vh] overflow-hidden bg-background pt-32 pb-20">
        <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
        <div className="absolute left-1/2 top-16 h-px w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary to-transparent" aria-hidden="true" />

        <div className="container relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 text-center">
          <div className="mb-8 grid h-24 w-24 place-items-center rounded-2xl border border-primary/40 bg-card shadow-[0_0_40px_hsl(var(--gold)/0.15)]">
            <img src={logo} alt="SnapIt Events" width={68} height={68} className="h-16 w-16 object-contain" />
          </div>

          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-primary">Oops, wrong turn</p>
          <h1 className="font-heading text-8xl font-bold leading-none md:text-[10rem]">
            <span className="text-gold-gradient">404</span>
          </h1>
          <h2 className="mt-6 font-heading text-3xl font-bold md:text-4xl">This moment hasn&apos;t been captured</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            The page you&apos;re looking for may have moved, been renamed, or never existed. Let&apos;s get you back to planning something extraordinary.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-sm bg-gold-gradient px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Home size={17} />
              Back to Home
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-sm border border-border px-7 py-3.5 text-sm font-semibold uppercase tracking-wider transition-colors hover:border-primary hover:text-primary"
            >
              Explore Services
              <ArrowRight size={17} />
            </Link>
          </div>

        </div>
      </main>
    </>
  );
};

export default NotFound;
