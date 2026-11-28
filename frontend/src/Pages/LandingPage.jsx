import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMagnifyingGlass,
  faCalendarDays,
  faComments,
  faRobot,
  faArrowRight,
  faBullseye,
  faUserGraduate,
  faCheck,
  faBolt,
  faShieldHalved,
  faStar,
} from '@fortawesome/free-solid-svg-icons';

// Theme: pure black background, white text. Blue sirf primary button mein.
const btnBase =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition duration-200';
const btnPrimary = `${btnBase} bg-[#78CFFF] text-black hover:bg-[#55B8F2]`;
const btnSecondary = `${btnBase} border border-white/20 bg-black text-white hover:border-white/50 hover:bg-white/10`;
const card =
  'rounded-2xl border border-white/15 bg-[#0a0a0a] transition duration-300 hover:border-white/40';

export default function LandingPage() {
  const features = [
    { icon: faMagnifyingGlass, title: 'Discover mentors', desc: 'Explore admin-approved mentors and find someone who matches your learning goals.' },
    { icon: faCalendarDays, title: 'Book a session', desc: 'Send a mentorship request and manage your upcoming sessions in one place.' },
    { icon: faComments, title: 'Connect & chat', desc: 'Chat with your mentor after your session is accepted.' },
    { icon: faRobot, title: 'Safi AI', desc: 'Turn your syllabus and goals into a practical day-wise study plan.' },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-white">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-black">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link to="/" className="flex items-center gap-3">
            <div>
              <div className="text-xl font-extrabold leading-none tracking-tight text-white">Dailygram</div>
              <div className="mt-1 hidden text-[9px] font-semibold uppercase tracking-[0.25em] text-white sm:block">
                Learn • Connect • Grow
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            <a href="#features" className="hidden rounded-xl px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10 sm:block">
              Features
            </a>
            <a href="#how" className="hidden rounded-xl px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10 sm:block">
              How it works
            </a>
            <Link to="/login" className="rounded-xl px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/10 sm:px-4">
              Log in
            </Link>
            <Link to="/register" className={btnPrimary}>
              Get started
            </Link>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-36 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:pb-32 lg:pt-44">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0a0a0a] px-3.5 py-2 text-xs font-semibold text-white">
              <FontAwesomeIcon icon={faBolt} className="text-white" />
              A better way to learn
            </div>

            <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Learn from people
              <span className="block text-white">who know the way.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-7 text-white sm:text-lg">
              Dailygram brings mentors, appointments, real-time conversations and AI-powered study planning into one focused learning platform.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/register" className={`${btnPrimary} group px-6 py-4`}>
                Start learning
                <FontAwesomeIcon icon={faArrowRight} className="text-xs transition group-hover:translate-x-1" />
              </Link>
              <Link to="/login" className={`${btnSecondary} px-6 py-4`}>
                I already have an account
              </Link>
            </div>

            <div className="mt-9 grid max-w-xl grid-cols-1 gap-3 text-sm text-white sm:grid-cols-3">
              {['Admin-approved mentors', 'Secure conversations', 'AI study planning'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="text-[10px] text-white">
                    <FontAwesomeIcon icon={faCheck} />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto h-[430px] w-full max-w-[520px]">
            <div className="absolute left-1/2 top-1/2 flex h-64 w-64 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#050505]">
              <div className="flex h-32 w-32 items-center justify-center rounded-[2rem] border border-white/15 bg-[#0a0a0a]">
                <FontAwesomeIcon icon={faUserGraduate} className="text-6xl text-white" />
              </div>
            </div>

            <div className={`${card} absolute left-0 top-8 w-64 p-4 shadow-2xl sm:left-4`}>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black text-white">
                  <FontAwesomeIcon icon={faBullseye} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Learn with purpose</p>
                  <p className="mt-1 text-xs text-white">Goals that actually matter</p>
                </div>
              </div>
            </div>

            <div className={`${card} absolute bottom-10 right-0 w-64 p-4 shadow-2xl sm:right-4`}>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black text-white">
                  <FontAwesomeIcon icon={faComments} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Real-time connection</p>
                  <p className="mt-1 text-xs text-white">Talk to your mentor</p>
                </div>
              </div>
            </div>

            <div className="absolute right-2 top-28 hidden rounded-2xl border border-white/15 bg-black px-4 py-3 sm:block">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-white" />
                <span className="text-xs font-semibold text-white">Mentor available</span>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-white/15 bg-[#050505]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
            {[
              ['Find', 'Discover mentors'],
              ['Request', 'Book a session'],
              ['Connect', 'Chat & learn'],
              ['Grow', 'Build your skills'],
            ].map(([title, desc], i) => (
              <div key={title} className="border-white/15 p-6 transition hover:bg-white/5 lg:border-l lg:first:border-l-0">
                <span className="text-4xl font-black text-white">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
                <p className="mt-1 text-sm text-white">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <div className="mb-4 text-xs font-bold uppercase tracking-widest text-white">Everything you need</div>
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
              One platform.
              <span className="block text-white">Your entire learning journey.</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((item) => (
              <div key={item.title} className={`${card} group p-6 hover:-translate-y-1`}>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-black text-white transition group-hover:border-white/40">
                  <FontAwesomeIcon icon={item.icon} />
                </div>
                <h3 className="mt-6 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#050505] p-8 sm:p-12 lg:p-16">
            <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 text-xs font-semibold text-white">
                  <FontAwesomeIcon icon={faBolt} className="text-white" />
                  Simple by design
                </div>
                <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">
                  From finding a mentor
                  <span className="block text-white">to making progress.</span>
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-white sm:text-base">
                  Dailygram keeps the important parts of learning together, so you can spend less time managing tools and more time actually learning.
                </p>
                <Link to="/register" className={`${btnPrimary} mt-8 px-6 py-4`}>
                  Create your account
                  <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { icon: faStar, title: 'Quality mentors', text: 'Mentors go through the platform approval process.' },
                  { icon: faShieldHalved, title: 'Secure platform', text: 'Authentication and protected conversations keep your account safer.' },
                  { icon: faCalendarDays, title: 'Flexible sessions', text: 'Request sessions around your learning schedule.' },
                  { icon: faRobot, title: 'AI assistance', text: 'Safi helps turn goals into an actionable study plan.' },
                ].map((item) => (
                  <div key={item.title} className={`${card} p-5`}>
                    <FontAwesomeIcon icon={item.icon} className="text-white" />
                    <h3 className="mt-4 text-sm font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-xs leading-5 text-white">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/15 bg-black">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <span className="font-black text-white">Dailygram</span>
            <a
              href="https://arshadshaikh-pied.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="text-white transition hover:underline"
            >
              Powered by <b>Arshad.dev</b>
            </a>
            <span className="text-xs text-white">© {new Date().getFullYear()} All rights reserved.</span>
          </div>
          <div className="flex items-center gap-5 text-xs text-white">
            <Link to="/privacy" className="transition hover:underline">Privacy</Link>
            <Link to="/terms" className="transition hover:underline">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}