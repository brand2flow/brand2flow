"use client";
import dynamic from "next/dynamic";
const Workspace = dynamic(() => import("../../src/main"), { ssr: false });
export default function WorkspacePage() {
  return <Workspace />;
}
