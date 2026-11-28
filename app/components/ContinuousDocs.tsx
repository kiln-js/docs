// examples/kiln-docs/app/components/ContinuousDocs.tsx
import { useEffect, useRef, useState, type ComponentType } from "react";
import { matchRoute, RouteProvider } from "@kiln-js/core";
import routes from "virtual:kiln-routes";
import { setActivePath } from "./docs-store";

export interface SequenceItem {
    text: string;
    href: string;
    group: string;
}

interface Loaded extends SequenceItem {
    Page: ComponentType;
    title?: string;
}

// Start loading the next page this many pixels before the end is visible.
const PRELOAD_PX = 900;

export function ContinuousDocs({ items }: { items: SequenceItem[] }) {
    const [loaded, setLoaded] = useState<Loaded[]>([]);
    const [finished, setFinished] = useState(items.length === 0);
    const cursor = useRef(0);
    const busy = useRef(false);
    const itemsRef = useRef(items);
    itemsRef.current = items;
    const sentinel = useRef<HTMLDivElement>(null);
    const originalTitle = useRef("");

    useEffect(() => {
        originalTitle.current = document.title;
    }, []);

    // Loads one page from the route table. Pages are client modules, so no
    // request to the server is needed.
    const loadNext = async () => {
        const list = itemsRef.current;
        if (busy.current || cursor.current >= list.length) return;
        busy.current = true;
        const item = list[cursor.current++];

        try {
            const match = matchRoute(routes, item.href);
            if (match?.route.load) {
                const mod = (await match.route.load()) as {
                    default: ComponentType;
                    frontmatter?: Record<string, string>;
                };
                setLoaded((prev) => [...prev, { ...item, Page: mod.default, title: mod.frontmatter?.title }]);
            }
        } catch (err) {
            console.error("[kiln] could not load", item.href, err);
        } finally {
            busy.current = false;
            if (cursor.current >= list.length) setFinished(true);
        }
    };

    // Observing the sentinel fires once on setup, so a short page keeps loading
    // until the sentinel is far enough below the viewport.
    useEffect(() => {
        const el = sentinel.current;
        if (!el) return;
        const io = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting) void loadNext();
            },
            { rootMargin: `0px 0px ${PRELOAD_PX}px 0px` }
        );
        io.observe(el);
        return () => io.disconnect();
        // loadNext reads refs only, so it does not need to be a dependency.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [loaded.length]);

    // Whichever page crosses the middle of the viewport becomes the active page:
    // the sidebar highlights it, the URL updates, and the tab title follows.
    useEffect(() => {
        const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-doc-path]"));
        const io = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    const el = entry.target as HTMLElement;
                    const path = el.dataset.docPath;
                    if (!path) continue;
                    setActivePath(path);
                    if (window.location.pathname !== path) {
                        history.replaceState(history.state, "", path);
                    }
                    document.title = el.dataset.docTitle || originalTitle.current;
                }
            },
            { rootMargin: "-40% 0px -55% 0px" }
        );
        targets.forEach((t) => io.observe(t));
        return () => io.disconnect();
    }, [loaded.length]);

    return (
        <div>
            {loaded.map((s) => (
                <section
                    key={s.href}
                    data-doc-path={s.href}
                    data-doc-title={s.title ?? ""}
                    className="scroll-mt-20"
                >
                    <div className="mb-10 mt-20 flex items-center gap-4">
                        <span className="h-px flex-1 bg-border" />
                        <span className="font-mono text-xs uppercase tracking-wider text-muted">{s.group}</span>
                        <span className="h-px flex-1 bg-border" />
                    </div>
                    <RouteProvider value={{ pathname: s.href, params: {} }}>
                        <s.Page />
                    </RouteProvider>
                </section>
            ))}

            <div ref={sentinel} aria-hidden="true" className="h-px" />

            {finished && loaded.length > 0 && (
                <p className="mt-20 text-center font-mono text-xs uppercase tracking-wider text-muted">
                    End of section
                </p>
            )}
        </div>
    );
}