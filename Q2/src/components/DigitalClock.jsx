import React, { useState, useEffect } from 'react';

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  return (
    <div className="premium-card d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '400px' }}>
      <h2 className="mb-5">5. Digital Clock</h2>
      
      <div className="digital-clock">
        {time.toLocaleTimeString()}
      </div>
      
      <p className="mt-4 text-muted">
        Updated in real-time using <code className="text-accent">useEffect</code> and <code className="text-accent">setInterval</code>.
      </p>
    </div>
  );
};

export default DigitalClock;
