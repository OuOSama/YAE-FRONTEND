import { type LucideIcon, Rocket, ShieldCheck, Zap } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const features: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Zap,
    title: 'Fast by default',
    body: 'Bleeding-edge tooling preconfigured, so installs, builds and reloads feel instant.',
  },
  {
    icon: ShieldCheck,
    title: 'Type-safe end to end',
    body: 'From database to button click, your types follow the data so bugs show up before users do.',
  },
  {
    icon: Rocket,
    title: 'Deploy in one command',
    body: 'Push to a live URL with preview builds and rollbacks, no dashboard hopping required.',
  },
];

const navLinks = [
  { href: '/', label: 'Features' },
  { href: '/', label: 'Pricing' },
  { href: '/', label: 'Docs' },
] as const;

export default function Home() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      {/* Header: on mobile keep only logo + one button so nothing wraps */}
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-6">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          YAE
        </Link>
        <nav className="flex items-center gap-3 text-[15px] sm:gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="hidden text-foreground/70 transition-colors hover:text-foreground sm:inline"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/" className={cn(buttonVariants(), 'h-10 px-5 sm:h-9')}>
            Get started
          </Link>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto flex max-w-6xl flex-wrap items-center gap-10 px-4 pt-8 pb-12 sm:gap-14 sm:px-6 sm:pt-14 sm:pb-18">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col items-start gap-5 sm:gap-6">
            <p className="rounded-md border px-3 py-1.5 text-xs font-medium tracking-widest text-foreground/70 uppercase sm:text-[13px]">
              Now in public beta
            </p>
            <h1 className="italic text-4xl leading-[1.1] font-bold tracking-tighter text-balance sm:text-5xl sm:leading-[1.05] lg:text-7xl">
              Ship your project, not your setup
            </h1>
            <p className="max-w-md text-base text-pretty text-foreground/70 sm:text-lg">
              Orbit scaffolds, wires up and deploys your next idea in one
              command, so you spend the weekend building the fun parts.
            </p>
            {/* Buttons stack full-width on mobile for easy thumb taps */}
            <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row">
              <Link
                href="/"
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'h-11 w-full sm:h-10 sm:w-auto',
                )}
              >
                Enter Orbit
              </Link>
              <Link
                href="/"
                className={cn(
                  buttonVariants({ size: 'lg', variant: 'outline' }),
                  'h-11 w-full sm:h-10 sm:w-auto',
                )}
              >
                See how it works
              </Link>
            </div>
          </div>

          {/* Terminal card */}
          <div
            className="min-w-0 flex-[1_1_380px] overflow-x-auto rounded-xl bg-primary p-5 font-mono text-[13px] leading-7 text-primary-foreground sm:p-7 sm:text-sm"
            role="img"
            aria-label="Terminal showing bunx orbit init my-app, then bun dev"
          >
            <div className="flex gap-2 pb-4" aria-hidden="true">
              <span className="size-3 rounded-full bg-primary-foreground/25" />
              <span className="size-3 rounded-full bg-primary-foreground/25" />
              <span className="size-3 rounded-full bg-primary-foreground/25" />
            </div>
            <p className="whitespace-nowrap">
              <span className="text-primary-foreground/60">$</span> bunx orbit
              init my-app
            </p>
            <p className="whitespace-nowrap text-primary-foreground/60">
              Scaffolding project...
            </p>
            <p className="whitespace-nowrap text-primary-foreground/60">
              Installing dependencies...
            </p>
            <p className="whitespace-nowrap">Ready in 4.2s</p>
            <p className="pt-2 whitespace-nowrap">
              <span className="text-primary-foreground/60">$</span> bun dev
            </p>
            <p className="whitespace-nowrap text-primary-foreground/60">
              Local: http://localhost:3000
            </p>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-7 rounded-2xl bg-muted px-5 py-8 sm:gap-9 sm:px-8 sm:py-12">
            <div className="flex max-w-xl flex-col gap-3">
              <h2 className="text-2xl font-bold tracking-tight text-balance sm:text-4xl">
                Everything you need to lift off
              </h2>
              <p className="text-base text-foreground/70 sm:text-[17px]">
                Sensible defaults for the boring stuff, and full control when
                you want it.
              </p>
            </div>

            {/* 1 column on phones and tablets, 3 columns on desktop */}
            <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
              {features.map(({ icon: Icon, title, body }) => (
                <article
                  key={title}
                  className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-5 text-card-foreground sm:p-7"
                >
                  <Icon
                    className="size-7 sm:size-8"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                    {title}
                  </h3>
                  <p className="text-foreground/70">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section
          id="start"
          className="mx-auto max-w-6xl px-4 pt-4 pb-14 sm:px-6 sm:pt-6 sm:pb-20"
        >
          <div className="flex flex-col items-center gap-4 rounded-2xl bg-primary px-5 py-10 text-center text-primary-foreground sm:gap-5 sm:px-8 sm:py-14">
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              Ready to take off?
            </h2>
            <p className="max-w-md text-base text-primary-foreground/70 sm:text-[17px]">
              Free while in beta. Your first project is one command away.
            </p>
            <Link
              href="/"
              className={cn(
                buttonVariants({ size: 'lg', variant: 'secondary' }),
                'h-11 w-full sm:h-10 sm:w-auto',
              )}
            >
              Get started free
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mx-auto flex max-w-6xl flex-col items-start gap-4 border-t px-4 pt-8 pb-12 text-sm text-foreground/70 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span>© 2026 YAE. All rights reserved.</span>
        <nav className="flex flex-wrap gap-x-6">
          <Link href="/" className="py-2 hover:text-foreground">
            Features
          </Link>
          <Link href="/" className="py-2 hover:text-foreground">
            Docs
          </Link>
          <Link href="/" className="py-2 hover:text-foreground">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
