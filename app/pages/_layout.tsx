// The docs shell wraps every page. Skip link is the first focusable element.
import type { ReactNode } from "react";
import { DocsShell } from "../markdown";
import "../index.css";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-bg focus:px-3 focus:py-2 focus:text-sm focus:text-heading focus:shadow-none focus:outline-2 focus:outline-brand"
      >
        Skip to content
      </a>
      <DocsShell>{children}</DocsShell>
    </>
  );
}
