// Hero: one claim, one primary action, one visual anchor.
// The anchor is the product's own idea: the file tree becomes the URL table.
import { Link } from "@kiln-js/client";

const mappings: { file: string; url: string; mode: string }[] = [
    { file: "app/pages/index.tsx", url: "/", mode: "universal" },
    { file: "app/pages/about.server.tsx", url: "/about", mode: "server" },
    { file: "app/pages/dashboard.client.tsx", url: "/dashboard", mode: "client" },
    { file: "app/pages/blog/[slug].tsx", url: "/blog/:slug", mode: "universal" },
    { file: "app/pages/docs/[...path].md", url: "/docs/*path", mode: "universal" },
];

export function Hero() {
    return (
        <section aria-labelledby="hero-title" className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:px-6 md:pt-24">
            <div>
                <p className="font-mono text-sm text-muted">Server rendering for React and Vite</p>

                <h1 id="hero-title" className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-heading md:text-[3.5rem]">
                    Name a file.
                    <br />
                    Get a route.
                </h1>

                <p className="mt-6 max-w-[38ch] text-lg leading-[1.6] text-muted">
                    Kiln turns a directory of React components into a server-rendered app. Each file picks its own render mode, and the build keeps server code out of the browser.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link
                        href="/guide/getting-started"
                        className="rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-bg no-underline transition-colors duration-150 hover:bg-brand-hover"
                    >
                        Read the guide
                    </Link>
                    <Link href="/api" className="text-sm font-medium text-heading underline decoration-border-strong underline-offset-4 hover:decoration-heading">
                        API reference
                    </Link>
                </div>
            </div>

            <figure className="overflow-hidden rounded-lg border border-border bg-bg-soft">
                <figcaption className="border-b border-border px-4 py-2.5 font-mono text-xs text-muted">
                    The file tree is the router
                </figcaption>
                <table className="w-full font-mono text-[13px]">
                    <caption className="sr-only">Files in app/pages and the URLs they serve</caption>
                    <thead>
                        <tr className="text-left text-xs text-muted">
                            <th scope="col" className="px-4 py-2 font-medium">File</th>
                            <th scope="col" className="px-4 py-2 font-medium">URL</th>
                            <th scope="col" className="px-4 py-2 font-medium">Mode</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mappings.map((m) => (
                            <tr key={m.file} className="border-t border-border">
                                <th scope="row" className="px-4 py-3 text-left font-normal text-text">{m.file}</th>
                                <td className="px-4 py-3 text-heading">{m.url}</td>
                                <td className="px-4 py-3 text-muted">{m.mode}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </figure>
        </section>
    );
}
