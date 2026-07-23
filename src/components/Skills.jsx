import { useEffect, useRef } from 'react';

const skillCategories = [
  {
    title: 'MERN & Full-Stack',
    icon: '⚛️',
    color: 'from-emerald-500 to-green-600',
    borderColor: 'border-emerald-500/30',
    bgColor: 'bg-emerald-600/10',
    textColor: 'text-emerald-300',
    skills: [
      { name: 'MongoDB', level: 85 },
      { name: 'Express.js', level: 85 },
      { name: 'React.js', level: 88 },
      { name: 'Node.js', level: 86 },
    ],
  },
  {
    title: 'Backend & APIs',
    icon: '⚙️',
    color: 'from-cyan-500 to-blue-600',
    borderColor: 'border-cyan-500/30',
    bgColor: 'bg-cyan-600/10',
    textColor: 'text-cyan-300',
    skills: [
      { name: 'Node.js + Express', level: 86 },
      { name: 'REST APIs', level: 88 },
      { name: 'Authentication (JWT / OAuth)', level: 80 },
      { name: 'Django', level: 82 },
    ],
  },
  {
    title: 'Frontend',
    icon: '🎨',
    color: 'from-pink-500 to-rose-600',
    borderColor: 'border-pink-500/30',
    bgColor: 'bg-pink-600/10',
    textColor: 'text-pink-300',
    skills: [
      { name: 'React.js', level: 88 },
      { name: 'Next.js', level: 82 },
      { name: 'TailwindCSS', level: 90 },
      { name: 'TypeScript', level: 72 },
    ],
  },
  {
    title: 'Databases',
    icon: '🗄️',
    color: 'from-teal-500 to-emerald-600',
    borderColor: 'border-teal-500/30',
    bgColor: 'bg-teal-600/10',
    textColor: 'text-teal-300',
    skills: [
      { name: 'MongoDB', level: 85 },
      { name: 'MySQL', level: 80 },
    ],
  },
  {
    title: 'Languages',
    icon: '💻',
    color: 'from-violet-500 to-purple-600',
    borderColor: 'border-violet-500/30',
    bgColor: 'bg-violet-600/10',
    textColor: 'text-violet-300',
    skills: [
      { name: 'JavaScript', level: 88 },
      { name: 'Python', level: 85 },
      { name: 'Java', level: 75 },
      { name: 'C/C++', level: 72 },
    ],
  },
  {
    title: 'Tools & DSA',
    icon: '🛠️',
    color: 'from-yellow-500 to-orange-500',
    borderColor: 'border-yellow-500/30',
    bgColor: 'bg-yellow-600/10',
    textColor: 'text-yellow-300',
    skills: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'Postman', level: 84 },
      { name: 'Data Structures & Algorithms', level: 85 },
      { name: 'VS Code', level: 92 },
    ],
  },
];

const techBadges = [
  'MongoDB', 'Express.js', 'React.js', 'Node.js', 'Next.js',
  'REST APIs', 'JWT', 'JavaScript', 'TypeScript', 'TailwindCSS',
  'Python', 'Django', 'MySQL', 'Java', 'C/C++', 'Git', 'GitHub', 'Postman',
];

function SkillBar({ name, level, color, textColor }) {
  const barRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && barRef.current) {
          barRef.current.style.width = `${level}%`;
        }
      },
      { threshold: 0.5 }
    );
    if (barRef.current) observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-slate-300 font-medium">{name}</span>
        <span className={`text-xs font-semibold ${textColor}`}>{level}%</span>
      </div>
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
        <div
          ref={barRef}
          className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-1000 ease-out`}
          style={{ width: '0%' }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-24 relative overflow-hidden" style={{ background: '#0d0d17' }}>
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-700/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-700/10 rounded-full blur-3xl pointer-events-none" />

      <div ref={sectionRef} className="section-animate max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
            My <span className="gradient-text">Toolkit</span>
          </h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full mx-auto" />
          <p className="mt-4 text-slate-400 max-w-xl mx-auto text-sm">
            A curated set of technologies I use to build fast, scalable, and beautiful products.
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className={`glass rounded-2xl p-6 border ${cat.borderColor} card-hover`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`w-10 h-10 rounded-xl ${cat.bgColor} flex items-center justify-center text-xl`}
                >
                  {cat.icon}
                </div>
                <h3 className={`font-bold text-base ${cat.textColor}`}>{cat.title}</h3>
              </div>
              {cat.skills.map((skill) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={cat.color}
                  textColor={cat.textColor}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Tech Badge Cloud */}
        <div className="glass rounded-2xl p-8 border border-white/5">
          <h3 className="text-center text-sm font-semibold text-slate-500 uppercase tracking-widest mb-6">
            Technologies I Work With
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {techBadges.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium hover:bg-violet-600/20 hover:border-violet-500/40 hover:text-violet-300 transition-all duration-300 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

