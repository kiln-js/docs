// Shown for any URL with no matching page. The docs shell (navigation, footer)
// still wraps it, so the visitor always has a way forward.
import { Link } from "@kiln-js/client";

export default function NotFound() {
    return (
        <div className="mx-auto max-w-[68ch] py-10">
            <kiln:title>Page not found · Kiln</kiln:title>
            <p className="font-mono text-sm text-muted">404</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-heading">No page at this address</h1>
            <p className="mt-4 text-text">
                The link may be old, or the page may have moved. These pages are the most common next step:
            </p>
            <ul className="mt-6 list-none space-y-3 p-0 text-sm">
                <li><Link href="/guide/getting-started" className="text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand">Getting started</Link></li>
                <li><Link href="/guide/routing" className="text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand">Routing</Link></li>
                <li><Link href="/api" className="text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand">API reference</Link></li>
            </ul>
        </div>
    );
}
