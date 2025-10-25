import { useState, useEffect } from 'react';

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(initialValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      setLoading(true);
      setTimeout(() => {
        const item = window.localStorage.getItem(key);
        if (item) {
          setStoredValue(JSON.parse(item));
        } else {
          window.localStorage.setItem(key, JSON.stringify(initialValue));
          setStoredValue(initialValue);
        }
        setLoading(false);
      }, 800);
    } catch (err) {
      setError('Failed to load data');
      setLoading(false);
    }
  }, [key]);

  const setValue = (value) => {
    try {
      setLoading(true);
      setTimeout(() => {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
        setLoading(false);
      }, 500);
    } catch (err) {
      setError('Failed to save data');
      setLoading(false);
    }
  };

  return [storedValue, setValue, loading, error];
};

export default useLocalStorage;