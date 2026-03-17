import { useState } from "react";
import { Search, Plus, Filter, Clock, CheckCircle2, Circle, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { projects } from "@/lib/data";

const statusConfig = {
  "in-progress": {
    label: "In Progress",
    icon: Circle,
    variant: "info" as const,
    color: "text-blue-500",
  },
  review: {
    label: "In Review",
    icon: AlertCircle,
    variant: "warning" as const,
    color: "text-amber-500",
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    variant: "success" as const,
    color: "text-emerald-500",
  },
  planning: {
    label: "Planning",
    icon: Clock,
    variant: "secondary" as const,
    color: "text-muted-foreground",
  },
};

const priorityConfig = {
  critical: { label: "Critical", color: "bg-rose-500/15 text-rose-500" },
  high: { label: "High", color: "bg-orange-500/15 text-orange-500" },
  medium: { label: "Medium", color: "bg-amber-500/15 text-amber-500" },
  low: { label: "Low", color: "bg-emerald-500/15 text-emerald-500" },
};

const avatarColors = [
  "bg-violet-500/20 text-violet-500",
  "bg-blue-500/20 text-blue-500",
  "bg-emerald-500/20 text-emerald-500",
  "bg-amber-500/20 text-amber-500",
  "bg-rose-500/20 text-rose-500",
];

export default function Projects() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = projects.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || p.status === filter;
    return matchesSearch && matchesFilter;
  });

  const counts = {
    all: projects.length,
    "in-progress": projects.filter((p) => p.status === "in-progress").length,
    review: projects.filter((p) => p.status === "review").length,
    completed: projects.filter((p) => p.status === "completed").length,
    planning: projects.filter((p) => p.status === "planning").length,
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Filter className="h-3.5 w-3.5" />
            Filter
          </Button>
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </div>
      </div>

      {/* Status tabs */}
      <Tabs value={filter} onValueChange={setFilter}>
        <TabsList className="h-9 bg-muted/50">
          {(["all", "in-progress", "review", "planning", "completed"] as const).map(
            (s) => (
              <TabsTrigger
                key={s}
                value={s}
                className="gap-1.5 text-xs capitalize"
              >
                {s === "all" ? "All" : statusConfig[s].label}
                <Badge
                  variant="secondary"
                  className="h-4 min-w-4 px-1 text-[10px]"
                >
                  {counts[s]}
                </Badge>
              </TabsTrigger>
            )
          )}
        </TabsList>
      </Tabs>

      {/* Project grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16 text-center">
          <p className="text-sm font-medium text-muted-foreground">
            No projects found
          </p>
          <p className="mt-1 text-xs text-muted-foreground/60">
            Try adjusting your search or filter
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => {
            const status = statusConfig[project.status as keyof typeof statusConfig];
            const priority = priorityConfig[project.priority as keyof typeof priorityConfig];
            const StatusIcon = status.icon;

            return (
              <Card
                key={project.id}
                className="stat-card-hover cursor-pointer group"
              >
                <CardContent className="p-5">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono text-muted-foreground">
                          {project.id}
                        </span>
                        <span
                          className={cn(
                            "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold",
                            priority.color
                          )}
                        >
                          {priority.label}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-sm font-semibold leading-tight group-hover:text-primary transition-colors">
                        {project.name}
                      </h3>
                    </div>
                    <Badge variant={status.variant} className="shrink-0 text-[10px] gap-1">
                      <StatusIcon className="h-3 w-3" />
                      {status.label}
                    </Badge>
                  </div>

                  {/* Description */}
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  {/* Progress */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-semibold">
                        {project.tasks.completed}/{project.tasks.total} tasks
                      </span>
                    </div>
                    <Progress
                      value={project.progress}
                      className={cn(
                        "h-1.5",
                        project.progress === 100 && "[&>div]:bg-emerald-500"
                      )}
                    />
                    <span className="mt-1 block text-right text-[11px] font-medium text-muted-foreground">
                      {project.progress}%
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="mt-4 flex items-center justify-between">
                    {/* Team avatars */}
                    <div className="flex -space-x-2">
                      {project.team.slice(0, 4).map((member, i) => (
                        <Avatar
                          key={member}
                          className="h-6 w-6 ring-2 ring-card"
                        >
                          <AvatarFallback
                            className={cn("text-[9px] font-bold", avatarColors[i % avatarColors.length])}
                          >
                            {member[0]}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                      {project.team.length > 4 && (
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted ring-2 ring-card text-[9px] font-bold text-muted-foreground">
                          +{project.team.length - 4}
                        </div>
                      )}
                    </div>

                    {/* Due date */}
                    <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{project.dueDate}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
