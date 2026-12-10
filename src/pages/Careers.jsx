import React, { useEffect } from 'react';

// Set your Google Form URL here (or override via VITE_CAREERS_GOOGLE_FORM_URL in .env)
const GOOGLE_FORM_URL = (
  import.meta.env.VITE_CAREERS_GOOGLE_FORM_URL || 'https://forms.gle/GLLJVm1k2gapSdz97'
).trim();

export default function Careers() {

  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -20px 0px',
      threshold: 0.05
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const revealElements = document.querySelectorAll('.reveal-on-scroll, .reveal-mask');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const openRoles = [
    'Sales & Business Development',
    'Marketing & Brand Promotion',
    'Plant QA & Testing (IS 710 / 303)',
    'Factory Production & Machine Ops',
    'Timber Procurement & Supply Chain',
    'Accounts, Billing & Admin'
  ];

  const principles = [
    {
      num: '01',
      title: 'Heritage & Trust',
      subtitle: 'Rooted since 1958',
      desc: 'Over four decades of honest timber craftsmanship. We honor our origins, our community, and the generations of structural trust placed in our wood.',
      icon: 'verified'
    },
    {
      num: '02',
      title: 'Sub-Millimeter Precision',
      subtitle: 'Quad-calibrated tolerance',
      desc: 'Zero tolerance for uneven surfaces. High-tonnage hydraulic pressing and micrometer calibration (±0.1mm) trusted by premier architects.',
      icon: 'tune'
    },
    {
      num: '03',
      title: 'Artisan Mentorship',
      subtitle: 'Master guild culture',
      desc: 'Work directly alongside 30-year veteran sawyers and chemical engineers. Rare timber grading and adhesive arts passed from hands to hands.',
      icon: 'handshake'
    },
    {
      num: '04',
      title: 'Campus & Wellbeing',
      subtitle: 'Virajpet, Coorg Hills',
      desc: 'Clean air and green living amidst Coorg’s hills. Dust-extracted clean facilities, full family healthcare, and competitive performance incentives.',
      icon: 'nature_people'
    }
  ];

  return (
    <>
      {/* Hero Section - Screen-fitted, minimal & elegant */}
      <section className="relative min-h-[100dvh] lg:h-[100dvh] flex flex-col justify-center overflow-hidden bg-[linear-gradient(180deg,#eaf1ec_0%,#eaf1ec_70%,#f3f7f4_85%,#fcf9f8_100%)] pt-20 md:pt-24 pb-8 md:pb-12">
        {/* Subtle decorative background ambience */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(205,233,219,0.5),transparent_70%)] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[radial-gradient(circle_at_center,rgba(245,179,53,0.08),transparent_65%)] pointer-events-none" />

        {/* Bottom smooth color fade into Philosophy section */}
        <div className="absolute inset-x-0 bottom-0 h-24 sm:h-36 bg-gradient-to-b from-transparent to-[#fcf9f8] pointer-events-none" />

        <div className="max-w-[1360px] w-full mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10 my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-14 items-center">
            {/* Left Column - Copy & CTA */}
            <div className="lg:col-span-5 xl:col-span-5 reveal-on-scroll py-2">
              <span className="font-label-lg text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-[#486355] mb-2 sm:mb-3 block">
                CAREERS
              </span>
              <h1 className="font-headline-display text-3xl sm:text-5xl lg:text-[44px] xl:text-[54px] 2xl:text-[60px] font-bold text-[#051e16] tracking-tight leading-[1.08] mb-3 sm:mb-4 lg:mb-5">
                Make it happen <br className="hidden sm:inline" />
                with us!
              </h1>
              <p className="font-body-md text-[#3f4a44] text-sm sm:text-base lg:text-lg leading-relaxed max-w-md mb-6 lg:mb-8">
                We make great things happen, and we make them matter — shaping sustainable spaces, architectural precision, and timber excellence for the world.
              </p>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#apply"
                  className="inline-flex items-center justify-center gap-2 bg-[#051e16] hover:bg-[#153a2e] text-white font-semibold px-7 sm:px-8 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm transition-all duration-200 shadow-sm hover:shadow-md active:scale-95 group"
                >
                  <span>Apply for Roles</span>
                  <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-y-0.5">
                    arrow_downward
                  </span>
                </a>
                <a
                  href="#philosophy"
                  className="inline-flex items-center justify-center bg-[#f5b335] hover:bg-[#e7a323] text-[#051e16] font-semibold px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm transition-all duration-200 shadow-sm hover:shadow-md active:scale-95 group"
                >
                  <span>Our Philosophy</span>
                </a>
              </div>
            </div>

            {/* Right Column - Team Photo Collage */}
            <div className="lg:col-span-7 xl:col-span-7 reveal-on-scroll reveal-delay-200 flex justify-center lg:justify-end">
              <div className="grid grid-cols-2 gap-3 sm:gap-3.5 xl:gap-4.5 w-full max-w-[460px] sm:max-w-[500px] lg:max-w-[480px] xl:max-w-[540px] 2xl:max-w-[580px]">
                {/* Inner Left Column: 2 Cards */}
                <div className="flex flex-col gap-3 sm:gap-3.5 xl:gap-4.5 justify-between">
                  <div className="group relative bg-[#cfe2f3] rounded-2xl sm:rounded-[26px] overflow-hidden aspect-[1.12/1] max-h-[180px] sm:max-h-[215px] xl:max-h-[235px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/70">
                    <img
                      src="/team/member-1.jpg"
                      alt="Coorg Ply Team Member"
                      style={{ objectPosition: 'center 20%' }}
                      className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-white/75 backdrop-blur-md shadow-sm border border-white/80 flex items-center justify-center text-slate-700">
                      <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                    </div>
                  </div>

                  <div className="group relative bg-[#fde3b3] rounded-2xl sm:rounded-[26px] overflow-hidden aspect-[0.76/1] max-h-[250px] sm:max-h-[290px] xl:max-h-[320px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/70">
                    <img
                      src="/team/member-2.jpg"
                      alt="Coorg Ply Team Member"
                      style={{ objectPosition: 'center 35%' }}
                      className="w-full h-full object-cover object-[center_35%] group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-white/75 backdrop-blur-md shadow-sm border border-white/80 flex items-center justify-center text-slate-700">
                      <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Inner Right Column: 3 Cards */}
                <div className="flex flex-col gap-3 sm:gap-3.5 xl:gap-4.5 justify-between">
                  <div className="group relative bg-[#fae4ce] rounded-2xl sm:rounded-[26px] overflow-hidden aspect-[1.3/1] max-h-[150px] sm:max-h-[175px] xl:max-h-[190px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/70">
                    <img
                      src="/team/member-3.jpg"
                      alt="Coorg Ply Team Member"
                      style={{ objectPosition: 'center 20%' }}
                      className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-white/75 backdrop-blur-md shadow-sm border border-white/80 flex items-center justify-center text-slate-700">
                      <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <path strokeLinecap="round" d="M8 14s1.5 2 4 2 4-2 4-2" />
                        <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="3" strokeLinecap="round" />
                        <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>

                  <div className="group relative bg-[#d8eedf] rounded-2xl sm:rounded-[26px] overflow-hidden aspect-[1.3/1] max-h-[150px] sm:max-h-[175px] xl:max-h-[190px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/70">
                    <img
                      src="/team/member-4.jpg"
                      alt="Coorg Ply Team Member"
                      style={{ objectPosition: 'center 18%' }}
                      className="w-full h-full object-cover object-[center_18%] group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-white/75 backdrop-blur-md shadow-sm border border-white/80 flex items-center justify-center text-slate-700">
                      <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3zM7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3" />
                      </svg>
                    </div>
                  </div>

                  <div className="group relative bg-[#dce7f5] rounded-2xl sm:rounded-[28px] overflow-hidden aspect-[1.3/1] max-h-[150px] sm:max-h-[175px] xl:max-h-[190px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/70">
                    <img
                      src="/team/member-5.jpg"
                      alt="Coorg Ply Team Member"
                      style={{ objectPosition: 'center 24%' }}
                      className="w-full h-full object-cover object-[center_24%] group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-white/75 backdrop-blur-md shadow-sm border border-white/80 flex items-center justify-center text-slate-700">
                      <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-800" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── ELEGANT & MINIMAL PHILOSOPHY SECTION ──────────────── */}
      <section id="philosophy" className="py-20 lg:py-28 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1360px] mx-auto scroll-mt-20">
        <div className="max-w-2xl mb-14 lg:mb-20 reveal-on-scroll">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#a35a1f] uppercase block mb-3">
            Our Philosophy
          </span>
          <h2 className="font-headline-lg text-3xl sm:text-4xl lg:text-5xl text-[#051e16] font-bold tracking-tight leading-tight">
            The Standards We Build By.
          </h2>
          <p className="font-body-md text-[#4a544e] text-base mt-4 leading-relaxed">
            We believe enduring woodwork is born from quiet discipline, ethical forestry stewardship, and unhurried precision.
          </p>
        </div>

        {/* Minimalist 4-Pillar Grid: 2x2 on mobile, 4 columns on large screens */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {principles.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl sm:rounded-2xl p-4 sm:p-7 lg:p-8 border border-[#e5ebe6] hover:border-[#a35a1f]/40 hover:shadow-[0_16px_36px_rgba(5,30,22,0.05)] transition-all duration-300 flex flex-col justify-between reveal-on-scroll"
            >
              <div>
                {/* Top Row: Numeral & Icon */}
                <div className="flex items-center justify-between mb-3 pb-2 sm:mb-8 sm:pb-4 border-b border-[#eef2ee]">
                  <span className="font-headline-display text-sm sm:text-xl font-bold text-[#a35a1f]/80 group-hover:text-[#a35a1f] transition-colors">
                    {item.num}
                  </span>
                  <span className="material-symbols-outlined text-lg sm:text-xl text-[#051e16]/30 group-hover:text-[#051e16] transition-colors">
                    {item.icon}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="font-headline-display text-sm sm:text-xl lg:text-2xl font-bold text-[#051e16] mb-1 sm:mb-1.5 leading-snug">
                  {item.title}
                </h3>
                <span className="text-[10px] sm:text-xs font-medium text-[#a35a1f] tracking-wide block mb-2 sm:mb-4">
                  {item.subtitle}
                </span>

                {/* Description */}
                <p className="font-body-md text-[11px] sm:text-sm text-[#4a544e] leading-snug sm:leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Bottom hairline accent */}
              <div className="w-5 sm:w-8 h-[2px] bg-[#e2eae4] group-hover:w-10 sm:group-hover:w-16 group-hover:bg-[#a35a1f] transition-all duration-500 mt-4 sm:mt-8 rounded-full" />
            </div>
          ))}
        </div>
      </section>

      {/* ──────────────── CLEAN CAREER APPLICATION CTA SECTION ──────────────── */}
      <section id="apply" className="relative py-16 sm:py-24 lg:py-28 bg-[linear-gradient(180deg,#fcf9f8_0%,#f5f9f6_120px,#f5f9f6_100%)] scroll-mt-20 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-20 sm:h-32 bg-gradient-to-b from-[#fcf9f8] to-transparent pointer-events-none" />

        <div className="max-w-3xl mx-auto px-4 sm:px-8 text-center relative z-10 reveal-on-scroll">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#a35a1f] uppercase block mb-3">
            Career Opportunities
          </span>
          <h2 className="font-headline-lg text-3xl sm:text-4xl lg:text-5xl text-[#051e16] font-bold tracking-tight">
            Join the Coorg Ply Team
          </h2>
          <p className="text-[#4a544e] text-sm sm:text-base mt-3.5 max-w-xl mx-auto leading-relaxed">
            We are looking for driven talent across sales, marketing, timber quality assurance, plant operations, and administration.
          </p>

          {/* Minimal Open Roles Pills (hidden on mobile) */}
          <div className="hidden sm:flex flex-wrap items-center justify-center gap-2 mt-7 mb-9">
            {openRoles.map((role) => (
              <span
                key={role}
                className="px-3.5 py-1.5 rounded-full bg-white/80 border border-[#d8e3dc] text-xs font-medium text-[#2c4237] shadow-[0_2px_8px_rgba(5,30,22,0.03)]"
              >
                {role}
              </span>
            ))}
          </div>

          {/* Small Clean Apply Button -> Redirects directly to Google Form */}
          <div className="flex flex-col items-center gap-3 mt-7 sm:mt-0">
            <a
              href={GOOGLE_FORM_URL || 'mailto:coorgplyindustries@gmail.com?subject=Career%20Application%20-%20Coorg%20Ply%20Industries'}
              target={GOOGLE_FORM_URL ? '_blank' : undefined}
              rel={GOOGLE_FORM_URL ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center justify-center gap-2.5 bg-[#051e16] hover:bg-[#153a2e] text-white font-semibold px-7 py-3.5 rounded-xl text-sm transition-all duration-200 shadow-sm hover:shadow-md active:scale-95 group"
            >
              <span>Apply Now</span>
              <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-0.5">
                arrow_outward
              </span>
            </a>
            <p className="text-[11px] sm:text-xs text-[#5a645e]">
              {GOOGLE_FORM_URL
                ? 'Opens our official Google Form application in a new tab.'
                : 'Google Form URL not linked yet — paste your link to enable direct redirect.'}
            </p>
          </div>

          {/* Minimal HR Direct Contact Line */}
          <div className="mt-10 pt-6 border-t border-[#d8e3dc]/70 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 text-xs text-[#5a645e]">
            <a
              href="mailto:coorgplyindustries@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-[#051e16] transition-colors"
            >
              <span className="material-symbols-outlined text-[#a35a1f] text-base">mail</span>
              <span className="font-medium text-[#051e16]">coorgplyindustries@gmail.com</span>
            </a>
            <span className="hidden sm:inline text-[#c2c8c3]">|</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#a35a1f] text-base">call</span>
              <span className="font-medium text-[#051e16]">+91 9353927123 / +91 9448057309</span>
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
