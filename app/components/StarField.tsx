'use client';

import { useEffect } from 'react';

export default function StarField() {
  useEffect(() => {
    const container = document.getElementById('star-field');
    if (!container) return;

    // Clear existing stars/meteors
    const existingStars = container.querySelectorAll('.star, .meteor');
    existingStars.forEach(el => el.remove());

    const starCount = 50;
    const meteorCount = 8;

    // Create static twinkling stars
    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('div');
      star.classList.add('star');
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      const size = (Math.random() * 2 + 1) + 'px';
      star.style.width = size;
      star.style.height = size;
      star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
      container.appendChild(star);
    }

    // Create falling meteors
    for (let i = 0; i < meteorCount; i++) {
      const meteor = document.createElement('div');
      meteor.classList.add('meteor');
      meteor.style.left = (Math.random() * 100) + '%';
      meteor.style.top = (Math.random() * 50) + '%';
      meteor.style.animationDuration = (Math.random() * 2 + 3) + 's';
      meteor.style.animationDelay = (Math.random() * 10) + 's';
      container.appendChild(meteor);
    }
  }, []);

  return null;
}
