import { useRef, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { callbackRegistry, Callback } from './callbacks';

export function useReturnCallback<T = any>() {
  const idRef = useRef<string>(uuidv4());

  useEffect(() => {
    const id = idRef.current;
    return () => callbackRegistry.cancel(id); // cleanup if screen unmounts without use
  }, []);

  function register(cb: Callback<T>, ttlMs?: number) {
    callbackRegistry.register<T>(idRef.current, cb, ttlMs);
    return idRef.current;
  }

  return {
    id: idRef.current,
    register,
  };
}
