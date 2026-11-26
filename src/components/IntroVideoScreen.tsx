import React, { useCallback, useEffect, useRef, useState } from 'react';

interface IntroVideoScreenProps {
  onEnter: () => void;
}

const INTRO_VIDEO_SRC = '/assets/aistudio/Create_static_loop_animation_c8a0c77b_60de6b97.mp4';

export const IntroVideoScreen: React.FC<IntroVideoScreenProps> = ({ onEnter }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const enteredRef = useRef(false);
  const [exiting, setExiting] = useState(false);

  const triggerEnter = useCallback(() => {
    if (enteredRef.current) return;
    enteredRef.current = true;
    setExiting(true);
    window.setTimeout(() => {
      onEnter();
    }, 300);
  }, [onEnter]);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        // Autoplay fallback handled by muted + playsInline attributes
      });
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      triggerEnter();
    };

    window.addEventListener('keydown', handleKeyDown, { capture: true });
    return () => {
      window.removeEventListener('keydown', handleKeyDown, { capture: true });
    };
  }, [triggerEnter]);

  return (
    <div
      onPointerDown={triggerEnter}
      role="button"
      tabIndex={0}
      aria-label="Pressione qualquer tecla para entrar no menu inicial"
      className={`fixed inset-0 z-50 w-screen h-screen bg-black overflow-hidden select-none cursor-pointer transition-opacity duration-300 ease-out ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
      }`}
    >
      <video
        ref={videoRef}
        src={INTRO_VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
};
