import { useMemo } from 'react';

export const useHomeScreen = () => {
  const userName = 'John Doe';

  const recentTrips = [
    { id: 'r1', route: 'Home → Office', date: 'Mon, 10 Nov • 8:10 AM', kms: 16 },
    { id: 'r2', route: 'Office → Home', date: 'Fri, 7 Nov • 6:05 PM', kms: 16 },
    { id: 'r3', route: 'Home → Office', date: 'Thu, 6 Nov • 8:18 AM', kms: 16 },
  ];

  const upcomingTrips = [
    { id: 'u1', route: 'Home → Office', date: 'Tue, 18 Nov • 8:15 AM', kms: 16 },
    { id: 'u2', route: 'Office → Home', date: 'Tue, 18 Nov • 5:55 PM', kms: 16 },
  ];

  const totalKilometers = useMemo(() => {
    const recent = recentTrips.reduce((sum, trip) => sum + trip.kms, 0);
    const upcoming = upcomingTrips.reduce((sum, trip) => sum + trip.kms, 0);
    return recent + upcoming;
  }, [recentTrips, upcomingTrips]);

  return {
    userName,
    recentTrips,
    upcomingTrips,
    totalKilometers,
  };
};

