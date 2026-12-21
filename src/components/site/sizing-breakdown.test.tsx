import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Markdown } from "@/components/news/markdown";
import { SizingBreakdown } from "./sizing-breakdown";
import { buildBreakdown, sizeSystem } from "@/lib/sizing";

describe("rendering", () => {
  it("renders the breakdown with every group", () => {
    const input = { dailyWh: 12000, peakW: 4000, psh: 6, systemType: "hybrid" as const };
    const result = sizeSystem(input);
    const html = renderToStaticMarkup(<SizingBreakdown items={buildBreakdown(input, result)} result={result} input={input} />);
    for (const t of ["Solar panels", "Inverter (hybrid inverter)", "Lithium battery modules", "Earthing", "Installation, testing and commissioning"]) {
      expect(html).toContain(t);
    }
  });
  it("renders markdown without executing raw HTML", () => {
    const html = renderToStaticMarkup(<Markdown>{"## Hi\n\n**bold** [l](https://a.co)\n\n<script>alert(1)</script>"}</Markdown>);
    expect(html).toContain("<strong>bold</strong>");
    expect(html).not.toContain("<script>");
    expect(html).toContain('rel="noopener noreferrer"');
  });
});
