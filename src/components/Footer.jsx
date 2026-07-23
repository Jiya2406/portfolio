import { Github, Linkedin, Mail } from 'lucide-react';

const socials = [
  { icon: <Github size={16} />, href: 'https://github.com/jiya2406', label: 'GitHub' },
  { icon: <Linkedin size={16} />, href: 'https://www.linkedin.com/in/jiya-kothari-550aaa287/', label: 'LinkedIn' },
  { icon: <Mail size={16} />, href: 'mailto:jiyakothari2406@gmail.com', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0f] border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center font-extrabold text-white text-sm tracking-tight">
              JK
            </span>
          </div>

          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Jiya Kothari
          </p>

          <div className="flex items-center gap-3">
            {socials.map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="w-8 h-8 rounded-lg glass border border-white/10 flex items-center justify-center text-slate-500 hover:text-white hover:border-violet-500/40 transition-all"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
