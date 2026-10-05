// components/PageTransitionLoader.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

const PageTransitionLoader = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    // Only show the indicator for slow transitions, so fast ones don't flash.
    const handleStart = () => {
      timer = setTimeout(() => setLoading(true), 150);
    };
    const handleComplete = () => {
      clearTimeout(timer);
      setLoading(false);
    };

    router.events.on('routeChangeStart', handleStart);
    router.events.on('routeChangeComplete', handleComplete);
    router.events.on('routeChangeError', handleComplete);

    return () => {
      clearTimeout(timer);
      router.events.off('routeChangeStart', handleStart);
      router.events.off('routeChangeComplete', handleComplete);
      router.events.off('routeChangeError', handleComplete);
    };
  }, [router]);

  // Slim top bar instead of a full-screen white overlay on this dark site.
  return loading ? (
    <div role="progressbar" aria-label="Cargando" className="fixed top-0 inset-x-0 z-[60] h-1 bg-bgYellow animate-pulse" />
  ) : null;
};

export default PageTransitionLoader;
