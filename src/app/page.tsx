"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    // Simple redirect to default language 'pt'
    router.replace('/pt');
  }, [router]);

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center">
      <div className="animate-pulse text-accent font-bold tracking-widest uppercase">
        TactIT...
      </div>
    </div>
  );
}
