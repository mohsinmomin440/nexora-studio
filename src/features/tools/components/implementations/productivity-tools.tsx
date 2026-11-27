"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, SkipForward, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import {
  ToolActionRow,
  ToolField,
  ToolInput,
  ToolModeTabs,
  ToolStatGrid,
  ToolTextarea,
} from "@/features/tools/components/tool-ui";
import {
  analyzeTextStats,
  convertTextCase,
  type CaseFormat,
} from "@/features/tools/lib/text-tools";

type PomodoroPhase = "focus" | "shortBreak" | "longBreak";

function playChime() {
  if (typeof window === "undefined") return;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.46);
  } catch {
    // Ignore audio context restrictions if blocked by browser autoplay policy
  }
}

export function PomodoroTimerTool() {
  const [durations, setDurations] = useState({
    focus: 25,
    shortBreak: 5,
    longBreak: 15,
  });
  const [phase, setPhase] = useState<PomodoroPhase>("focus");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const soundRef = useRef(soundEnabled);
  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  const totalPhaseSeconds = Math.max(60, durations[phase] * 60);

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;

        if (soundRef.current) playChime();
        setRunning(false);

        if (phase === "focus") {
          setCompletedSessions((count) => {
            const nextCount = count + 1;
            const nextPhase: PomodoroPhase =
              nextCount % 4 === 0 ? "longBreak" : "shortBreak";
            setPhase(nextPhase);
            setSecondsLeft(durations[nextPhase] * 60);
            return nextCount;
          });
        } else {
          setPhase("focus");
          setSecondsLeft(durations.focus * 60);
        }

        return 0;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [running, phase, durations]);

  const switchPhase = (nextPhase: PomodoroPhase) => {
    setRunning(false);
    setPhase(nextPhase);
    setSecondsLeft(durations[nextPhase] * 60);
  };

  const updateDuration = (target: PomodoroPhase, minutes: number) => {
    const safeMinutes = Math.min(120, Math.max(1, Math.round(minutes || 1)));
    setDurations((prev) => ({ ...prev, [target]: safeMinutes }));
    if (target === phase && !running) {
      setSecondsLeft(safeMinutes * 60);
    }
  };

  const minutesDisplay = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secondsDisplay = String(secondsLeft % 60).padStart(2, "0");
  const progressRatio = 1 - secondsLeft / totalPhaseSeconds;
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - Math.min(1, Math.max(0, progressRatio)));

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="flex flex-col items-center justify-center py-8 lg:col-span-7">
        <ToolModeTabs
          ariaLabel="Pomodoro session phase"
          value={phase}
          onChange={switchPhase}
          options={[
            { id: "focus", label: "Focus" },
            { id: "shortBreak", label: "Short Break" },
            { id: "longBreak", label: "Long Break" },
          ]}
        />

        <div className="relative my-8 flex h-56 w-56 items-center justify-center">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 200 200" aria-hidden="true">
            <circle
              cx="100"
              cy="100"
              r={radius}
              stroke="var(--nexora-border)"
              strokeWidth="10"
              fill="none"
            />
            <circle
              cx="100"
              cy="100"
              r={radius}
              stroke="url(#pomodoroGrad)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              fill="none"
              style={{ transition: "stroke-dashoffset 0.35s ease" }}
            />
            <defs>
              <linearGradient id="pomodoroGrad" x1="0" y1="0" x2="200" y2="200">
                <stop offset="0%" stopColor="var(--nexora-accent)" />
                <stop offset="100%" stopColor="var(--nexora-cyan)" />
              </linearGradient>
            </defs>
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs font-semibold tracking-widest text-[var(--nexora-cyan)] uppercase">
              {phase === "focus"
                ? "Deep Work"
                : phase === "shortBreak"
                  ? "Short Break"
                  : "Long Break"}
            </span>
            <span className="mt-1 font-display text-5xl font-bold tabular-nums text-[var(--nexora-text)]">
              {minutesDisplay}:{secondsDisplay}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="primary"
            size="lg"
            onClick={() => setRunning((prev) => !prev)}
          >
            {running ? (
              <>
                <Pause className="h-4 w-4" aria-hidden="true" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                Start Focus
              </>
            )}
          </Button>

          <Button
            variant="glass"
            size="md"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(durations[phase] * 60);
            }}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </Button>

          <Button
            variant="glass"
            size="md"
            onClick={() =>
              switchPhase(phase === "focus" ? "shortBreak" : "focus")
            }
            aria-label="Skip to next phase"
          >
            <SkipForward className="h-4 w-4" aria-hidden="true" />
            Skip
          </Button>

          <Button
            variant="glass"
            size="md"
            onClick={() => setSoundEnabled((s) => !s)}
            aria-label={soundEnabled ? "Mute timer chime" : "Enable timer chime"}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-[var(--nexora-cyan)]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
          </Button>
        </div>
      </GlassCard>

      <GlassCard variant="default" className="lg:col-span-5">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Session Settings
        </p>
        <div className="mt-4 flex flex-col gap-4">
          <ToolField id="pomo-focus" label="Focus Duration (minutes)">
            <ToolInput
              id="pomo-focus"
              type="number"
              min="1"
              max="120"
              value={durations.focus}
              onChange={(e) => updateDuration("focus", Number(e.target.value))}
            />
          </ToolField>

          <ToolField id="pomo-short" label="Short Break (minutes)">
            <ToolInput
              id="pomo-short"
              type="number"
              min="1"
              max="60"
              value={durations.shortBreak}
              onChange={(e) =>
                updateDuration("shortBreak", Number(e.target.value))
              }
            />
          </ToolField>

          <ToolField id="pomo-long" label="Long Break (minutes)">
            <ToolInput
              id="pomo-long"
              type="number"
              min="1"
              max="90"
              value={durations.longBreak}
              onChange={(e) =>
                updateDuration("longBreak", Number(e.target.value))
              }
            />
          </ToolField>

          <div className="glass-pill mt-2 rounded-xl p-4">
            <p className="text-xs text-[var(--nexora-muted)]">
              Completed Focus Sessions
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-[var(--nexora-text)]">
              {completedSessions}
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

