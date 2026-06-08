import { useState } from 'react';
import { CONFIG } from '../config';

function RSVPForm() {
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('Bạn bè');
  const [status, setStatus] = useState('Chắc chắn tham dự');
  const [wishes, setWishes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const relationships = ['Bạn bè', 'Gia đình', 'Bạn học', 'Đồng nghiệp', 'Khác'];
  const attendanceOptions = [
    { value: 'Chắc chắn tham dự', label: 'Chắc chắn tham dự' },
    { value: 'Sẽ cố gắng', label: 'Sẽ cố gắng' },
    { value: 'Rất tiếc không thể', label: 'Rất tiếc không thể' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMessage('Vui lòng điền Họ và tên của bạn.');
      return;
    }
    if (!wishes.trim()) {
      setErrorMessage('Vui lòng gửi một lời chúc nho nhỏ nhé.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    // Kiểm tra xem đã thiết lập URL Google Sheet chưa
    const isMock = !CONFIG.GOOGLE_SHEET_URL || CONFIG.GOOGLE_SHEET_URL.includes('YOUR_GOOGLE_SHEET');

    try {
      if (isMock) {
        // Mô phỏng gửi dữ liệu trong 1.5 giây để test UI
        await new Promise((resolve) => setTimeout(resolve, 1500));
        console.warn('Bạn chưa thiết lập URL Google Sheet thực tế trong config.js. Đang chạy ở chế độ Demo mô phỏng.');
      } else {
        const bodyParams = new URLSearchParams();
        bodyParams.append('name', name.trim());
        bodyParams.append('relationship', relationship);
        bodyParams.append('status', status);
        bodyParams.append('wishes', wishes.trim());
        bodyParams.append('timestamp', new Date().toLocaleString('vi-VN'));

        await fetch(CONFIG.GOOGLE_SHEET_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          mode: 'no-cors', // Tránh lỗi CORS từ Google Script
          body: bodyParams.toString(),
        });
      }

      setSubmitSuccess(true);
    } catch (error) {
      console.error('Lỗi khi gửi form:', error);
      setErrorMessage('Có lỗi xảy ra khi gửi xác nhận. Vui lòng thử lại sau.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="rsvp-section" id="rsvp">
        <div className="form-success-message">
          <span className="success-icon" role="img" aria-label="success">🎉</span>
          <h3 className="rsvp-title" style={{ marginBottom: '10px' }}>Gửi thành công!</h3>
          <p className="rsvp-subtitle" style={{ fontSize: '0.95rem', color: 'var(--text-white)' }}>
            Cảm ơn <strong>{name}</strong> đã gửi lời chúc tốt đẹp và phản hồi xác nhận tham dự.
          </p>
          <button 
            onClick={() => {
              setSubmitSuccess(false);
              setName('');
              setWishes('');
            }}
            className="submit-btn"
            style={{ width: 'auto', marginTop: '1.5rem', padding: '0.6rem 1.5rem', fontSize: '0.85rem' }}
          >
            Gửi thêm lời chúc khác
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rsvp-section" id="rsvp">
      <div className="rsvp-title-container">
        <h3 className="rsvp-title">✦ GỬI LỜI CHÚC MỪNG ✦</h3>
        <p className="rsvp-subtitle">Kính mong Quý vị để lại những lời chúc tốt đẹp nhất dành cho tân cử nhân {CONFIG.GRADUATE_NAME} nhân ngày trọng đại này 🎓</p>
      </div>

      <form onSubmit={handleSubmit} className="rsvp-form">
        {errorMessage && (
          <div style={{ color: '#ef4444', fontSize: '0.85rem', textAlign: 'center', background: 'rgba(239, 68, 68, 0.1)', padding: '0.5rem', borderRadius: '5px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
            ⚠️ {errorMessage}
          </div>
        )}

        <div className="form-row">
          <div className="form-group flex-1">
            <label className="form-label" htmlFor="name">HỌ VÀ TÊN</label>
            <input
              id="name"
              type="text"
              className="form-input"
              placeholder="Nguyễn Văn A..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group flex-1">
            <label className="form-label" htmlFor="relationship">MỐI QUAN HỆ</label>
            <select
              id="relationship"
              className="form-input"
              value={relationship}
              onChange={(e) => setRelationship(e.target.value)}
              disabled={isSubmitting}
              style={{ appearance: 'auto', cursor: 'pointer' }}
            >
              {relationships.map((rel) => (
                <option key={rel} value={rel} style={{ backgroundColor: '#0f172a', color: '#fff' }}>
                  {rel}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">XÁC NHẬN THAM DỰ</label>
          <div className="attendance-radio-row">
            {attendanceOptions.map((opt) => (
              <label 
                key={opt.value} 
                className={`attendance-radio-label ${status === opt.value ? 'active' : ''}`}
              >
                <input
                  type="radio"
                  name="attendance"
                  className="attendance-radio-input"
                  value={opt.value}
                  checked={status === opt.value}
                  onChange={() => setStatus(opt.value)}
                  disabled={isSubmitting}
                />
                <span className="radio-text">{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="wishes">LỜI CHÚC</label>
          <textarea
            id="wishes"
            className="form-input"
            rows="3"
            placeholder={`Chúc mừng ${CONFIG.GRADUATE_SHORT_NAME} đã tốt nghiệp! Chúc bạn...`}
            value={wishes}
            onChange={(e) => setWishes(e.target.value)}
            required
            disabled={isSubmitting}
            style={{ resize: 'vertical' }}
          ></textarea>
        </div>

        <button 
          type="submit" 
          className="submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Đang gửi phản hồi...' : '✦ GỬI LỜI CHÚC ✦'}
        </button>
      </form>
    </div>
  );
}

export default RSVPForm;
