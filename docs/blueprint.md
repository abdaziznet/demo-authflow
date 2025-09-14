# **App Name**: AuthFlow

## Core Features:

- User Registration: Allow users to create accounts with email and password using Appwrite Auth.
- User Login: Authenticate users with email and password against the Appwrite Auth service.
- Persistent Sessions: Maintain user sessions across browser restarts unless the user explicitly logs out, leveraging Appwrite's session management.
- Logout Functionality: Destroy the user's session upon logout, redirecting them to the login page and requiring re-authentication. Utilize the Appwrite account.deleteSession method to invalidate sessions, specifying 'current' as the session ID, functioning as a tool that will handle a situation appropriately should a non-current session ID be accidentally provided.
- Login Page: A dedicated page for user login, featuring email and password fields, with links to the registration page.
- Registration Page: A dedicated page for user registration, including fields for email, password, and confirmation password, providing validation before submission.
- Dashboard Page: A protected dashboard page accessible only to authenticated users, displaying user information or other relevant content.

## Style Guidelines:

- Primary color: Soft violet (#9F95FF) to communicate trustworthiness.
- Background color: Very light violet (#F1F0FF), nearly white.
- Accent color: Soft rose (#FF95BF) for highlights.
- Body and headline font: 'Inter', a sans-serif with a modern, objective feel.
- Simple, centered layout for login, register, and dashboard pages to focus user attention.
- Use minimalistic icons for user actions (e.g., profile, logout).
- Subtle transition effects for page navigation.