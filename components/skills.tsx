'use client';

import { useState, useRef } from 'react';
import ImageTrail, { ImageTrailHandle } from './ImageTrail';
import GlitchText from './GlitchText';

// Exact 1-to-1 official technology logo for each skill in Mohammed Anzil's portfolio
const SKILL_LOGOS: Record<string, string> = {
  HTML5: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  CSS3: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  JavaScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  'React.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'Next.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
  'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  'REST APIs': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
  'Next.js API Routes': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'Prisma ORM': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg',
  n8n: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/n8n/n8n-original.svg',
  PostgreSQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  Neon: 'https://neon.tech/favicon/favicon.png',
  SQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  Cloudinary: 'https://cloudinary-res.cloudinary.com/image/upload/v1521663306/cloudinary_logo_for_white_bg.svg',
  'VS Code': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
  Git: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  GitHub: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
  Vercel: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg',
  Postman: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg',
  'Microsoft Office': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg',
};

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const trailRef = useRef<ImageTrailHandle>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Next.js', 'Tailwind CSS'],
    },
    {
      title: 'Backend',
      skills: ['REST APIs', 'Next.js API Routes', 'Prisma ORM', 'n8n'],
    },
    {
      title: 'Database & Media',
      skills: ['PostgreSQL', 'Neon', 'SQL', 'Cloudinary'],
    },
    {
      title: 'Tools',
      skills: ['VS Code', 'Git', 'GitHub', 'Vercel', 'Postman', 'Microsoft Office'],
    },
  ];

  const handleSkillEnter = (skill: string, clientX: number, clientY: number) => {
    setActiveSkill(skill);
    if (trailRef.current && sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      trailRef.current.spawnAt(clientX - rect.left, clientY - rect.top);
    }
  };

  const handleSkillMove = (clientX: number, clientY: number) => {
    if (trailRef.current && sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      trailRef.current.spawnAt(clientX - rect.left, clientY - rect.top);
    }
  };

  const handleSkillLeave = () => {
    setActiveSkill(null);
    trailRef.current?.clear();
  };

  const currentLogo = activeSkill && SKILL_LOGOS[activeSkill] ? SKILL_LOGOS[activeSkill] : '';

  return (
    <section id="skills" className="pt-6 pb-20 px-4 bg-card/50 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10" ref={sectionRef}>
        <div className="mb-6">
          <h2 className="text-3xl sm:text-4xl font-bold">
            <GlitchText
              mode="slices"
              trigger="always"
              speed={0.8}
              intensity={0.4}
              offset={8}
              shadowColors={['#a855f7', '#22d3ee']}
              className="inline-block"
            >
              Skills
            </GlitchText>
          </h2>
        </div>

        {/* Lightweight, performant ImageTrail covering the skills area */}
        <ImageTrail
          ref={trailRef}
          skillImage={currentLogo}
          activeSkill={activeSkill || ''}
          size={100}
          aspectRatio={1.1}
          radius={12}
          threshold={32}
          lifetime={0.45}
          appearScale={0.3}
          exitScale={0.2}
          rotation={10}
          className="w-full relative"
        >
          <div className="space-y-5 relative z-10 pointer-events-auto">
            {skillCategories.map((category, index) => (
              <div
                key={category.title}
                className="grid grid-cols-1 md:grid-cols-[13rem_1fr] items-center gap-4 rounded-lg border border-border/40 bg-background/40 p-4 overflow-hidden"
              >
                <h3 className="text-lg font-semibold text-primary md:pl-2 select-none">{category.title}</h3>
                <div className="relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
                  <div
                    className="skill-marquee flex w-max gap-4"
                    style={{
                      animationDirection: index % 2 === 0 ? 'normal' : 'reverse',
                      animationDuration: `${22 + index * 3}s`,
                    }}
                  >
                    {[...category.skills, ...category.skills].map((skill, skillIndex) => (
                      <div
                        key={`${skill}-${skillIndex}`}
                        onMouseEnter={e => handleSkillEnter(skill, e.clientX, e.clientY)}
                        onMouseMove={e => handleSkillMove(e.clientX, e.clientY)}
                        onMouseLeave={handleSkillLeave}
                        onTouchStart={e => {
                          const touch = e.touches[0];
                          if (touch) handleSkillEnter(skill, touch.clientX, touch.clientY);
                        }}
                        onTouchMove={e => {
                          const touch = e.touches[0];
                          if (touch) handleSkillMove(touch.clientX, touch.clientY);
                        }}
                        onTouchEnd={handleSkillLeave}
                        className="flex min-h-14 min-w-36 items-center justify-center p-4 rounded-lg border border-border/40 bg-background/50 hover:border-primary/50 hover:bg-primary/10 transition-all cursor-pointer select-none group"
                        aria-hidden={skillIndex >= category.skills.length}
                      >
                        <p className="text-sm font-medium whitespace-nowrap text-foreground/80 group-hover:text-primary transition-colors">
                          {skill}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ImageTrail>
      </div>
    </section>
  );
}
