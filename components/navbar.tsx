'use client';

import Link from 'next/link';
import StaggeredMenu from './StaggeredMenu';

const menuItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const staggeredItems = menuItems.map((item) => ({
  label: item.label,
  ariaLabel: `Go to ${item.label} section`,
  link: item.href,
}));

const socialItems = [
  { label: 'GitHub', link: 'https://github.com/MohammedAnzil989' },
  { label: 'LinkedIn', link: 'https://linkedin.com/in/mohammedanzil711' },
  { label: 'Email', link: 'mailto:mohammedanzil989@gmail.com' },
  { label: 'Resume', link: '/resume.pdf' },
];

export default function Navbar() {
  return (
    <>
      {/* Preserves top bar spacing above Hero */}
      <div className="h-[72px] w-full" aria-hidden="true" />

      {/* Fixed Brand Name with mix-blend-difference so it dynamically inverts pixel-by-pixel over scrolling content */}
      <div className="pointer-events-none fixed top-0 left-0 right-0 z-50 w-full px-4 mix-blend-difference">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-start">
          <Link
            href="#home"
            className="pointer-events-auto inline-flex items-center rounded-sm py-1 text-lg sm:text-xl font-extrabold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring select-none"
          >
            Mohammed Anzil
          </Link>
        </div>
      </div>

      {/* Fixed Menu Trigger & StaggeredMenu Drawer in separate layer so drawer colors stay true */}
      <div className="pointer-events-none fixed top-0 left-0 right-0 z-[60] w-full px-4">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-end">
          <div className="pointer-events-auto">
            <StaggeredMenu
              position="right"
              items={staggeredItems}
              socialItems={socialItems}
              displaySocials={true}
              displayItemNumbering={true}
              showLogo={false}
              inlineHeader={true}
              menuButtonColor="#e2e8f0"
              openMenuButtonColor="#ffffff"
              changeMenuColorOnOpen={true}
              colors={['#B497CF', '#7c3aed', '#5227FF']}
              accentColor="#a855f7"
              closeOnClickAway={true}
            />
          </div>
        </div>
      </div>
    </>
  );
}
