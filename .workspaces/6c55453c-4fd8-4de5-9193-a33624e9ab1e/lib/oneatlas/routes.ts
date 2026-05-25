export type ShellNavItem = { label: string; href: string; icon: string };

export function getShellConfig(): { appName: string; sidebarNav: ShellNavItem[] } {
  return {
    appName: "Generated App",
    sidebarNav: [
      { label: "Dashboard", href: "/", icon: "Layout" }
    ]
  };
}
