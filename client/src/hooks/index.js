import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore.js';

/**
 * useAuth – thin wrapper around authStore with loading semantics.
 * Returns the current user and helpers for auth state.
 */
export function useAuth() {
  const { user, isAuthenticated, isLoading, logout, fetchMe } = useAuthStore();

  return { user, isAuthenticated, isLoading, logout, refetch: fetchMe };
}

/**
 * useDebounce – delays updating a value until after `delay` ms of inactivity.
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
