'use client';

import { XMarkIcon, CalendarIcon, MapPinIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import { useWriteContract, useAccount } from 'wagmi';
import { useState } from 'react';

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

interface EventDetailsModalProps {
  event: Event;
  onClose: () => void;
}

export function EventDetailsModal({ event, onClose }: EventDetailsModalProps) {
  const { address } = useAccount();
  const { writeContract, isPending, isSuccess } = useWriteContract();
  const [hasRSVPd, setHasRSVPd] = useState(false);

  const handleRSVP = async () => {
    if (!address) return;

    try {
      // Mock contract interaction - in production, replace with actual contract
      console.log('RSVP to event:', event.id);
      setHasRSVPd(true);
      
      // Simulate transaction
      setTimeout(() => {
        alert('Successfully RSVP&apos;d to event! (Gasless transaction via Abstract)');
      }, 1000);
    } catch (error) {
      console.error('RSVP failed:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">{event.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          {event.imageUrl && (
            <img 
              src={event.imageUrl} 
              alt={event.title}
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
          )}

          <div className="space-y-4 mb-6">
            <div className="flex items-center text-gray-300">
              <CalendarIcon className="h-5 w-5 mr-3 text-green-500" />
              <span>{format(event.date, 'PPPP p')}</span>
            </div>
            <div className="flex items-center text-gray-300">
              <MapPinIcon className="h-5 w-5 mr-3 text-green-500" />
              <span>{event.location}</span>
            </div>
            <div className="flex items-center text-gray-300">
              <UserGroupIcon className="h-5 w-5 mr-3 text-green-500" />
              <span>{event.attendees} / {event.maxAttendees} attending</span>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-2">About this event</h3>
            <p className="text-gray-300 leading-relaxed">{event.description}</p>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-2">Organizer</h3>
            <p className="text-gray-300">{event.organizer}</p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleRSVP}
              disabled={isPending || hasRSVPd || event.attendees >= event.maxAttendees}
              className="flex-1 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 font-semibold disabled:bg-gray-600 disabled:cursor-not-allowed"
            >
              {isPending ? 'Processing...' : hasRSVPd ? 'RSVP&apos;d ✓' : event.attendees >= event.maxAttendees ? 'Event Full' : 'RSVP (Gasless)'}
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600"
            >
              Close
            </button>
          </div>

          {isSuccess && (
            <div className="mt-4 p-4 bg-green-900 bg-opacity-30 border border-green-500 rounded-lg">
              <p className="text-green-500 text-sm">
                Transaction successful! View on{' '}
                <a 
                  href="https://explorer.testnet.abs.xyz" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="underline hover:text-green-400"
                >
                  Abstract Explorer
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
