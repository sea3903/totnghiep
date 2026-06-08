import { useState, useEffect, useRef } from 'react';
import Envelope from './components/Envelope';
import InvitationCard from './components/InvitationCard';
import { CONFIG } from './config';

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const particles = useRef([]);
  const confettis = useRef([]);

  // Kích hoạt chơi nhạc
  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log("Không thể tự động phát nhạc: ", err));
    }
  };

  // Hàm mở bì thư
  const handleOpen = () => {
    setIsOpened(true);
    
    // Tự động phát nhạc khi mở bì thư (quy định của trình duyệt cần tương tác người dùng mới phát được nhạc)
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log("Không thể tự động phát nhạc: ", err));
    }

    // Kích hoạt pháo hoa giấy chúc mừng (Confetti)
    burstConfetti();
  };

  // Bắn pháo hoa giấy chúc mừng khi mở thư
  const burstConfetti = () => {
    const colors = ['#d4af37', '#ffffff', '#1b365d', '#13633b', '#f3e5ab', '#f4d068'];
    const canvas = canvasRef.current;
    if (!canvas) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    for (let i = 0; i < 150; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 10;
      confettis.current.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (3 + Math.random() * 5), // Lực đẩy lên trên
        size: 4 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        gravity: 0.2,
        drag: 0.97
      });
    }
  };

  // Hệ thống hạt và hiệu ứng Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Tạo các hạt sao bay nền (Ambient Stars)
    const starCount = 60;
    particles.current = Array.from({ length: starCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 0.5 + Math.random() * 2,
      alpha: 0.3 + Math.random() * 0.7,
      speedY: 0.2 + Math.random() * 0.5,
      blinkSpeed: 0.01 + Math.random() * 0.02,
      direction: Math.random() > 0.5 ? 1 : -1
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Vẽ hạt sao lấp lánh (Ambient Stars)
      particles.current.forEach((p) => {
        p.alpha += p.blinkSpeed * p.direction;
        if (p.alpha > 1 || p.alpha < 0.2) {
          p.direction *= -1;
        }
        p.y -= p.speedY;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 208, 104, ${p.alpha})`; // Ánh vàng nhẹ
        ctx.shadowBlur = p.size * 2;
        ctx.shadowColor = '#d4af37';
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow
      });

      // 2. Vẽ pháo hoa giấy chúc mừng (Confetti)
      if (confettis.current.length > 0) {
        confettis.current.forEach((c, index) => {
          c.vx *= c.drag;
          c.vy = c.vy * c.drag + c.gravity;
          c.x += c.vx;
          c.y += c.vy;
          c.rotation += c.rotationSpeed;
          c.alpha -= 0.01;

          if (c.alpha <= 0 || c.y > canvas.height + 10) {
            confettis.current.splice(index, 1);
            return;
          }

          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate((c.rotation * Math.PI) / 180);
          ctx.fillStyle = c.color;
          ctx.globalAlpha = c.alpha;
          
          // Vẽ hình chữ nhật nhỏ cho pháo giấy
          ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size * 1.5);
          ctx.restore();
        });
        ctx.globalAlpha = 1; // Reset alpha
      }

      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="app-container">
      {/* Canvas vẽ sao lấp lánh và pháo hoa giấy */}
      <canvas ref={canvasRef} className="sparkle-canvas"></canvas>
      
      {/* Background mờ ảo */}
      <div className="particles-bg"></div>

      {/* Audio phát nhạc nền ẩn */}
      <audio 
        ref={audioRef} 
        src={CONFIG.MUSIC_URL} 
        loop 
        preload="auto"
      />

      {/* Bì thư mở đầu */}
      <Envelope onOpen={handleOpen} />

      {/* Thiệp mời chi tiết */}
      <InvitationCard isVisible={isOpened} />

      {/* Nút bật/tắt nhạc góc màn hình */}
      {isOpened && (
        <button 
          className={`music-toggle ${isPlaying ? 'playing' : ''}`} 
          onClick={toggleMusic}
          title={isPlaying ? "Tạm dừng nhạc" : "Bật nhạc nền"}
          aria-label="Điều khiển nhạc nền"
        >
          {isPlaying ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          )}
        </button>
      )}
    </div>
  );
}

export default App;
