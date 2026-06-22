import './App.css'

import Navbar from './components/home/Navbar'
import Slider from './components/home/Slider'
import AudienceCategories from './components/home/AudienceCategories'
import PopularCourses from './components/home/PopularCourses'
import FeaturesList from './components/home/FeaturesList'
import Offerofthweek from "./components/home/Offerofthweek";
import Learningpaths from "./components/home/Learningpaths";
import Institutions from "./components/home/Institutions";
import Ourcourses from "./components/home/Ourcourses";
import TestimonialSlider from "./components/home/TestimonialSlider";
import Aboutme from "./components/home/Aboutme";
import CategoryMenu from "./components/home/CategoryMenu";



function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Slider />
      <AudienceCategories />
      <PopularCourses />
      <FeaturesList />
      <Offerofthweek />
      <Learningpaths />
      <Institutions />
      <Ourcourses />
      <TestimonialSlider />
      <Aboutme />
      <CategoryMenu />
    </div>
  )
}

export default App
