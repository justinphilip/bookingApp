import { useRouter } from 'expo-router';

export const useProfileScreen = () => {
  const router = useRouter();

  const user = {
    name: 'John Doe',
    role: 'Product Manager, ZTech Solutions',
    email: 'aarav.singh@example.com',
    memberSince: 'March 2022',
    description:
      'Aarav relies on our dedicated office ↔ home cab loop to stay punctual for morning stand-ups and late evening releases. He appreciates consistent drivers who know the fastest corporate corridor routes.',
  };

  const stats = [
    { id: 's1', label: 'Home → Office rides', value: 64 },
    { id: 's2', label: 'Office → Home rides', value: 64 },
    { id: 's3', label: 'Weekly km loop', value: 142 },
  ];

  const preferences = [
    {
      id: 'p1',
      icon: 'sunny-outline' as const,
      text: 'Morning pickup from home at 8:15 AM sharp.',
    },
    {
      id: 'p2',
      icon: 'moon-outline' as const,
      text: 'Evening return from office at 6:00 PM with 10 min wait buffer.',
    },
    {
      id: 'p3',
      icon: 'navigate-outline' as const,
      text: 'Prefers Tech Park Expressway heading to office and Lake Road for the return leg.',
    },
  ];

  const handleLogout = () => {
    router.replace('/login');
  };

  return {
    user,
    stats,
    preferences,
    handleLogout,
  };
};

