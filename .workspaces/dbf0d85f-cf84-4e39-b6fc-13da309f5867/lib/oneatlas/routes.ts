export type ShellNavItem = { label: string; href: string; icon: string };

export function getShellConfig(): { appName: string; sidebarNav: ShellNavItem[] } {
  return {
    appName: "Create A Health Crm App",
    sidebarNav: [
  {
    "label": "Dashboard",
    "href": "/",
    "icon": "Layout"
  },
  {
    "label": "Workflows",
    "href": "/workflows",
    "icon": "CheckSquare"
  },
  {
    "label": "Entitys",
    "href": "/entitys",
    "icon": "Circle"
  }
]
  };
}
