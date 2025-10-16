'use client';

import { useState } from 'react';
import { useWriteContract, useAccount } from 'wagmi';
import { useRouter } from 'next/navigation';

export function CreateEventForm() {
  const { address } = useAccount();
  const router = useRouter();
  const { writeContract, isPending, isSuccess } = useWriteContract();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    category: 'community',
    maxAttendees: '50',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!address) return;

    try {
      // Mock contract interaction - in production, replace with actual contract
      console.log('Creating event:', formData);
      
      // Simulate transaction
      setTimeout(() => {
        alert('Event created successfully! (Gasless transaction via Abstract)');
        router.push('/my-events');
      }, 1500);
    } catch (error) {
      console.error('Event creation failed:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-800 rounded-lg p-8 border border-gray-700">
      <div className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-semibold text-white mb-2">
            Event Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter event title"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-semibold text-white mb-2">
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            required
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Describe your event"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="date" className="block text-sm font-semibold text-white mb-2">
              Date *
            </label>
            <input
              type="date"
              id="date"
              name="date"
              required
              value={formData.date}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label htmlFor="time" className="block text-sm font-semibold text-white mb-2">
              Time *
            </label>
            <input
              type="time"
              id="time"
              name="time"
              required
              value={formData.time}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        <div>
          <label htmlFor="location" className="block text-sm font-semibold text-white mb-2">
            Location *
          </label>
          <input
            type="text"
            id="location"
            name="location"
            required
            value={formData.location}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter event location"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="category" className="block text-sm font-semibold text-white mb-2">
              Category *
            </label>
            <select
              id="category"
              name="category"
              required
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="community">Community</option>
              <option value="music">Music</option>
              <option value="art">Art</option>
              <option value="tech">Tech</option>
              <option value="food">Food</option>
              <option value="sports">Sports</option>
            </select>
          </div>

          <div>
            <label htmlFor="maxAttendees" className="block text-sm font-semibold text-white mb-2">
              Max Attendees *
            </label>
            <input
              type="number"
              id="maxAttendees"
              name="maxAttendees"
              required
              min="1"
              value={formData.maxAttendees}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            disabled={isPending}
            className="flex-1 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 font-semibold disabled:bg-gray-600 disabled:cursor-not-allowed"
          >
            {isPending ? 'Creating Event...' : 'Create Event (Gasless)'}
          </button>
          <button
            type="button"
            onClick={() => router.push('/')}
            className="px-8 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>

        {isSuccess && (
          <div className="p-4 bg-green-900 bg-opacity-30 border border-green-500 rounded-lg">
            <p className="text-green-500 text-sm">
              Event created successfully! View on{' '}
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
    </form>
  );
}
