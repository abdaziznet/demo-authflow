"use server";

import { Client, Account, Models } from "appwrite";
import { cookies } from "next/headers";

async function getSessionCookie(): Promise<string | undefined> {
  const cookieStore = await cookies();
  const sessionCookieName = `a_session_${process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!.toLowerCase()}`;
  const sessionCookie = cookieStore.get(sessionCookieName);
  return sessionCookie?.value;
}

export async function getLoggedInUser(): Promise<Models.User<Models.Preferences> | null> {
  const session = await getSessionCookie();
  console.log("Session Cookie:", session);
  if (!session) {
    return null;
  }

  const client = new Client()
    .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
    .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!);

  client.setSession(session);

  const account = new Account(client);

  try {
    const user = await account.get();
    return user;
  } catch (error) {
    // Session might be invalid or expired
    return null;
  }
}
