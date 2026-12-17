'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '@/lib/content';
import { cn } from '@/lib/utils';

const links = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#thesis', label: 'Thesis' },
  { href: '#contact', label: 'Contact' },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the link of the section in the middle of the screen.
  useEffect(() => {
    const ids = ['#home', ...links.map((l) => l.href)];
    const sections = ids
      .map((id) => document.querySelector(id))
      .filter((el): el is Element => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Main"
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-5',
          solid
            ? 'border-white/10 bg-zinc-950/70 shadow-lg shadow-black/30 backdrop-blur-xl'
            : 'border-transparent'
        )}
      >
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-100 transition-colors hover:text-white"
        >
          <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-indigo-400 to-violet-500 font-mono text-[11px] font-bold text-zinc-950">
            AR
          </span>
          {profile.name}
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  'rounded-lg px-3 py-2 text-sm transition-colors',
                  active === link.href
                    ? 'bg-white/10 text-white'
                    : 'text-zinc-400 hover:text-white'
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="grid size-9 place-items-center rounded-lg text-zinc-300 transition-colors hover:bg-white/10 hover:text-white md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-zinc-950/90 p-2 shadow-lg shadow-black/30 backdrop-blur-xl md:hidden"
        >
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'block rounded-xl px-4 py-3 text-sm transition-colors hover:bg-white/5 hover:text-white',
                    active === link.href ? 'text-white' : 'text-zinc-300'
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
