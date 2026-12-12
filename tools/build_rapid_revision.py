"""Build data/data-rapid-revision.js from revision/unit*-rapid-revision.html.

Extracts every .blk study block cleanly into a structured JavaScript data file
so the website's Rapid Revision section works 100% offline, via file://, and in
both light and dark themes, while keeping the Large-Print PDFs linked for
in-app viewing and download.

Usage:
    python tools/build_rapid_revision.py
"""
import html as html_lib
import json
import os
import re
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REV_DIR = os.path.join(ROOT, "revision")
OUT_PATH = os.path.join(ROOT, "data", "data-rapid-revision.js")

UNITS = [
    {
        "id": "unit-1",
        "unitNo": 1,
        "paper": "Paper I",
        "paperMarks": "Theory 100 + Pract 60",
        "title": "Biostatistics and Computer Application",
        "shortTitle": "Biostatistics & Computers",
        "subtitle": "Formula vaults for central tendency, dispersion & distributions; test-selection tree; chi-square, CRD/RBD & ANOVA skeleton; DBMS & MS-Excel.",
        "headsCount": 22,
        "htmlFile": "unit1-rapid-revision.html",
        "pdfUrl": "revision/pdf/AGB-Unit1-Biostatistics-LARGE.pdf",
        "pdfName": "AGB-Unit1-Biostatistics-LARGE.pdf",
        "pdfPages": 16,
        "pdfSize": "700 KB",
        "tone": "blue",
        "highlights": [
            "Chi-square test, df & Yates correction",
            "CRD vs RBD & ANOVA skeleton",
            "Binomial, Poisson & Normal curves",
            "SD vs SE & Coefficient of Variation",
        ],
    },
    {
        "id": "unit-2",
        "unitNo": 2,
        "paper": "Paper I",
        "paperMarks": "Theory 100 + Pract 60",
        "title": "Principles of Animal and Population Genetics",
        "shortTitle": "Animal & Population Genetics",
        "subtitle": "Mitosis vs meiosis, modified Mendelian ratios, linkage maps, aberrations & cytogenetics, Hardy-Weinberg, variance tree, h² & repeatability.",
        "headsCount": 29,
        "htmlFile": "unit2-rapid-revision.html",
        "pdfUrl": "revision/pdf/AGB-Unit2-Genetics-LARGE.pdf",
        "pdfName": "AGB-Unit2-Genetics-LARGE.pdf",
        "pdfPages": 18,
        "pdfSize": "771 KB",
        "tone": "teal",
        "highlights": [
            "Modified Mendelian epistasis ratios",
            "Sex-linked vs limited vs influenced",
            "Hardy-Weinberg equilibrium & forces",
            "Variance components, h² & repeatability",
        ],
    },
    {
        "id": "unit-3",
        "unitNo": 3,
        "paper": "Paper II",
        "paperMarks": "Theory 100 + Pract 60",
        "title": "Principles of Animal Breeding",
        "shortTitle": "Principles of Animal Breeding",
        "subtitle": "Delta-G & factors, selection bases & methods, inbreeding & heterosis, species strategies, sire evaluation & BLUP, ONBS, AnGR, pets & wildlife.",
        "headsCount": 28,
        "htmlFile": "unit3-rapid-revision.html",
        "pdfUrl": "revision/pdf/AGB-Unit3-Breeding-LARGE.pdf",
        "pdfName": "AGB-Unit3-Breeding-LARGE.pdf",
        "pdfPages": 18,
        "pdfSize": "769 KB",
        "tone": "purple",
        "highlights": [
            "Selection response (ΔG) & 8 factors",
            "Bases & multi-trait selection methods",
            "Inbreeding (F), heterosis & RS/RRS",
            "BLUP, ONBS, species plans & AnGR",
        ],
    },
]

TONE_CLASSES = {"teal", "purple", "amber", "coral", "sage"}


