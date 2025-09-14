import { getLoggedInUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function HomePage() {
  const user = await getLoggedInUser();

  if (user) {
    redirect('/dashboard');
  } else {
    redirect('/login');
  }
}
