import React from "react";
import FuturisticNav from "./ui/futuristic-nav";
import {
  Home,
  Search,
  MessageSquare,
  Activity,
  User,
  Calendar,
  Users,
  FileText,
  Heart,
  BookOpen,
} from "lucide-react";

type MobileLayoutProps = {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
  userType: "patient" | "doctor";
};

export function MobileLayout({ children, currentPage, onNavigate, userType }: MobileLayoutProps) {
  const isProfilePage = currentPage === "doctor-profile";

  const patientNavItems = [
    {
      id: 0,
      icon: <Home size={24} />,
      label: "Home",
      page: "patient-dashboard",
    },
    {
      id: 1,
      icon: <Search size={24} />,
      label: "Médicos",
      page: "doctors",
    },
    {
      id: 2,
      icon: <MessageSquare size={24} />,
      label: "Chat IA",
      page: "chat",
    },
    {
      id: 3,
      icon: <Activity size={24} />,
      label: "Triagem",
      page: "triagem",
    },
    {
      id: 4,
      icon: <BookOpen size={24} />,
      label: "Saúde",
      page: "health",
    },
    {
      id: 5,
      icon: <User size={24} />,
      label: "Perfil",
      page: "profile",
    },
  ];

  const doctorNavItems = [
    {
      id: 0,
      icon: <Home size={24} />,
      label: "Dashboard",
      page: "doctor-dashboard",
    },
    {
      id: 1,
      icon: <Calendar size={24} />,
      label: "Agenda",
      page: "doctor-dashboard",
    },
    {
      id: 2,
      icon: <Users size={24} />,
      label: "Pacientes",
      page: "doctor-dashboard",
    },
    {
      id: 3,
      icon: <Activity size={24} />,
      label: "Analytics",
      page: "doctor-dashboard",
    },
    {
      id: 4,
      icon: <MessageSquare size={24} />,
      label: "Chat",
      page: "chat",
    },
    {
      id: 5,
      icon: <User size={24} />,
      label: "Perfil",
      page: "profile",
    },
  ];

  const navItems = userType === "patient" ? patientNavItems : doctorNavItems;

  let activeIndex = navItems.findIndex((item) => item.page === currentPage);
  
  if (isProfilePage) {
    activeIndex = navItems.findIndex((item) => item.page === "doctors");
  }

  const navItemsWithHandlers = navItems.map((item) => ({
    ...item,
    onClick: () => onNavigate(item.page),
  }));

  return (
    <>
      {children}
      <FuturisticNav items={navItemsWithHandlers} activeIndex={activeIndex >= 0 ? activeIndex : 0} />
    </>
  );
}
