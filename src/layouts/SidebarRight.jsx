/**
 * layouts/SidebarRight.jsx  –  Sidebar on the right side.
 *
 *  ┌────────────────────────┬──────┐
 *  │  topbar                │      │
 *  ├────────────────────────┤ nav  │
 *  │  page content          │      │
 *  └────────────────────────┴──────┘
 */

import React                           from 'react';
import { NavLink, Outlet }             from 'react-router-dom';
import { LayoutDashboard, Users, DollarSign, Building2, FileText, LogOut, ChevronLeft, User } from 'lucide-react';
import { useShell }                    from './useShell';

const NAV_MAIN = [
  { label: 'Overview',    path: '/dashboard/overview',   Icon: LayoutDashboard },
  { label: 'Employees',   path: '/dashboard/employees',  Icon: Users           },
  { label: 'Salary',      path: '/dashboard/salary',     Icon: DollarSign      },
];

const NAV_SYSTEM = [
  { label: 'Departments', path: '/dashboard/profile',    Icon: Building2 },
  { label: 'Reports',     path: '/dashboard/reports',    Icon: FileText  },
];

export default function SidebarRight({ theme: t }) {
  const { user, handleLogout } = useShell();

  return (
    <div className="flex h-screen overflow-hidden">

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className={`h-[50px] flex-shrink-0 flex items-center px-5 ${t.topbar}`}>
          <div className={`flex items-center gap-2 text-[12px] font-medium ${t.topbarText}`}>
            <div className={`w-2 h-2 rounded-full ${t.indicator}`} />
            {user?.name ?? 'Admin'}
          </div>
        </header>

        <main className={`flex-1 overflow-y-auto p-6 ${t.main}`}>
          <Outlet />
        </main>
      </div>

      {/* Sidebar */}
      <aside className={`w-[220px] flex-shrink-0 flex flex-col h-full border-l ${t.sidebarDivider} ${t.sidebar}`}>

        <div className={`px-5 py-5 border-b ${t.sidebarDivider}`}>
          <span className={`text-[16px] font-bold ${t.brand}`}>EPMS</span>
          <p className={`text-[10px] mt-0.5 font-medium uppercase tracking-wider ${t.brandLabel}`}>
            Management System
          </p>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <NavSection label="Main"   items={NAV_MAIN}   t={t} />
          <div className={`mt-4 pt-4 border-t ${t.sidebarDivider}`}>
            <NavSection label="System" items={NAV_SYSTEM} t={t} />
          </div>
        </nav>

        <div className={`border-t ${t.sidebarDivider} p-3`}>
          {user && (
            <div className="flex items-center gap-2 px-2 py-2 mb-1">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center ${t.userAvatar}`}>
                <User className="w-3.5 h-3.5" />
              </div>
              <span className={`text-[12px] font-semibold truncate ${t.brand}`}>
                {user.name ?? 'Admin'}
              </span>
            </div>
          )}
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] font-medium transition-colors group ${t.logout}`}
          >
            <ChevronLeft className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </aside>
    </div>
  );
}

function NavSection({ label, items, t }) {
  return (
    <>
      <p className={`text-[10px] font-bold uppercase tracking-widest px-2 mb-2 ${t.navLabel}`}>
        {label}
      </p>
      {items.map(({ label, path, Icon }) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) =>
            `flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium mb-0.5 transition-colors ${
              isActive ? t.navActive : t.navDefault
            }`
          }
        >
          <Icon className="w-4 h-4 flex-shrink-0" />
          {label}
        </NavLink>
      ))}
    </>
  );
}