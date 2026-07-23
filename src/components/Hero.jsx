import { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';

const roles = ['Full-Stack Developer', 'MERN Stack Developer', 'Backend-Focused Developer', 'CS Undergraduate'];

export default function Hero() {
  const roleRef = useRef(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const type = () => {
      const current = roles[roleIndex];
      if (roleRef.current) {
        roleRef.current.textContent = isDeleting
          ? current.substring(0, charIndex - 1)
          : current.substring(0, charIndex + 1);

        charIndex = isDeleting ? charIndex - 1 : charIndex + 1;

        if (!isDeleting && charIndex === current.length) {
          isDeleting = true;
          setTimeout(type, 1800);
          return;
        }
        if (isDeleting && charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(type, isDeleting ? 55 : 100);
    };

    const timer = setTimeout(type, 500);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden animated-gradient pt-24 pb-16"
    >
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-700/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-600/10 rounded-full blur-2xl pointer-events-none" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(124,58,237,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-12 items-center">
          {/* Left – Text */}
          <div className="lg:col-span-3 text-center lg:text-left">
            {/* Name */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white mb-4 leading-tight tracking-tight">
              Hi, I&apos;m{' '}
              <span className="gradient-text">Jiya Kothari</span>
            </h1>

            {/* Typewriter role */}
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-6 text-lg sm:text-2xl font-medium text-slate-300 h-10">
              <span className="text-violet-400">{'<'}</span>
              <span ref={roleRef} className="font-code min-w-[180px] text-left" />
              <span className="inline-block w-0.5 h-6 bg-violet-400 animate-pulse" />
              <span className="text-violet-400">{'/>'}</span>
            </div>

            {/* Tagline */}
            <p className="max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-400 leading-relaxed mb-8">
              A <span className="text-violet-300 font-semibold">Full-Stack Developer</span> and Computer Science
              undergraduate at <span className="text-violet-300 font-semibold">CHARUSAT University</span>, passionate
              about building scalable, high-performance web applications and solving real-world problems through
              technology.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8">
              <button
                onClick={() => scrollTo('projects')}
                className="px-8 py-3.5 rounded-full font-semibold bg-gradient-to-r from-violet-600 to-pink-500 text-white hover:opacity-90 hover:shadow-xl hover:shadow-violet-500/30 transition-all duration-300 text-sm sm:text-base"
              >
                View My Work
              </button>
              <a
                href="https://www.linkedin.com/in/jiya-kothari-550aaa287/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-full font-semibold glass border border-violet-500/40 text-white hover:border-violet-400 hover:bg-violet-600/10 transition-all duration-300 text-sm sm:text-base"
              >
                Connect Me
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              {[
                { icon: <Github size={20} />, href: 'https://github.com/jiya2406', label: 'GitHub' },
                { icon: <Linkedin size={20} />, href: 'https://www.linkedin.com/in/jiya-kothari-550aaa287/', label: 'LinkedIn' },
                { icon: <Mail size={20} />, href: 'mailto:jiyakothari2406@gmail.com', label: 'Email' },
              ].map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="w-11 h-11 rounded-full glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-violet-500/60 hover:bg-violet-600/20 transition-all duration-300 hover:-translate-y-1"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right – Profile Photo (full image, uncropped) */}
          <div className="lg:col-span-2 flex justify-center lg:justify-end">
            <div className="relative float-animation w-64 sm:w-80">
              {/* Glow */}
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-violet-600 via-pink-500 to-yellow-400 opacity-30 blur-2xl" />

              {/* Photo card */}
              <div className="relative rounded-[2rem] overflow-hidden border border-white/15 shadow-2xl shadow-violet-900/40 bg-slate-900/40">
                {!imgError ? (
                  <img
                    src="/profile.jpg"
                    alt="Jiya Kothari"
                    onError={() => setImgError(true)}
                    className="w-full h-auto object-cover"
                  />
                ) : (
                  <div className="w-full aspect-[3/4] flex items-center justify-center bg-gradient-to-br from-violet-700 to-pink-600 text-6xl font-extrabold text-white">
                    JK
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 lg:gap-12">
          {[
            { value: '8.78', label: 'CGPA' },
            { value: '4+', label: 'Projects' },
            { value: '2', label: 'Internships' },
            { value: '5+', label: 'Certifications' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-extrabold gradient-text">{value}</div>
              <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-medium">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Down */}
      <button
        onClick={() => scrollTo('about')}
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500 hover:text-violet-400 transition-colors animate-bounce"
      >
        <ArrowDown size={24} />
      </button>
    </section>
  );
}
