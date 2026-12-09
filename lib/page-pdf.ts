/**
 * Admin "Share as PDF": saves the current page, laid out as it is on screen,
 * as an A4 PDF with working links.
 *
 * The page is captured once as an SVG (the browser renders it, so every CSS
 * effect survives) and each PDF page is drawn from a slice of it. Slicing a
 * vector image keeps pages sharp however long the page is, where one giant
 * canvas would hit the browser's size limit and be scaled down.
 *
 * The capture libraries load only when an export starts, so importing this
 * module costs visitors nothing.
 */

import type { ThemeColorToken } from "@/lib/theme";

const A4 = { width: 210, height: 297 }; // mm
/** Page margins (mm). The top and bottom ones hold the letterhead. */
const MARGIN = { top: 30, bottom: 27, side: 15 };
/** A CSS px at its natural print size (96 per inch). */
const MM_PER_CSS_PX = 25.4 / 96;
/** A typographic point (mm). */
const MM_PER_PT = 25.4 / 72;
/** Helvetica's capital height, as a share of its font size. */
const CAP_HEIGHT = 0.718;
/** Pixel width each PDF page is rendered at — about 225 dpi inside the margins. */
const RENDER_WIDTH = 1600;
const JPEG_QUALITY = 0.85;
/** How much of what follows a heading (CSS px) must share its page. */
const KEEP_WITH_HEADING = 120;
/** Window width (CSS px) a narrower screen's export is laid out for: a desktop's, with every breakpoint on. */
const DESKTOP_WIDTH = 1280;

interface Box {
  top: number;
  bottom: number;
}

/**
 * What a measured box is, which decides how readily a page end may cut it:
 * a line of text, an image or chart, an element with text of its own (a
 * paragraph, a list item), a drawn box (a bordered or shaded card, a table
 * row), a plain wrapper around other blocks, or a heading together with the
 * start of what it introduces.
 */
type Kind = "line" | "atom" | "text" | "card" | "wrapper" | "heading";

interface Piece extends Box {
  kind: Kind;
}

interface LinkBox {
  x: number;
  y: number;
  width: number;
  height: number;
  url: string;
}

interface Capture {
  svg: SVGElement;
  width: number;
  height: number;
  boxes: Piece[];
  keeps: Box[];
  links: LinkBox[];
}

type Rgb = [number, number, number];

/**
 * Letterhead colours, taken from the site theme: its secondary colour for the
 * tour name, phone number and website, muted text for labels, the primary
 * colour for the page number, and the border colour a shade darker so the
 * rules survive printing.
 */
interface Ink {
  brand: Rgb;
  muted: Rgb;
  accent: Rgb;
  rule: Rgb;
}

/**
 * What goes on the letterhead of every page. Header: the company logo with
 * `registrationLabel` over `registrationNumber` beside it, then `title` in the
 * middle, then `contactLabel` over `contactNumber`, which links to
 * `contactUrl`. Footer: the logo beside `website`, which links to
 * `websiteUrl`, then the page number, then `location`.
 */
export interface PdfOptions {
  fileName: string;
  title: string;
  registrationLabel: string;
  registrationNumber: string;
  contactLabel: string;
  contactNumber: string;
  contactUrl: string;
  website: string;
  websiteUrl: string;
  location: string;
}

