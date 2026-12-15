import Markdown from "react-markdown";

export function MarkdownText({ children }: { children: string }) {
  return (
    <Markdown components={{
      a: ({ children, href }) => <a href={href} target="_blank" rel="noreferrer" className="text-primary hover:underline">{children}</a>,
      strong: ({ children }) => <strong className="font-normal text-foreground">{children}</strong>,
      ul: ({ children }) => <ul className="list-disc space-y-1 pl-5">{children}</ul>,
      ol: ({ children }) => <ol className="list-decimal space-y-1 pl-5">{children}</ol>,
    }}>{children}</Markdown>
  );
}