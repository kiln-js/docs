// Docs shell: navigation config, layout, and Markdown tag components.
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, usePathname } from "@kiln-js/client";
import type { MdComponents, MdCodeProps } from "@kiln-js/md/runtime";
import { CodeBlock } from "./components/CodeBlock";
import { ContinuousDocs, type SequenceItem } from "./components/ContinuousDocs";
import { setActivePath, useActivePath } from "./components/docs-store";
import logoLight from "./assets/logo-light.png";
import logoDark from "./assets/logo-dark.png";

/* ------------------------------------------------------------------ */
/* 1. Site config. Edit this to change the nav and sidebar.           */
/* ------------------------------------------------------------------ */

export interface NavItem { text: string; href: string }
export interface SidebarItem { text: string; href: string }
export interface SidebarGroup { text: string; items: SidebarItem[] }

export interface DocsConfig {
    title: string;
    nav: NavItem[];
    /** Keys are URL prefixes. The longest matching prefix picks the sidebar. */
    sidebar: Record<string, SidebarGroup[]>;
    sourceUrl?: string;
    continuous?: boolean;
    version: string;
}

// Every item after the current page, across all groups, in sidebar order.
export function sequenceFor(pathname: string, groups: SidebarGroup[]): SequenceItem[] {
    const flat = groups.flatMap((g) => g.items.map((i) => ({ text: i.text, href: i.href, group: g.text })));
    const idx = flat.findIndex((i) => i.href === pathname);
    return idx === -1 ? [] : flat.slice(idx + 1);
}

export const docsConfig: DocsConfig = {
    title: "Kiln",
    version: "@kiln-js 0.2.0-hotfix",
    nav: [
        { text: "Guide", href: "/guide/getting-started" },
        { text: "API", href: "/api" },
        { text: "Philosophy", href: "/philosophy" },
    ],
    sidebar: {
        "/guide": [
            {
                text: "Start",
                items: [
                    { text: "Introduction", href: "/guide/introduction" },
                    { text: "Getting started", href: "/guide/getting-started" },
                    { text: "Installation", href: "/guide/installation" },
                    { text: "Quick start", href: "/guide/quick-start" },
                    { text: "Project structure", href: "/guide/project-structure" },
                ],
            },
            {
                text: "Routing and rendering",
                items: [
                    { text: "Routing", href: "/guide/routing" },
                    { text: "Rendering modes", href: "/guide/rendering-modes" },
                    { text: "Layouts", href: "/guide/layouts" },
                    { text: "Titles and head", href: "/guide/titles-and-head" },
                    { text: "Markdown pages", href: "/guide/markdown-pages" },
                    { text: "Islands", href: "/guide/islands" },
                    { text: "Streaming", href: "/guide/streaming" },
                ],
            },
            {
                text: "Data and forms",
                items: [
                    { text: "Loaders and actions", href: "/guide/loaders-and-actions" },
                    { text: "Forms and validation", href: "/guide/forms-and-validation" },
                    { text: "API routes", href: "/guide/api-routes" },
                ],
            },
            {
                text: "Server and deployment",
                items: [
                    { text: "Environment variables", href: "/guide/environment" },
                    { text: "Errors and not-found pages", href: "/guide/errors" },
                    { text: "Security", href: "/guide/security" },
                    { text: "Authentication", href: "/guide/authentication" },
                    { text: "Deploying", href: "/guide/deploying" },
                ],
            },
        ],
        "/api": [
            {
                text: "API reference",
                items: [
                    { text: "Overview", href: "/api" },
                    { text: "@kiln-js/core", href: "/api/core" },
                    { text: "@kiln-js/server", href: "/api/server" },
                    { text: "@kiln-js/client", href: "/api/client" },
                    { text: "@kiln-js/vite-plugin", href: "/api/vite-plugin" },
                    { text: "@kiln-js/md", href: "/api/md" },
                    { text: "@kiln-js/adapter-vercel", href: "/api/adapter-vercel" },
                    { text: "@kiln-js/cli", href: "/api/cli" },
                    { text: "@kiln-js/auth", href: "/api/auth" },
                ],
            },
        ],
        "/philosophy": [
            {
                text: "Philosophy",
                items: [
                    { text: "Overview", href: "/philosophy" },
                    { text: "File-based routing", href: "/philosophy/file-based-routing" },
                    { text: "Rendering modes", href: "/philosophy/rendering-modes" },
                    { text: "No magic", href: "/philosophy/no-magic" },
                ],
            },
        ],
    },
    continuous: true,
    sourceUrl: "https://github.com/kiln-js/kiln",
};

