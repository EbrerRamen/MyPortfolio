'use client';

import { useState, type ReactNode } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Briefcase,
  Globe,
  GraduationCap,
  Languages,
  Lock,
  Mail,
  Send,
  Smartphone,
  Sparkles,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import {
  education,
  experience,
  languages,
  profile,
  projects,
  skills,
  socials,
  strengths,
  thesis,
  type ProjectCategory,
  type Social,
} from '@/lib/content';
import { cn } from '@/lib/utils';

const container = 'mx-auto max-w-6xl px-6';

const fadeUp = (delay = 0) =>
  ({
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: 'easeOut' },
    viewport: { once: true, margin: '-60px' },
  }) as const;

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Thesis />
      <Contact />
      <Footer />
    </MotionConfig>
  );
}

/* ================================ HERO ================================ */

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-20%] h-[640px] w-[1100px] -translate-x-1/2 rounded-full bg-indigo-500/[0.13] blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      </div>

      <div
        className={cn(
          container,
          'relative grid items-center gap-16 pb-12 pt-36 sm:pb-20 lg:min-h-[100svh] lg:grid-cols-[1.25fr_1fr] lg:pt-32'
        )}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <a
            href="#experience"
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-3 pr-4 text-xs text-zinc-300 transition-colors hover:border-white/20 hover:text-white sm:text-sm"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            <span>
              {profile.role} at{' '}
              <span className="font-medium text-white">{profile.company}</span>
            </span>
          </a>

          <h1 className="text-balance bg-gradient-to-b from-white to-zinc-400 bg-clip-text pb-2 text-5xl font-semibold tracking-tight text-transparent sm:text-6xl xl:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] text-indigo-300 sm:text-sm">
            {profile.title}
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
            {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-indigo-100"
            >
              View my work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/5 hover:text-white"
            >
              Get in touch
              <Mail className="size-4" />
            </a>
            <SocialIcons
              items={socials.filter((s) => s.label !== 'Email')}
              className="sm:ml-2"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
          className="hidden lg:block"
        >
          <ProfileCard />
        </motion.div>
      </div>
    </section>
  );
}

function ProfileCard() {
  const fields: [string, string | string[]][] = [
    ['name', profile.name],
    ['role', profile.role],
    ['company', profile.company],
    ['education', 'B.Sc. CSE, BRAC University'],
    ['stack', ['React', 'Node.js', 'Django', 'Python']],
    ['focus', ['Web Development', 'Machine Learning']],
  ];
  const str = (value: string) => (
    <span className="text-emerald-300">{`'${value}'`}</span>
  );
  const punct = (text: string) => <span className="text-zinc-500">{text}</span>;

  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-px rounded-2xl bg-gradient-to-b from-indigo-400/40 via-white/5 to-transparent"
      />
      <div className="relative overflow-hidden rounded-2xl bg-zinc-900/90 shadow-2xl shadow-indigo-950/50 backdrop-blur">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="size-2.5 rounded-full bg-zinc-700" />
          <span className="size-2.5 rounded-full bg-zinc-700" />
          <span className="size-2.5 rounded-full bg-zinc-700" />
          <span className="ml-3 font-mono text-xs text-zinc-500">
            profile.ts
          </span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-xs leading-7 text-zinc-300 xl:text-[13px]">
          <code>
            <span className="text-violet-300">const</span>{' '}
            <span className="text-sky-300">me</span> {punct('=')} {punct('{')}
            {'\n'}
            {fields.map(([key, value]) => (
              <span key={key}>
                {'  '}
                <span className="text-zinc-200">{key}</span>
                {punct(': ')}
                {Array.isArray(value) ? (
                  <>
                    {punct('[')}
                    {value.map((v, i) => (
                      <span key={v}>
                        {str(v)}
                        {i < value.length - 1 && punct(', ')}
                      </span>
                    ))}
                    {punct(']')}
                  </>
                ) : (
                  str(value)
                )}
                {punct(',')}
                {'\n'}
              </span>
            ))}
            {punct('};')}
          </code>
        </pre>
      </div>
    </div>
  );
}

/* =============================== ABOUT ================================ */

