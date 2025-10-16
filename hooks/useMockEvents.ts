'use client';

import { useState, useEffect } from 'react';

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

export function useMockEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setEvents([
        {
          id: '1',
          title: 'Underground Jazz Night',
          description: 'Experience intimate jazz performances in a cozy basement venue. Local musicians showcase their talent in an authentic setting.',
          date: new Date(Date.now() + 86400000 * 3),
          location: 'The Blue Note Basement, 123 Main St',
          category: 'music',
          organizer: 'Jazz Collective SF',
          attendees: 24,
          maxAttendees: 40,
          imageUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800',
        },
        {
          id: '2',
          title: 'Street Art Walking Tour',
          description: 'Discover hidden murals and street art in the Mission District. Meet local artists and learn about the stories behind the art.',
          date: new Date(Date.now() + 86400000 * 5),
          location: 'Mission District, Starting at 16th & Valencia',
          category: 'art',
          organizer: 'Urban Canvas',
          attendees: 15,
          maxAttendees: 25,
          imageUrl: 'https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?w=800',
        },
        {
          id: '3',
          title: 'Web3 Developer Meetup',
          description: 'Connect with fellow blockchain developers. Share projects, discuss latest trends, and network over pizza.',
          date: new Date(Date.now() + 86400000 * 7),
          location: 'TechHub SF, 456 Market St',
          category: 'tech',
          organizer: 'SF Blockchain Devs',
          attendees: 42,
          maxAttendees: 50,
          imageUrl: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800',
        },
        {
          id: '4',
          title: 'Farm-to-Table Dinner',
          description: 'Enjoy a multi-course meal prepared with locally sourced ingredients. Meet the farmers and chefs behind your food.',
          date: new Date(Date.now() + 86400000 * 10),
          location: 'Green Valley Farm, Sonoma',
          category: 'food',
          organizer: 'Local Harvest Collective',
          attendees: 18,
          maxAttendees: 30,
          imageUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
        },
        {
          id: '5',
          title: 'Community Garden Workshop',
          description: 'Learn sustainable gardening techniques and help build raised beds for the neighborhood garden.',
          date: new Date(Date.now() + 86400000 * 12),
          location: 'Sunset Community Garden, 789 Oak St',
          category: 'community',
          organizer: 'Green Neighbors',
          attendees: 12,
          maxAttendees: 20,
          imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800',
        },
        {
          id: '6',
          title: 'Indie Film Screening',
          description: 'Watch and discuss independent films from local filmmakers. Q&A session with directors after each screening.',
          date: new Date(Date.now() + 86400000 * 14),
          location: 'Roxie Theater, 3117 16th St',
          category: 'art',
          organizer: 'SF Indie Film Society',
          attendees: 35,
          maxAttendees: 60,
          imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800',
        },
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  return { events, isLoading };
}
