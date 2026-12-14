import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type SyntheticEvent,
} from "react";

const delay = 1_000;

export type CopyStatus = "idle" | "copied" | "failed";

/**
 * A copy handler, how the last copy went, and a way to clear it. "copied"
 * clears after a second; "failed" stays until cleared or tried again.
 */
function useCopy(
  data: string,
): [(event?: SyntheticEvent<Element>) => void, CopyStatus, () => void] {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timeoutId = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reset = useCallback(() => {
    if (timeoutId.current !== null) {
      clearTimeout(timeoutId.current);
      timeoutId.current = null;
    }
    setStatus("idle");
  }, []);

  const handleCopy = useCallback(
    (event?: SyntheticEvent<Element>) => {
      event?.preventDefault();
      reset();

      Promise.resolve()
        .then(() => navigator.clipboard.writeText(data))
        .then(
          () => {
            setStatus("copied");
            timeoutId.current = setTimeout(reset, delay);
          },
          (error) => {
            console.error("Couldn't write to clipboard", error);
            setStatus("failed");
          },
        );
    },
    [data, reset],
  );

  // New data hasn't been copied yet.
  useEffect(reset, [data, reset]);

  useEffect(() => {
    return () => {
      const id = timeoutId.current;
      if (id !== null) {
        clearTimeout(id);
      }
    };
  }, []);

  return [handleCopy, status, reset];
}

export default useCopy;
