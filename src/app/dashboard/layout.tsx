import { getLoggedInUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Rocket } from 'lucide-react';
import Link from 'next/link';
import LogoutButton from '@/components/auth/logout-button';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getLoggedInUser();
  if (!user) {
    redirect('/login');
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg text-foreground">
            <Rocket className="h-6 w-6 text-primary-foreground" />
            <span className="font-headline">AuthFlow</span>
          </Link>
          <LogoutButton />
        </div>
      </header>
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
