// examples/kiln-docs/app/components/CodeBlock.tsx
import { useState, Fragment } from "react";

type Kind = "comment" | "string" | "keyword" | "fn" | "tag" | "number" | "ident" | "flag";
interface Token { text: string; kind?: Kind }
interface Rule { name: Kind; re: RegExp }

const JS_KEYWORDS =
    "import|export|from|default|function|return|const|let|var|async|await|if|else|new|class|extends|implements|type|interface|as|of|for|while|do|switch|case|break|try|catch|finally|throw|typeof|instanceof|in|void|this|true|false|null|undefined";

const COMMENT_SLASH: Rule = { name: "comment", re: /\/\/.*|\/\*[\s\S]*?\*\// };
const COMMENT_HASH: Rule = { name: "comment", re: /#.*/ };
// Single and double quotes stop at the end of the line. Backticks may span lines.
const STRING: Rule = {
    name: "string",
    re: /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/,
};
const NUMBER: Rule = { name: "number", re: /\b\d+(?:\.\d+)?\b/ };
const KEYWORD: Rule = { name: "keyword", re: new RegExp(`\\b(?:${JS_KEYWORDS})\\b`) };
const JSON_LITERAL: Rule = { name: "keyword", re: /\b(?:true|false|null)\b/ };
const TAG: Rule = { name: "tag", re: /<\/?[A-Za-z][\w:.-]*/ };
const FN: Rule = { name: "fn", re: /[A-Za-z_$][\w$]*(?=\s*\()/ };
const FLAG: Rule = { name: "flag", re: /--?[A-Za-z][\w-]*/ };
const IDENT: Rule = { name: "ident", re: /[A-Za-z_$][\w$]*/ };

function rulesFor(lang: string): Rule[] | null {
    const l = lang.toLowerCase();
    if (["ts", "typescript", "js", "javascript"].includes(l)) {
        return [COMMENT_SLASH, STRING, KEYWORD, FN, NUMBER, IDENT];
    }
    if (["tsx", "jsx"].includes(l)) {
        return [COMMENT_SLASH, STRING, TAG, KEYWORD, FN, NUMBER, IDENT];
    }
    if (["bash", "sh", "shell", "terminal", "console"].includes(l)) {
        return [COMMENT_HASH, STRING, FLAG, NUMBER, IDENT];
    }
    if (l === "json") return [STRING, JSON_LITERAL, NUMBER];
    return null;
}

// Splits source into tokens. Text between matches stays plain.
export function tokenize(code: string, lang: string): Token[] {
    const rules = rulesFor(lang);
    if (!rules) return [{ text: code }];

    const re = new RegExp(rules.map((r) => `(?<${r.name}>${r.re.source})`).join("|"), "g");
    const out: Token[] = [];
    let last = 0;

    for (const m of code.matchAll(re)) {
        const start = m.index ?? 0;
        if (start > last) out.push({ text: code.slice(last, start) });
        const kind = (Object.keys(m.groups ?? {}) as Kind[]).find((k) => m.groups?.[k] !== undefined);
        out.push({ text: m[0], kind });
        last = start + m[0].length;
    }
    if (last < code.length) out.push({ text: code.slice(last) });
    return out;
}

export function Highlighted({ code, lang }: { code: string; lang?: string }) {
    return (
        <>
            {tokenize(code, lang ?? "text").map((t, i) =>
                t.kind ? (
                    <span key={i} className={`tok-${t.kind}`}>{t.text}</span>
                ) : (
                    <Fragment key={i}>{t.text}</Fragment>
                )
            )}
        </>
    );
}

export function CodeBlock({
    code,
    lang = "text",
    title,
}: {
    code: string;
    lang?: string;
    title?: string;
}) {
    const [copied, setCopied] = useState(false);
    const text = code.replace(/^\n/, "").replace(/\n$/, "");

    const copy = () => {
        navigator.clipboard?.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <figure className="my-6 overflow-hidden rounded-lg border border-white/10 bg-code-bg">
            <figcaption className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-white/60">
                <span className="font-mono text-xs">{title ?? lang}</span>
                <button
                    type="button"
                    onClick={copy}
                    aria-label={copied ? "Code copied" : "Copy code"}
                    className="rounded-sm font-mono text-xs text-white/60 transition-colors duration-150 hover:text-white"
                >
                    {copied ? "Copied" : "Copy"}
                </button>
            </figcaption>
            <pre tabIndex={0} aria-label={`Code sample${title ? `: ${title}` : ""}`} className="m-0 overflow-x-auto p-4 font-mono text-[13.5px] leading-6 text-code-text">
                <code>
                    <Highlighted code={text} lang={lang} />
                </code>
            </pre>
        </figure>
    );
}