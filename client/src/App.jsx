import { Routes,Route } from "react-router-dom";
import Home from "./pages/home";
import Courses from "./pages/courses";
import OfflineCourses from "./pages/offlineCourses";
import OnlineCourses from "./pages/onlineCourses";
import Accreditation from "./pages/accreditation";       
import Contact from "./pages/contact";
import About from "./pages/about";
import Login from "./pages/login";
import Navbar from "./component/Navbar";
import CourseDetail from "./pages/courseDetail"; 
import Join from "./pages/join"; 
import Footer from "./component/footer";
import Register from "./pages/Register";
function App() {      
  return ( 
    <div>   
  <Navbar />
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/courses" element={<Courses />} />
    <Route path="/courses/offline" element={<OfflineCourses />} />
    <Route path="/courses/online" element={<OnlineCourses />} />
    <Route path="/course/:id" element={<CourseDetail />} />
    <Route path="/accreditation" element={<Accreditation />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/about" element={<About />} />
    <Route path="/login" element={<Login />} />
    <Route path="/courses/:id" element={<CourseDetail />} />
    <Route path="/join/:id" element={<Join />} /> 
    <Route path="/footer" element={<Footer />} />
    <Route path="/register" element={<Register />} />
  </Routes>
  <Footer />
   </div>     
  );
} 

export default App   