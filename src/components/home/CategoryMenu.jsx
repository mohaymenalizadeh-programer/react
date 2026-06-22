import React, { useState } from 'react';
import './CategoryMenu.css';

const CategoryMenu = () => {
  const [activeBox, setActiveBox] = useState(null);
  const handleBoxClick = (boxName) => {
    setActiveBox(activeBox === boxName ? null : boxName);
  };

  return (
    <div className="menu-container">
      <div className="top-banner">
        <button className="demo-btn">درخواست دمو ↗</button>
        <p className="banner-text">
          <span className="highlight-text">سرویس سازمانی مکتب‌خونه</span>، بستر رشد و توانمندسازی حرفه‌ای کارکنان در مسیر توسعه فردی آن‌هاست.
        </p>
      </div>

      <hr className="divider" />

      <div className="categories-grid">
        
        <div 
          className={`category-box ${activeBox === 'programming' ? 'active' : ''}`}
          onClick={() => handleBoxClick('programming')}
        >
          <div className="category-header">
            <span className="category-icon">&lt;/&gt;</span>
            <h3 className="category-title">برنامه‌نویسی</h3>
            <span className="arrow-icon">▼</span>
          </div>
          <ul className="category-items">
            <li><a href="#programming-base">برنامه‌نویسی</a></li>
            <li><a href="#python">پایتون</a></li>
            <li><a href="#ai">هوش مصنوعی</a></li>
            <li><a href="#wordpress">وردپرس</a></li>
            <li><a href="#javascript">جاوا اسکریپت</a></li>
          </ul>
        </div>

        <div 
          className={`category-box ${activeBox === 'it' ? 'active' : ''}`}
          onClick={() => handleBoxClick('it')}
        >
          <div className="category-header">
            <span className="category-icon">💻</span>
            <h3 className="category-title">آی‌تی و نرم‌افزار</h3>
            <span className="arrow-icon">▼</span>
          </div>
          <ul className="category-items">
            <li><a href="#excel">اکسل</a></li>
            <li><a href="#word">ورد</a></li>
            <li><a href="#powerpoint">پاورپوینت</a></li>
            <li><a href="#linux">لینوکس</a></li>
            <li><a href="#cisco">سیسکو</a></li>
          </ul>
        </div>

        <div 
          className={`category-box ${activeBox === 'languages' ? 'active' : ''}`}
          onClick={() => handleBoxClick('languages')}
        >
          <div className="category-header">
            <span className="category-icon">🌐</span>
            <h3 className="category-title">زبان خارجی</h3>
            <span className="arrow-icon">▼</span>
          </div>
          <ul className="category-items">
            <li><a href="#english">زبان انگلیسی</a></li>
            <li><a href="#german">زبان آلمانی</a></li>
            <li><a href="#turkish">زبان ترکی استانبولی</a></li>
            <li><a href="#ielts">آیلتس</a></li>
            <li><a href="#grammar">گرامر انگلیسی</a></li>
          </ul>
        </div>

        <div 
          className={`category-box ${activeBox === 'business' ? 'active' : ''}`}
          onClick={() => handleBoxClick('business')}
        >
          <div className="category-header">
            <span className="category-icon">💼</span>
            <h3 className="category-title">کسب و کار</h3>
            <span className="arrow-icon">▼</span>
          </div>
          <ul className="category-items">
            <li><a href="#seo">سئو</a></li>
            <li><a href="#marketing">دیجیتال مارکتینگ</a></li>
            <li><a href="#powerbi">Power BI</a></li>
            <li><a href="#product-management">مدیریت محصول</a></li>
            <li><a href="#management">مدیریت</a></li>
          </ul>
        </div>

        <div 
          className={`category-box ${activeBox === 'investment' ? 'active' : ''}`}
          onClick={() => handleBoxClick('investment')}
        >
          <div className="category-header">
            <span className="category-icon">📈</span>
            <h3 className="category-title">سرمایه‌گذاری</h3>
            <span className="arrow-icon">▼</span>
          </div>
          <ul className="category-items">
            <li><a href="#crypto">ارز دیجیتال</a></li>
            <li><a href="#technical">تحلیل تکنیکال</a></li>
            <li><a href="#bourse">بورس</a></li>
            <li><a href="#forex">فارکس</a></li>
            <li><a href="#accounting">حسابداری</a></li>
          </ul>
        </div>

        <div 
          className={`category-box ${activeBox === 'engineering' ? 'active' : ''}`}
          onClick={() => handleBoxClick('engineering')}
        >
          <div className="category-header">
            <span className="category-icon">📐</span>
            <h3 className="category-title">مهندسی</h3>
            <span className="arrow-icon">▼</span>
          </div>
          <ul className="category-items">
            <li><a href="#architecture">مهندسی معماری</a></li>
            <li><a href="#civil">مهندسی عمران</a></li>
            <li><a href="#mechanical">مهندسی مکانیک</a></li>
            <li><a href="#differential">معادلات دیفرانسیل</a></li>
            <li><a href="#math">ریاضی</a></li>
          </ul>
        </div>

        <div 
          className={`category-box ${activeBox === 'design' ? 'active' : ''}`}
          onClick={() => handleBoxClick('design')}
        >
          <div className="category-header">
            <span className="category-icon">🎨</span>
            <h3 className="category-title">طراحی و گرافیک</h3>
            <span className="arrow-icon">▼</span>
          </div>
          <ul className="category-items">
            <li><a href="#photoshop">فتوشاپ</a></li>
            <li><a href="#drawing">طراحی با مداد</a></li>
            <li><a href="#illustrator">ایلوستریتور</a></li>
            <li><a href="#sketchup">اسکچاپ</a></li>
            <li><a href="#autocad">اتوکد</a></li>
          </ul>
        </div>

        <div 
          className={`category-box ${activeBox === 'lifestyle' ? 'active' : ''}`}
          onClick={() => handleBoxClick('lifestyle')}
        >
          <div className="category-header">
            <span className="category-icon">🧩</span>
            <h3 className="category-title">مهارت‌های زندگی</h3>
            <span className="arrow-icon">▼</span>
          </div>
          <ul className="category-items">
            <li><a href="#chess">شطرنج</a></li>
            <li><a href="#nastaliq">نستعلیق</a></li>
            <li><a href="#speech">فن بیان</a></li>
            <li><a href="#resume">رزومه‌نویسی</a></li>
            <li><a href="#car-electricity">برق خودرو</a></li>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default CategoryMenu;