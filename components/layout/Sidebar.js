"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen, Sparkles, LayoutDashboard, Settings, GraduationCap,
  ChevronRight, X, PanelLeftClose, PanelLeftOpen, ClipboardList,
  FileEdit, User, PlusCircle,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const STUDENT_NAV = [
  {
    section: "DASHBOARDS",
    items: [{ icon: <LayoutDashboard size={18} />, label: "Dashboards", badge: "5", path: "/dashboard" }],
  },
  {
    section: "PAGES",
    items: [
      {
        icon: <GraduationCap size={18} />,
        label: "Academy",
        defaultOpen: true,
        path: "#",
        children: [
          { label: "My Courses", path: "/courses/my-courses" },
          // { label: "Create Course", path: "/courses/create" },
        ],
      },
      { icon: <BookOpen size={18} />, label: "Courses", path: "/courses" },
    ],
  },
  {
    section: "SETTINGS",
    items: [{ icon: <Settings size={18} />, label: "Settings", path: "/settings" }],
  },
];

const TEACHER_NAV = [
  {
    section: "TEACHER",
    items: [{ icon: <LayoutDashboard size={18} />, label: "Dashboard", path: "/teacher/dashboard" }],
  },
  {
    section: "COURSES",
    items: [
      {
        icon: <GraduationCap size={18} />,
        label: "My Courses",
        defaultOpen: true,
        path: "#",
        children: [
          { label: "All Courses", path: "/teacher/courses" },
          { label: "Create Course", path: "/courses/create" },
        ],
      },
    ],
  },
  {
    section: "CONTENT",
    items: [
      {
        icon: <ClipboardList size={18} />,
        label: "Quizzes",
        defaultOpen: false,
        path: "#",
        children: [
          { label: "All Quizzes", path: "/teacher/quizzes" },
          { label: "Create Quiz", path: "/teacher/quizzes/create" },
        ],
      },
      {
        icon: <FileEdit size={18} />,
        label: "Assignments",
        defaultOpen: false,
        path: "#",
        children: [
          { label: "All Assignments", path: "/teacher/assignments" },
          { label: "Create Assignment", path: "/teacher/assignments/create" },
        ],
      },
    ],
  },
  {
    section: "ACCOUNT",
    items: [
      { icon: <Settings size={18} />, label: "Settings", path: "/teacher/settings" },
    ],
  },
];

