'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Main() {
  const router = useRouter();
  const { userRole } = useAuth();

  useEffect(() => {
    if (userRole === 'guest') {
      router.push('/home');
    }
  }, [userRole, router]);
}
