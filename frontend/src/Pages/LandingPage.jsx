import React, { useState, useEffect } from 'react';

const LandingPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date('December 31, 2026 00:00:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance <= 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-2xl w-full text-center z-10 space-y-8">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-sm text-indigo-400 font-medium">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
          Under Development
        </div>

        {/* Main Heading */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-400 bg-clip-text text-transparent">
            Dailygram
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-lg mx-auto">
            Hum kuch naya aur behtareen bana rahe hain. Hamara official launch{' '}
            <span className="text-white font-semibold">31st December 2026</span> ko hoga.
          </p>
        </div>

        {/* Live Countdown */}
        <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-md mx-auto">
          {[
            { label: 'Days', value: timeLeft.days },
            { label: 'Hours', value: timeLeft.hours },
            { label: 'Mins', value: timeLeft.minutes },
            { label: 'Secs', value: timeLeft.seconds },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-slate-900/80 border border-slate-800 backdrop-blur-sm rounded-2xl p-4"
            >
              <div className="text-2xl sm:text-3xl font-bold text-white">
                {String(item.value).padStart(2, '0')}
              </div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Notify Form */}
        <div className="max-w-md mx-auto pt-2">
          {submitted ? (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
              Shukriya! Launch hote hi hum aapko notify kar denge.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Apna email enter karein..."
                className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold transition cursor-pointer"
              >
                Notify Me
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-6 text-slate-500 text-sm">
        © {new Date().getFullYear()} Dailygram. All rights reserved.
      </footer>
    </div>
  );
};

export default LandingPage;
