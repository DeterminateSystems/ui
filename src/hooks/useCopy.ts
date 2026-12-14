import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type SyntheticEvent,
} from "react";

const delay = 1_000;

type Status = "idle" | "copied" | "failed";

/**
 * A copy handler, and whether `data` was copied, or couldn't be, in the last
 * second.
 */
function useCopy(
  data: string,
): [(event?: SyntheticEvent<Element>) => void, boolean, boolean] {
  const [status, setStatus] = useState<Status>("idle");
  const timeoutId = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback((next: Status) => {
    setStatus(next);
    if (timeoutId.current !== null) {
      clearTimeout(timeoutId.current);
    }
    timeoutId.current = setTimeout(() => {
      setStatus("idle");
      timeoutId.current = null;
    }, delay);
  }, []);

  const handleCopy = useCallback(
    (event?: SyntheticEvent<Element>) => {
      event?.preventDefault();

      // There's no clipboard outside a secure context.
      Promise.resolve()
        .then(() => navigator.clipboard.writeText(data))
        .then(
          () => show("copied"),
          (error) => {
            console.error("Couldn't write to clipboard", error);
            show("failed");
          },
        );
    },
    [data, show],
  );

  // New data hasn't been copied yet.
  useEffect(() => {
    setStatus("idle");
    if (timeoutId.current !== null) {
      clearTimeout(timeoutId.current);
      timeoutId.current = null;
    }
  }, [data]);

  useEffect(() => {
    return () => {
      const id = timeoutId.current;
      if (id !== null) {
        clearTimeout(id);
      }
    };
  }, []);

  return [handleCopy, status === "copied", status === "failed"] as const;
}

export default useCopy;
