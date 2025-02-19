import { isAuthenticated } from '@/services/auth';

let authModalCallback: ((show: boolean) => void) | null = null;

export const setAuthModalCallback = (callback: ((show: boolean) => void) | null) => {
  authModalCallback = callback;
};

export const checkAuth = (): boolean => {
  const isUserAuthenticated = isAuthenticated();
  
  if (!isUserAuthenticated && authModalCallback) {
    authModalCallback(true);
    return false;
  }
  
  return isUserAuthenticated;
}; 