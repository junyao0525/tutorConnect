import { useAuth } from '@/hooks/useAuth';
import { GraduationCap } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from './button';

type Tab = {
  label: string;
  href: string;
};

const tab: Tab[] = [
  {
    label: 'Home',
    href: '/home'
  },
  {
    label: 'Find Tutors',
    href: '/find-tutors'
  },
  {
    label: 'Resources',
    href: '/resources'
  }
];

type HeaderProps = {
  handleSignIn?: () => void;
  handleRegister?: () => void;
};

export const Header = ({ handleSignIn, handleRegister }: HeaderProps) => {
  const { userRole } = useAuth();
  const router = useRouter();
  return (
    <>
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <GraduationCap
                className="h-8 w-8 text-blue-600"
                onClick={() => {}}
              />
              <span className="text-2xl font-bold text-gray-900">
                TutorConnect
              </span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              {tab.map((item) => (
                <a
                  key={item.href}
                  // href={item.href}
                  onClick={() => router.push(item.href)}
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              {userRole === 'guest' && (
                <>
                  <Button variant="outline" size="sm" onClick={handleSignIn}>
                    Sign In
                  </Button>
                  <Button
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700"
                    onClick={handleRegister}
                  >
                    Get Started
                  </Button>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>
    </>
  );
};
