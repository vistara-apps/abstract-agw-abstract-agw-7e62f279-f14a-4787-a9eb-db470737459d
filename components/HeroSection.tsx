'use client';

import { useConnect } from 'wagmi';
import { MapPinIcon, UserGroupIcon, ShieldCheckIcon, SparklesIcon } from '@heroicons/react/24/outline';

export function HeroSection() {
  const { connect, connectors } = useConnect();

  const handleConnect = () => {
    if (connectors[0]) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <div className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Discover Hyper-Local Events
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Connect with unique, niche events in your area. Powered by Abstract blockchain for trust and transparency.
          </p>
          <button
            onClick={handleConnect}
            className="bg-green-500 text-white px-8 py-4 rounded-lg hover:bg-green-600 font-semibold text-lg shadow-xl"
          >
            Get Started with Abstract Wallet
          </button>
          <p className="text-gray-400 text-sm mt-4">
            Sign up with email, social accounts, or passkeys - no seed phrases needed
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <MapPinIcon className="h-12 w-12 text-green-500 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Hyper-Local Discovery</h3>
            <p className="text-gray-400 text-sm">
              Find unique events happening right in your neighborhood
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <UserGroupIcon className="h-12 w-12 text-blue-500 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Connect with Community</h3>
            <p className="text-gray-400 text-sm">
              Meet like-minded people at niche events you&apos;ll love
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <ShieldCheckIcon className="h-12 w-12 text-blue-500 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Verified & Trusted</h3>
            <p className="text-gray-400 text-sm">
              Blockchain-powered reputation system for organizers
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <SparklesIcon className="h-12 w-12 text-green-500 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Gasless Experience</h3>
            <p className="text-gray-400 text-sm">
              Create and attend events without paying gas fees
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
