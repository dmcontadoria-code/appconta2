import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { MobileLayout } from "./components/MobileLayout";
import { LandingPage } from "./components/pages/LandingPage";
import { LoginPage } from "./components/pages/LoginPage";
import { PatientDashboard } from "./components/pages/PatientDashboard";
import { DoctorDashboard } from "./components/pages/DoctorDashboard";
import { DoctorsPage } from "./components/pages/DoctorsPage";
import { ChatPage } from "./components/pages/ChatPage";
import { TriagemPage } from "./components/pages/TriagemPage";
import { ProfilePage } from "./components/pages/ProfilePage";
import { HealthPage } from "./components/pages/HealthPage";
import { SettingsPage } from "./components/pages/SettingsPage";
import { Toaster } from "./components/ui/sonner";

type Page =
  | "home"
  | "login"
  | "register"
  | "patient-dashboard"
  | "doctor-dashboard"
  | "doctors"
  | "chat"
  | "triagem"
  | "profile"
  | "health"
  | "settings";

type UserType = "patient" | "doctor" | null;

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [userType, setUserType] = useState<UserType>(null);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogin = (type: UserType) => {
    setUserType(type);
  };

  const handleLogout = () => {
    setUserType(null);
    setCurrentPage("home");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <LandingPage onNavigate={handleNavigate} />;
      case "login":
      case "register":
        return <LoginPage onNavigate={handleNavigate} onLogin={handleLogin} />;
      case "patient-dashboard":
        return <PatientDashboard onNavigate={handleNavigate} />;
      case "doctor-dashboard":
        return <DoctorDashboard onNavigate={handleNavigate} />;
      case "doctors":
        return <DoctorsPage onNavigate={handleNavigate} />;
      case "chat":
        return <ChatPage onNavigate={handleNavigate} />;
      case "triagem":
        return <TriagemPage onNavigate={handleNavigate} />;
      case "profile":
        return <ProfilePage onNavigate={handleNavigate} userType={userType || "patient"} />;
      case "health":
        return <HealthPage onNavigate={handleNavigate} />;
      case "settings":
        return <SettingsPage onNavigate={handleNavigate} />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  const isLoggedInPage =
    currentPage !== "home" &&
    currentPage !== "login" &&
    currentPage !== "register";

  const showDesktopNavbar = isLoggedInPage;

  const showMobileNav =
    userType !== null &&
    currentPage !== "login" &&
    currentPage !== "register";

  const renderContent = () => {
    const content = renderPage();
    
    if (showMobileNav && userType) {
      return (
        <MobileLayout
          currentPage={currentPage}
          onNavigate={handleNavigate}
          userType={userType}
        >
          {content}
        </MobileLayout>
      );
    }
    
    return content;
  };

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      {/* Desktop Navbar - sempre visível exceto em login/register */}
      <div className="hidden md:block">
        {showDesktopNavbar && (
          <Navbar
            currentPage={currentPage}
            onNavigate={handleNavigate}
            userType={userType}
            onLogout={handleLogout}
          />
        )}
      </div>
      
      {/* Mobile: apenas navbar na home/landing, depois só o menu inferior */}
      {currentPage === "home" && (
        <div className="md:hidden">
          <Navbar
            currentPage={currentPage}
            onNavigate={handleNavigate}
            userType={userType}
            onLogout={handleLogout}
          />
        </div>
      )}
      
      <main>{renderContent()}</main>
      <Toaster />
    </div>
  );
}
