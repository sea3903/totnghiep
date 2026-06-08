import { useState } from 'react';
import { CONFIG } from '../config';

function Envelope({ onOpen }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isOpened, setIsOpened] = useState(false);

  const handleOpen = () => {
    if (isOpened) return;
    setIsOpened(true);
    // Kích hoạt hiển thị thiệp mời sau khi hiệu ứng mở bì thư hoàn tất (1.2 giây)
    setTimeout(() => {
      onOpen();
    }, 1200);
  };

  return (
    <div 
      className={`envelope-wrapper ${isOpened ? 'opened' : ''} ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleOpen}
    >
      <div className="envelope">
        {/* Thiệp mời lấp ló bên trong (z-index thấp hơn nắp gấp để giấu kín) */}
        <div className="envelope-letter-peek">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/e/e5/HUNRE_Logo.png" 
            className="peek-logo" 
            alt={`Logo ${CONFIG.SCHOOL_SHORT}`}
          />
          <h2 className="peek-title">Thư Mời</h2>
          <span className="peek-subtitle">Lễ Tốt Nghiệp</span>
          <p style={{ fontSize: '0.8rem', color: '#1b365d', fontWeight: 'bold', marginTop: '10px' }}>
            Tân Cử Nhân:<br />
            <span style={{ color: '#d4af37' }}>{CONFIG.GRADUATE_NAME}</span>
          </p>
        </div>

        {/* Nắp gấp trái/phải */}
        <div className="envelope-flap-left-right"></div>

        {/* Nắp gấp dưới */}
        <div className="envelope-flap-bottom"></div>

        {/* Nắp bì thư trên */}
        <div className="envelope-flap" style={{
          transform: isOpened ? 'rotateX(180deg)' : (isHovered ? 'rotateX(40deg)' : 'rotateX(0deg)'),
          zIndex: isOpened ? 1 : 6
        }}></div>

        {/* Con dấu sáp */}
        <div className="envelope-wax-seal" style={{
          opacity: isOpened ? 0 : 1,
          transform: isOpened ? 'scale(0.8) translateY(-20px)' : '',
          transition: 'all 0.4s ease-out'
        }}>
          <span>{CONFIG.GRADUATE_SEAL_INITIALS}</span>
        </div>
      </div>

      {/* Bóng của bì thư */}
      <div className="envelope-shadow"></div>

      {/* Chỉ dẫn mở thư */}
      <div className="open-instruction">
        <span>Nhấn vào để mở thư mời</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}

export default Envelope;