function About() {
  const strong = (text: string) => (
    <span className="font-medium text-zinc-100">{text}</span>
  );

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className={container}>
        <SectionHeader
          index="01"
          label="Introduction"
          title="About Me"
          description={
            <>
              I’m {strong(profile.name)}, a{' '}
              {strong('Computer Science and Engineering')} graduate from{' '}
              {strong('BRAC University')} (CGPA: 3.70/4.00), currently working
              as a {strong(profile.role)} at {strong(profile.company)}. I
              specialize in {strong('web development')} and{' '}
              {strong('machine learning')}, focusing on clean UI, scalability,
              and intelligent systems.
            </>
          }
        />

        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:row-span-2">
            <CardTitle icon={GraduationCap}>Education</CardTitle>
            <ol className="relative space-y-7 border-l border-white/10 pl-6">
              {education.map((e) => (
                <li key={e.degree} className="relative">
                  <span className="absolute -left-[30px] top-1 size-2.5 rounded-full border-2 border-zinc-950 bg-indigo-400 ring-4 ring-indigo-400/10" />
                  <p className="font-mono text-xs text-zinc-500">{e.period}</p>
                  <p className="mt-1.5 font-medium leading-snug text-zinc-100">
                    {e.degree}
                  </p>
                  <p className="mt-0.5 text-sm text-zinc-400">{e.school}</p>
                  <p className="mt-1.5 text-sm text-indigo-300">{e.result}</p>
                </li>
              ))}
            </ol>
          </Card>

          <Card className="lg:col-span-2" delay={0.1}>
            <CardTitle icon={Wrench}>Skills</CardTitle>
            <dl className="space-y-4">
              {skills.map((s) => (
                <div
                  key={s.group}
                  className="grid gap-2 sm:grid-cols-[100px_1fr] sm:gap-4"
                >
                  <dt className="pt-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {s.group}
                  </dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {s.items.map((item) => (
                      <Chip key={item}>{item}</Chip>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card delay={0.15}>
            <CardTitle icon={Languages}>Languages</CardTitle>
            <ul className="divide-y divide-white/5">
              {languages.map((l) => (
                <li
                  key={l.name}
                  className="flex items-center justify-between py-2.5 text-sm first:pt-0 last:pb-0"
                >
                  <span className="text-zinc-200">{l.name}</span>
                  <span className="font-mono text-xs text-zinc-500">
                    {l.level}
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          <Card delay={0.2}>
            <CardTitle icon={Sparkles}>Core strengths</CardTitle>
            <div className="flex flex-wrap gap-1.5">
              {strengths.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

/* ============================= EXPERIENCE ============================= */

function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div
        className={cn(
          container,
          'grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:items-start'
        )}
      >
        <SectionHeader
          index="02"
          label="Career"
          title="Experience"
          description="My professional journey so far."
          className="mb-0"
        />

        <ol className="space-y-4">
          {experience.map((job, i) => (
            <motion.li
              key={`${job.company}-${job.role}`}
              {...fadeUp(0.1 * i + 0.1)}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-white/20 sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="grid size-12 shrink-0 place-items-center rounded-xl border border-indigo-400/20 bg-indigo-400/10 text-indigo-300">
                    <Briefcase className="size-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-zinc-50">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-zinc-400">{job.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
                  {job.current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                      <span className="size-1.5 rounded-full bg-emerald-400" />
                      Current
                    </span>
                  )}
                  <span className="font-mono text-xs text-zinc-500">
                    {job.period}
                  </span>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ============================== PROJECTS ============================== */

const filters: ('All' | ProjectCategory)[] = [
  'All',
  'Web',
  'Mobile',
  'Machine Learning',
];

const categoryIcon: Record<ProjectCategory, LucideIcon> = {
  Web: Globe,
  Mobile: Smartphone,
  'Machine Learning': Brain,
};

function Projects() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const shown =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className={container}>
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="03"
            label="Work"
            title="Featured Projects"
            description="A showcase of my full-stack and machine learning work."
            className="mb-0"
          />
          <motion.div
            {...fadeUp(0.1)}
            className="flex gap-1 self-start whitespace-nowrap rounded-xl border border-white/10 bg-white/[0.02] p-1 lg:self-auto"
          >
            {filters.map((f) => {
              const count =
                f === 'All'
                  ? projects.length
                  : projects.filter((p) => p.category === f).length;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className={cn(
                    'rounded-lg px-3 py-1.5 text-sm transition-colors',
                    filter === f
                      ? 'bg-white/10 text-white'
                      : 'text-zinc-400 hover:text-zinc-200'
                  )}
                >
                  {f === 'Machine Learning' ? (
                    <>
                      <span className="sm:hidden">ML</span>
                      <span className="hidden sm:inline">{f}</span>
                    </>
                  ) : (
                    f
                  )}
                  <span className="ml-1.5 font-mono text-xs text-zinc-500">
                    {count}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          {...fadeUp(0.15)}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p) => {
              const Icon = categoryIcon[p.category];
              const isRepo = p.link.includes('github.com');
              return (
                <motion.a
                  key={p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-indigo-400/40 hover:bg-white/[0.04]',
                    p.featured &&
                      'bg-gradient-to-br from-indigo-500/[0.07] to-white/[0.01] sm:col-span-2'
                  )}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors group-hover:text-indigo-300">
                      <Icon className="size-[18px]" />
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500 transition-colors group-hover:text-zinc-200">
                      {isRepo ? 'Source' : 'Live'}
                      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-50">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {p.description}
                  </p>
                  {p.tags.length > 0 && (
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.a>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* =============================== THESIS =============================== */

function Thesis() {
  const strong = (text: string) => (
    <strong className="font-medium text-zinc-200">{text}</strong>
  );

  return (
    <section id="thesis" className="py-20 sm:py-24">
      <div className={container}>
        <SectionHeader
          index="04"
          label="Research"
          title="Research & Thesis"
          description="My academic research on applying deep learning and computer vision for wildlife conservation."
        />

        <motion.article
          {...fadeUp(0.1)}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/[0.09] via-white/[0.02] to-transparent p-6 sm:p-10"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-violet-500/10 blur-3xl"
          />
          <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-300">
                  Thesis
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs text-zinc-400">
                  <Lock className="size-3" />
                  Private / Unpublished Work
                </span>
              </div>
              <h3 className="text-balance text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                {thesis.title}
              </h3>
              <p className="mt-4 leading-relaxed text-zinc-400">
                Designed computer vision models for wildlife classification.
                Enhanced Faster R-CNN by integrating{' '}
                {strong('Swin Transformer')} and {strong('BiFPN')}, compared
                with ViT, EfficientNetV2, YOLOv11, and explored zero-shot
                detection using {strong('LLaVA')}, {strong('Kosmos')}, and{' '}
                {strong('Idefics')}.
              </p>
            </div>
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Models explored
              </p>
              <div className="flex flex-wrap gap-2">
                {thesis.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-white/10 bg-zinc-950/40 px-3 py-1.5 text-sm text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

/* =============================== CONTACT ============================== */

const inputClass =
  'block w-full rounded-xl border border-white/10 bg-zinc-950/60 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-indigo-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/20 focus:ring-offset-0';
const labelClass = 'mb-2 block text-sm font-medium text-zinc-300';

function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className={cn(container, 'grid gap-12 lg:grid-cols-[1fr_1.2fr]')}>
        <div>
          <SectionHeader
            index="05"
            label="Contact"
            title="Get in Touch"
            description="Have a project in mind? Let’s discuss how we can work together to bring your ideas to life."
          />
          <motion.div {...fadeUp(0.1)} className="space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-white/20 hover:bg-white/[0.04]"
            >
              <span className="flex min-w-0 items-center gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-400/10 text-indigo-300">
                  <Mail className="size-[18px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-zinc-500">Email</span>
                  <span className="block truncate text-zinc-100">
                    {profile.email}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </a>
            <div className="flex flex-wrap gap-2">
              {socials
                .filter((s) => s.label !== 'Email')
                .map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/5 hover:text-white"
                  >
                    <Icon className="size-4" />
                    {label}
                  </a>
                ))}
            </div>
          </motion.div>
        </div>

        <motion.form
          {...fadeUp(0.15)}
          action="https://formspree.io/f/mgvrwgqn"
          method="POST"
          className="space-y-5 self-start rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your Name"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="your.email@example.com"
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label htmlFor="message" className={labelClass}>
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              placeholder="Your message..."
              className={cn(inputClass, 'resize-y')}
            />
          </div>
          <button
            type="submit"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-indigo-100"
          >
            Send Message
            <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </motion.form>
      </div>
    </section>
  );
}

/* =============================== FOOTER =============================== */

function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div
        className={cn(
          container,
          'flex flex-col items-center justify-between gap-6 py-10 text-center sm:flex-row sm:text-left'
        )}
      >
        <div>
          <p className="text-sm font-medium text-zinc-200">{profile.name}</p>
          <p className="mt-1 text-xs text-zinc-500">
            {profile.role} · {profile.title}
          </p>
          <p className="mt-3 text-xs text-zinc-600">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </div>
        <SocialIcons items={socials} />
      </div>
    </footer>
  );
}

/* ============================ SHARED PIECES =========================== */

function SectionHeader({
  index,
  label,
  title,
  description,
  className,
}: {
  index: string;
  label: string;
  title: string;
  description?: ReactNode;
  className?: string;
}) {
  return (
    <motion.div {...fadeUp()} className={cn('mb-12 max-w-2xl', className)}>
      <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-indigo-300">
        <span className="text-zinc-600">{index}</span>
        <span className="h-px w-8 bg-indigo-400/40" />
        {label}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}

function Card({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      {...fadeUp(delay)}
      className={cn(
        'rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-7',
        className
      )}
    >
      {children}
    </motion.div>
  );
}

function CardTitle({
  icon: Icon,
  children,
}: {
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <h3 className="mb-6 flex items-center gap-2.5 text-sm font-medium text-zinc-200">
      <Icon className="size-4 text-indigo-300" />
      {children}
    </h3>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-300">
      {children}
    </span>
  );
}

function SocialIcons({
  items,
  className,
}: {
  items: Social[];
  className?: string;
}) {
  return (
    <div className={cn('flex items-center gap-1', className)}>
      {items.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith('mailto:') ? undefined : '_blank'}
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="grid size-10 place-items-center rounded-lg text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
        >
          <Icon className="size-[18px]" />
        </a>
      ))}
    </div>
  );
}
