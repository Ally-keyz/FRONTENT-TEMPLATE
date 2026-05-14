/**
 * layouts/TopNav.jsx  –  Horizontal top navigation layout.
 *
 *  ┌─────────────────────────────────────────────┐
 *  │  EPMS  Overview  Employees  Salary  │  Admin │
 *  ├─────────────────────────────────────────────┤
 *  │                                             │
 *  │              page content                   │
 *  │                                             │
 *  └─────────────────────────────────────────────┘
 *
 * Uses the sidebar theme tokens for the nav bar background,
 * so it looks consistent with the other layouts.
 */

import React, { useState }             from 'react';
import { NavLink, Outlet }             from 'react-router-dom';
import { LayoutDashboard, Users, DollarSign, Building2, FileText, LogOut, User, ChevronDown } from 'lucide-react';
import { useShell }                    from './useShell';

const NAV_ALL = [
  { label: 'Overview',    path: '/dashboard/overview',   Icon: LayoutDashboard },
  { label: 'Employees',   path: '/dashboard/employees',  Icon: Users           },
  { label: 'Salary',      path: '/dashboard/salary',     Icon: DollarSign      },
  { label: 'Departments', path: '/dashboard/profile',    Icon: Building2       },
  { label: 'Reports',     path: '/dashboard/reports',    Icon: FileText        },
];

export default function TopNav({ theme: t }) {
  const { user, handleLogout } = useShell();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen overflow-hidden">

      {/* Top nav bar */}
      <header className={`flex-shrink-0 flex items-center h-[52px] px-4 gap-1 border-b ${t.sidebar} ${t.sidebarDivider}`}>

        {/* Brand */}
        <div className="flex items-center gap-2 mr-4 pr-4 border-r border-current border-opacity-10" style={{ borderColor: 'inherit' }}>
          <span className={`text-[15px] font-bold tracking-tight ${t.brand}`}>EPMS</span>
        </div>

        {/* Nav links */}
        <nav className="flex items-center gap-0.5 flex-1">
          {NAV_ALL.map(({ label, path, Icon }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors ${
                  isActive ? t.navActive : t.navDefault
                }`
              }
            >
              <Icon className="w-3.5 h-3.5 flex-shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* User menu */}
        <div className="relative ml-auto">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors ${t.navDefault}`}
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${t.userAvatar}`}>
              <User className="w-3 h-3" />
            </div>
            <span>{user?.name ?? 'Admin'}</span>
            <ChevronDown className={`w-3 h-3 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
          </button>

          {menuOpen && (
            <>
              {/* Click-away backdrop */}
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />

              {/* Dropdown */}
              <div className="absolute right-0 top-full mt-1 z-20 bg-white border border-gray-200 rounded-xl shadow-lg py-1 min-w-[150px]">
                <div className="px-3 py-2 border-b border-gray-100">
                  <p className="text-[12px] font-semibold text-gray-700">{user?.name ?? 'Admin'}</p>
                  <p className="text-[11px] text-gray-400 truncate">{user?.email ?? ''}</p>
                </div>
                <button
                  onClick={() => { setMenuOpen(false); handleLogout(); }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-[12px] font-medium text-red-500 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Page content */}
      <main className={`flex-1 overflow-y-auto p-6 ${t.main}`}>
        <Outlet />
      </main>
    </div>
  );
}