import { useEffect, useRef } from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

const experiences = [
  {
    company: 'Codtech IT Solutions Pvt. Ltd.',
    role: 'MERN Stack Developer Intern',
    type: 'Internship',
    period: 'May 2026 – June 2026',
    duration: '1 Month',
    location: 'Remote',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs', 'JWT'],
    color: 'from-emerald-500 to-green-600',
    borderColor: 'border-emerald-500/30',
    highlights: [
      'Completed a 1-month internship as a MERN Stack Developer, building full-stack web applications end to end.',
      'Designed and developed RESTful APIs with Node.js and Express.js, with a strong focus on backend architecture and MongoDB data modeling.',
      'Built dynamic, responsive front-end interfaces in React.js and integrated them with backend services.',
      'Implemented JWT-based authentication and full CRUD functionality following clean, modular, reusable code practices.',
    ],
  },
  {
    company: 'BrainyBeam Technologies',
    role: 'Software Intern',
    type: 'Full-Time Internship',
    period: 'May 2025 – June 2025',
    duration: '5 Weeks',
    location: 'Ahmedabad, India',
    tech: ['Python', 'Django', 'REST APIs', 'MySQL', 'MVT Architecture'],
    color: 'from-violet-500 to-indigo-500',
    borderColor: 'border-violet-500/30',
    highlights: [
      'Completed a 5-week internship focused on full-stack web development using Python with Django.',
      'Developed and integrated RESTful APIs with frontend interfaces for an e-commerce website.',
      'Worked on Django models, views, and templates to create efficient and scalable applications.',
      'Collaborated with team members to improve modularity and maintainability by following Django\'s MVT architecture.',
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#0a0a0f]">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-violet-700/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-700/10 rounded-full blur-3xl pointer-events-none" />

      <div ref={sectionRef} className="section-animate max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full mx-auto" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden sm:block absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 via-indigo-500 to-transparent" />

          {experiences.map((exp, index) => (
            <div key={index} className="relative flex gap-6 sm:gap-12 mb-8">
              {/* Timeline dot */}
              <div className="hidden sm:flex flex-col items-center">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${exp.color} flex items-center justify-center shadow-lg shadow-violet-500/20 flex-shrink-0 z-10`}
                >
                  <Briefcase size={24} className="text-white" />
                </div>
              </div>

              {/* Card */}
              <div
                className={`flex-1 glass rounded-2xl border ${exp.borderColor} p-7 card-hover`}
              >
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold border border-green-500/30">
                        {exp.type}
                      </span>
                    </div>
                    <p className="text-violet-300 font-semibold text-base">{exp.company}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} /> {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={11} /> {exp.location}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-violet-600/20 text-violet-300 border border-violet-500/20 font-medium">
                      {exp.duration}
                    </span>
                  </div>
                </div>

                {/* Highlights */}
                <ul className="space-y-3 mb-6">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2
                        size={15}
                        className="text-violet-400 mt-0.5 flex-shrink-0"
                      />
                      <span className="text-slate-400 text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Availability note */}
          <div className="glass rounded-2xl border border-dashed border-violet-500/30 p-7 text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 font-semibold text-sm">Currently Open to Opportunities</span>
            </div>
            <p className="text-slate-400 text-sm max-w-md mx-auto">
              I am actively seeking software development internships and full-time roles where I can
              contribute to and grow with a strong engineering team.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

