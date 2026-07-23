import { useEffect, useRef } from 'react';
import { Github, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';

const projects = [
  {
    title: 'MeetVerse',
    tagline: 'AI-Powered Meeting Platform',
    description:
      'An AI-powered meeting platform with WebRTC-based real-time transcription and live speech-to-text, plus automated post-meeting summarization powered by the Groq API.',
    period: 'Jan 2026 – Apr 2026',
    tech: ['Next.js', 'TailwindCSS', 'Node.js', 'MongoDB', 'WebRTC', 'Groq API'],
    github: 'https://github.com/jiya2406/meetverse',
    live: null,
    highlights: [
      'WebRTC-based real-time transcription & live speech-to-text',
      'Automated post-meeting summarization via Groq API',
      'Google Calendar API for task & deadline extraction',
      'Full meeting lifecycle: hosting, scheduling & tracking',
    ],
    gradient: 'from-violet-600 to-indigo-600',
    glowColor: 'shadow-violet-500/20',
    badgeColor: 'bg-violet-600/20 text-violet-300 border-violet-500/30',
    icon: '🎥',
  },
  {
    title: 'CodeProgressX',
    tagline: 'Codeforces Analytics Platform',
    description:
      'A full-stack analytics platform that syncs Codeforces submissions, analyzes rating trends and weak topics, and uses Groq Llama 3.3 70B for AI-powered problem recommendations.',
    period: 'Aug 2025 – Oct 2025',
    tech: ['Next.js', 'TailwindCSS', 'Express.js', 'Node.js', 'MongoDB', 'Groq API'],
    github: 'https://github.com/jiya2406/codeprogressx',
    live: 'https://codeprogressx.vercel.app/',
    highlights: [
      'Syncs Codeforces submissions & analyzes weak topics',
      'Groq Llama 3.3 70B for AI problem recommendations',
      'Secure auth with JWT, bcrypt & Google OAuth',
      'Contest reminders via node-cron & Resend API',
      'Deployed on Vercel, Railway & MongoDB Atlas',
    ],
    gradient: 'from-cyan-500 to-blue-600',
    glowColor: 'shadow-cyan-500/20',
    badgeColor: 'bg-cyan-600/20 text-cyan-300 border-cyan-500/30',
    icon: '📊',
  },
  {
    title: 'ShopSphere',
    tagline: 'Full-stack E-commerce Platform',
    description:
      'A complete e-commerce web application built with Python and Django following the MVT architecture, featuring authentication, product listings, cart and order management.',
    period: 'May 2025 – Jun 2025',
    tech: ['Python', 'Django', 'MySQL', 'HTML/CSS'],
    github: 'https://github.com/jiya2406/shopsphere',
    live: null,
    highlights: [
      'MVT architecture for clean code separation',
      'User authentication & authorization',
      'Shopping cart & order management',
      'Django ORM for efficient relational data handling',
      'Responsive UI for seamless browsing & checkout',
    ],
    gradient: 'from-pink-500 to-rose-600',
    glowColor: 'shadow-pink-500/20',
    badgeColor: 'bg-pink-600/20 text-pink-300 border-pink-500/30',
    icon: '🛒',
  },
];

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && cardRef.current) {
          cardRef.current.style.opacity = '1';
          cardRef.current.style.transform = 'translateY(0)';
        }
      },
      { threshold: 0.1 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative glass rounded-2xl overflow-hidden border border-white/5 card-hover transition-all duration-700 flex flex-col"
      style={{
        opacity: 0,
        transform: 'translateY(40px)',
        transitionDelay: `${index * 120}ms`,
      }}
    >
      {/* Gradient top bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${project.gradient}`} />

      <div className="p-6 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center text-2xl shadow-lg ${project.glowColor} flex-shrink-0`}
          >
            {project.icon}
          </div>
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-white truncate">{project.title}</h3>
            <p className={`text-xs font-medium px-2 py-0.5 rounded-full border ${project.badgeColor} inline-block`}>
              {project.tagline}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
          <Calendar size={12} />
          <span>{project.period}</span>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.description}</p>

        {/* Highlights */}
        <ul className="space-y-2 mb-5">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
              <CheckCircle2 size={13} className="text-violet-400 mt-0.5 flex-shrink-0" />
              <span className="leading-relaxed">{h}</span>
            </li>
          ))}
        </ul>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-[11px]"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action Buttons — pinned to bottom */}
        <div className="flex gap-3 mt-auto pt-1">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r ${project.gradient} text-white text-xs font-semibold hover:opacity-90 hover:shadow-lg transition-all`}
            >
              <Github size={14} /> GitHub
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white text-xs font-semibold shadow-lg shadow-emerald-500/25 hover:opacity-90 hover:shadow-emerald-500/40 transition-all"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-24 relative overflow-hidden" style={{ background: '#0d0d17' }}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-pink-600/10 rounded-full blur-3xl pointer-events-none" />

      <div ref={sectionRef} className="section-animate max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
            Featured <span className="gradient-text">Work</span>
          </h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full mx-auto" />
          <p className="mt-4 text-slate-400 max-w-xl mx-auto text-sm">
            End-to-end projects — from idea to deployment — showcasing my full-stack capabilities.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="mt-10 text-center">
          <a
            href="https://github.com/jiya2406"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-white/10 text-slate-400 text-sm font-medium hover:text-white hover:border-violet-500/40 hover:bg-violet-600/10 transition-all"
          >
            <Github size={16} />
            View All Projects on GitHub
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
