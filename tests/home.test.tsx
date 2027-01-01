import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import NotFound from "@/app/not-found";
import ServicesPage from "@/app/services/page";
import Home from "@/app/page";
import { serviceFlow } from "@/lib/service-flow";
import ServicePage from "@/app/services/[slug]/page";
import { pseoService } from "@/lib/pseo";
import { site } from "@/lib/site";

// next/font/local only works inside a Next build; the layout just needs the CSS variable names.
vi.mock("next/font/local", () => ({ default: () => ({ variable: "font-var" }) }));

// renderToString escapes & as &amp;.
const esc = (text: string) => text.replace(/&/g, "&amp;");

describe("home page", () => {
  it("renders the agency promise, offer, scope and the no-lead-form notice", () => {
    const html = renderToString(<Home />);
    expect(html.replace(/<[^>]*>/g, "")).toContain(esc(site.promise));
    expect(html).toContain(esc(site.offer));
    expect(site.scopeLabels).toHaveLength(site.scope.length);
    for (const item of site.scopeLabels) expect(html.replace(/<[^>]*>/g, "")).toContain(esc(item));
    expect(html).toContain("ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า");
    expect(html).toContain("ไม่มีชื่อหรือผลงานลูกค้า");
    // Internal stage codes, palette names and status tags stay off the public page.
    for (const note of ["no client claims", "content-safe", "message testing", `${site.stage} / ${site.status}`, site.design.material]) expect(html).not.toContain(esc(note));
  });

  it("links to the service page from the nav and the hero", () => {
    const html = renderToString(<Home />);
    // next/link adds the trailing slash only inside a Next build (trailingSlash: true); the export output is checked in the UI gate.
    const links = html.match(new RegExp(`href="/services/${pseoService.slug}/?"`, "g")) ?? [];
    expect(links).toHaveLength(2);
  });
});

describe("service page", () => {
  it("renders the workflow, deliverables, evidence boundary and readiness gate", async () => {
    const html = renderToString(await ServicePage({ params: Promise.resolve({ slug: pseoService.slug }) }));
    expect(html).toContain(esc(pseoService.title));
    for (const item of [...pseoService.workflow, ...pseoService.deliverables, ...pseoService.evidence]) {
      expect(html).toContain(esc(item));
    }
    expect(html).toContain(esc(pseoService.readiness));
    expect(html).toContain("ยังไม่รับงานและไม่เก็บข้อมูลผ่านเว็บนี้");
    expect(html).toContain('type="application/ld+json"');
  });

  it("keeps ตัดสินใจ and เงินทุน whole in the heading without changing its text", async () => {
    const html = renderToString(await ServicePage({ params: Promise.resolve({ slug: pseoService.slug }) }));
    const heading = html.match(/<h1[^>]*>(.*?)<\/h1>/)![1];
    for (const word of ["ตัดสินใจ", "เงินทุน"]) expect(heading).toContain(`<span class="whole-word">${word}</span>`);
    expect(heading.replace(/<[^>]*>/g, "")).toBe("ระบบบันทึกการตัดสินใจลงทุน สำหรับเจ้าของเงินทุน");
    const css = readFileSync(join(process.cwd(), "app", "globals.css"), "utf8");
    expect(css).toContain(".pseo-hero h1 .whole-word { white-space: nowrap; }");
  });
});

describe("services index and 404", () => {
  it("lists the one service card and says there is no inquiry intake", () => {
    const html = renderToString(<ServicesPage />);
    expect(html).toContain(esc(pseoService.title));
    expect(html).toMatch(new RegExp(`href="/services/${pseoService.slug}/?"`));
    expect(html).toContain("ยังไม่รับงานและไม่เก็บข้อมูลผ่านเว็บนี้");
  });

  it("renders the Thai not-found copy", () => {
    const html = renderToString(<NotFound />);
    expect(html).toContain("ไม่พบหน้านี้");
    expect(html).toContain('href="/"');
  });
});

describe("root layout", () => {
  it("is noindex by default and renders Thai html with a skip link", async () => {
    const { default: RootLayout, metadata } = await import("@/app/layout");
    expect(metadata.robots).toEqual({ index: false, follow: false });
    expect(metadata.alternates).toBeUndefined();
    const html = renderToString(<RootLayout><p>child</p></RootLayout>);
    expect(html).toContain('lang="th"');
    expect(html).toContain('href="#main-content"');
    expect(html).toContain("<p>child</p>");
  });
});

describe("service flow diagram", () => {
  it("renders one box per workflow step and the first caption", () => {
    // React marks text boundaries with <!-- --> comments; compare the text only.
    const html = renderToString(<Home />).replace(/<!-- -->/g, "");
    expect(serviceFlow.nodes).toHaveLength(pseoService.workflow.length);
    expect(serviceFlow.nodes.every((node) => node.icon)).toBe(true);
    expect(html).toContain('id="flow"');
    expect(html).toContain(esc(serviceFlow.steps[0].text));
    expect(html).toContain("1 / " + serviceFlow.steps.length);
  });
});
