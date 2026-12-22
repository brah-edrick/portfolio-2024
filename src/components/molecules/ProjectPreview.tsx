import React from "react";
import Image from "next/image";
import { McpIcon } from "../atoms/McpIcon";

interface ProjectPreviewProps {
  previewType?: "image" | "mcp" | "swiss";
  imageSrc?: string;
  imageAlt?: string;
}

export const ProjectPreview: React.FC<ProjectPreviewProps> = ({
  previewType = "image",
  imageSrc,
  imageAlt = "",
}) => {
  if (previewType === "mcp") {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-hairline bg-surface-subtle swiss-grid-bg p-5 sm:p-7 flex flex-col justify-between">
        <div className="flex items-center justify-between font-mono text-[0.6875rem] text-ink-muted">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-accent" />
            <span className="uppercase tracking-widest text-ink">
              MCP SERVER
            </span>
          </div>
          <span className="tracking-wider">STDIO / JSON-RPC</span>
        </div>

        <div className="my-auto py-3 grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-4 items-center">
          <div className="w-12 h-12 rounded-[4px] border border-hairline-strong bg-surface flex items-center justify-center text-accent shadow-sm">
            <McpIcon size="xl" />
          </div>
          <div className="rounded-[4px] border border-hairline bg-surface/95 px-4 py-3 font-mono text-xs">
            <div className="text-ink-muted mb-1.5">
              $ npx github:brah-edrick/brah-mcp
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[0.6875rem]">
              <span className="text-accent">→ tools</span>
              <span className="text-ink">profile</span>
              <span className="text-ink">career</span>
              <span className="text-ink">projects</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[0.625rem] uppercase tracking-widest text-ink-muted">
          <span>brah-edrick/brah-mcp</span>
          <span>Agent-Ready Portfolio</span>
        </div>
      </div>
    );
  }

  if (previewType === "swiss") {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-hairline bg-surface-subtle p-5 sm:p-7 flex flex-col justify-between">
        <div className="grid grid-cols-12 gap-3 h-full items-stretch">
          <div className="col-span-5 border border-hairline bg-surface rounded-[4px] p-4 flex flex-col justify-between">
            <span className="font-mono text-[0.625rem] uppercase tracking-widest text-ink-muted">
              21.31° N · HNL
            </span>
            <div>
              <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-none">
                Aa
              </div>
              <div className="mt-2 h-1 w-10 bg-accent" />
            </div>
            <span className="font-mono text-[0.625rem] text-ink-muted">
              Display / Sans / Mono
            </span>
          </div>
          <div className="col-span-7 grid grid-rows-2 gap-3">
            <div className="border border-hairline bg-surface rounded-[4px] p-3.5 flex items-center justify-between">
              <div className="space-y-1.5">
                <div className="font-mono text-[0.625rem] uppercase tracking-widest text-accent">
                  01 / System
                </div>
                <div className="font-display text-sm sm:text-base font-semibold text-ink">
                  Scando / Swiss Grid
                </div>
              </div>
              <div className="flex gap-1.5">
                <span className="w-4 h-4 rounded-full bg-ink border border-hairline" />
                <span className="w-4 h-4 rounded-full bg-accent" />
                <span className="w-4 h-4 rounded-full bg-canvas border border-hairline-strong" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="border border-hairline bg-surface rounded-[4px] p-3 flex flex-col justify-between">
                <span className="font-mono text-[0.625rem] text-ink-muted uppercase">
                  Theme
                </span>
                <span className="font-mono text-xs text-ink">
                  Light + Dark
                </span>
              </div>
              <div className="border border-hairline bg-surface rounded-[4px] p-3 flex flex-col justify-between">
                <span className="font-mono text-[0.625rem] text-ink-muted uppercase">
                  Craft
                </span>
                <span className="font-mono text-xs text-accent">
                  brah.work
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!imageSrc) return null;

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-hairline bg-surface-subtle">
      <Image
        alt={imageAlt}
        src={imageSrc}
        fill
        sizes="(max-width: 1024px) 100vw, 48vw"
        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
      />
    </div>
  );
};