function NavItem({ item, depth = 0, collapsed }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(item.defaultOpen || false);
  const hasChildren = item.children && item.children.length > 0;
  const isActive =
    item.path === pathname ||
    (hasChildren && item.children.some((child) => child.path === pathname));

  if (depth === 0) {
    return (
      <div>
        <Link
          href={item.path || "#"}
          onClick={(e) => {
            if (hasChildren) { e.preventDefault(); if (!collapsed) setOpen((v) => !v); }
          }}
          title={collapsed ? item.label : undefined}
          className={`w-full flex items-center gap-3 rounded-xl text-sm font-medium transition-all duration-200 group relative
            ${collapsed ? "justify-center px-0 py-2.5" : "px-3 py-2.5"}
            ${isActive
              ? "bg-[#1A73E8]/10 text-[#1A73E8] font-semibold"
              : "text-[#4B5563] hover:bg-[#F4F7FB] hover:text-[#121212]"
            }`}
        >
          {isActive && !collapsed && (
            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#1A73E8] rounded-r-full" />
          )}
          <span className={`flex-shrink-0 transition-colors duration-200 ${isActive ? "text-[#1A73E8]" : "text-[#9CA3AF] group-hover:text-[#1A73E8]"}`}>
            {item.icon}
          </span>
          {!collapsed && (
            <>
              <span className="flex-1 text-left truncate">{item.label}</span>
              {item.badge && (
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {item.badge}
                </span>
              )}
              {hasChildren && (
                <ChevronRight size={14} className={`flex-shrink-0 text-[#9CA3AF] transition-transform duration-200 ${open ? "rotate-90" : ""}`} />
              )}
            </>
          )}
          {collapsed && item.badge && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
          )}
        </Link>

        {hasChildren && !collapsed && (
          <div className={`overflow-hidden transition-all duration-300 ease-in-out ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
            <div className="ml-4 mt-0.5 mb-1 border-l-2 border-[#E2E8F0] pl-3 space-y-0.5">
              {item.children.map((child) => (
                <NavItem key={child.label} item={child} depth={1} collapsed={false} />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  const isChildActive = item.path === pathname;
  return (
    <Link
      href={item.path || "#"}
      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-150 group relative
        ${isChildActive ? "bg-[#1A73E8]/10 text-[#1A73E8] font-semibold" : "text-[#6B7280] hover:text-[#121212] hover:bg-[#F4F7FB]"}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors duration-150 ${isChildActive ? "bg-[#1A73E8]" : "bg-[#D1D5DB] group-hover:bg-[#1A73E8]"}`} />
      {item.label}
    </Link>
  );
}

export default function Sidebar({ mobileOpen, onClose }) {
  const [collapsed, setCollapsed] = useState(false);
  const { isTeacher } = useAuth();
  const NAV = isTeacher ? TEACHER_NAV : STUDENT_NAV;

  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 lg:hidden backdrop-blur-sm" onClick={onClose} />
      )}
      <aside
        className={`
          fixed top-0 left-0 h-screen bg-white z-50 flex flex-col
          transition-all duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:z-auto
          shadow-[4px_0_24px_rgba(0,0,0,0.06)] lg:shadow-none
          ${collapsed ? "w-[68px]" : "w-64"}
        `}
      >
        <div className={`flex items-center h-[64px] border-b border-[#E2E8F0] flex-shrink-0 px-4 ${collapsed ? "justify-center" : "justify-between"}`}>
          {!collapsed && (
            <Link href={isTeacher ? "/teacher/dashboard" : "/dashboard"} className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#1A73E8] flex items-center justify-center shadow-md shadow-[#1A73E8]/30 flex-shrink-0">
                <Sparkles size={15} className="text-white" />
              </div>
              <span className="text-[#121212] font-extrabold text-lg tracking-tight">
                skill<span className="text-[#1A73E8]">ify</span>
              </span>
            </Link>
          )}
          {collapsed && (
            <Link href={isTeacher ? "/teacher/dashboard" : "/dashboard"}>
              <div className="w-8 h-8 rounded-lg bg-[#1A73E8] flex items-center justify-center shadow-md shadow-[#1A73E8]/30">
                <Sparkles size={15} className="text-white" />
              </div>
            </Link>
          )}
          {!collapsed && (
            <button onClick={() => setCollapsed(true)} className="hidden lg:flex p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#1A73E8] hover:bg-[#F4F7FB] transition-colors" title="Collapse sidebar">
              <PanelLeftClose size={17} />
            </button>
          )}
          <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#121212] hover:bg-[#F4F7FB] transition-colors">
            <X size={18} />
          </button>
        </div>

        {collapsed && (
          <div className="hidden lg:flex justify-center pt-3 pb-1">
            <button onClick={() => setCollapsed(false)} className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#1A73E8] hover:bg-[#F4F7FB] transition-colors" title="Expand sidebar">
              <PanelLeftOpen size={17} />
            </button>
          </div>
        )}

        <nav className="flex-1 overflow-y-auto py-4 space-y-5 scrollbar-thin overflow-x-hidden"
          style={{ padding: collapsed ? "16px 10px" : "16px 12px" }}
        >
          {NAV.map((group) => (
            <div key={group.section}>
              {!collapsed && (
                <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-[0.12em] px-3 mb-2">
                  {group.section}
                </p>
              )}
              {collapsed && <div className="w-6 h-px bg-[#E2E8F0] mx-auto mb-3" />}
              <div className="space-y-0.5">
                {group.items.map((item) => (
                  <NavItem key={item.label} item={item} collapsed={collapsed} />
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
