"use client";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import {
  Aperture,
  ArrowUpRight,
  CalendarDays,
  Check,
  CircleCheck,
  GitBranch,
  Image as ImageIcon,
  Layers,
  Linkedin,
  Send,
  Sparkles,
  TrendingUp,
} from "lucide-react";

export const stages = [
  "Plan",
  "Create",
  "Publish",
  "Analyze",
  "Automate",
] as const;
export type Stage = (typeof stages)[number];
export function Chart() {
  return (
    <svg
      className="chart"
      viewBox="0 0 400 112"
      role="img"
      aria-label="Illustrative engagement trend rising over six weeks"
    >
      <path
        d="M0 22h400M0 55h400M0 88h400"
        stroke="#e4e5ef"
        fill="none"
        strokeDasharray="3 5"
      />
      <path
        d="M0 94C32 96 38 62 68 69S105 97 137 59 183 75 215 45 257 65 294 31 347 54 400 9V112H0Z"
        fill="#ede9fe"
      />
      <path
        className="chart-line"
        pathLength="1"
        d="M0 94C32 96 38 62 68 69S105 97 137 59 183 75 215 45 257 65 294 31 347 54 400 9"
        stroke="#7c3aed"
        strokeWidth="3"
        fill="none"
      />
    </svg>
  );
}
export function Calendar() {
  return (
    <div className="cal">
      <div className="cal-head">
        {["MON", "TUE", "WED", "THU", "FRI"].map((d) => (
          <b key={d}>{d}</b>
        ))}
      </div>
      <div className="cal-grid">
        {[
          "Brand story",
          "",
          "Launch reel",
          "",
          "Team update",
          "",
          "Moodboard",
          "",
          "Meet the team",
          "",
        ].map((s, i) => (
          <div key={i}>
            <small>{12 + i}</small>
            {s && <span className={"event c" + (i % 3)}>{s}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
export function Preview({ stage = "Plan" }: { stage?: Stage }) {
  const titles = {
    Plan: "Content calendar",
    Create: "Caption studio",
    Publish: "Publishing queue",
    Analyze: "Channel analytics",
    Automate: "Campaign workflow",
  };
  return (
    <div className="product">
      <div className="product-bar">
        <span>
          <Layers size={14} /> Studio North
        </span>
        <small>Demo data</small>
      </div>
      <div className="product-inner">
        <div className="product-title">
          <strong>{titles[stage]}</strong>
          <span className="status-dot">Preview</span>
        </div>
        {stage === "Plan" && (
          <>
            <div className="period">
              <CalendarDays size={14} /> May · Campaign week
            </div>
            <Calendar />
          </>
        )}
        {stage === "Create" && (
          <>
            <div className="prompt">
              <Sparkles /> Launch brief{" "}
              <p>Introduce our summer collection in a warm, editorial voice.</p>
            </div>
            <div className="draft">
              <small>CAPTION DRAFT</small>
              <p>
                Longer days. Lighter layers. Meet the pieces we made for summer.
              </p>
            </div>
          </>
        )}
        {stage === "Publish" && (
          <div className="queue">
            {["Launch reel", "Founder’s note", "Summer lookbook"].map(
              (s, i) => (
                <div key={s}>
                  <ImageIcon />
                  <span>
                    {s}
                    <small>{["Instagram", "LinkedIn", "Pinterest"][i]}</small>
                  </span>
                  <b>{["In review", "Scheduled", "Draft"][i]}</b>
                </div>
              ),
            )}
          </div>
        )}
        {stage === "Analyze" && (
          <>
            <div className="metrics">
              <span>
                Reach<strong>24.8k</strong>
              </span>
              <span>
                Interactions<strong>1,842</strong>
              </span>
              <TrendingUp />
            </div>
            <Chart />
          </>
        )}
        {stage === "Automate" && (
          <div className="nodes">
            {[
              [CircleCheck, "Post approved"],
              [GitBranch, "Check brand channel"],
              [Send, "Add to publishing queue"],
            ].map(([I, t]) => {
              const Icon = I as typeof Send;
              return (
                <div key={String(t)}>
                  <Icon size={17} />
                  {String(t)}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -10, y: px * 14 });
  }
  function resetTilt() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <div
      className="hero-visual"
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={
        {
          "--tilt-x": `${tilt.x}deg`,
          "--tilt-y": `${tilt.y}deg`,
        } as CSSProperties
      }
    >
      <div className="halo" />
      <div className="orbit o1" />
      <div className="orbit o2" />
      <div className="sat sat-a">
        <Aperture />
      </div>
      <div className="sat sat-b">
        <Linkedin />
      </div>
      <div className="hero-window">
        <Preview />
      </div>
      <div className="float-card">
        <i>
          <Sparkles size={18} />
        </i>
        <div>
          <b>AI content studio</b>
          <small>Campaign draft ready</small>
        </div>
        <Check size={15} />
      </div>
      <div className="float-graph">
        <small>
          Engagement <ArrowUpRight size={13} />
        </small>
        <Chart />
      </div>
    </div>
  );
}
