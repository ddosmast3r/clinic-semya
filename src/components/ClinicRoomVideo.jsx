'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/Icon';

export function ClinicRoomVideo() {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (paused) {
      video.pause();
      return;
    }

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = !('IntersectionObserver' in window);
    const updatePlayback = () => {
      if (visible && !motionPreference.matches) {
        video.muted = true;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = visible ? null : new IntersectionObserver(entries => {
      visible = entries.at(-1).isIntersecting;
      updatePlayback();
    });
    observer?.observe(video);
    motionPreference.addEventListener('change', updatePlayback);
    updatePlayback();
    return () => {
      observer?.disconnect();
      motionPreference.removeEventListener('change', updatePlayback);
      video.pause();
    };
  }, [paused]);

  return (
    <figure className="about-home__video">
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        width="720"
        height="720"
        poster="/assets/videos/clinic-room-poster.jpg"
        aria-label="Трёхмерная визуализация интерьера медицинского центра «Семья»"
        onPlaying={() => setHasPlayed(true)}
      >
        <source src="/assets/videos/clinic-room.mp4" type="video/mp4" />
      </video>
      <figcaption className="about-home__video-caption">
        {hasPlayed && (
          <button
            className="about-home__video-toggle icon-button"
            type="button"
            aria-label={paused ? 'Продолжить анимацию' : 'Приостановить анимацию'}
            onClick={() => setPaused(value => !value)}
          >
            <Icon name={paused ? 'play' : 'pause'} />
          </button>
        )}
        <div>
          <strong>Забота рядом</strong>
          <span>Медицинский центр «Семья» · Иноземцево</span>
        </div>
      </figcaption>
    </figure>
  );
}
