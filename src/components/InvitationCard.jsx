import RSVPForm from './RSVPForm';
import { CONFIG } from '../config';

function InvitationCard({ isVisible }) {
  // Tạo link Google Calendar
  const getGoogleCalendarUrl = () => {
    const title = encodeURIComponent(`Lễ Tốt Nghiệp - Tân Cử Nhân ${CONFIG.GRADUATE_NAME}`);
    // 20/06/2026 từ 7h15 (00h15 UTC) đến 12h00 (05h00 UTC)
    const dates = '20260620T001500Z/20260620T050000Z';
    const details = encodeURIComponent(
      `Trân trọng kính mời Quý vị đến dự Lễ Tốt nghiệp của tân cử nhân ${CONFIG.GRADUATE_NAME}.\n${CONFIG.CLASS_INFO}\nĐịa điểm: Hội trường lớn, cơ sở 1, ${CONFIG.SCHOOL_NAME}.`
    );
    const location = encodeURIComponent(
      `Hội trường lớn, cơ sở 1, ${CONFIG.SCHOOL_NAME}`
    );
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
  };

  return (
    <div className={`invitation-container ${isVisible ? 'visible' : ''}`}>
      <div className="glass-card">
        
        {/* Logo trường ở đầu */}
        <div className="school-header-top">
          <img 
            src="https://hunre.edu.vn/media/data/docs/thong-bao/2019/logo.jpg" 
            className="school-logo-top" 
            alt={`${CONFIG.SCHOOL_SHORT} Logo`} 
          />
          <span className="school-name-top">{CONFIG.SCHOOL_NAME}</span>
        </div>

        {/* Phần 1: Tiêu đề thư mời chính thức (Căn giữa) */}
        <div className="intro-section-centered">
          {/* Lời trích dẫn */}
          <div className="quote-box">
            <span className="quote-mark-start">“</span>
            <p className="quote-desc">{CONFIG.QUOTE}</p>
          </div>

          <div className="invitation-text-wrapper">
            <span className="invitation-subtitle">✦ TRÂN TRỌNG KÍNH MỜI CÁC BẠN ĐẾN DỰ LỄ TỐT NGHIỆP CỦA:</span>
            <h1 className="graduate-name-display">{CONFIG.GRADUATE_NAME}</h1>
            <span className="graduate-degree">{CONFIG.DEGREE_TITLE} Đại học</span>
            
            <div className="school-info-box">
              <p><strong>Tại:</strong> {CONFIG.SCHOOL_NAME}</p>
              <p><strong>Khóa:</strong> {CONFIG.SCHOOL_SHORT} - {CONFIG.CLASS_INFO.split(' · ')[0]}</p>
            </div>

            <div className="invitation-paragraph">
              <p>
                Sự hiện diện của Quý vị là niềm vinh hạnh và là nguồn động viên vô giá đối với tân cử nhân cùng gia đình trong ngày lễ trọng đại này.
              </p>
              <p className="invitation-welcome">Xin trân trọng kính đón!</p>
            </div>
          </div>
        </div>

        {/* Phần 2: Thông tin chi tiết (Lưới 2x2 rút gọn) */}
        <div className="details-grid-section">
          {/* Thời gian */}
          <div className="info-card">
            <div className="info-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div className="info-card-body">
              <span className="info-card-label">THỜI GIAN</span>
              <p className="info-card-value">{CONFIG.GRADUATION_TIME}</p>
              <p className="info-card-sub">{CONFIG.GRADUATION_DAY} – {CONFIG.GRADUATION_DATE}</p>
              <a 
                href={getGoogleCalendarUrl()} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="info-card-btn"
              >
                <span>+ Thêm vào lịch</span>
              </a>
            </div>
          </div>

          {/* Liên hệ */}
          <div className="info-card">
            <div className="info-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 9.09v3z" />
              </svg>
            </div>
            <div className="info-card-body">
              <span className="info-card-label">LIÊN HỆ</span>
              <p className="info-card-value">{CONFIG.CONTACT_PHONE_DISPLAY}</p>
              <a href={`tel:${CONFIG.CONTACT_PHONE}`} className="info-card-link">
                📞 GỌI ĐIỆN NGAY ↗
              </a>
            </div>
          </div>

          {/* Địa điểm */}
          <div className="info-card span-2">
            <div className="info-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div className="info-card-body">
              <span className="info-card-label">ĐỊA ĐIỂM</span>
              <p className="info-card-value">Hội trường lớn, cơ sở 1</p>
              <p className="info-card-sub">{CONFIG.SCHOOL_NAME}</p>
              <a 
                href={CONFIG.MAP_SHARE_URL} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="info-card-link"
              >
                📍 CHỈ ĐƯỜNG GOOGLE MAPS ↗
              </a>
            </div>
          </div>
        </div>

        {/* Phần 3: Bản đồ địa điểm nhúng */}
        <div className="map-embed-section">
          <span className="section-divider-title">✦ BẢN ĐỒ ĐỊA ĐIỂM ✦</span>
          <div className="map-container-mini" style={{ height: '220px', marginTop: '0.5rem' }}>
            <iframe 
              src={CONFIG.MAP_EMBED_URL} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Bản đồ địa điểm HUNRE"
            ></iframe>
          </div>
        </div>

        {/* Phần 4: Lời chúc từ gia đình */}
        <div className="family-banner-section">
          <div className="family-banner-card">
            <span className="quote-icon">“</span>
            <p className="family-banner-text">
              {CONFIG.FAMILY_WISH}
            </p>
          </div>
        </div>

        {/* Phần 5: Form RSVP */}
        <RSVPForm />
      </div>
    </div>
  );
}

export default InvitationCard;
