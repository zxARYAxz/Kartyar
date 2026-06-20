import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import LandingPage from './components/LandingPage';
import RegisterPage from './components/RegisterPage';
import MainMenu from './components/MainMenu';
import SearchPage from './components/SearchPage';
import ChatPage from './components/ChatPage';
import FriendsListPage from './components/FriendsListPage';
import CommunityPage from './components/CommunityPage';
import CommunityProfilePage from './components/CommunityProfilePage';
import UserProfilePage from './components/UserProfilePage';
import SettingsPage from './components/SettingsPage';
import { ThemeProvider } from './contexts/ThemeContext';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState({
    id: 'user123',
    name: 'Alex Johnson',
    points: 1250,
    avatar: '👤'
  });

  const [kartyar, setKartyar] = useState<any>(null);

  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/register" element={<RegisterPage setIsLoggedIn={setIsLoggedIn} />} />
          <Route 
            path="/main" 
            element={
              isLoggedIn ? (
                <MainMenu 
                  currentUser={currentUser} 
                  kartyar={kartyar}
                  setKartyar={setKartyar}
                />
              ) : (
                <Navigate to="/" />
              )
            } 
          />
          <Route 
            path="/search" 
            element={
              isLoggedIn ? (
                <SearchPage 
                  currentUser={currentUser}
                  setKartyar={setKartyar}
                />
              ) : (
                <Navigate to="/" />
              )
            } 
          />
          <Route 
            path="/chat" 
            element={
              isLoggedIn ? (
                <ChatPage 
                  currentUser={currentUser}
                  kartyar={kartyar}
                />
              ) : (
                <Navigate to="/" />
              )
            } 
          />
          <Route 
            path="/friends" 
            element={
              isLoggedIn ? (
                <FriendsListPage currentUser={currentUser} />
              ) : (
                <Navigate to="/" />
              )
            } 
          />
          <Route 
            path="/community" 
            element={
              isLoggedIn ? (
                <CommunityPage currentUser={currentUser} />
              ) : (
                <Navigate to="/" />
              )
            } 
          />
          <Route 
            path="/community/:id" 
            element={
              isLoggedIn ? (
                <CommunityProfilePage currentUser={currentUser} />
              ) : (
                <Navigate to="/" />
              )
            } 
          />
          <Route 
            path="/profile/:id" 
            element={
              isLoggedIn ? (
                <UserProfilePage currentUser={currentUser} />
              ) : (
                <Navigate to="/" />
              )
            } 
          />
          <Route 
            path="/settings" 
            element={
              isLoggedIn ? (
                <SettingsPage currentUser={currentUser} />
              ) : (
                <Navigate to="/" />
              )
            } 
          />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}