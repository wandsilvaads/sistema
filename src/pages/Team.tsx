import { useState } from "react";
import { Search, Mail, MapPin, Calendar, Plus, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { teamMembers } from "@/lib/data";

const statusConfig = {
  online: { label: "Online", color: "bg-emerald-500" },
  away: { label: "Away", color: "bg-amber-500" },
  offline: { label: "Offline", color: "bg-muted-foreground/40" },
};

const departmentColors: Record<string, string> = {
  Engineering: "bg-blue-500/15 text-blue-500",
  Design: "bg-violet-500/15 text-violet-500",
  Product: "bg-amber-500/15 text-amber-500",
  Data: "bg-emerald-500/15 text-emerald-500",
};

const avatarColors = [
  "bg-violet-500/20 text-violet-500",
  "bg-blue-500/20 text-blue-500",
  "bg-emerald-500/20 text-emerald-500",
  "bg-amber-500/20 text-amber-500",
  "bg-rose-500/20 text-rose-500",
  "bg-cyan-500/20 text-cyan-500",
  "bg-pink-500/20 text-pink-500",
  "bg-indigo-500/20 text-indigo-500",
];

const departments = ["All", "Engineering", "Design", "Product", "Data"];

export default function Team() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");

  const filtered = teamMembers.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.role.toLowerCase().includes(search.toLowerCase());
    const matchesDept = department === "All" || m.department === department;
    return matchesSearch && matchesDept;
  });

  const stats = [
    { label: "Total Members", value: teamMembers.length },
    {
      label: "Online Now",
      value: teamMembers.filter((m) => m.status === "online").length,
    },
    { label: "Departments", value: 4 },
    {
      label: "Avg. Projects",
      value:
        Math.round(
          teamMembers.reduce((a, m) => a + m.projects, 0) / teamMembers.length
        ),
    },
  ];

  return (
    <div className="space-y-6 p-6">
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="stat-card-hover">
            <CardContent className="p-5">
              <p className="text-xs font-medium text-muted-foreground">
                {stat.label}
              </p>
              <p className="mt-2 text-3xl font-bold tracking-tight">
                {stat.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search members..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {departments.map((d) => (
            <button
              key={d}
              onClick={() => setDepartment(d)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-150",
                department === d
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              {d}
            </button>
          ))}
          <Button size="sm" className="gap-1.5 ml-2">
            <Plus className="h-4 w-4" />
            Invite
          </Button>
        </div>
      </div>

      {/* Team grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {filtered.map((member, i) => {
          const status = statusConfig[member.status as keyof typeof statusConfig];
          const deptColor = departmentColors[member.department] || "bg-muted text-muted-foreground";

          return (
            <Card
              key={member.id}
              className="stat-card-hover group cursor-pointer"
            >
              <CardContent className="p-5">
                {/* Avatar + Status */}
                <div className="flex items-start justify-between">
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback
                        className={cn(
                          "text-sm font-bold",
                          avatarColors[i % avatarColors.length]
                        )}
                      >
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span
                      className={cn(
                        "absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full ring-2 ring-card",
                        status.color
                      )}
                    />
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                </div>

                {/* Info */}
                <div className="mt-3">
                  <h3 className="font-semibold text-sm leading-tight">{member.name}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">{member.role}</p>
                </div>

                {/* Department badge */}
                <div className="mt-3 flex items-center gap-2 flex-wrap">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold",
                      deptColor
                    )}
                  >
                    {member.department}
                  </span>
                  <Badge variant="secondary" className="text-[10px] h-4 px-1.5">
                    {member.projects} projects
                  </Badge>
                </div>

                <Separator className="my-3" />

                {/* Details */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Mail className="h-3 w-3 shrink-0" />
                    <span className="truncate">{member.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span>{member.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3 shrink-0" />
                    <span>Joined {member.joined}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16 text-center">
          <p className="text-sm font-medium text-muted-foreground">
            No members found
          </p>
          <p className="mt-1 text-xs text-muted-foreground/60">
            Try adjusting your search or department filter
          </p>
        </div>
      )}
    </div>
  );
}
