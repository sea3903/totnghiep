import { useState } from 'react';
import { CONFIG } from '../config';

function Envelope({ onOpen }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isOpened, setIsOpened] = useState(false);

  const handleOpen = (e) => {
    // Ngăn chặn click đúp hoặc click liên tục khi đang mở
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
        {/* Lớp nền phía sau bên trong bì thư */}
        <div className="envelope-back">
          <div className="envelope-inner-liner"></div>
        </div>

        {/* Thiệp mời lấp ló bên trong (sẽ trượt thẳng lên trên khi click mở) */}
        <div className={`envelope-letter ${isOpened ? 'slide-up' : ''}`}>
          <div className="letter-header">
            <img 
              src={CONFIG.SCHOOL_LOGO_URL} 
              className="letter-logo" 
              alt={`Logo ${CONFIG.SCHOOL_SHORT}`}
            />
            <span className="letter-school-name">{CONFIG.SCHOOL_SHORT}</span>
          </div>
          
          <div className="letter-body">
            <span className="letter-welcome-title">Thư Mời</span>
            <span className="letter-welcome-sub">LỄ TỐT NGHIỆP</span>
            
            <div className="letter-recipient-box">
              <span className="letter-recipient-label">TÂN CỬ NHÂN:</span>
              <h3 className="letter-recipient-name">{CONFIG.GRADUATE_NAME}</h3>
            </div>
            
            <span className="letter-footer-decor">✦ ✦ ✦</span>
          </div>
        </div>

        {/* Nắp gấp bên trái (sử dụng clip-path trong CSS) */}
        <div className="envelope-flap-left"></div>

        {/* Nắp gấp bên phải (sử dụng clip-path trong CSS) */}
        <div className="envelope-flap-right"></div>

        {/* Nắp gấp phía dưới (sử dụng clip-path trong CSS) */}
        <div className="envelope-flap-bottom"></div>

        {/* Nắp gấp phía trên (có tính năng lật 3D 180 độ) */}
        <div className="envelope-flap-top" style={{
          transform: isOpened ? 'rotateX(180deg)' : (isHovered ? 'rotateX(40deg)' : 'rotateX(0deg)'),
        }}>
          <div className="flap-top-outer"></div>
          <div className="flap-top-inner"></div>
        </div>

        {/* Con dấu sáp (Wax Seal) ở chính giữa khớp nắp */}
        <div 
          className={`envelope-wax-seal ${isOpened ? 'broken' : ''} ${isHovered ? 'lifted' : ''}`}
          onClick={handleOpen}
        >
          <div className="seal-body">
            <img 
              src={CONFIG.SCHOOL_LOGO_URL} 
              className="seal-school-logo" 
              alt="HUNRE Seal" 
            />
            <div className="seal-outer-ring"></div>
          </div>
        </div>
      </div>

      {/* Bóng đổ của bì thư */}
      <div className="envelope-shadow"></div>

      {/* Chỉ dẫn mở thư */}
      <div className="open-instruction" style={{
        opacity: isOpened ? 0 : 1,
        transition: 'opacity 0.4s ease-out'
      }}>
        <span>Nhấn vào để mở thư mời</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}

export default Envelope;
