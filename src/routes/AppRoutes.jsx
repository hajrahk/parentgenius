import { Routes, Route } from 'react-router-dom';
import LandingPage from '../pages/LandingPage/LandingPage';
import Login from '../pages/Login/Login';
import OnboardingFlow from '../pages/OnboardingFlow/OnboardingFlow';
import ParentTraining from '../pages/ParentTraining/ParentTraining';
import Courses from '../pages/Courses/Courses';
import CourseDetails from '../pages/CourseDetails/CourseDetails';
import TopicResults from '../pages/TopicResults/TopicResults';
import Resources from '../pages/Resources/Resources';
import Therapy from '../pages/Therapy/Therapy';
import Community from '../pages/Community/Community';
import Challenges from '../pages/Challenges/Challenges';
import ChallengeDetail from '../pages/ChallengeDetail/ChallengeDetail';
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/topic-results" element={<TopicResults />} />
      <Route path="/onboarding" element={<OnboardingFlow />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/course-details" element={<CourseDetails />} />
      <Route path="/parent-training" element={<ParentTraining />} />
      <Route path="/resources" element={<Resources />} />
      <Route path="/therapy" element={<Therapy />} />
      <Route path="/community" element={<Community />} />
      <Route path="/challenges" element={<Challenges />} />
<Route path="/challenge-detail" element={<ChallengeDetail />} />
    </Routes>
  );
}

export default AppRoutes;