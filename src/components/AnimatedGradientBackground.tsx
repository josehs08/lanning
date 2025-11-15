
'use client';

import React, { useEffect } from 'react';
import { gsap } from 'gsap';

const AnimatedGradientBackground = () => {
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      gsap.to('body', {
        background: `radial-gradient(circle at ${e.clientX}px ${e.clientY}px, #4a0e8a, #1a1a1a 60%)`,
        duration: 1,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return null;
};

export default AnimatedGradientBackground;
