import './Navbar.css'

const categories = [
  'هوش مصنوعی',
  'برنامه‌نویسی',
  'آی‌تی و نرم‌افزار',
  'زبان‌های خارجی',
  'مدیریت و کسب و کار',
  'مالی و سرمایه‌گذاری',
  'مهارت‌های زندگی',
  'دانشگاهی: فنی و مهندسی',
  'دانشگاهی: علوم‌پایه، انسانی، پزشکی',
  'هنر',
]

const Navbar = () => {
  return (
    <div className="navbar-wrapper">

      <nav className="Nav_bar">

        <div className="nav-right">
          <div className="logo">
            <svg width="40" height="40" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
           <defs>
           <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4F46E5" />
               <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
           </defs>
              <circle cx="100" cy="100" r="85" fill="url(#grad)" />
            <path
                d="M60 60 C60 50, 70 45, 85 45 L100 45 L100 135 L85 135 C70 135, 60 130, 60 120 Z"
                fill="white"
              />
              <path
                d="M140 60 C140 50, 130 45, 115 45 L100 45 L100 135 L115 135 C130 135, 140 130, 140 120 Z"
                fill="white"
              />
              <polygon points="92,80 92,110 118,95" fill="#4F46E5" />
            </svg>
          </div>

          <div className="category-header">
          <svg
              className="grid-icon"
              width="10"
              height="10"
              viewBox="0 0 100 100"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="15" cy="15" r="12" />
              <circle cx="50" cy="15" r="12" />
              <circle cx="85" cy="15" r="12" />
              <circle cx="15" cy="50" r="12" />
             <circle cx="50" cy="50" r="12" />
             <circle cx="85" cy="50" r="12" />
              <circle cx="15" cy="85" r="12" />
              <circle cx="50" cy="85" r="12" />
              <circle cx="85" cy="85" r="12" />
            </svg>
            <span className="text">دسته‌بندی دوره‌ها</span>
          </div>
        </div>


        <div className="search-box">
          <input type="text" placeholder="جستجو در مکتب‌خونه" />
          <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>


        <ul className="nav-links">
          <li><a href="#" className="plus-link">✦ اشتراک مکتب‌پلاس</a></li>
          <li><a href="#">سرویس سازمانی</a></li>
          <li><a href="#">تدریس کنید</a></li>
        </ul>

        <button className="auth-btn">ورود | ثبت‌نام</button>
      </nav>


      <ul className="category-strip">
        {categories.map((cat) => (
          <li key={cat}>
           <a href="#">{cat}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Navbar