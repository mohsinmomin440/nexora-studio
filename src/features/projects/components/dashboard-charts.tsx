"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { GlassCard } from "@/components/ui/glass-card";
import { useMounted } from "@/hooks/use-mounted";
import type { ProjectRow, TaskRow } from "@/types/database";

const COLORS = ["#7565DB", "#22C5E8", "#3B82F6", "#10B981"];

export function DashboardActivityCharts({
  projects,
  tasks,
}: {
  projects: ProjectRow[];
  tasks: TaskRow[];
}) {
  const mounted = useMounted();

  const projectData = [
    { name: "Idea", count: projects.filter((p) => p.status === "idea").length },
    { name: "Active", count: projects.filter((p) => p.status === "active").length },
    { name: "Paused", count: projects.filter((p) => p.status === "paused").length },
    { name: "Done", count: projects.filter((p) => p.status === "completed").length },
  ];

  const taskData = [
    { name: "Open", count: tasks.filter((t) => !t.is_completed).length },
    { name: "Completed", count: tasks.filter((t) => t.is_completed).length },
    {
      name: "High Priority",
      count: tasks.filter((t) => !t.is_completed && t.priority === "high").length,
    },
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <GlassCard variant="strong">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Project Distribution
        </p>
        <h3 className="mt-1 font-display text-lg font-semibold text-[var(--nexora-text)]">
          Projects by Stage
        </h3>
        <div className="mt-4 h-56 w-full">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectData}>
                <CartesianGrid stroke="var(--nexora-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" stroke="var(--nexora-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis allowDecimals={false} stroke="var(--nexora-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: "rgba(117,101,219,0.08)" }}
                  contentStyle={{
                    background: "var(--nexora-bg-secondary)",
                    border: "1px solid var(--nexora-border)",
                    borderRadius: "12px",
                    color: "var(--nexora-text)",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {projectData.map((entry, idx) => (
                    <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="glass-pill h-full w-full rounded-xl" />
          )}
        </div>
      </GlassCard>

      <GlassCard variant="strong">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-accent)] uppercase">
          Task Velocity
        </p>
        <h3 className="mt-1 font-display text-lg font-semibold text-[var(--nexora-text)]">
          Task Completion Breakdown
        </h3>
        <div className="mt-4 h-56 w-full">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={taskData}>
                <CartesianGrid stroke="var(--nexora-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" stroke="var(--nexora-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis allowDecimals={false} stroke="var(--nexora-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: "rgba(34,197,232,0.08)" }}
                  contentStyle={{
                    background: "var(--nexora-bg-secondary)",
                    border: "1px solid var(--nexora-border)",
                    borderRadius: "12px",
                    color: "var(--nexora-text)",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {taskData.map((entry, idx) => (
                    <Cell key={entry.name} fill={COLORS[(idx + 1) % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="glass-pill h-full w-full rounded-xl" />
          )}
        </div>
      </GlassCard>
    </div>
  );
}
