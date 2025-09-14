'use server';

import { z } from 'zod';
import { account, ID } from './appwrite';
import { AppwriteException } from 'appwrite';
import { redirect } from 'next/navigation';

const loginSchema = z.object({
  email: z.string().email('Invalid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

const registerSchema = z
  .object({
    name: z.string().min(2, 'Name must be at least 2 characters.'),
    email: z.string().email('Invalid email address.'),
    password: z.string().min(8, 'Password must be at least 8 characters.'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match.",
    path: ['confirmPassword'],
  });

export type FormState = {
  success: boolean;
  message: string;
};

export async function login(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = loginSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    const errors = validatedFields.error.flatten().fieldErrors;
    return {
      success: false,
      message: errors.email?.[0] || errors.password?.[0] || 'Invalid input.',
    };
  }
  
  const { email, password } = validatedFields.data;

  try {
    await account.createEmailPasswordSession(email, password);
  } catch (e) {
    const error = e as AppwriteException;
    return { success: false, message: error.message };
  }

  redirect('/dashboard');
}

export async function register(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = registerSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    const errors = validatedFields.error.flatten().fieldErrors;
    return {
      success: false,
      message: errors.name?.[0] || errors.email?.[0] || errors.password?.[0] || errors.confirmPassword?.[0] || 'Invalid input.',
    };
  }

  const { name, email, password } = validatedFields.data;

  try {
    await account.create(ID.unique(), email, password, name);
    // Automatically log in the user after successful registration
    await account.createEmailPasswordSession(email, password);
  } catch (e) {
    const error = e as AppwriteException;
    return { success: false, message: error.message };
  }
  
  redirect('/dashboard');
}

export async function logout() {
  try {
    await account.deleteSession('current');
  } catch (e) {
    // Fail silently on logout error
  }
  redirect('/login');
}
