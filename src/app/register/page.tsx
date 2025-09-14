import { getLoggedInUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import RegisterForm from '@/components/forms/register-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';
import { Rocket } from 'lucide-react';

export default async function RegisterPage() {
  const user = await getLoggedInUser();
  if (user) {
    redirect('/dashboard');
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-xl border-primary/20">
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <div className="rounded-full bg-primary/20 p-3">
                    <div className="rounded-full bg-primary/30 p-3">
                        <Rocket className="h-8 w-8 text-primary-foreground" />
                    </div>
                </div>
            </div>
          <CardTitle className="text-3xl font-bold font-headline">Create an Account</CardTitle>
          <CardDescription>Enter your details below to create your account.</CardDescription>
        </CardHeader>
        <CardContent>
          <RegisterForm />
          <div className="mt-4 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-primary-foreground underline-offset-4 hover:underline">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
