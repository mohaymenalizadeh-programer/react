import React, { useState, useRef } from 'react';
import "./Offerofheweek.css";


const Offerofthweek = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const sliderRef = useRef(null);


  const handleScroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 315; 
      sliderRef.current.scrollBy({
        left: direction === 'next' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="courses-section">
      

      <div className="courses-header-wrapper">
      <div className="courses-title-zone">
      <svg width="20" height="40" viewBox="0 0 20 50" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="10" y1="10" x2="10" y2="40" stroke="#009ca7" strokeWidth="8" strokeLinecap="round" />
          </svg>
          <h3>
          دانشگاهی</h3>
        </div>

        <div className="courses-controls-zone">
     
          <div className="tabs-container">
            <button className={`tab-item ${activeCategory === 'all' ? 'active' : ''}`} onClick={() => setActiveCategory('all')}>همه</button>
        <button className={`tab-item ${activeCategory === 'ai' ? 'active' : ''}`} onClick={() => setActiveCategory('ai')}>دروس مشترک مهندسی</button>
            <button className={`tab-item ${activeCategory === 'programmer' ? 'active' : ''}`} onClick={() => setActiveCategory('programmer')}>مهدندسی برق</button>
            <button className={`tab-item ${activeCategory === 'language' ? 'active' : ''}`} onClick={() => setActiveCategory('language')}>مهدندسی مکانیک</button>
            <button className={`tab-item ${activeCategory === 'management' ? 'active' : ''}`} onClick={() => setActiveCategory('management')}>مهندسی معماری</button>
      <button className={`tab-item ${activeCategory === 'financial' ? 'active' : ''}`} onClick={() => setActiveCategory('financial')}>مهندسی</button>
            <button className={`tab-item ${activeCategory === 'skills' ? 'active' : ''}`} onClick={() => setActiveCategory('skills')}>مشاهده همه</button>
          </div>

          <div className="slider-nav-buttons">
         <button className="view-all-btn">مشاهده همه</button>
            <button onClick={() => handleScroll('next')} className="nav-btn">&#10094;</button>
            <button onClick={() => handleScroll('prev')} className="nav-btn">&#10095;</button>
          </div>
        </div>
      </div>


      <div className="courses-slider-container" ref={sliderRef}>
    

        {(activeCategory === 'all' || activeCategory === 'ai') && (
          <div className="course-card">
            <div className="card-image"><img src="/shopimg/1.webp" alt="" /></div>
           <div className="card-body">
         <h4 className="course-title">دوره جامع تحلیل پی سطحی:ااز تئوری تا مدل سازی با PLAXIS ۳D</h4>
              <p className="course-teacher">Kirill Eremenko</p>
          <div className="course-meta"><span>&#128101; ۶,۵۰۸ دانشجو</span><span>&#11088; ۴.۷</span></div>
     <div className="card-footer">
                <div className="price-box"><span className="current-price">۵۹۹,۷۰۰ تومان</span><span className="old-price">۴,۹۹۹,۰۰۰</span></div>
             <span className="discount-badge">۹۷%</span>
         </div>
            </div>
          </div>
        )}


        {(activeCategory === 'all' || activeCategory === 'programmer') && (
          <div className="course-card">
            <div className="card-image"><img src="/shopimg/2.webp" alt="" /></div>
         <div className="card-body">
              <h4 className="course-title">آموزش پایتون جامع</h4>
              <p className="course-teacher">جادی میرمیرانی</p>
      <div className="course-meta"><span>&#128101; ۲۵۵,۶۹۵ دانشجو</span><span>&#11088; ۴.۶</span></div>
         <div className="card-footer">
         <div className="price-box"><span className="current-price">۱,۲۹۹,۵۰۰ تومان</span><span className="old-price">۲,۵۹۹,۰۰۰</span></div>
                <span className="discount-badge">۵۰%</span>
</div>
            </div>
          </div>
        )}


        {(activeCategory === 'all' || activeCategory === 'programmer') && (
          <div className="course-card">
            <div className="card-image"><img src="/shopimg/3.webp" alt="" /></div>
    <div className="card-body">
              <h4 className="course-title">اموزش مقاله نویسی کنفرانسی ویژه مبتدیان</h4>
          <p className="course-teacher">جادی میرمیرانی</p>
           <div className="course-meta"><span>&#128101; ۲۷,۶۳۵ دانشجو</span><span>&#11088; ۴.۹</span></div>
              <div className="card-footer">
                <div className="price-box"><span className="current-price">۹۰۹,۳۰۰ تومان</span><span className="old-price">۱,۲۹۹,۰۰۰</span></div>
                <span className="discount-badge">۳۰%</span>
              </div>
            </div>
          </div>
        )}

        {(activeCategory === 'all' || activeCategory === 'financial') && (
          <div className="course-card">
            <div className="card-image"><img src="/shopimg/4.webp" alt="" /></div>
            <div className="card-body">
              <h4 className="course-title">دوره آموزشی تحلیل بنیادی بورس - مقدماتی</h4>
              <p className="course-teacher">بردیا خسروانی</p>
              <div className="course-meta"><span>&#128101; ۴,۱۴۵ دانشجو</span><span>&#11088; ۴.۹</span></div>
              <div className="card-footer">
                <div className="price-box"><span className="current-price">۲۳۹,۲۰۰ تومان</span><span className="old-price">۴۹۹,۰۰۰</span></div>
                <span className="discount-badge">۵۲%</span>
              </div>
            </div>
          </div>
        )}

        {(activeCategory === 'all' || activeCategory === 'ai') && (
          <div className="course-card">
            <div className="card-image"><img src="/shopimg/5.webp" alt="" /></div>
            <div className="card-body">
              <h4 className="course-title">هوش مصنوعی برای طراحان گرافیک</h4>
              <p className="course-teacher">رضا علوی</p>
              <div className="course-meta"><span>&#128101; ۱,۲۰۰ دانشجو</span><span>&#11088; ۴.۸</span></div>
              <div className="card-footer">
                <div className="price-box"><span className="current-price">۴۵۰,۰۰۰ تومان</span><span className="old-price">۹۰۰,۰۰۰</span></div>
                <span className="discount-badge">۵۰%</span>
              </div>
            </div>
          </div>
        )}

        {(activeCategory === 'all' || activeCategory === 'management') && (
       <div className="course-card">
            <div className="card-image"><img src="/shopimg/6.webp" alt="" /></div>
          <div className="card-body">
          <h4 className="course-title">مدیریت و کسب و کار مدرن</h4>
           <p className="course-teacher">دکتر کریمی</p>
             <div className="course-meta"><span>&#128101; ۸۹۰ دانشجو</span><span>&#11088; ۴.۵</span></div>
              <div className="card-footer">
                <div className="price-box"><span className="current-price">۱,۸۰۰,۰۰۰ تومان</span></div>
             <span className="discount-badge">جدید</span>
              </div>
            </div>
          </div>
        )}


        {(activeCategory === 'all' || activeCategory === 'language') && (
          <div className="course-card">
            <div className="card-image"><img src="/shopimg/7.webp" alt="" /></div>
            <div className="card-body">
              <h4 className="course-title">زبان انگلیسی کاربردی</h4>
           <p className="course-teacher">سارا احمدی</p>
              <div className="course-meta"><span>&#128101; ۱۲,۴۰۰ دانشجو</span><span>&#11088; ۴.۷</span></div>
              <div className="card-footer">
              <div className="price-box"><span className="current-price">۳۵۰,۰۰۰ تومان</span></div>
                <span className="discount-badge">محبوب</span>
              </div>
            </div>
          </div>
        )}


        {(activeCategory === 'all' || activeCategory === 'skills') && (
          <div className="course-card">
            <div className="card-image"><img src="/shopimg/8.webp" alt="" /></div>
            <div className="card-body">
              <h4 className="course-title">مهارت‌های فردی و توسعه فردی</h4>
              <p className="course-teacher">استاد حسینی</p>
              <div className="course-meta"><span>&#128101; ۱۵,۰۰۰ دانشجو</span><span>&#11088; ۴.۸</span></div>
              <div className="card-footer">
                <div className="price-box"><span className="current-price">رایگان</span></div>
                <span className="discount-badge">۱۰۰%</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Offerofthweek;