/* ------------------------------------------------------------------ */
/* 2. Helpers                                                          */
/* ------------------------------------------------------------------ */

type P = { id?: string; children?: ReactNode };

// "/guide/pages" -> "/guide"
const firstSegment = (p: string) => "/" + (p.split("/").filter(Boolean)[0] ?? "");

function sidebarFor(pathname: string, sidebar: DocsConfig["sidebar"]): SidebarGroup[] {
    const key = Object.keys(sidebar)
        .filter((k) => pathname === k || pathname.startsWith(k + "/"))
        .sort((a, b) => b.length - a.length)[0];
    return key ? sidebar[key] : [];
}

/* ------------------------------------------------------------------ */
/* 3. Theme toggle: light, dark, or follow the system setting          */
/* ------------------------------------------------------------------ */

export function ThemeToggle() {
    const [dark, setDark] = useState(false);

    useEffect(() => {
        let saved: string | null = null;
        try {
            saved = localStorage.getItem("kiln-theme");
        } catch {
            // Storage can be blocked. Fall back to the system setting.
        }
        setDark(saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", dark);
    }, [dark]);

    const toggle = () => {
        const next = !dark;
        setDark(next);
        try {
            localStorage.setItem("kiln-theme", next ? "dark" : "light");
        } catch {
            // Ignore storage failures. The choice still applies for this page view.
        }
    };

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="grid h-9 w-9 place-items-center rounded-md text-muted transition-colors duration-150 hover:bg-bg-soft hover:text-heading"
        >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {dark ? (
                    <>
                        <circle cx="12" cy="12" r="4" />
                        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                    </>
                ) : (
                    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
                )}
            </svg>
        </button>
    );
}

/* ------------------------------------------------------------------ */
/* 4. Shell: header, sidebar, content, footer                          */
/* ------------------------------------------------------------------ */

const navLinkClass = (active: boolean) =>
    `nav-link border-b-2 pb-0.5 no-underline transition-colors duration-150 ${active
        ? "border-brand font-medium text-heading"
        : "border-transparent text-muted hover:text-heading"
    }`;

function TopNav({ pathname, onMenu, open, hasSidebar }: { pathname: string; onMenu: () => void; open: boolean; hasSidebar: boolean }) {
    const current = firstSegment(pathname);

    return (
        <header className="sticky top-0 z-30 border-b border-border bg-bg/95 backdrop-blur-sm">
            <div className="flex h-14 items-center gap-6 px-4 md:px-6">
                <Link href="/" aria-label="Kiln home" className="flex items-center no-underline">
                    <img src={logoLight} alt="" aria-hidden="true" className="h-6 w-auto dark:hidden" />
                    <img src={logoDark} alt="" aria-hidden="true" className="hidden h-6 w-auto dark:block" />
                </Link>

                <nav aria-label="Main" className="hidden items-center gap-6 text-sm md:flex">
                    {docsConfig.nav.map((item) => {
                        const active = firstSegment(item.href) === current;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={active ? "page" : undefined}
                                className={navLinkClass(active)}
                            >
                                {item.text}
                            </Link>
                        );
                    })}
                </nav>

                <div className="ml-auto flex items-center gap-1">
                    {docsConfig.sourceUrl && (
                        <a
                            href={docsConfig.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mr-2 hidden px-2 text-sm text-muted no-underline transition-colors duration-150 hover:text-heading sm:block"
                        >
                            GitHub
                            <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                    )}
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={onMenu}
                        aria-expanded={open}
                        aria-controls="docs-sidebar"
                        className="grid h-9 place-items-center rounded-md px-3 text-sm text-heading transition-colors duration-150 hover:bg-bg-soft md:hidden"
                    >
                        {open ? "Close" : "Menu"}
                    </button>
                </div>
            </div>
        </header>
    );
}

