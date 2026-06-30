"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Calendar,
  GraduationCap,
  Users,
  BookOpen,
  DoorOpen,
  Clock,
  GitBranch,
  BookCopy,
  School,
  LayoutDashboard,
  Ban,
  AlertTriangle,
  Pin,
  Building2,
  FileX,
  ListChecks,
  Table2,
  Grip,
  type LucideIcon,
} from "lucide-react";

type NavItem =
  | { href: string; label: string; icon: LucideIcon }
  | { type: "separator"; label: string };

const navItems: NavItem[] = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/academic-years", label: "Academic Years", icon: Calendar },
  { href: "/levels", label: "Levels", icon: GitBranch },
  { href: "/classes", label: "Classes", icon: School },
  { href: "/teachers", label: "Teachers", icon: Users },
  { href: "/subjects", label: "Subjects", icon: BookOpen },
  { href: "/rooms", label: "Rooms", icon: Building2 },
  { href: "/time-slots", label: "Time Slots", icon: Clock },
  { href: "/teacher-subjects", label: "Teacher Subjects", icon: BookCopy },
  { href: "/class-subjects", label: "Class Subjects", icon: GraduationCap },
  { type: "separator", label: "Timetable" },
  { href: "/lessons", label: "Lessons", icon: ListChecks },
  { href: "/timetables", label: "Timetables", icon: Table2 },
  { href: "/timetable-entries", label: "Entries", icon: Grip },
  { href: "/constraints", label: "Constraints", icon: AlertTriangle },
  { type: "separator", label: "Constraints" },
  { href: "/teacher-availability", label: "Teacher Availability", icon: Ban },
  { href: "/teacher-constraints", label: "Teacher Constraints", icon: AlertTriangle },
  { href: "/class-constraints", label: "Class Constraints", icon: FileX },
  { href: "/room-constraints", label: "Room Constraints", icon: Pin },
  { href: "/fixed-lessons", label: "Fixed Lessons", icon: BookOpen },
  { href: "/general-constraints", label: "General Constraints", icon: AlertTriangle },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-zinc-200 bg-white lg:flex lg:flex-col">
      <div className="flex h-14 items-center border-b border-zinc-100 px-6">
        <Link href="/" className="text-lg font-bold tracking-tight text-zinc-900">
          tawqit
        </Link>
      </div>
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            if ("type" in item && item.type === "separator") {
              return (
                <li key={item.label} className="pb-1 pt-4">
                  <span className="px-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    {item.label}
                  </span>
                </li>
              );
            }
            const navItem = item as { href: string; label: string; icon: LucideIcon };
            const isActive =
              navItem.href === "/"
                ? pathname === "/"
                : pathname.startsWith(navItem.href);
            return (
              <li key={navItem.href}>
                <Link
                  href={navItem.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-zinc-100 text-zinc-900"
                      : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
                  )}
                >
                  <navItem.icon className="h-4 w-4" />
                  {navItem.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
