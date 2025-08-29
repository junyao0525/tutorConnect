import { GraduationCap } from 'lucide-react';

type Footer = {
  title: string;
  menu: { name: string; href: string }[];
};

const footer: Footer[] = [
  {
    title: '',
    menu: []
  },
  {
    title: 'Platform',
    menu: [
      { name: 'Find Tutors', href: '#' },
      { name: 'Become a Tutor', href: '#' },
      { name: 'Resources', href: '#' }
    ]
  },
  {
    title: 'Support',
    menu: [
      { name: 'Help Center', href: '#' },
      { name: 'Contact Us', href: '#' },
      { name: 'Community', href: '#' },
      { name: 'Feedback', href: '#' }
    ]
  }
];

export const Footer = () => {
  return (
    <>
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <GraduationCap className="h-8 w-8 text-blue-400" />
                <span className="text-2xl font-bold">TutorConnect</span>
              </div>
              <p className="text-gray-400">
                Connecting students with expert tutors for personalized learning
                experiences.
              </p>
            </div>

            {footer.map((item) => (
              <div key={item.title}>
                <h3 className="text-lg font-semibold mb-4">{item.title}</h3>
                <ul className="space-y-2 text-gray-400">
                  {item.menu.map((menuItem) => (
                    <li key={menuItem.name}>
                      <a
                        href={menuItem.href}
                        className="hover:text-white transition-colors"
                      >
                        {menuItem.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>
              &copy; 2024 TutorConnect. All rights reserved. Built for student
              success.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
