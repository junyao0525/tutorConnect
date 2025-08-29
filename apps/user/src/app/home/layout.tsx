'use client';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { useRouter } from 'next/navigation';

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const handleSignIn = () => {
    router.push('/home/login');
  };

  const handleRegister = () => {
    router.push('/home/register');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header handleSignIn={handleSignIn} handleRegister={handleRegister} />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
