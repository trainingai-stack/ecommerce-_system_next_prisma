import { useEffect, useRef } from 'react';
import { toast } from 'sonner';

const useErrorToast = (message: string | undefined) => {
  const lastErrorRef = useRef<string | null>(null);

  useEffect(() => {
    if (message && message !== lastErrorRef.current) {
      lastErrorRef.current = message;
      toast.error(message);
    }
  }, [message]);
};

export default useErrorToast;
