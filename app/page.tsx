'use client';

import { useAccount } from 'wagmi';
import { Header } from '@/components/Header';
import { EventDiscovery } from '@/components/EventDiscovery';
import { HeroSection } from '@/components/HeroSection';

export default function HomePage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main>
        {!isConnected ? (
          <HeroSection />
        ) : (
          <EventDiscovery />
        )}
      </main>
    </div>
  );
}
