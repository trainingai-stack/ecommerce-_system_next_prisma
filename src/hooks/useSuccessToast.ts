import { useEffect, useRef } from 'react';
import { toast } from 'sonner';

const useSuccessToast = (
  success: boolean | undefined,
  message: string,
  actionFn?: () => void
) => {
  const lastSuccessRef = useRef<string | null>(null);

  useEffect(() => {
    if (success && message !== lastSuccessRef.current) {
      lastSuccessRef.current = message;
      toast.success(message);

      if (actionFn) {
        actionFn();
      }
    }
  }, [message, success, actionFn]);
};

export default useSuccessToast;
