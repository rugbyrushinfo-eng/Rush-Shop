import React, { useState, useEffect } from 'react';

interface CountdownTimerProps {
  expiryDate: string;
}

export default function CountdownTimer({ expiryDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<{
    hours: number;
    minutes: number;
    seconds: number;
  }>({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const difference = new Date(expiryDate).getTime() - new Date().getTime();
      
      if (difference <= 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          hours: Math.floor((difference / (1000 * 60 * 60))),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [expiryDate]);

  return (
    <div className="flex gap-4">
      <TimerUnit label="Hours" value={timeLeft.hours} />
      <TimerUnit label="Min" value={timeLeft.minutes} />
      <TimerUnit label="Sec" value={timeLeft.seconds} />
    </div>
  );
}

function TimerUnit({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-black text-white px-3 py-2 text-2xl font-black rounded-sm border border-black/20 w-16 text-center">
        {value.toString().padStart(2, '0')}
      </div>
      <span className="text-[10px] font-black uppercase tracking-widest text-black/40 mt-1">{label}</span>
    </div>
  );
}
