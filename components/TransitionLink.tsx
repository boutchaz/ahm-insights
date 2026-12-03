"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Link> & {
  direction?: "forward" | "back";
};

export function TransitionLink({ direction = "forward", transitionTypes, ...props }: Props) {
  const types = transitionTypes ?? (direction === "back" ? ["nav-back"] : ["nav-forward"]);
  return <Link {...props} transitionTypes={types} />;
}
