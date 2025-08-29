'use client';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';

export default function Layout({ children }: { children: React.ReactNode }) {
  const handleSignIn = () => {
    console.log('Sign In');
  };

  const handleRegister = () => {
    console.log('Register');
  };

  return (
    <div>
      <Header handleSignIn={handleSignIn} handleRegister={handleRegister} />
      <div className="h-dvh">{children}</div>
      <Footer />
    </div>
  );
}
