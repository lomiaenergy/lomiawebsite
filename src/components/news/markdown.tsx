import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** Safe markdown renderer: raw HTML is not rendered, links open safely. */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="news-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h2 className="mt-10 text-2xl font-extrabold text-navy">{children}</h2>,
          h2: ({ children }) => <h2 className="mt-10 text-2xl font-extrabold text-navy">{children}</h2>,
          h3: ({ children }) => <h3 className="mt-8 text-xl font-bold text-navy">{children}</h3>,
          p: ({ children }) => <p className="mt-4 leading-relaxed text-foreground/90">{children}</p>,
          ul: ({ children }) => <ul className="mt-4 list-disc space-y-1.5 pl-6 text-foreground/90">{children}</ul>,
          ol: ({ children }) => <ol className="mt-4 list-decimal space-y-1.5 pl-6 text-foreground/90">{children}</ol>,
          blockquote: ({ children }) => (
            <blockquote className="mt-6 border-l-4 border-sun pl-4 italic text-muted-foreground">{children}</blockquote>
          ),
          a: ({ href, children }) => {
            const external = typeof href === "string" && /^https?:\/\//.test(href);
            return (
              <a
                href={href}
                className="font-medium text-navy underline underline-offset-2 hover:text-sun"
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => (
            <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" className="mt-6 w-full rounded-xl border" />
          ),
          table: ({ children }) => (
            <div className="mt-6 overflow-x-auto rounded-xl border">
              <table className="w-full text-sm">{children}</table>
            </div>
          ),
          th: ({ children }) => <th className="bg-surface px-3 py-2 text-left font-semibold">{children}</th>,
          td: ({ children }) => <td className="border-t px-3 py-2">{children}</td>,
          hr: () => <hr className="my-8" />,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
