import { useEffect, useRef } from 'react';
import { Award, ExternalLink } from 'lucide-react';

const achievements = [
  {
    title: 'Data Structures and Algorithms using Java',
    issuer: 'NPTEL',
    badge: 'Top 5%',
    badgeColor: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    icon: '🏆',
    gradient: 'from-yellow-500 to-orange-500',
    borderColor: 'border-yellow-500/20',
    description: 'Achieved Top 5% ranking in the nationwide NPTEL course on DSA using Java.',
    link: 'https://drive.google.com/file/d/1dX-MfcS3pc6JtfReXIlOOjYXxEA6diXn/view',
  },
  {
    title: 'Theory of Computation',
    issuer: 'NPTEL',
    badge: 'Certified',
    badgeColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    icon: '🎓',
    gradient: 'from-blue-500 to-indigo-600',
    borderColor: 'border-blue-500/20',
    description: 'Successfully completed the Theory of Computation course on NPTEL platform.',
    link: 'https://drive.google.com/file/d/1l2UGmbekqzhG0zYmtd3Kl3Cyh3OlAxSU/view',
  },
  {
    title: 'Building APIs using Node.js and Express',
    issuer: 'Certification',
    badge: 'Certified',
    badgeColor: 'bg-green-500/20 text-green-400 border-green-500/30',
    icon: '🔗',
    gradient: 'from-green-500 to-emerald-600',
    borderColor: 'border-green-500/20',
    description: 'Completed a hands-on certification on designing and building RESTful APIs with Node.js and Express.',
    link: 'https://drive.google.com/file/d/1e1HRovVc4RkrUuWhG19BqExRCJiTEM7K/view',
  },
  {
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services',
    badge: 'Certified',
    badgeColor: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    icon: '☁️',
    gradient: 'from-orange-500 to-amber-500',
    borderColor: 'border-orange-500/20',
    description: 'Gained foundational knowledge of AWS cloud concepts, core services, security, and pricing.',
    link: 'https://drive.google.com/file/d/1qFhCW08n62xbfbyD1JqHDF4U-QsNUc2-/view',
  },
  {
    title: 'Exploratory Data Analysis of Machine Learning',
    issuer: 'Certification',
    badge: 'Certified',
    badgeColor: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
    icon: '📈',
    gradient: 'from-pink-500 to-rose-500',
    borderColor: 'border-pink-500/20',
    description: 'Learned to explore, visualize, and derive insights from datasets as a foundation for machine learning.',
    link: 'https://drive.google.com/file/d/1f83lQekE95bR2BfH986XmHQjUXN_CezN/view',
  },
];

export default function Achievements() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-[#0a0a0f]">
      <div className="absolute top-0 left-0 w-72 h-72 bg-yellow-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

      <div ref={sectionRef} className="section-animate max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
            Achievements &amp; <span className="gradient-text">Certifications</span>
          </h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full mx-auto" />
          <p className="mt-4 text-slate-400 max-w-xl mx-auto text-sm">
            Certifications and recognitions that reflect my commitment to continuous learning.
          </p>
        </div>

        {/* Achievements — uniform inline grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {achievements.map((item, index) => (
            <div
              key={index}
              className={`glass rounded-2xl border ${item.borderColor} p-6 card-hover group flex flex-col`}
            >
              {/* Gradient bar */}
              <div className={`h-0.5 w-full bg-gradient-to-r ${item.gradient} rounded-full mb-5`} />

              <div className="flex items-start gap-4 flex-1">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-2xl flex-shrink-0 shadow-lg`}
                >
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-white font-bold text-sm leading-snug">{item.title}</h3>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View Certificate"
                      className="text-slate-500 hover:text-white transition-colors flex-shrink-0"
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Award size={11} />
                      {item.issuer}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full border text-xs font-semibold ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <p className="text-slate-500 text-xs leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

