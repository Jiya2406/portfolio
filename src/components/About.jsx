import { useEffect, useRef } from 'react';
import { GraduationCap, MapPin, Calendar, Star } from 'lucide-react';

const educationData = [
  {
    institution: 'Charotar University of Science and Technology',
    degree: 'B.Tech in Computer Science',
    period: 'July 2023 – May 2027',
    location: 'Anand, Gujarat',
    score: 'CGPA: 8.78 / 10',
    highlight: true,
    courses: ['Data Structures', 'Algorithms', 'Databases', 'Software Engineering'],
  },
  {
    institution: 'Modi School',
    degree: 'Higher Secondary (Science), Class XII',
    period: 'June 2021 – March 2023',
    location: 'Jamnagar, Gujarat',
    score: 'Percentile: 82.25%',
    highlight: false,
    courses: [],
  },
  {
    institution: "St. Ann's High School",
    degree: 'Secondary School, Class X',
    period: 'June 2020 – March 2021',
    location: 'Jamnagar, Gujarat',
    score: 'Percentile: 97.35%',
    highlight: false,
    courses: [],
  },
];

const quickFacts = [
  { label: 'Location', value: 'Anand, Gujarat, India' },
  { label: 'University', value: 'CHARUSAT University' },
  { label: 'Focus', value: 'Full-Stack · Backend' },
  { label: 'Status', value: 'Open to opportunities' },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#0a0a0f]">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-violet-700/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-56 h-56 bg-pink-600/10 rounded-full blur-3xl pointer-events-none" />

      <div ref={sectionRef} className="section-animate max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
            Who Am <span className="gradient-text">I?</span>
          </h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full mx-auto" />
        </div>

        {/* Bio */}
        <div className="max-w-4xl mx-auto glass rounded-2xl p-8 sm:p-10 border border-violet-500/20 mb-12">
          <h3 className="text-xl font-bold text-white mb-4">A Little About Me</h3>
          <p className="text-slate-300 leading-relaxed text-base">
            I am <span className="gradient-text font-bold">Jiya Kothari</span>, a{' '}
            <span className="text-slate-100 font-semibold">Computer Science undergraduate</span> at{' '}
            <span className="text-pink-400 font-semibold">CHARUSAT University, Gujarat, India</span>, and a
            passionate <span className="gradient-text font-bold">Full-Stack Developer</span> dedicated to
            building scalable, efficient, and user-centric web applications. I enjoy transforming ideas into
            end-to-end solutions, from designing intuitive user interfaces to developing robust backend systems
            and deploying production-ready applications.
          </p>
          <p className="text-slate-300 leading-relaxed text-base mt-4">
            My primary expertise lies in the <span className="text-emerald-400 font-semibold">MERN stack</span>{' '}
            (MongoDB, Express.js, React.js, and Node.js), with a strong focus on backend development, RESTful API
            design, and database management. I also have hands-on experience with{' '}
            <span className="text-yellow-400 font-semibold">Python</span>,{' '}
            <span className="text-yellow-400 font-semibold">Django</span>, and{' '}
            <span className="text-indigo-400 font-semibold">Next.js</span>, enabling me to build modern,
            high-performance web applications across diverse technology stacks. Alongside my academic projects and
            internship experience, I continuously strengthen my problem-solving skills through{' '}
            <span className="text-cyan-400 font-semibold">Data Structures and Algorithms</span>, with a focus on
            writing clean, efficient, and maintainable code. I also use Git and GitHub for version control and
            collaborative software development, ensuring organized and efficient project workflows.
          </p>

          {/* Quick facts */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {quickFacts.map(({ label, value }) => (
              <div key={label} className="rounded-xl bg-white/5 border border-white/10 p-4">
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">{label}</p>
                <p className="text-sm text-slate-200 font-semibold leading-snug">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <GraduationCap size={22} className="text-violet-400" />
          <h3 className="text-2xl font-bold text-white">Education</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className={`relative glass rounded-2xl p-6 border card-hover flex flex-col ${
                edu.highlight ? 'border-violet-500/40 bg-violet-600/5' : 'border-white/5'
              }`}
            >
              {edu.highlight && (
                <div className="absolute top-4 right-4">
                  <Star size={16} className="text-yellow-400 fill-yellow-400" />
                </div>
              )}
              <h4 className={`font-bold text-base pr-6 ${edu.highlight ? 'text-white' : 'text-slate-200'}`}>
                {edu.institution}
              </h4>
              <p className={`text-sm mt-1 ${edu.highlight ? 'text-violet-300' : 'text-slate-400'}`}>
                {edu.degree}
              </p>

              <div className="flex flex-col gap-2 mt-3 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Calendar size={12} /> {edu.period}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={12} /> {edu.location}
                </span>
              </div>

              <div
                className={`inline-block self-start mt-3 px-3 py-1 rounded-full text-xs font-semibold ${
                  edu.highlight ? 'bg-violet-600/30 text-violet-300' : 'bg-white/5 text-slate-400'
                }`}
              >
                {edu.score}
              </div>

              {edu.courses.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {edu.courses.map((c) => (
                    <span
                      key={c}
                      className="px-2.5 py-0.5 rounded-md bg-indigo-600/15 text-indigo-300 text-xs"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
