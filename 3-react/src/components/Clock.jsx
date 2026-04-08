import { useEffect, useState } from 'react';

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="clock">
      <strong>현재 시간</strong>
      <p>{time.toLocaleTimeString()}</p>
    </div>
  );
}

export default Clock;