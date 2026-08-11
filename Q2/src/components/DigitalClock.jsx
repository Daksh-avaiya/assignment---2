import React, { useState, useEffect } from 'react';

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="text-center">
      <h2>5. Digital Clock</h2>
      <h1 className="display-3 my-5">{time.toLocaleTimeString()}</h1>
    </div>
  );
};

export default DigitalClock;
