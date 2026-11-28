// Landing page. Built from the product's own parts: files, modes, the request
// path, the packages, and a real terminal. No ornament without a job.
import { Link } from "@kiln-js/client";
import { CodeBlock } from "../components/CodeBlock";
import { Hero } from "../components/Hero";
import { Terminal } from "../components/Terminal";

const modes: { mode: string; file: string; html: string; js: string; use: string }[] = [
    { mode: "universal", file: "index.tsx", html: "Full page", js: "Hydrates the HTML", use: "Most pages. Readable before JavaScript loads, interactive after." },
    { mode: "server", file: "about.server.tsx", html: "Full page, streamed", js: "None, unless islands", use: "Content with no interactivity, such as legal and marketing text." },
    { mode: "client", file: "dashboard.client.tsx", html: "Empty shell", js: "Renders in the browser", use: "Screens that depend on browser-only state." },
];

const flow: { step: string; text: string }[] = [
    { step: "Request", text: "The server receives a URL and matches it against the route table." },
    { step: "Loader", text: "If the page exports a loader, it runs on the server with params and the request." },
    { step: "Render", text: "React renders the page to HTML. Server pages stop here." },
    { step: "Hydrate", text: "The browser attaches handlers to the HTML it already has. Nothing renders twice." },
];

const packages: { name: string; role: string }[] = [
    { name: "@kiln-js/core", role: "Route matching, titles, env validation, errors" },
    { name: "@kiln-js/server", role: "Request handler, API dispatch, CSRF and CORS" },
    { name: "@kiln-js/client", role: "Hydration, navigation, Link" },
    { name: "@kiln-js/md", role: "Markdown pages with styled tags" },
    { name: "@kiln-js/vite-plugin", role: "Route table, server-code removal, islands" },
    { name: "@kiln-js/adapter-vercel", role: "Edge output for Vercel" },
    { name: "@kiln-js/cli", role: "create, dev, build, start, doctor" },
    { name: "@kiln-js/auth", role: "Accounts, sessions, OAuth" },
];

const pageExample = `// app/pages/blog/[slug].tsx
export async function loader({ params }) {
  return getPost(params.slug);
}

export default function Post({ data }) {
  return (
    <article>
      <kiln:title>{data.title}</kiln:title>
      <h1>{data.title}</h1>
    </article>
  );
}`;

const section = "mx-auto max-w-7xl px-4 pt-24 md:px-6";
const sectionTitle = "text-2xl font-semibold tracking-tight text-heading md:text-3xl";

