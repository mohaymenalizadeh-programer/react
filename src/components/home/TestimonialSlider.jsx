import React, { useRef } from 'react';
import './TestimonialSlider.css'; 

export default function TestimonialSlider() {
  const sliderRef = useRef(null);
  const handleScroll = (direction) => {
    if (sliderRef.current) {
      const cardWidth = sliderRef.current.firstChild.offsetWidth + 24; 
      if (direction === 'left') {
        sliderRef.current.scrollLeft -= cardWidth;
      } else {
        sliderRef.current.scrollLeft += cardWidth;
      }
    }
  };

  return (
    <div className="testimonial-container" dir="rtl">

      <div className="testimonial-header">
     <div className="header-title-wrapper">
          <span className="title-badge"></span>
          <h2>از زبان شما</h2>
        </div>
        

        <div className="nav-buttons">
         <button className="nav-btn" onClick={() => handleScroll('right')}>
            <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
       </button>
          <button className="nav-btn" onClick={() => handleScroll('left')}>
            <svg viewBox="0 0 24 24"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/></svg>
          </button>
        </div>
      </div>


      <div className="testimonial-slider-wrapper">
        <div className="testimonial-track" ref={sliderRef}>
          

          <div className="testimonial-card">
            <div className="card-top">
              <span className="quote-icon">“</span>
              <div className="user-profile">            <div className="user-info">
             <h3>سعید لطفی</h3>
                  <p>۲۵ ساله | تهران</p>
                </div>
                <img src="/img/4.webp" alt="سعید لطفی" className="user-avatar" />
              </div>
            </div>          <p className="card-text">
              دوره کارشناسی همیشه دوست داشتم دروسی مثل مکانیک سیالات و ترمودینامیک رو با تدریس استاد چندتا استاد بخونم تا اینکه یه روز بصورت اتفاقی با سایت مکتب‌خونه آشنا شدم. کیفیت فایلا عالی بود و برای پروژه پایانی کارشناسی‌ام کمک زیادی کرد.
            </p>
          </div>

          <div className="testimonial-card">
            <div className="card-top">
        <span className="quote-icon">“</span>
              <div className="user-profile">
          <div className="user-info">
                  <h3>الهام جوانشیر آزاد</h3>
            <p>۳۴ ساله | تهران</p>
                </div>
          <img src="/img/2.webp" alt="الهام جوانشیر آزاد" className="user-avatar" />
              </div>
            </div>
            <p className="card-text">
              اگر همیشه ته ذهنت دوست داشتی تو دانشگاه‌های تراز اول ایران باشی، مکتب‌خونه این امکان رو برای تو فراهم کرده. تازه خیلی بهتر، این تدریس‌ها همیشه در دسترس تو هستند و نگرانی بابت غیبت نداری.
            </p>
          </div>

          <div className="testimonial-card">
            <div className="card-top">
              <span className="quote-icon">“</span>           <div className="user-profile">
                <div className="user-info">
             <h3>فرشاد اسدپور</h3>
                  <p>۳۰ ساله | تهران</p>
                </div>
                <img src="/img/3.webp" alt="فرشاد اسدپور" className="user-avatar" />
      </div>
            </div>
            <p className="card-text">
              مکتب‌خونه واسه من فقط یه سایت آموزشی نیست. هر موقع هر کورسی که خواستم ثبت‌نام کنم، تونستم نظرات کاربران رو اونجا بخونم و بعدش با خیال راحت ثبت‌نام کنم. پاسخگویی مدرس‌ها هم عالیه.
            </p>
          </div>


          <div className="testimonial-card">
            <div className="card-top">
      <span className="quote-icon">“</span>
              <div className="user-profile">
        <div className="user-info">
                  <h3>امین علوی</h3>
          <p>۲۲ ساله | شیراز</p>
                </div>
                <img src="/img/1.webp" alt="امین علوی" className="user-avatar" />
              </div>
            </div>
            <p className="card-text">
              آموزش‌های این پلتفرم فوق‌العاده کاربردی و پروژه‌محور هستند. روند یادگیری بسیار روان طراحی شده و من توانستم مهارت‌های برنامه‌نویسی خودم را به شکل چشمگیری ارتقا بدم. حتماً پیشنهاد می‌کنم.
            </p>
          </div>

        </div>
      </div>
      <nav>
        <a href="">اموزش پایتون</a>
        <a href="">اموزش ری اکت</a>
        <a href="">اموزش html</a>
      </nav>
    </div>
  );
}