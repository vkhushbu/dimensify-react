import fetcher from '../utils/fetcher';
import { API } from '@/utils';

/**
 * Fetch slots for a specific email and password.
 * @param email - The email ID
 * @param password - The password ID
 * @returns List of appointments
 */

export type LoginResponse = {
  token?: string;
  error?: string;
};

export const login = async (
  email: string,
  password: string
): Promise<LoginResponse> => {
  const url = `${API.LOGIN}`;
  try {
    const response = await fetcher<{ token: string }>(url, 'POST', { email, password });
    console.log(response);
    return response;
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { error: error.message };
    }
    return { error: 'An unknown error occurred' };
  }
};

/**
 * Register function to create a new user.
 * @param email - User email
 * @param password - User password
 * @param confirmPassword - User confirmation password
 * @returns Register response with token or error
 */

export type RegisterResponse = {
  token?: string;
  error?: string;
};

export const register = async (
  email: string,
  password: string,
  confirmPassword: string
): Promise<RegisterResponse> => {
  if (password !== confirmPassword) {
    return { error: 'Passwords do not match' };
  }

  const url = `${API.REGISTER}`;
  try {
    const response = await fetcher<{ token: string }>(url, 'POST', { email, password });
    console.log(response);
    return response;
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { error: error.message };
    }
    return { error: 'An unknown error occurred' };
  }
};

/**
 * Fetch slots for a specific email .
 * @param email - The email ID
 * @returns List of appointments
 */

export type ForgotPasswordResponse = {
  success?: boolean;
  error?: string;
};

export const forgotPassword = async (
  email: string
): Promise<ForgotPasswordResponse> => {
  const url = `${API.FORGOT_PASSWORD}`;
  try {
    const response = await fetcher<{ success: boolean }>(url, "POST", { email });
    return { success: response.success };
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { error: error.message };
    }
    return { error: "An unknown error occurred" };
  }
};

/**
 * Register function to create a new user.
 * @param newPassword - User password
 * @param confirmPassword - User confirmation password
 * @returns Register response with token or error
 */

export type ChangePasswordResponse = {
  success: boolean;
  token?: string;
  error?: string;
};


export const changePassword = async (
  newPassword: string,
  confirmPassword: string
): Promise<ChangePasswordResponse> => {
  if (newPassword !== confirmPassword) {
    return { success: false, error: 'Passwords do not match' };
  }

  const url = `${API.CHANGE_PASSWORD}`;
  try {
    const response = await fetcher<{ token: string }>(url, 'POST', { newPassword });
    console.log(response);
    return { success: false, error: 'Invalid response from server' };
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'An unknown error occurred' };
  }
};

