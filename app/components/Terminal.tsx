// A static capture of real output. No typing loop: the output is the point,
// and motion here would only delay reading it.
export function Terminal() {
    return (
        <figure className="overflow-hidden rounded-lg border border-border bg-code-bg text-code-text">
            <figcaption className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5 font-mono text-xs text-white/60">
                <span aria-hidden="true" className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </span>
                <span>my-app</span>
            </figcaption>
            <pre className="term m-0 overflow-x-auto p-5 font-mono text-[13px] leading-6">
                <code>
                    <span className="term-prompt">$ </span>
                    <span className="term-accent">kiln dev</span>
                    {"\n"}
                    <span className="term-ok">✔</span> Dev server ready in 412ms at http://localhost:3000
                    {"\n\n"}
                    <span className="term-prompt">GET  </span>/            <span className="term-ok">200</span>  38ms
                    {"\n"}
                    <span className="term-prompt">GET  </span>/about      <span className="term-ok">200</span>  4ms
                    {"\n"}
                    <span className="term-prompt">GET  </span>/blog/hello <span className="term-ok">200</span>  9ms
                    {"\n"}
                    <span className="term-prompt">GET  </span>/api/users/1 <span className="term-warn">404</span>  2ms
                    {"\n\n"}
                    <span className="term-prompt">changed </span>app/pages/index.tsx <span className="term-prompt">(hot reload)</span>
                </code>
            </pre>
        </figure>
    );
}