export async function downloadPagePdf(options: PdfOptions): Promise<void> {
  const [{ domToForeignObjectSvg }, { jsPDF }, theme, logo] = await Promise.all([
    import("modern-screenshot"),
    import("jspdf"),
    import("@/lib/theme"),
    loadLogo(),
  ]);
  const ink = themeInk(theme);

  const { svg, width, height, boxes, keeps, links } = await capturePage(domToForeignObjectSvg);
  const image = await loadSvg(svg);

  // The page is captured 680px wide on any screen (.pdf-capture in
  // globals.css), which at natural print size fills the width between the
  // margins. It is scaled down if ever wider, and never blown up.
  const area = { width: A4.width - 2 * MARGIN.side, height: A4.height - MARGIN.top - MARGIN.bottom };
  const mm = Math.min(area.width / width, MM_PER_CSS_PX);
  const left = (A4.width - width * mm) / 2;
  const pageHeight = area.height / mm; // CSS px of page content per A4 page
  const starts = pageStarts(boxes, keeps, height, pageHeight);  const scale = Math.min(3, RENDER_WIDTH / width);

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(pageHeight * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D context unavailable");

  // Safari draws images inside an SVG only once they have been drawn before.
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  await new Promise((resolve) => setTimeout(resolve, 100));

  const pdf = new jsPDF({ unit: "mm", format: "a4", compress: true });
  starts.forEach((start, i) => {
    const end = starts[i + 1] ?? height;
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, start, width, end - start, 0, 0, canvas.width, (end - start) * scale);

    if (i > 0) pdf.addPage();
    pdf.addImage(canvas.toDataURL("image/jpeg", JPEG_QUALITY), "JPEG", left, MARGIN.top, width * mm, area.height, undefined, "FAST");
    for (const link of links) {
      if (link.y < start || link.y >= end) continue;
      pdf.link(left + link.x * mm, MARGIN.top + (link.y - start) * mm, link.width * mm, Math.min(link.height, end - link.y) * mm, {
        url: link.url,
      });
    }
  });

  for (let page = 1; page <= pdf.getNumberOfPages(); page++) {
    pdf.setPage(page);
    drawLetterhead(pdf, options, ink, logo, page);
  }
  pdf.save(options.fileName);
}

type Pdf = InstanceType<typeof import("jspdf").jsPDF>;

/**
 * The theme's colours as this page has them, a saved theme's :root rule
 * included (lib/theme.ts). A canvas reads any CSS colour back as #rrggbb,
 * whatever form the stylesheet wrote it in; one it can't read is left at the
 * default.
 */
