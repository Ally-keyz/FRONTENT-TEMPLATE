/**
 * Layout.jsx  –  Reads config, picks the right shell. Nothing else lives here.
 *
 * To add a new layout:
 *   1. Create  src/layouts/MyLayout.jsx  (copy SidebarLeft as a starting point)
 *   2. Import it here and add it to SHELLS
 *   3. Set  layout: 'my-layout'  in config.js
 */

import { config }       from './config';
import { themes }       from './themes';
import SidebarLeft      from './layouts/SidebarLeft';
import SidebarRight     from './layouts/SidebarRight';
import TopNav           from './layouts/TopNav';

const SHELLS = {
  'sidebar-left':  SidebarLeft,
  'sidebar-right': SidebarRight,
  'topnav':        TopNav,
};

export default function Layout() {
  const Shell = SHELLS[config.layout] ?? SidebarLeft;
  const theme = themes[config.theme]  ?? themes.forest;
  return <Shell theme={theme} />;
}