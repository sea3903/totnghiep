import { useState, useEffect } from 'react';
import { CONFIG } from '../config';

function Countdown() {
  // Target date: June 20, 2026 at 07:15:00 UTC+7 (Vietnam time)
  const targetDate = new Date(CONFIG.GRADUATION_ISO_DATE).getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isCompleted: false
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isCompleted: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({
        days,
        hours,
        minutes,
        seconds,
        isCompleted: false
      });
    };

    // Run once initially
    updateCountdown();

    const intervalId = setInterval(updateCountdown, 1000);

    return () => clearInterval(intervalId);
  }, [targetDate]);

  if (timeLeft.isCompleted) {
    return (
      <div style={{ textAlign: 'center', margin: '1rem 0', color: 'var(--text-gold)', fontWeight: 'bold' }}>
        🎉 Lễ tốt nghiệp đang diễn ra hoặc đã hoàn thành! 🎉
      </div>
    );
  }

  return (
    <div className="countdown-container">
      <div className="countdown-box">
        <span className="countdown-num">{String(timeLeft.days).padStart(2, '0')}</span>
        <span className="countdown-unit">Ngày</span>
      </div>
      <div className="countdown-box">
        <span className="countdown-num">{String(timeLeft.hours).padStart(2, '0')}</span>
        <span className="countdown-unit">Giờ</span>
      </div>
      <div className="countdown-box">
        <span className="countdown-num">{String(timeLeft.minutes).padStart(2, '0')}</span>
        <span className="countdown-unit">Phút</span>
      </div>
      <div className="countdown-box">
        <span className="countdown-num">{String(timeLeft.seconds).padStart(2, '0')}</span>
        <span className="countdown-unit">Giây</span>
      </div>
    </div>
  );
}

export default Countdown;
