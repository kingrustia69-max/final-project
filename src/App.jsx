import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Attendance from "./pages/Attendance";
import Course from "./pages/Course";
import Department from "./pages/Department";
import Enrol from "./pages/Enrol";
import Student from "./pages/Student";
import Teacher from "./pages/Teacher";


function App() {
  return (
    <div className="App-content">
      <Router>
        <Navigation />
        <Routes>
          <Route path="/" element={<ExampleCarouselImage />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/course" element={<Course />} />
          <Route path="/department" element={<Department />} />
          <Route path="/enrol" element={<Enrol />} />
          <Route path="/student" element={<Student />} />
          <Route path="/teacher" element={<Teacher />} />
          <Route path="*" element={<h2>404 - Page Not Found</h2>} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
