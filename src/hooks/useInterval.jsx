import { useState } from "react";

function useInterval(callback, intervalMs, enabled) {
  const [isRunning, setIsRunning] = useState(enabled);

  function start() {
    setIsRunning(true);
  }

  function stop() {
    setIsRunning(false);
  }

  useEffect(() => {
    setInterval(() => {
        
        callback;
    }, intervalMs);
  }, [isRunning]);

  return { start, stop, isRunning };
}

export default useInterval;
