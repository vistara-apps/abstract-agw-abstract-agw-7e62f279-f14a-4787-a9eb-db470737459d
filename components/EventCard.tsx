'use client';

import { CalendarIcon, MapPinIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import { useState } from 'react';
import { EventDetailsModal } from './EventDetailsModal';

interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  location: string;
  category: string;
  organizer: string;
  attendees: number;
  maxAttendees: number;
  imageUrl?: string;
}

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div 
        onClick={() => setShowModal(true)}
        className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-green-500 transition-all cursor-pointer shadow-lg hover:shadow-xl"
      >
        {event.imageUrl && (
          <div className="h-48 bg-gray-700 overflow-hidden">
            <img 
              src={event.imageUrl} 
              alt={event.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-green-500 uppercase">
              {event.category}
            </span>
            <span className="text-xs text-gray-400">
              {event.attendees}/{event.maxAttendees} attending
            </span>
          </div>

          <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">{event.description}</p>

          <div className="space-y-2">
            <div className="flex items-center text-gray-300 text-sm">
              <CalendarIcon className="h-4 w-4 mr-2" />
              <span>{format(event.date, 'PPP p')}</span>
            </div>
            <div className="flex items-center text-gray-300 text-sm">
              <MapPinIcon className="h-4 w-4 mr-2" />
              <span>{event.location}</span>
            </div>
            <div className="flex items-center text-gray-300 text-sm">
              <UserGroupIcon className="h-4 w-4 mr-2" />
              <span>By {event.organizer}</span>
            </div>
          </div>

          <button className="w-full mt-4 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 font-semibold">
            View Details
          </button>
        </div>
      </div>

      {showModal && (
        <EventDetailsModal event={event} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}
