import { Routes, Route } from 'react-router-dom';
import LandingPage from '../pages/LandingPage/LandingPage';
import Login from '../pages/Login/Login';
import OnboardingFlow from '../pages/OnboardingFlow/OnboardingFlow';
import ParentTraining from '../pages/ParentTraining/ParentTraining';
import Courses from '../pages/Courses/Courses';
import CourseDetails from '../pages/CourseDetails/CourseDetails';
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/onboarding" element={<OnboardingFlow />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/course-details" element={<CourseDetails />} />
      <Route path="/parent-training" element={<ParentTraining />} />
    </Routes>
  );
}

export default AppRoutes;