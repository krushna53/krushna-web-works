const isComment = (line: string) => /^\s*(\/\/|\/\*|\*)/.test(line);

function Line({ text }: { text: string }) {
  if (isComment(text)) return <span className="text-[#7dd3a0]">{text}</span>;
  return text.split(/('[^']*'|"[^"]*")/).map((part, index) =>
    index % 2 ? (
      <span key={index} className="text-[#009bd8]">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export default function CodeCard({ lines }: { lines: string[] }) {
  return (
    <div className="w-full max-w-[500px] overflow-hidden rounded-[18px] bg-[#0b1f33] px-7 py-[22px] shadow-[0_30px_60px_rgba(0,0,0,0.3)]">
      <div aria-hidden className="flex gap-[7px]">
        <span className="size-[11px] rounded-full bg-accent-red" />
        <span className="size-[11px] rounded-full bg-accent-yellow" />
        <span className="size-[11px] rounded-full bg-accent-green" />
      </div>
      <pre className="overflow-x-auto pt-[18px] font-mono text-[15px] leading-[25.5px] text-[#e6f1fa]">
        <code>
          {lines.map((line, index) => (
            <span key={index} className="block">
              <Line text={line} />
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