export function WordCounterTool() {
  const [text, setText] = useState(
    "NEXORA brings precision digital tools, AI-powered workflows, and structured workspaces together in one calm glassmorphic ecosystem."
  );

  const stats = analyzeTextStats(text);
  const summary = `Words: ${stats.words} | Characters (with spaces): ${stats.charactersWithSpaces} | Characters (no spaces): ${stats.charactersWithoutSpaces} | Sentences: ${stats.sentences} | Reading Time: ${stats.readingTimeMinutes} min`;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-7">
        <div className="flex flex-col gap-4">
          <ToolField
            id="wc-input"
            label="Text Content"
            hint={`${stats.words} words`}
          >
            <ToolTextarea
              id="wc-input"
              rows={9}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste or type your article, notes, or draft..."
            />
          </ToolField>

          <ToolActionRow
            onReset={() => setText("")}
            copyText={summary}
            copyLabel="Copy Metrics"
          />
        </div>
      </GlassCard>

      <GlassCard variant="default" className="lg:col-span-5">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Live Metrics
        </p>
        <div className="mt-4 space-y-4">
          <ToolStatGrid
            items={[
              { label: "Words", value: String(stats.words), accent: "cyan" },
              { label: "Characters (Total)", value: String(stats.charactersWithSpaces), accent: "violet" },
              { label: "Characters (No Spaces)", value: String(stats.charactersWithoutSpaces) },
              { label: "Sentences", value: String(stats.sentences) },
              { label: "Paragraphs", value: String(stats.paragraphs) },
              { label: "Reading Time", value: `${stats.readingTimeMinutes} min` },
            ]}
          />

          {stats.topKeywords.length > 0 && (
            <div className="glass-pill rounded-xl p-4">
              <p className="text-xs font-semibold tracking-wider text-[var(--nexora-muted)] uppercase">
                Top Keywords
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {stats.topKeywords.map((kw) => (
                  <span
                    key={kw.word}
                    className="rounded-lg border border-[var(--nexora-border)] px-2.5 py-1 text-xs text-[var(--nexora-text)]"
                  >
                    {kw.word} · {kw.count}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  );
}

const CASE_FORMATS: Array<{ id: CaseFormat; label: string }> = [
  { id: "upper", label: "UPPERCASE" },
  { id: "lower", label: "lowercase" },
  { id: "title", label: "Title Case" },
  { id: "sentence", label: "Sentence case" },
  { id: "camel", label: "camelCase" },
  { id: "pascal", label: "PascalCase" },
  { id: "snake", label: "snake_case" },
  { id: "kebab", label: "kebab-case" },
];

export function CaseConverterTool() {
  const [input, setInput] = useState("Beyond ideas beyond limits digital ecosystem");
  const [format, setFormat] = useState<CaseFormat>("title");

  const output = convertTextCase(input, format);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-6">
        <div className="flex flex-col gap-4">
          <ToolField id="case-input" label="Source Text">
            <ToolTextarea
              id="case-input"
              rows={6}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter text to format..."
            />
          </ToolField>

          <div>
            <p className="mb-2 text-xs font-semibold tracking-wide text-[var(--nexora-text)] uppercase">
              Target Format
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {CASE_FORMATS.map((item) => {
                const selected = item.id === format;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFormat(item.id)}
                    className={`glass-pill rounded-xl px-2.5 py-2 text-xs font-medium cursor-pointer transition-all ${
                      selected
                        ? "border-[var(--nexora-cyan)] text-[var(--nexora-cyan)]"
                        : "text-[var(--nexora-muted)] hover:text-[var(--nexora-text)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <ToolActionRow
            onReset={() => {
              setInput("");
              setFormat("title");
            }}
            copyText={output}
            copyLabel="Copy Converted Text"
          />
        </div>
      </GlassCard>

      <GlassCard variant="default" className="lg:col-span-6">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Converted Output
        </p>
        <div className="mt-4">
          <ToolTextarea
            id="case-output"
            aria-label="Converted text output"
            rows={9}
            readOnly
            value={output}
          />
        </div>
      </GlassCard>
    </div>
  );
}
