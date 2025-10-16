'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { MapPinIcon, UserCircleIcon, CalendarIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const handleConnect = () => {
    if (connectors[0]) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <header className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <MapPinIcon className="h-8 w-8 text-green-500" />
            <span className="text-xl font-bold text-white">Local Event Finder</span>
          </Link>

          <nav className="flex items-center space-x-6">
            {isConnected && (
              <>
                <Link 
                  href="/create-event"
                  className="flex items-center space-x-2 text-gray-300 hover:text-white"
                >
                  <CalendarIcon className="h-5 w-5" />
                  <span>Create Event</span>
                </Link>
                <Link 
                  href="/my-events"
                  className="flex items-center space-x-2 text-gray-300 hover:text-white"
                >
                  <CalendarIcon className="h-5 w-5" />
                  <span>My Events</span>
                </Link>
                <Link 
                  href="/profile"
                  className="flex items-center space-x-2 text-gray-300 hover:text-white"
                >
                  <UserCircleIcon className="h-5 w-5" />
                  <span>Profile</span>
                </Link>
              </>
            )}

            {!isConnected ? (
              <button
                onClick={handleConnect}
                className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 font-semibold shadow-lg"
              >
                Connect Wallet
              </button>
            ) : (
              <div className="flex items-center space-x-4">
                <span className="text-gray-300 text-sm">
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </span>
                <button
                  onClick={() => disconnect()}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 text-sm"
                >
                  Disconnect
                </button>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
