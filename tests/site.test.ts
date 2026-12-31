import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { buildWhatsAppUrl } from "../src/lib/whatsapp.ts";
import {
  BRAND_DISPLAY,
  CONTACT_NUMBERS,
  HAVAN_SUBMENU_ITEMS,
  HERO_SLIDES,
  NAV_ITEMS,
  SANSTHA_INFO,
} from "../src/lib/constants.ts";
import {
  GALLERY_PHOTOS,
  GALLERY_VIDEOS,
  PREVIOUS_WORK_CONTENT,
} from "../src/lib/gallery-data.ts";
import { KATHA_PAGE_CONTENT } from "../src/lib/katha-data.ts";
import { CONTACT_CONTENT } from "../src/lib/contact-data.ts";
import { MANDIR_HISTORY_CONTENT } from "../src/lib/mandir-data.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const APP_DIR = path.join(ROOT, "src/app");

function fileMd5(relUrl: string): string {
  const disk = path.join(PUBLIC_DIR, relUrl.replace(/^\//, ""));
  assert.ok(fs.existsSync(disk), `Missing public asset on disk: ${relUrl}`);
  return crypto.createHash("md5").update(fs.readFileSync(disk)).digest("hex");
}

function collectSrcFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectSrcFiles(full));
    else if (/\.(ts|tsx|css)$/.test(entry.name)) out.push(full);
  }
  return out;
}

describe("WhatsApp URL helper", () => {
  it("encodes Devanagari text and preserves digits cleanly", () => {
    const url = buildWhatsAppUrl("919414569956", "जय माँ बगलामुखी!");
    assert.ok(url.startsWith("https://wa.me/919414569956?text="));
    assert.equal(decodeURIComponent(url.split("?text=")[1]), "जय माँ बगलामुखी!");
  });
});

describe("Contact & navigation integrity", () => {
  it("keeps phone display strings aligned with tel: and whatsapp digits", () => {
    const digits = (s: string) => s.replace(/\D/g, "");
    assert.equal(digits(CONTACT_NUMBERS.primaryDisplay), digits(CONTACT_NUMBERS.primaryTel));
    assert.equal(digits(CONTACT_NUMBERS.secondaryDisplay), digits(CONTACT_NUMBERS.secondaryTel));
    assert.equal(CONTACT_NUMBERS.whatsappDigits, digits(CONTACT_NUMBERS.primaryTel));
  });

  it("maps every primary route in NAV_ITEMS and HAVAN_SUBMENU_ITEMS to an App Router page", () => {
    const expectedOrder = ["/", "/about", "/havan-puja", "/katha", "/gallery", "/contact"];
    assert.deepEqual(
      NAV_ITEMS.map((i) => i.href),
      expectedOrder
    );

    for (const item of [...NAV_ITEMS, ...HAVAN_SUBMENU_ITEMS]) {
      const route = item.href.split("#")[0] || "/";
      const pageFile =
        route === "/"
          ? path.join(APP_DIR, "page.tsx")
          : path.join(APP_DIR, route.replace(/^\//, ""), "page.tsx");
      assert.ok(fs.existsSync(pageFile), `Missing page.tsx for route ${item.href}`);
    }
  });
});

describe("Gallery deduplication & caching", () => {
  it("contains only unique photo & video IDs, paths, and file contents (MD5)", () => {
    const all = [...GALLERY_PHOTOS, ...GALLERY_VIDEOS];
    const ids = new Set<string>();
    const paths = new Set<string>();
    const hashes = new Set<string>();

    for (const item of all) {
      assert.ok(!ids.has(item.id), `Duplicate gallery id: ${item.id}`);
      assert.ok(!paths.has(item.src), `Duplicate gallery src: ${item.src}`);
      const hash = fileMd5(item.src);
      assert.ok(!hashes.has(hash), `Duplicate file content (MD5) for: ${item.src}`);
      ids.add(item.id);
      paths.add(item.src);
      hashes.add(hash);
    }
  });

  it("reuses canonical cached URLs on Home preview slider (no /previous_havan-katha/)", () => {
    for (const lang of ["hi", "en"] as const) {
      for (const item of PREVIOUS_WORK_CONTENT[lang].items) {
        assert.ok(
          !item.src.startsWith("/previous_havan-katha/"),
          `Home preview still references duplicate folder: ${item.src}`
        );
        fileMd5(item.src);
      }
    }
  });
});

describe("Static media integrity", () => {
  it("verifies every referenced /images/* and /videos/* asset exists on disk", () => {
    const srcFiles = collectSrcFiles(path.join(ROOT, "src"));
    const refs = new Set<string>();
    for (const file of srcFiles) {
      const txt = fs.readFileSync(file, "utf8");
      for (const m of txt.matchAll(/"(\/(?:images|videos)\/[^"]+)"/g)) {
        if (!m[1].endsWith("/")) refs.add(m[1]);
      }
    }
    assert.ok(refs.size > 20, "Expected at least 20 static asset references");
    for (const ref of refs) {
      const disk = path.join(PUBLIC_DIR, ref.replace(/^\//, ""));
      assert.ok(fs.existsSync(disk), `Broken media reference in src/: ${ref}`);
    }
    for (const slide of HERO_SLIDES) {
      fileMd5(slide.desktopSrc);
      fileMd5(slide.mobileSrc);
    }
  });
});

describe("Bilingual (hi / en) parity", () => {
  it("keeps equal lengths for structured lists across Hindi and English", () => {
    assert.ok(BRAND_DISPLAY.hi.name && BRAND_DISPLAY.en.name);
    assert.ok(SANSTHA_INFO.hi.address && SANSTHA_INFO.en.address);
    assert.equal(PREVIOUS_WORK_CONTENT.hi.items.length, PREVIOUS_WORK_CONTENT.en.items.length);
    assert.equal(KATHA_PAGE_CONTENT.hi.hero.slides.length, KATHA_PAGE_CONTENT.en.hero.slides.length);
    assert.equal(KATHA_PAGE_CONTENT.hi.programs.items.length, KATHA_PAGE_CONTENT.en.programs.items.length);
    assert.equal(KATHA_PAGE_CONTENT.hi.sevenDay.steps.length, KATHA_PAGE_CONTENT.en.sevenDay.steps.length);
    assert.equal(MANDIR_HISTORY_CONTENT.hi.slides.length, MANDIR_HISTORY_CONTENT.en.slides.length);
    assert.equal(CONTACT_CONTENT.hi.form.categories.length, CONTACT_CONTENT.en.form.categories.length);
    assert.equal(CONTACT_CONTENT.hi.routes.distances.length, CONTACT_CONTENT.en.routes.distances.length);
    assert.equal(CONTACT_CONTENT.hi.routes.stations.length, CONTACT_CONTENT.en.routes.stations.length);
  });
});