function Sidebar({ groups, pathname }: { groups: SidebarGroup[]; pathname: string }) {
    const current = useActivePath(pathname);
    const [filter, setFilter] = useState("");

    const shown = useMemo(() => {
        const q = filter.trim().toLowerCase();
        if (!q) return groups;
        return groups
            .map((g) => ({ ...g, items: g.items.filter((i) => i.text.toLowerCase().includes(q)) }))
            .filter((g) => g.items.length > 0);
    }, [groups, filter]);

    return (
        <div className="py-6">
            <div className="px-4 pb-6">
                <label htmlFor="docs-filter" className="sr-only">Filter pages</label>
                <input
                    id="docs-filter"
                    type="search"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    placeholder="Filter pages"
                    className="w-full rounded-md border border-border-strong bg-bg px-3 py-2 text-sm text-heading placeholder:text-muted focus-visible:outline-brand"
                />
            </div>

            <nav aria-label="Sidebar" className="px-3 text-sm">
                {shown.length === 0 && <p className="px-3 text-muted">No pages match “{filter}”.</p>}
                {shown.map((group) => (
                    <section key={group.text} className="mb-6 last:mb-0">
                        <h2 className="mb-2 px-3 font-mono text-xs font-medium uppercase tracking-wider text-muted">
                            {group.text}
                        </h2>
                        <ul className="m-0 list-none space-y-px p-0">
                            {group.items.map((item) => {
                                const active = item.href === current;
                                return (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            aria-current={active ? "page" : undefined}
                                            className={`nav-link block rounded-sm border-l-2 px-3 py-1.5 no-underline ${active
                                                ? "border-brand bg-bg-soft font-medium text-heading"
                                                : "border-transparent text-muted hover:text-heading"
                                                }`}
                                        >
                                            {item.text}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </section>
                ))}
            </nav>
        </div>
    );
}

function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="mt-24 border-t border-border">
            <div className="mx-auto flex max-w-[68ch] flex-wrap items-center gap-x-6 gap-y-2 px-4 py-8 font-mono text-xs text-muted md:px-0">
                <span>{docsConfig.version}</span>
                <span>MIT licensed</span>
                <a href={docsConfig.sourceUrl} target="_blank" rel="noreferrer" className="text-muted underline-offset-4 hover:text-heading hover:underline">
                    Source
                    <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <span className="ml-auto">© {year} Kiln</span>
            </div>
        </footer>
    );
}

export function DocsShell({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const isHome = pathname === "/";
    const groups = isHome ? [] : sidebarFor(pathname, docsConfig.sidebar);
    const hasSidebar = groups.length > 0;
    const [open, setOpen] = useState(false);

    // Keep the active sidebar item in sync with the page the router renders.
    useEffect(() => {
        setActivePath(pathname);
        setOpen(false);
    }, [pathname]);

    // Escape closes the mobile menu and returns focus to the button that opened it.
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false);
                document.querySelector<HTMLButtonElement>("header button[aria-controls='docs-sidebar']")?.focus();
            }
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open]);

    const sequence = hasSidebar && docsConfig.continuous !== false ? sequenceFor(pathname, groups) : [];

    return (
        <div className="flex min-h-screen flex-col bg-bg text-text">
            <TopNav pathname={pathname} open={open} hasSidebar={hasSidebar} onMenu={() => setOpen((v) => !v)} />

            <div className={hasSidebar ? "mx-auto grid w-full max-w-[90rem] flex-1 md:grid-cols-[17rem_minmax(0,1fr)]" : "flex-1"}>
                <aside
                    id="docs-sidebar"
                    className={`${open ? "block" : "hidden"} ${hasSidebar ? "md:sticky md:top-14 md:block md:h-[calc(100vh-3.5rem)] md:overflow-y-auto" : "md:hidden"
                        } border-b border-border md:border-b-0 md:border-r`}
                >
                    <nav aria-label="Main (mobile)" className="flex flex-col gap-1 px-4 pt-4 text-sm md:hidden">
                        {docsConfig.nav.map((item) => (
                            <Link key={item.href} href={item.href} className="rounded-sm py-2 text-heading no-underline">
                                {item.text}
                            </Link>
                        ))}
                    </nav>
                    {hasSidebar && <Sidebar groups={groups} pathname={pathname} />}
                </aside>

                <main id="main" tabIndex={-1} className="min-w-0 px-4 py-10 outline-none md:px-12">
                    <div className={hasSidebar ? "mx-auto max-w-[68ch]" : ""} data-doc-path={hasSidebar ? pathname : undefined}>
                        {children}
                    </div>

                    {sequence.length > 0 && (
                        <div className="mx-auto max-w-[68ch]">
                            <ContinuousDocs key={pathname} items={sequence} />
                        </div>
                    )}
                </main>
            </div>

            <Footer />
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* 5. Markdown tag styles. One type scale, one measure.                */
/* ------------------------------------------------------------------ */

const heading =
    (Tag: "h1" | "h2" | "h3" | "h4", cls: string) =>
        ({ id, children }: P) => (
            <Tag id={id} className={`group relative scroll-mt-24 ${cls}`}>
                {children}
                {id && (
                    <a
                        href={`#${id}`}
                        aria-label="Permalink to this heading"
                        className="permalink ml-2 font-normal text-muted no-underline hover:text-heading"
                    >
                        #
                    </a>
                )}
            </Tag>
        );

const linkClass = "text-brand underline decoration-brand/40 underline-offset-4 transition-colors duration-150 hover:decoration-brand";

const components: MdComponents = {
    h1: heading("h1", "mt-2 mb-6 text-3xl font-semibold leading-[1.15] tracking-tight text-heading"),
    h2: heading("h2", "mt-14 mb-4 border-b border-border pb-2 text-2xl font-semibold leading-tight tracking-tight text-heading"),
    h3: heading("h3", "mt-10 mb-3 text-xl font-semibold leading-snug text-heading"),
    h4: heading("h4", "mt-8 mb-2 text-lg font-semibold text-heading"),

    p: ({ children }: P) => <p className="my-5 leading-[1.7] text-text">{children}</p>,

    a: ({ href = "", title, children }: { href?: string; title?: string; children?: ReactNode }) =>
        href.startsWith("/") ? (
            <Link href={href} className={linkClass}>
                {children}
            </Link>
        ) : (
            <a href={href} title={title} target="_blank" rel="noreferrer" className={linkClass}>
                {children}
                <span className="sr-only"> (opens in a new tab)</span>
            </a>
        ),

    img: ({ src = "", alt = "", title }: { src?: string; alt?: string; title?: string }) => (
        <img src={src} alt={alt} title={title} className="my-6 max-w-full rounded-md border border-border" />
    ),

    strong: ({ children }: P) => <strong className="font-semibold text-heading">{children}</strong>,
    em: ({ children }: P) => <em className="italic">{children}</em>,
    del: ({ children }: P) => <del className="text-muted">{children}</del>,

    code: ({ children }: P) => (
        <code className="rounded-sm bg-bg-soft px-1.5 py-0.5 font-mono text-[0.85em] text-heading">{children}</code>
    ),

    pre: ({ lang, code }: MdCodeProps) => <CodeBlock code={code} lang={lang} />,

    blockquote: ({ children }: P) => (
        <blockquote className="my-6 border-l-2 border-border-strong pl-4 text-text [&_p]:my-2">{children}</blockquote>
    ),

    ul: ({ children }: P) => (
        <ul className="my-5 list-disc space-y-2 pl-6 leading-[1.7] text-text marker:text-muted">{children}</ul>
    ),
    ol: ({ children }: P) => (
        <ol className="my-5 list-decimal space-y-2 pl-6 leading-[1.7] text-text marker:text-muted">{children}</ol>
    ),
    li: ({ children }: P) => <li className="pl-1">{children}</li>,
    input: ({ checked }: { checked?: boolean }) => (
        <input type="checkbox" checked={checked} disabled className="mr-2 align-middle accent-[var(--brand)]" />
    ),

    hr: () => <hr className="my-12 border-border" />,

    table: ({ children }: P) => (
        <div tabIndex={0} aria-label="Scrollable table" className="my-6 overflow-x-auto rounded-md border border-border">
            <table className="w-full border-collapse text-sm">{children}</table>
        </div>
    ),
    thead: ({ children }: P) => <thead className="bg-bg-soft">{children}</thead>,
    th: ({ children }: P) => (
        <th scope="col" className="border-b border-border px-4 py-2.5 text-left font-semibold text-heading">{children}</th>
    ),
    td: ({ children }: P) => <td className="border-b border-border px-4 py-2.5 align-top text-text">{children}</td>,
};

export default components;
