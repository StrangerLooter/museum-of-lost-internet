import * as React from "react";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

export function Avatar({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#DEDAD0] bg-[#EFECE4]",
        className
      )}
      {...props}
    />
  );
}

export function AvatarImage({
  className,
  alt = "",
  width = 36,
  height = 36,
  ...props
}: Omit<ImageProps, "alt"> & { alt?: string }) {
  return (
    <Image
      alt={alt}
      width={width}
      height={height}
      className={cn("aspect-square h-full w-full object-cover", className)}
      {...props}
    />
  );
}

export function AvatarFallback({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "flex h-full w-full items-center justify-center rounded-full bg-[#EAE6DC] font-mono-archival text-xs font-semibold text-[#16181A]",
        className
      )}
      {...props}
    />
  );
}
