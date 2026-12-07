"use client";

import type { ComponentProps } from "react";
import * as Primitive from "@radix-ui/react-tabs";

// shadcn/ui tabs, styled with Brand2Flow's product-tour tokens.
export function Tabs({ className = "", ...props }: ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root data-slot="tabs" className={`flex flex-col ${className}`} {...props} />;
}

export function TabsList({ className = "", ...props }: ComponentProps<typeof Primitive.List>) {
  return <Primitive.List data-slot="tabs-list" className={`inline-flex items-center ${className}`} {...props} />;
}

export function TabsTrigger(props: ComponentProps<typeof Primitive.Trigger>) {
  return <Primitive.Trigger data-slot="tabs-trigger" className="relative inline-flex flex-1 items-center justify-center rounded-md transition-colors disabled:pointer-events-none disabled:opacity-50" {...props} />;
}

export function TabsContent(props: ComponentProps<typeof Primitive.Content>) {
  return <Primitive.Content data-slot="tabs-content" className="flex-1" {...props} />;
}
