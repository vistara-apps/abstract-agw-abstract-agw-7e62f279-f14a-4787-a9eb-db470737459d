'use client';

import { useAccount } from 'wagmi';
import { UserCircleIcon, StarIcon, CalendarIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';

export function ProfileView() {
  const { address } = useAccount();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    nickname: 'Event Enthusiast',
    bio: 'Love discovering unique local events!',
    interests: ['music', 'art', 'tech'],
    location: 'San Francisco, CA',
  });

  const handleSave = () => {
    // Mock save - in production, save to blockchain or backend
    console.log('Saving profile:', profile);
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
      <div className="flex items-start justify-between mb-8">
        <div className="flex items-center space-x-4">
          <UserCircleIcon className="h-20 w-20 text-green-500" />
          <div>
            <h2 className="text-2xl font-bold text-white">{profile.nickname}</h2>
            <p className="text-gray-400 text-sm">{address?.slice(0, 10)}...{address?.slice(-8)}</p>
          </div>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-white mb-2">Bio</label>
          {isEditing ? (
            <textarea
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              rows={3}
            />
          ) : (
            <p className="text-gray-300">{profile.bio}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-white mb-2">Location</label>
          {isEditing ? (
            <input
              type="text"
              value={profile.location}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          ) : (
            <p className="text-gray-300">{profile.location}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-white mb-2">Interests</label>
          <div className="flex flex-wrap gap-2">
            {profile.interests.map(interest => (
              <span
                key={interest}
                className="bg-green-900 bg-opacity-30 text-green-500 px-3 py-1 rounded-full text-sm"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-gray-700">
          <div className="bg-gray-900 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <StarIcon className="h-5 w-5 text-green-500" />
              <span className="text-gray-400 text-sm">Reputation Score</span>
            </div>
            <p className="text-2xl font-bold text-white">4.8</p>
          </div>

          <div className="bg-gray-900 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <CalendarIcon className="h-5 w-5 text-blue-500" />
              <span className="text-gray-400 text-sm">Events Organized</span>
            </div>
            <p className="text-2xl font-bold text-white">12</p>
          </div>

          <div className="bg-gray-900 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <CalendarIcon className="h-5 w-5 text-blue-500" />
              <span className="text-gray-400 text-sm">Events Attended</span>
            </div>
            <p className="text-2xl font-bold text-white">28</p>
          </div>
        </div>

        {isEditing && (
          <button
            onClick={handleSave}
            className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 font-semibold"
          >
            Save Changes
          </button>
        )}
      </div>
    </div>
  );
}
