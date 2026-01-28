'use client';

import { useEffect, useState } from 'react';

const words = ['Explore', 'Collect', 'Experience'];

export default function RotatingWords() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // initial delay after COMING SOON
    const startDelay = setTimeout(() => {
      setVisible(true);
    }, 1200);

    const interval = setInterval(() => {
      setVisible(false);

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length);
        setVisible(true);
      }, 600);
    }, 2800);

    return () => {
      clearTimeout(startDelay);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="rotating-word">
      <span className={visible ? 'show' : ''}>
        {words[index]}
      </span>
    </div>
  );
}
