'use client';

import { useEffect, useState } from 'react';
import IntroLogo from '@/components/IntroLogo';
import GlobeDots from '@/components/GlobeDots';
import CornerLogo from '@/components/CornerLogo';
import RotatingCircleText from '@/components/RotatingCircleText';



export default function Page() {
  const [slideUp, setSlideUp] = useState(false);

  useEffect(() => {
    // Total timing = logo intro + pause
    const timer = setTimeout(() => {
      setSlideUp(true);
    }, 4200); // tweakable

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="w-screen h-screen overflow-hidden">
      <CornerLogo />
      <div
        className="transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: slideUp ? 'translateY(-100vh)' : 'translateY(0)',
        }}
      >
        {/* ===== Screen 1 : Intro ===== */}
        <section className="h-screen w-screen flex items-center justify-center">
          <IntroLogo />
        </section>

        {/* ===== Screen 2 : Main ===== */}
        <section className="relative h-screen w-screen flex items-center justify-center overflow-hidden">
  
  {/* Globe background */}
  <GlobeDots />

  {/* Foreground content */}
  <div className="relative z-10 text-center">
  <p className="coming-soon">
    COMING SOON
  </p>

  <p className="tagline">
    195 countries. 195 cultures. A world of unique gifting ideas.<br />
    Gifting, redefined.
  </p>


  <div className="notify-cta">
    Notify me
  </div>
</div>
<div className="contact-email">
  info@one95.ae
</div>

<div className="footer-credit">
  © ONE95 — Crafted with purpose
</div>


</section>
      </div>
    </main>
  );
}