function themeInk(theme: typeof import("@/lib/theme")): Ink {
  const style = getComputedStyle(document.documentElement);
  const context = document.createElement("canvas").getContext("2d");
  const hex = (token: ThemeColorToken): string => {
    const fallback = theme.DEFAULT_THEME_COLORS[token];
    if (!context) return fallback;
    context.fillStyle = fallback;
    context.fillStyle = style.getPropertyValue(`--color-${token}`).trim();
    return theme.normalizeHex(context.fillStyle) ?? fallback;
  };
  const rgb = (value: string): Rgb => {
    const n = parseInt(value.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  return {
    brand: rgb(hex("secondary")),
    muted: rgb(hex("text-muted")),
    accent: rgb(hex("primary")),
    rule: rgb(theme.shadesOf(hex("border")).dark),
  };
}

/** Header and footer of one page, spanning the side margins. */
function drawLetterhead(pdf: Pdf, options: PdfOptions, ink: Ink, logo: Uint8Array | null, page: number) {
  const left = MARGIN.side;
  const right = A4.width - MARGIN.side;
  const middle = A4.width / 2;

  // Header: logo and registration number | tour name | call / WhatsApp.
  if (logo) pdf.addImage(logo, "PNG", left, 9, 14, 14, "logo", "FAST");

  // Set like the contact block opposite, so the two sides of the header match.
  const registrationX = logo ? left + 17 : left;
  pdf.setFont("helvetica", "normal").setFontSize(7.5);
  pdf.setTextColor(...ink.muted);
  pdf.text(options.registrationLabel, registrationX, 14.8);
  pdf.setFont("helvetica", "bold").setFontSize(9.5);
  pdf.setTextColor(...ink.brand);
  pdf.text(options.registrationNumber, registrationX, 19.4);

  pdf.setFont("helvetica", "bold").setFontSize(11);
  pdf.setTextColor(...ink.brand);
  const titleLines = headerLines(pdf, options.title, 105);
  titleLines.forEach((line, i) => {
    pdf.text(line, middle, 17.4 - ((titleLines.length - 1) * 4.8) / 2 + i * 4.8, { align: "center" });
  });

  pdf.setFont("helvetica", "normal").setFontSize(7.5);
  pdf.setTextColor(...ink.muted);
  pdf.text(options.contactLabel, right, 14.8, { align: "right" });
  pdf.setFont("helvetica", "bold").setFontSize(9.5);
  pdf.setTextColor(...ink.brand);
  pdf.textWithLink(options.contactNumber, right, 19.4, { align: "right", url: options.contactUrl });

  // Rules under the header and over the footer, between them and the content.
  pdf.setDrawColor(...ink.rule);
  pdf.setLineWidth(0.3);
  pdf.line(left, 26, right, 26);
  pdf.line(left, A4.height - 23.5, right, A4.height - 23.5);

  // Footer: logo and website | page number | location.
  const base = A4.height - 13;
  pdf.setFont("helvetica", "normal").setFontSize(8);
  let x = left;
  if (logo) {
    pdf.addImage(logo, "PNG", left, base - 6, 8.5, 8.5, "logo", "FAST");
    x += 10.5;
  }
  pdf.setTextColor(...ink.brand);
  pdf.textWithLink(options.website, x, base, { url: options.websiteUrl });
  pdf.setTextColor(...ink.muted);
  pdf.text(options.location, right, base, { align: "right" });
  // Centred on the capitals of the footer text either side.
  drawPageNumber(pdf, ink, middle, base - (CAP_HEIGHT * 8 * MM_PER_PT) / 2, page);
}

/**
 * The tour name in at most two lines of `maxWidth` mm. Two lines are split at
 * the word that makes them closest in length rather than leaving one word on
 * its own; a name too long even for that is cut short with an ellipsis.
 */
function headerLines(pdf: Pdf, text: string, maxWidth: number): string[] {
  if (pdf.getTextWidth(text) <= maxWidth) return [text];
  const words = text.split(/\s+/);
  let best: string[] | null = null;
  let bestWidth = Infinity;
  for (let i = 1; i < words.length; i++) {
    const lines = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
    const width = Math.max(...lines.map((line) => pdf.getTextWidth(line)));
    if (width <= maxWidth && width < bestWidth) {
      best = lines;
      bestWidth = width;
    }
  }
  if (best) return best;
  const [first, second] = pdf.splitTextToSize(text, maxWidth) as string[];
  return [first, `${second.replace(/\s+\S*$/, "")}…`];
}

/**
 * The page number, white on a disc in the theme's primary colour like the
 * site's buttons, its digits centred on `cy`. A number too wide for the disc
 * stretches it into a pill.
 */
function drawPageNumber(pdf: Pdf, ink: Ink, cx: number, cy: number, page: number) {
  const text = String(page);
  const size = 9;
  const height = 7;
  pdf.setFont("helvetica", "bold").setFontSize(size);
  const width = Math.max(height, pdf.getTextWidth(text) + 3.2);
  pdf.setFillColor(...ink.accent);
  // jsPDF's rounded rectangle makes a lumpy circle, so a disc is drawn as one.
  if (width === height) pdf.circle(cx, cy, height / 2, "F");
  else pdf.roundedRect(cx - width / 2, cy - height / 2, width, height, height / 2, height / 2, "F");
  pdf.setTextColor(255, 255, 255);
  pdf.text(text, cx, cy + (CAP_HEIGHT * size * MM_PER_PT) / 2, { align: "center" });
}

/**
 * The company logo from site settings, as a PNG for the letterhead. Fetched
 * fresh at export time; the letterhead goes without it if it can't be had.
 */
async function loadLogo(): Promise<Uint8Array | null> {
  try {
    const { url } = (await (await fetch("/api/logo")).json()) as { url: string | null };
    if (!url) return null;
    const response = await fetch(url.replace("/image/upload/", "/image/upload/f_png,h_240/"));
    return response.ok ? new Uint8Array(await response.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

/**
 * Puts the page in its finished state, captures it, and puts it back the way
 * the reader left it.
 */
async function capturePage(
  domToForeignObjectSvg: typeof import("modern-screenshot").domToForeignObjectSvg
): Promise<Capture> {
  const root = document.body;
  const scrollY = window.scrollY;
  const undo: Array<() => void> = [];

  try {
    // Every reveal landed and the parts marked data-pdf-hide gone (.pdf-capture in globals.css).
    const html = document.documentElement;
    html.classList.add("pdf-capture");
    undo.push(() => html.classList.remove("pdf-capture"));

    // A phone or tablet gets the desktop layout, so the PDF is the same from any screen.
    if (window.innerWidth < DESKTOP_WIDTH) undo.push(layOutAsDesktop());

    // Collapsed itinerary days and FAQs can't be clicked open on paper.
    for (const details of document.querySelectorAll<HTMLDetailsElement>("main details:not([open])")) {
      details.open = true;
      undo.push(() => {
        details.open = false;
      });
    }

    // Sticky elements must sit where they are in the flow, not pinned to
    // wherever the reader had scrolled.
    window.scrollTo({ top: 0, behavior: "instant" });

    await loadImages(root);

    const rect = root.getBoundingClientRect();
    const width = Math.round(rect.width);
    const height = Math.ceil(rect.height);
    const { boxes, keeps, links, marked } = measure(root, width);
    undo.push(() => {
      for (const element of marked) {
        element.removeAttribute(ONE_LINE);
        element.removeAttribute(ONE_ROW);
        element.removeAttribute(MARGIN_BELOW);
      }
    });

    const svg = await domToForeignObjectSvg(root, {
      width,
      height,
      backgroundColor: "#ffffff",
      // The library drops the root's own margins, which would leave <body>
      // with the browser's default 8px and shift the whole page right.
      style: { margin: "0" },
      filter: (node) => !(node instanceof Element) || !isLeftOut(node),
      onCloneEachNode: (cloned) => {
        clearRevealLeftovers(cloned);
        keepLines(cloned);
        keepMargins(cloned);
      },
    });
    return { svg, width, height, boxes, keeps, links };
  } finally {
    for (const step of undo.reverse()) step();
    window.scrollTo({ top: scrollY, behavior: "instant" });
  }
}

/**
 * Makes every media query on the window's width answer as it would
 * DESKTOP_WIDTH wide (Tailwind's sm: to xl: on, max-*: off), and returns what
 * puts them back. The capture copies each element's computed style, so it
 * comes out laid out as on a desktop whatever the window's real width.
 */
function layOutAsDesktop(): () => void {
  const changed: Array<[media: MediaList, text: string]> = [];
  const visit = (rules: CSSRuleList) => {
    for (const rule of rules) {
      if (rule instanceof CSSMediaRule) {
        const holds = holdsOnDesktop(rule.media.mediaText);
        if (holds !== null) {
          changed.push([rule.media, rule.media.mediaText]);
          rule.media.mediaText = holds ? "all" : "not all";
        }
      }
      // Media rules nest inside layers, other media rules and (in Tailwind's output) style rules.
      if ("cssRules" in rule) visit(rule.cssRules as CSSRuleList);
    }
  };
  for (const sheet of document.styleSheets) {
    try {
      visit(sheet.cssRules);
    } catch {
      // A stylesheet from another origin can't be read, and is left as it is.
    }
  }
  return () => {
    for (const [media, text] of changed) media.mediaText = text;
  };
}

const WIDTH_TEST = /^\(\s*(min-width\s*:|max-width\s*:|width\s*(?:>=|<=|>|<))\s*([\d.]+)(px|r?em)\s*\)$/i;

/**
 * Whether a media query on the window's width alone, such as Tailwind's
 * `(width >= 64rem)`, holds DESKTOP_WIDTH wide; null for any other query
 * (print, hover, reduced motion...), which is left alone.
 */
function holdsOnDesktop(query: string): boolean | null {
  let holds = true;
  for (const part of query.trim().split(/\s+and\s+/i)) {
    if (/^(only\s+)?(all|screen)$/i.test(part)) continue;
    const match = WIDTH_TEST.exec(part);
    if (!match) return null;
    const [, test, value, unit] = match;
    // A media query's rem and em are the browser's default 16px.
    const limit = Number(value) * (unit.toLowerCase() === "px" ? 1 : 16);
    const sign = /^min/i.test(test) ? ">=" : /^max/i.test(test) ? "<=" : test.replace(/^width\s*/i, "");
    if (sign === ">=") holds &&= DESKTOP_WIDTH >= limit;
    else if (sign === "<=") holds &&= DESKTOP_WIDTH <= limit;
    else if (sign === ">") holds &&= DESKTOP_WIDTH > limit;
    else holds &&= DESKTOP_WIDTH < limit;
  }
  return holds;
}

/**
 * Hidden parts (the header, footer, gallery and the rest marked data-pdf-hide)
 * are dropped from the capture rather than copied with their images, which
 * would cost time and memory for nothing. Fixed overlays (section nav,
 * floating buttons, this export's own progress screen) would otherwise land
 * on top of the first page.
 */
function isLeftOut(element: Element) {
  const { display, position } = getComputedStyle(element);
  // Only HTML: SVG <defs> can report display:none and still hold the
  // gradients a chart's shapes are filled with.
  return (display === "none" && element instanceof HTMLElement) || position === "fixed";
}

/**
 * The library clears each copy's inline style before applying the computed
 * one, but its loop skips properties as the list shrinks. A reveal the reader
 * hadn't scrolled to can then keep the opacity:0 the page parks it at, and
 * print blank although .pdf-capture shows it. Reveals, and itinerary or FAQ
 * panels that were closed at some point, are shown in full in the capture,
 * so their leftover inline values are dropped: opacity 1 and no transform
 * are the defaults, which the library never writes back.
 */
function clearRevealLeftovers(cloned: Node) {
  if (cloned instanceof HTMLElement && cloned.hasAttribute("data-reveal")) {
    cloned.style.removeProperty("opacity");
    cloned.style.removeProperty("transform");
  }
  if (cloned instanceof HTMLDetailsElement) {
    for (const panel of cloned.children) {
      if (panel instanceof HTMLDivElement) panel.style.removeProperty("opacity");
    }
  }
}

/** Marks something the export must keep on one page, such as the route map image with its heading. */
const KEEP = "data-pdf-keep";

/** Set by measure on what lay on one line on screen, for keepLines. */
const ONE_LINE = "data-pdf-one-line";
/** Set by measure on a wrapping flex container whose items lay in one row on screen, for keepLines. */
const ONE_ROW = "data-pdf-one-row";
/** Set by measure to the margin below an element that its last child's margin collapses into, for keepMargins. */
const MARGIN_BELOW = "data-pdf-margin-below";

/**
 * The capture lays the page out again inside the SVG, at 100% zoom, with
 * every box held at the size it measured on screen. In a browser zoomed to
 * anything else, text and gaps come out a fraction of a pixel wider there
 * (glyph widths are hinted for the size they are drawn at, and lengths snap
 * to a 1/64px grid). A heading, label or row of chips sized to fit its
 * content then pushes its last word or chip onto a second line, which prints
 * over whatever follows. What lay on one line on screen keeps to one line in
 * the capture, overflowing by that fraction of a pixel instead.
 */
function keepLines(cloned: Node) {
  if (!(cloned instanceof HTMLElement)) return;
  if (cloned.hasAttribute(ONE_LINE)) cloned.style.setProperty("text-wrap-mode", "nowrap");
  if (cloned.hasAttribute(ONE_ROW)) cloned.style.setProperty("flex-wrap", "nowrap");
}

/**
 * The capture also holds every box at the height it measured, and a margin
 * only collapses through the bottom of a box whose height is left to its
 * content. On screen, the bottom margin of an itinerary day's or an FAQ's
 * last part passes through the day and spaces it from the next one; in the
 * capture it stays inside, the days close up, and everything below them
 * moves up from where the page breaks were measured — enough to put a break
 * through a line. The box is given the margin it had on screen instead.
 */
function keepMargins(cloned: Node) {
  if (!(cloned instanceof HTMLElement)) return;
  const below = cloned.getAttribute(MARGIN_BELOW);
  if (below === null) return;
  cloned.style.setProperty("margin-bottom", below);
  cloned.style.setProperty("margin-block-end", below);
}

/**
 * The margin below `element` once its last child's bottom margin has
 * collapsed into its own, when that is bigger than its own; null otherwise.
 * The child's margin passes through only when it ends flush with the bottom
 * of the element — no padding or border between them.
 */
function collapsedMarginBelow(element: Element): number | null {
  const style = getComputedStyle(element);
  if (!/^(block|list-item)$/.test(style.display) || !/^(visible|clip)$/.test(style.overflowY)) return null;
  if (parseFloat(style.paddingBottom) > 0 || parseFloat(style.borderBottomWidth) > 0) return null;

  let last: Element | null = null;
  for (let child = element.lastChild; child; child = child.previousSibling) {
    if (child instanceof Text) {
      if (child.data.trim()) return null; // text after the last block: no margin reaches the edge
      continue;
    }
    if (!(child instanceof Element)) continue;
    const childStyle = getComputedStyle(child);
    if (childStyle.display === "none" || /^(absolute|fixed)$/.test(childStyle.position) || childStyle.float !== "none") continue;
    last = child;
    break;
  }
  if (!last || Math.abs(last.getBoundingClientRect().bottom - element.getBoundingClientRect().bottom) > 0.5) return null;

  const inner = Math.max(parseFloat(getComputedStyle(last).marginBottom) || 0, collapsedMarginBelow(last) ?? 0);
  return inner > (parseFloat(style.marginBottom) || 0) ? inner : null;
}

/** Lazy images below the fold haven't loaded yet: load the ones shown, waiting up to 15s. */
async function loadImages(root: HTMLElement) {
  const images = Array.from(root.querySelectorAll("img")).filter((image) => image.getClientRects().length > 0);
  for (const image of images) image.loading = "eager";
  await Promise.race([
    Promise.all(images.map((image) => image.decode().catch(() => undefined))),
    new Promise((resolve) => setTimeout(resolve, 15000)),
  ]);
}

/**
 * The vertical extent of every element and line of text, and every link, in
 * px from the top of the page — what page breaks are chosen around — and of
 * every element marked data-pdf-keep, which must not be split at all. Also
 * marks what lies on one line, and wrapping flex rows whose items lie in one
 * row, for keepLines, and boxes a child's margin collapses through, for
 * keepMargins, and returns the marked elements.
 */
function measure(root: HTMLElement, width: number) {
  const origin = root.getBoundingClientRect();
  const boxes: Piece[] = [];
  const keeps: Box[] = [];
  const links: LinkBox[] = [];
  const marked: Element[] = [];
  // Each line of text and each image or icon, in page order, and the run of
  // them inside each element.
  const inline: DOMRect[] = [];
  const runs: Array<[element: Element, first: number, end: number]> = [];
  const range = document.createRange();

  const visit = (node: Node) => {
    if (node instanceof Text) {
      if (!node.data.trim()) return;
      range.selectNodeContents(node);
      for (const line of range.getClientRects()) {
        if (!line.height) continue;
        boxes.push({ top: line.top - origin.top, bottom: line.bottom - origin.top, kind: "line" });
        inline.push(line);
      }
      return;
    }
    if (!(node instanceof Element) || isLeftOut(node)) return;

    const rect = node.getBoundingClientRect();
    if (rect.width && rect.height) {
      const top = rect.top - origin.top;
      boxes.push({ top, bottom: top + rect.height, kind: kindOf(node) });
      // A heading stays on the same page as the start of what it introduces.
      if (/^H[1-4]$/.test(node.tagName)) {
        boxes.push({ top, bottom: top + rect.height + KEEP_WITH_HEADING, kind: "heading" });
      }
      if (node.hasAttribute(KEEP)) keeps.push({ top, bottom: top + rect.height });

      const x = rect.left - origin.left;
      if (node instanceof HTMLAnchorElement && /^(https?|mailto|tel):/.test(node.href) && x < width && x + rect.width > 0) {
        links.push({ x, y: top, width: rect.width, height: rect.height, url: node.href });
      }
      if (node instanceof HTMLImageElement || node instanceof SVGSVGElement) inline.push(rect);

      const below = collapsedMarginBelow(node);
      if (below !== null) {
        node.setAttribute(MARGIN_BELOW, `${below}px`);
        marked.push(node);
      }
    }

    if (inOneRow(node)) {
      node.setAttribute(ONE_ROW, "");
      marked.push(node);
    }
    const first = inline.length;
    for (const child of node.childNodes) visit(child);
    runs.push([node, first, inline.length]);
  };
  for (const child of root.childNodes) visit(child);

  // Something starts a new line when it sits more than half its height above
  // or below the thing before it. breaks[i] counts the new lines up to inline[i].
  const breaks = [0];
  for (let i = 1; i < inline.length; i++) {
    const [before, after] = [inline[i - 1], inline[i]];
    const newLine = Math.abs(after.top - before.top) > Math.min(before.height, after.height) / 2;
    breaks.push(breaks[i - 1] + (newLine ? 1 : 0));
  }
  for (const [element, first, end] of runs) {
    if (end > first && breaks[end - 1] === breaks[first]) {
      element.setAttribute(ONE_LINE, "");
      marked.push(element);
    }
  }
  return { boxes, keeps, links, marked };
}

/** How a page end may treat an element's box (see Kind). */
function kindOf(element: Element): Kind {
  if (
    element instanceof HTMLImageElement ||
    element instanceof SVGSVGElement ||
    element instanceof HTMLCanvasElement ||
    element instanceof HTMLVideoElement
  ) {
    return "atom";
  }
  if (Array.from(element.childNodes).some((child) => child instanceof Text && child.data.trim())) return "text";
  const style = getComputedStyle(element);
  const ruled = (["Top", "Right", "Bottom", "Left"] as const).some(
    (side) => parseFloat(style[`border${side}Width`]) > 0 && !/^(none|hidden)$/.test(style[`border${side}Style`])
  );
  // Fully transparent in any colour syntax: rgba(…, 0), oklab(… / 0), transparent.
  const shaded = !/^transparent$|[,/]\s*0\)$/.test(style.backgroundColor) || style.backgroundImage !== "none";
  return ruled || shaded || style.boxShadow !== "none" ? "card" : "wrapper";
}

/** A wrapping flex row whose items all share one row: each overlaps the one before it vertically. */
function inOneRow(element: Element) {
  const { display, flexWrap, flexDirection } = getComputedStyle(element);
  if (!display.endsWith("flex") || flexWrap === "nowrap" || flexDirection.startsWith("column")) return false;
  const items = Array.from(element.children)
    .filter((item) => !isLeftOut(item) && getComputedStyle(item).position !== "absolute")
    .map((item) => item.getBoundingClientRect());
  return items.length > 1 && items.every((item, i) => i === 0 || (item.top < items[i - 1].bottom && items[i - 1].top < item.bottom));
}

/**
 * What a page end must keep whole, from the strictest rule to the last
 * resort. Each is tried in turn until one leaves a place to end the page.
 */
const BREAK_RULES: Array<{ endAt: "small" | "any"; whole: (kind: Kind) => boolean }> = [
  // Nothing small is cut — line, image, paragraph, card, wrapper or heading —
  // ending the page where one of them ends.
  { endAt: "small", whole: () => true },
  // The same, ending it anywhere something ends: below a tall photo, say.
  { endAt: "any", whole: () => true },
  // A plain wrapper may be split between the paragraphs or rows it holds.
  { endAt: "any", whole: (kind) => kind !== "wrapper" },
  // A paragraph or card may be split between its lines, but a heading still
  // goes with the start of what it introduces.
  { endAt: "any", whole: (kind) => kind === "line" || kind === "atom" || kind === "heading" },
  // Only lines of text and images are kept whole.
  { endAt: "any", whole: (kind) => kind === "line" || kind === "atom" },
];

/**
 * Where each PDF page begins. A page ends at the lowest point in its bottom
 * half that doesn't cut through anything — a line of text, an image, a card —
 * relaxing BREAK_RULES one at a time when no such point exists, so a line of
 * text is cut at the page edge only when nothing else is left. Something in
 * `keeps` that fits on a page is never cut: the page ends above it instead,
 * however much of the page that leaves empty.
 */
function pageStarts(boxes: Piece[], keeps: Box[], total: number, pageHeight: number): number[] {
  // Anything taller than this is cut wherever it falls: keeping it whole
  // would leave pages half empty.
  const solid = boxes.filter((box) => box.bottom - box.top < pageHeight * 0.4);
  const starts = [0];
  const lowestFirst = (ys: number[]) => [...new Set(ys)].sort((a, b) => b - a);

  for (let top = 0; top + pageHeight < total; ) {
    const limit = top + pageHeight;
    const floor = top + pageHeight / 2;
    const nearby = solid.filter((box) => box.bottom > floor && box.top < limit);
    // Where the page may end: at the foot of something small, or of anything.
    const ends = {
      small: lowestFirst(nearby.map((box) => box.bottom).filter((y) => y <= limit)),
      any: lowestFirst(boxes.map((box) => box.bottom).filter((y) => y > floor && y <= limit)),
    };
    let cut = limit;
    for (const rule of BREAK_RULES) {
      const whole = nearby.filter((box) => rule.whole(box.kind));
      const end = ends[rule.endAt].find((y) => !whole.some((box) => box.top < y && y < box.bottom));
      if (end !== undefined) {
        // The canvas samples a pixel either side of each slice, so a page
        // starting exactly at the foot of a photo would open with a line of
        // it. End halfway down the blank space below instead.
        const next = Math.min(limit, ...boxes.filter((box) => box.top >= end && box.kind !== "wrapper" && box.kind !== "heading").map((box) => box.top));
        cut = (end + next) / 2;
        break;
      }
    }
    const kept = keeps.find((box) => box.top > top && box.top < cut && cut < box.bottom && box.bottom - box.top <= pageHeight);
    if (kept) cut = kept.top;
    starts.push(cut);
    top = cut;
  }
  return starts;
}

async function loadSvg(svg: SVGElement): Promise<HTMLImageElement> {
  // Control characters make the SVG fail to parse (the same clean-up
  // modern-screenshot applies to its own output).
  const markup = new XMLSerializer()
    .serializeToString(svg)
    .replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF￾￿]/gu, "");
  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
  await image.decode();
  return image;
}
