import { useState, useEffect } from "react";

// Custom hook: returns `value` only after the user has stopped
// changing it for `delay` milliseconds.
export default function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // start a timer every time `value` changes
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    // cleanup: if value changes again before the delay ends, cancel the old timer
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
