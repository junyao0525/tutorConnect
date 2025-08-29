import { User } from '@/core/apis/user';

export default function Home() {
  const user: User = {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com'
  };

  return (
    <div>
      <h1>Welcome, {user.name}!</h1>
      <p>Email: {user.email}</p>
    </div>
  );
}