export default function Home() {
    return (
        <div className="pb-8">
            <kiln:title>Kiln · File-based SSR for React</kiln:title>

            <Hero />

            <section aria-labelledby="modes-title" className={section}>
                <h2 id="modes-title" className={sectionTitle}>Pick a mode per page</h2>
                <p className="mt-3 max-w-[60ch] text-muted">The file name sets the mode. Compare the three side by side.</p>

                <div tabIndex={0} aria-label="Scrollable table" className="mt-10 overflow-x-auto rounded-lg border border-border">
                    <table className="w-full min-w-[640px] border-collapse text-sm">
                        <thead className="bg-bg-soft text-left">
                            <tr>
                                <th scope="col" className="px-4 py-3 font-semibold text-heading">Mode</th>
                                <th scope="col" className="px-4 py-3 font-semibold text-heading">Example file</th>
                                <th scope="col" className="px-4 py-3 font-semibold text-heading">Server output</th>
                                <th scope="col" className="px-4 py-3 font-semibold text-heading">JavaScript</th>
                                <th scope="col" className="px-4 py-3 font-semibold text-heading">Use it for</th>
                            </tr>
                        </thead>
                        <tbody>
                            {modes.map((m) => (
                                <tr key={m.mode} className="border-t border-border align-top">
                                    <th scope="row" className="px-4 py-4 font-mono font-medium text-heading">{m.mode}</th>
                                    <td className="px-4 py-4 font-mono text-text">{m.file}</td>
                                    <td className="px-4 py-4 text-text">{m.html}</td>
                                    <td className="px-4 py-4 text-text">{m.js}</td>
                                    <td className="px-4 py-4 text-muted">{m.use}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section aria-labelledby="page-title" className={`${section} grid items-start gap-12 md:grid-cols-2`}>
                <div>
                    <h2 id="page-title" className={sectionTitle}>A page is a component</h2>
                    <p className="mt-3 text-muted">
                        Export a component, and optionally a loader. Kiln runs the loader on the server, passes the result as a prop, and serializes it into the page for hydration.
                    </p>
                    <ul className="mt-6 list-disc space-y-2 pl-5 text-sm text-text marker:text-muted">
                        <li>The loader runs on the server only, and never reaches the browser bundle.</li>
                        <li>Titles come from a plain <code className="font-mono text-heading">kiln:title</code> tag.</li>
                        <li>Layouts wrap every page in their folder and below.</li>
                    </ul>
                </div>
                <CodeBlock code={pageExample} lang="tsx" title="app/pages/blog/[slug].tsx" />
            </section>

            <section aria-labelledby="flow-title" className={section}>
                <h2 id="flow-title" className={sectionTitle}>What happens on a request</h2>
                <p className="mt-3 max-w-[60ch] text-muted">Every page view follows the same four steps. Server pages stop after the render.</p>

                <ol className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-4">
                    {flow.map((f, i) => (
                        <li key={f.step}>
                            <span className="font-mono text-xs text-muted">0{i + 1}</span>
                            <h3 className="mt-2 text-base font-semibold text-heading">{f.step}</h3>
                            <p className="mt-2 text-sm leading-6 text-muted">{f.text}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section aria-labelledby="packages-title" className={section}>
                <h2 id="packages-title" className={sectionTitle}>Packages</h2>
                <p className="mt-3 max-w-[60ch] text-muted">Install only what you use. Most apps need the CLI, the core, the server, and the client.</p>

                <div tabIndex={0} aria-label="Scrollable table" className="mt-10 overflow-x-auto rounded-lg border border-border">
                    <table className="w-full border-collapse text-sm">
                        <thead className="bg-bg-soft text-left">
                            <tr>
                                <th scope="col" className="px-4 py-3 font-semibold text-heading">Package</th>
                                <th scope="col" className="px-4 py-3 font-semibold text-heading">What it does</th>
                            </tr>
                        </thead>
                        <tbody>
                            {packages.map((p) => (
                                <tr key={p.name} className="border-t border-border">
                                    <th scope="row" className="px-4 py-3 text-left font-mono font-normal text-heading">{p.name}</th>
                                    <td className="px-4 py-3 text-text">{p.role}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section aria-labelledby="start-title" className={`${section} grid items-start gap-12 md:grid-cols-2`}>
                <div>
                    <h2 id="start-title" className={sectionTitle}>Start with one page</h2>
                    <p className="mt-3 text-muted">
                        Scaffolding asks a few questions and writes the project. Then <code className="font-mono text-heading">kiln dev</code> starts the server with hot reload.
                    </p>
                    <div className="mt-6">
                        <CodeBlock
                            lang="bash"
                            title="terminal"
                            code={`bunx @kiln-js/cli create my-app\ncd my-app\nbun run dev`}
                        />
                    </div>
                </div>
                <Terminal />
            </section>

            <section aria-labelledby="next-title" className={`${section} border-t border-border pt-16`}>
                <h2 id="next-title" className="text-xl font-semibold text-heading">Next</h2>
                <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                    <li><Link href="/guide/getting-started" className="text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand">Getting started</Link></li>
                    <li><Link href="/guide/routing" className="text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand">Routing</Link></li>
                    <li><Link href="/api" className="text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand">API reference</Link></li>
                </ul>
            </section>
        </div>
    );
}
