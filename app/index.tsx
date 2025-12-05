import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { getStoredUser } from '../services/auth';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const user = await getStoredUser();
      if (user) {
        router.replace('/home');
      } else {
        router.replace('/login');
      }
    };
    checkAuth();
  }, []);

  return null;
}