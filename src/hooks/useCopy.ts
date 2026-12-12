import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type SyntheticEvent,
} from "react";

const delay = 1_000;

/** A copy handler, and whether `data` was copied in the last second. */
function useCopy(
  data: string,
): [(event?: SyntheticEvent<Element>) => void, boolean] {
  const [copied, setCopied] = useState(false);
  const timeoutId = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCopy = useCallback(
    (event?: SyntheticEvent<Element>) => {
      event?.preventDefault();

      navigator.clipboard
        .writeText(data)
        .then(() => {
          setCopied(true);

          if (timeoutId.current !== null) {
            clearTimeout(timeoutId.current);
          }

          timeoutId.current = setTimeout(() => {
            setCopied(false);
            timeoutId.current = null;
          }, delay);
        })
        .catch((error) => {
          console.error("Couldn't write to clipboard", error);
        });
    },
    [data],
  );

  // New data hasn't been copied yet.
  useEffect(() => {
    setCopied(false);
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

  return [handleCopy, copied] as const;
}

export default useCopy;