class BlockExtractor(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.in_page = False
        self.current_page_no = 0
        self.current_runner = ""
        self.in_runner = False
        self.runner_buf = []
        self.in_blk = False
        self.blk_depth = 0
        self.blk_classes = []
        self.blk_buf = []
        self.blocks = []

    def handle_starttag(self, tag, attrs):
        attr_dict = dict(attrs)
        cls = (attr_dict.get("class") or "").split()
        if tag == "section" and "page" in cls:
            self.in_page = True
            self.current_page_no += 1
            self.current_runner = ""
            return
        if not self.in_page:
            return
        if tag == "div" and "runner" in cls and not self.in_blk:
            self.in_runner = True
            self.runner_buf = []
            return
        if self.in_runner:
            self.runner_buf.append(self.get_starttag_text())
            return
        if tag == "div" and "blk" in cls and not self.in_blk:
            self.in_blk = True
            self.blk_depth = 1
            self.blk_classes = cls
            self.blk_buf = [self.get_starttag_text()]
            return
        if self.in_blk:
            if tag == "div":
                self.blk_depth += 1
            self.blk_buf.append(self.get_starttag_text())

    def handle_endtag(self, tag):
        if tag == "section" and self.in_page:
            self.in_page = False
            return
        if self.in_runner:
            if tag == "div":
                self.in_runner = False
                raw = "".join(self.runner_buf)
                rn = re.search(r'<span class="rn">(.*?)</span>', raw, re.S)
                txt = rn.group(1) if rn else raw
                self.current_runner = re.sub(r"<[^>]+>", " ", txt).strip()
            else:
                self.runner_buf.append(f"</{tag}>")
            return
        if self.in_blk:
            self.blk_buf.append(f"</{tag}>")
            if tag == "div":
                self.blk_depth -= 1
                if self.blk_depth == 0:
                    self.in_blk = False
                    self.blocks.append(
                        (
                            self.current_page_no,
                            self.current_runner,
                            self.blk_classes,
                            "".join(self.blk_buf),
                        )
                    )

    def handle_data(self, data):
        if self.in_runner:
            self.runner_buf.append(data)
        elif self.in_blk:
            self.blk_buf.append(data)

    def handle_entityref(self, name):
        s = f"&{name};"
        if self.in_runner:
            self.runner_buf.append(s)
        elif self.in_blk:
            self.blk_buf.append(s)

    def handle_charref(self, name):
        s = f"&#{name};"
        if self.in_runner:
            self.runner_buf.append(s)
        elif self.in_blk:
            self.blk_buf.append(s)


def clean_inline_print_styles(html):
    # Strip tiny fixed pt font-size rules from print layout so responsive CSS controls sizing.
    def repl(match):
        style_val = match.group(1)
        cleaned = re.sub(r"\bfont-size\s*:\s*[\d.]+pt\s*;?", "", style_val, flags=re.I)
        cleaned = re.sub(r"\s{2,}", " ", cleaned).strip(" ;")
        return f'style="{cleaned}"' if cleaned else ""

    html = re.sub(r'style="([^"]*)"', repl, html)
    return html


def split_block(unit_id, idx, page_no, runner, cls_list, block_html):
    # Extract .bh and .bb inside the outer <div class="blk ...">...</div>
    bh_match = re.search(r'<div class="bh">(.*?)</div>', block_html, re.S)
    bh_raw = bh_match.group(1) if bh_match else ""
    badge_match = re.search(r'<span class="n">(.*?)</span>', bh_raw, re.S)
    badge = re.sub(r"<[^>]+>", "", badge_match.group(1)).strip() if badge_match else str(idx)
    title_html = re.sub(r'<span class="n">.*?</span>', "", bh_raw, count=1, flags=re.S).strip()
    # Preserve inline sub/sup without injecting spaces (e.g., N<sub>e</sub> -> Nₑ)
    sub_map = str.maketrans("0123456789aeoix", "₀₁₂₃₄₅₆₇₈₉ₐₑₒᵢₓ")
    title_html = re.sub(r"<sub>(.*?)</sub>", lambda m: m.group(1).translate(sub_map), title_html, flags=re.S | re.I)
    title_html = re.sub(r"<sup>(.*?)</sup>", lambda m: m.group(1), title_html, flags=re.S | re.I)
    title_plain = re.sub(r"<[^>]+>", " ", title_html)
    title_plain = html_lib.unescape(re.sub(r"\s+", " ", title_plain).strip())

    # Extract body inside <div class="bb">...</div> (up to the closing </div> of .blk)
    bb_idx = block_html.find('<div class="bb">')
    if bb_idx != -1:
        inner = block_html[bb_idx + len('<div class="bb">'):]
        # Strip the two trailing </div> tags (.bb and .blk)
        inner = re.sub(r"</div>\s*</div>\s*$", "", inner.strip(), flags=re.S).strip()
    else:
        inner = block_html

    inner = clean_inline_print_styles(inner)

    tone = "blue"
    for c in cls_list:
        if c in TONE_CLASSES:
            tone = c
            break

    is_map = badge.upper() == "MAP"
    is_last10 = "LAST-10-MINUTES" in title_plain.upper() or "OBJECTIVE AMMUNITION" in title_plain.upper()
    is_high_yield = ("★" in title_plain) or (badge == "★") or is_last10
    has_trap = 'class="call trap"' in inner
    has_formula = 'class="fx' in inner
    has_gold = 'class="call gold"' in inner
    has_why = 'class="call why"' in inner
    has_mnem = 'class="call mnem"' in inner
    has_fixed = ('tag-fixed' in inner) or ('fixed-line' in inner)
    has_added = ('tag-new' in inner) or ('added-line' in inner)

    plain_text = re.sub(r"<[^>]+>", " ", inner)
    plain_text = html_lib.unescape(re.sub(r"\s+", " ", plain_text).strip())

    return {
        "id": f"{unit_id}-b{idx:02d}",
        "index": idx,
        "page": page_no,
        "section": html_lib.unescape(runner) if runner else ("Unit Overview" if page_no == 1 else "Last-10-Minutes Sweep" if page_no == 6 else f"Page {page_no}"),
        "badge": badge,
        "title": title_plain,
        "tone": tone,
        "isMap": is_map,
        "isHighYield": is_high_yield,
        "isLast10Min": is_last10,
        "hasTrap": has_trap,
        "hasFormula": has_formula,
        "hasGold": has_gold,
        "hasWhy": has_why,
        "hasMnem": has_mnem,
        "hasFixed": has_fixed,
        "hasAdded": has_added,
        "snippet": plain_text[:200],
        "bodyHtml": inner,
    }


def main():
    out_units = []
    for u in UNITS:
        src = os.path.join(REV_DIR, u["htmlFile"])
        html = open(src, encoding="utf-8").read()
        ext = BlockExtractor()
        ext.feed(html)

        blocks = []
        for idx, (page_no, runner, cls_list, block_html) in enumerate(ext.blocks, 1):
            blocks.append(split_block(u["id"], idx, page_no, runner, cls_list, block_html))

        unit_obj = {k: v for k, v in u.items() if k != "htmlFile"}
        pdf_abs = os.path.join(ROOT, u["pdfUrl"].replace("/", os.sep))
        if os.path.exists(pdf_abs):
            pdf_bytes = open(pdf_abs, "rb").read()
            pages = len(re.findall(rb"/Type\s*/Page\b(?!s)", pdf_bytes))
            if pages > 0:
                unit_obj["pdfPages"] = pages
            unit_obj["pdfSize"] = f"{round(len(pdf_bytes) / 1024)} KB"
        unit_obj["blocksCount"] = len(blocks)
        unit_obj["sheetPages"] = ext.current_page_no
        unit_obj["blocks"] = blocks
        out_units.append(unit_obj)
        print(f"Extracted {u['id']}: {len(blocks)} blocks across {ext.current_page_no} sheet pages")

    banner = (
        "/* ============================================================\n"
        "   data-rapid-revision.js  —  AGB Rapid Revision Sheets\n"
        "   Generated by tools/build_rapid_revision.py from revision/unit*-rapid-revision.html\n"
        "   ============================================================ */\n"
        "window.rapidRevisionData = "
    )
    payload = banner + json.dumps(out_units, ensure_ascii=False, indent=2) + ";\n"
    with open(OUT_PATH, "w", encoding="utf-8") as fh:
        fh.write(payload)
    print("Wrote", OUT_PATH, f"({os.path.getsize(OUT_PATH):,} bytes)")


if __name__ == "__main__":
    main()
