import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, GraduationCap, Users, BookOpen } from "lucide-react";
import Link from "next/link";

const quickLinks = [
  { href: "/academic-years", label: "Academic Years", icon: Calendar, description: "Manage school years" },
  { href: "/levels", label: "Levels", icon: GraduationCap, description: "1AM, 2AM, 3AM, 4AM" },
  { href: "/classes", label: "Classes", icon: Users, description: "Manage class groups" },
  { href: "/subjects", label: "Subjects", icon: BookOpen, description: "Manage subjects" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Welcome to Tawqit — your school timetable management system.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {quickLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            <Card className="transition-colors hover:border-zinc-300">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-100">
                  <link.icon className="h-5 w-5 text-zinc-700" />
                </div>
                <div>
                  <CardTitle className="text-sm font-medium">{link.label}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-zinc-500">{link.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
