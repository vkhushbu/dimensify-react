import fetcher from "../utils/fetcher";
import { API } from "@/utils";
import emailjs from 'emailjs-com';
// import nodemailer from 'nodemailer';

// Initialize EmailJS
emailjs.init("1oifT7utFozYrkU7e");

const EMAIL_CONFIG = {
  SERVICE_ID: 'service_aslv19p',
  TEMPLATE_ID: 'template_f1a6wxd',
  PUBLIC_KEY: '1oifT7utFozYrkU7e'
};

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
    const response = await fetcher<{ token: string }>(url, "POST", {
      email,
      password,
    });
    
    if (response.token) {
      localStorage.setItem('token', response.token);
      localStorage.setItem('authToken', response.token);
    }
    
    return response;
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { error: error.message };
    }
    return { error: "An unknown error occurred" };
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
    return { error: "Passwords do not match" };
  }

  const url = `${API.REGISTER}`;
  try {
    const response = await fetcher<{ token: string }>(url, "POST", {
      email,
      password,
    });
    console.log(response);
    return response;
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { error: error.message };
    }
    return { error: "An unknown error occurred" };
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
    const response = await fetcher<{ success: boolean }>(url, "POST", {
      email,
    });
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
    return { success: false, error: "Passwords do not match" };
  }

  const url = `${API.CHANGE_PASSWORD}`;
  try {
    const response = await fetcher<{ token: string }>(url, "POST", {
      newPassword,
    });
    console.log(response);
    return { success: false, error: "Invalid response from server" };
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: "An unknown error occurred" };
  }
};

/**
 * Update the user's profile.
 * @param  editProfileData - The user's profile information to be updated.
 * @returns Response indicating success or error.
 */

export type EditProfileResponse = {
  success?: boolean;
  message?: string;
  error?: string;
};

export interface EditProfileData {
  username: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  addressLine1: string;
  addressLine2?: string;
  postalCode: string;
  city: string;
  state: string;
  country: string;
  dateOfBirth: string;
  bio?: string;
}

export const updateUserProfile = async (
  editProfileData: EditProfileData
): Promise<EditProfileResponse> => {
  const url = `${API.UPDATE_PROFILE}`;

  try {
    const response = await fetcher<{ success: boolean; message: string }>(
      url,
      "PUT",
      { editProfileData }
    );

    if (response.success) {
      return { success: true, message: response.message };
    } else {
      return { success: false, message: response.message || "Update failed" };
    }
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { error: error.message };
    }
    return { error: "An unknown error occurred" };
  }
};

export const handleGoogleLogin = async () => {
  window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/google`;
};

export type SignupResponse = {
  token?: string;
  error?: string;
  verificationCode?: string;
};

export const signup = async (email: string, password: string): Promise<SignupResponse> => {
  try {
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    await emailjs.send(
      EMAIL_CONFIG.SERVICE_ID,
      EMAIL_CONFIG.TEMPLATE_ID,
      {
        to_name: email,
        to_email: email,
        from_email: "info@dimensify.ai",
        from_name: "Dimensify",
        subject: "Your Dimensify Account: Action Required",
        message: `Welcome to Dimensify!

Your verification code is: ${verificationCode}

This code will expire in 10 minutes. If you didn't request this verification, please ignore this email.`
      },
      EMAIL_CONFIG.PUBLIC_KEY
    );

    localStorage.setItem('pendingVerification', JSON.stringify({ email, password, verificationCode }));
    return { verificationCode };
  } catch (error) {
    console.error('EmailJS error:', error);
    return { error: 'Failed to send verification email' };
  }
};

export const verifyEmail = (code: string): boolean => {
  const pending = localStorage.getItem('pendingVerification');
  if (!pending) return false;
  
  const { verificationCode, email, password } = JSON.parse(pending);
  if (code === verificationCode) {
    register(email, password, password).then(response => {
      if (!response.error && response.token) {
        localStorage.setItem('token', response.token);
        localStorage.setItem('authToken', response.token);
        localStorage.removeItem('pendingVerification');
      }
    });
    return true;
  }
  return false;
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('authToken');
  localStorage.removeItem('pendingVerification');
};

// Add a new function to check if user is authenticated
export const isAuthenticated = (): boolean => {
  const token = localStorage.getItem('token');
  const authToken = localStorage.getItem('authToken');
  console.log('Auth Check:', { token: !!token, authToken: !!authToken });
  return !!(token || authToken);
};
