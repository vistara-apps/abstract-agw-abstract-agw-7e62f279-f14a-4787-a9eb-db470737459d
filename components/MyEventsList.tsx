'use client';

import { useState } from 'react';
import { EventCard } from './EventCard';
import { useMockEvents } from '@/hooks/useMockEvents';
import { useAccount } from 'wagmi';

export function MyEventsList() {
  const { address } = useAccount();
  const { events } = useMockEvents();
  const [activeTab, setActiveTab] = useState<'organized' | 'attending'>('organized');

  // Mock filter - in production, filter by actual user data
  const organizedEvents = events.slice(0, 2);
  const attendingEvents = events.slice(2, 5);

  const displayEvents = activeTab === 'organized' ? organizedEvents : attendingEvents;

  return (
    <div>
      <div className="flex space-x-4 mb-8 border-b border-gray-700">
        <button
          onClick={() => setActiveTab('organized')}
          className={`pb-4 px-4 font-semibold ${
            activeTab === 'organized'
              ? 'text-green-500 border-b-2 border-green-500'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Events I Organize
        </button>
        <button
          onClick={() => setActiveTab('attending')}
          className={`pb-4 px-4 font-semibold ${
            activeTab === 'attending'
              ? 'text-green-500 border-b-2 border-green-500'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Events I&apos;m Attending
        </button>
      </div>

      {displayEvents.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-400">
            {activeTab === 'organized' 
              ? 'You haven&apos;t created any events yet.'
              : 'You haven&apos;t RSVP&apos;d to any events yet.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
