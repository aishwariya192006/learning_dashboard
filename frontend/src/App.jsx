import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { SearchProvider } from './context/SearchContext';
import { Toaster } from 'react-hot-toast';

import ErrorBoundary from './components/ErrorBoundary.jsx';
import Login from './pages/Login';
import Signup from './pages/Signup';
import MainLayout from './components/Layout/MainLayout';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import LearningPaths from './pages/LearningPaths';
import CourseDetails from './pages/CourseDetails';
import Certificates from './pages/Certificates';
import SkillGap from './pages/SkillGap';
import Planner from './pages/Planner';
import Admin from './pages/Admin';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Community from './pages/Community';
import Support from './pages/Support';
import Settings from './pages/Settings';
import Welcome from './pages/Welcome';
import CoursePlayer from './pages/CoursePlayer';

function App() {
  return (
    <AuthProvider>
      <SearchProvider>
        <ThemeProvider>
          <ErrorBoundary>
            <Router>
              <Toaster position="top-right" toastOptions={{ className: 'dark:bg-slate-800 dark:text-white', duration: 4000 }} />
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/welcome" element={<Welcome />} />
                <Route path="/" element={<MainLayout />}> 
                  <Route index element={<Dashboard />} />
                  <Route path="paths" element={<LearningPaths />} />
                  <Route path="paths/:id" element={<CourseDetails />} />
                  <Route path="courses" element={<Courses />} />
                  <Route path="courses/:id" element={<CourseDetails />} />
                  <Route path="certificates" element={<Certificates />} />
                  <Route path="skill-gap" element={<SkillGap />} />
                  <Route path="planner" element={<Planner />} />
                  <Route path="admin" element={<Admin />} />
                  <Route path="notifications" element={<Notifications />} />
                  <Route path="profile" element={<Profile />} />
                  <Route path="community" element={<Community />} />
                  <Route path="support" element={<Support />} />
                  <Route path="settings" element={<Settings />} />
                </Route>
                <Route path="/learning/:id" element={<CoursePlayer />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Router>
          </ErrorBoundary>
        </ThemeProvider>
      </SearchProvider>
    </AuthProvider>
  );
}

export default App;
