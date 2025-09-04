import { useAuth } from '@/hooks/useAuth';
import { GraduationCap } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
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
  const pathName = usePathname();
  return (
    <>
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => {
                router.push('/home');
              }}
            >
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">
                TutorConnect
              </span>
            </div>
            {pathName == '/home' && (
              <nav className="hidden md:flex items-center space-x-8">
                {tab.map((item) => (
                  <a
                    key={item.href}
                    // href={item.href}
                    onClick={() => router.push(item.href)}
                    className="text-gray-600 hover:text-blue-600 transition-colors cursor-pointer"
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
            )}
            {pathName == '/home/login' && (
              <>
                <div className="flex gap-4 items-center font-semibold">
                  Does not have an account yet?
                  <Button
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700"
                    onClick={handleRegister}
                  >
                    Register Now
                  </Button>
                </div>
              </>
            )}
            {pathName == '/home/register' && (
              <>
                <div className="flex gap-4 items-center font-semibold">
                  Already have an account?
                  <Button
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700"
                    onClick={handleSignIn}
                  >
                    Sign In
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>
    </>
  );
};
