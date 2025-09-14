import { getLoggedInUser } from '@/lib/auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
    const user = await getLoggedInUser();

    if (!user) {
        // This is a safeguard; the layout already handles redirection.
        redirect('/login');
    }

    const getInitials = (name: string, fallback: string) => {
        if (name) {
            return name.split(' ').map(n => n[0]).join('').toUpperCase();
        }
        return fallback.substring(0, 2).toUpperCase();
    }
    
    const userInitials = getInitials(user.name, user.email);
    
    return (
        <div className="container mx-auto p-4 py-8 sm:p-8 sm:py-12">
            <div className="flex flex-col items-center justify-center space-y-8">
                <h1 className="text-4xl font-bold text-center font-headline">Welcome to your Dashboard</h1>
                <Card className="w-full max-w-lg shadow-xl border-primary/20">
                    <CardHeader className="items-center text-center">
                        <Avatar className="h-24 w-24 mb-4">
                            <AvatarFallback className="text-3xl bg-primary/20 text-primary-foreground">
                                {userInitials}
                            </AvatarFallback>
                        </Avatar>
                        <CardTitle className="text-2xl">{user.name || 'User'}</CardTitle>
                        <CardDescription>{user.email}</CardDescription>
                    </CardHeader>
                    <CardContent className="text-center text-muted-foreground">
                        <p>This is your protected dashboard page. Only logged-in users can see this.</p>
                        <p className="mt-2 text-sm">Your session will persist even if you close the browser, until you explicitly log out.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
