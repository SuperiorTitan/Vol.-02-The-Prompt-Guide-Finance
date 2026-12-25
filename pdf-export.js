// The Prompt Guide: Finance — Zero-Dependency Real PDF 1.4 Exporter
// Generates a clean, multi-page offline PDF customized to the user's active tool,
// with embedded high-DPI charts and explicit Educational / Not Financial Advice colophon on every page.

(function () {
  function toWinAnsi(str, stripMd) {
    let s = String(str || "");
    if (stripMd) {
      s = s.replace(/`([^`]+)`/g, "$1")
           .replace(/\*\*([^\s*](?:[^*]*[^\s*])?)\*\*/g, "$1")
           .replace(/(^|[\s([{"'—–-])\*([^\s*=](?:[^*]*[^\s*])?)\*(?=$|[\s.,;:!?)\]}"'—–-])/g, "$1$2");
    }
    return s
      .replace(/[—–−]/g, "-").replace(/[“”]/g, '"').replace(/[‘’]/g, "'")
      .replace(/…/g, "...").replace(/→/g, "->").replace(/←/g, "<-").replace(/↔/g, "<->")
      .replace(/×/g, "x").replace(/÷/g, "/").replace(/•|·/g, "-").replace(/±/g, "+/-")
      .replace(/≈/g, "~").replace(/≥/g, ">=").replace(/≤/g, "<=").replace(/≠/g, "!=")
      .replace(/½/g, ".5").replace(/¼/g, ".25").replace(/¾/g, ".75")
      .replace(/²/g, "^2").replace(/³/g, "^3").replace(/√/g, "sqrt").replace(/∞/g, "inf")
      .replace(/Δ/g, "Delta ").replace(/μ/g, "mu").replace(/ρ/g, "rho").replace(/σ/g, "sigma")
      .replace(/β/g, "beta").replace(/π/g, "pi").replace(/©/g, "(c)")
      .replace(/[^\x20-\x7E\n]/g, " ");
  }

  function pdfEsc(str, stripMd) {
    return toWinAnsi(str, stripMd).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  }

  function wrapLines(text, maxWidthPt, fontSize, isMono) {
    const clean = toWinAnsi(text, !isMono).replace(/\r/g, "");
    const maxChars = Math.max(18, Math.floor(maxWidthPt / (fontSize * (isMono ? 0.60 : 0.49))));
    const out = [];
    clean.split("\n").forEach((para) => {
      const words = para.trim().split(/\s+/).filter(Boolean);
      if (!words.length) { out.push(""); return; }
      let line = "";
      words.forEach((w) => {
        if (!line) line = w;
        else if (line.length + 1 + w.length <= maxChars) line += " " + w;
        else { out.push(line); line = w; }
      });
      if (line) out.push(line);
    });
    return out;
  }

  function dataUrlToBytes(dataUrl) {
    const b64 = dataUrl.split(",")[1];
    const bin = atob(b64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }

  async function exportBook(toolId, showToast) {
    const DATA = window.FINANCE_DATA;
    const CHARTS = window.FINANCE_CHARTS;
    const toolObj = DATA.tools.find((t) => t.id === toolId) || DATA.tools[0];
    if (showToast) showToast(`Building ${toolObj.short} PDF (${DATA.terms.length} terms)...`);

    await CHARTS.ensureAllRendered();
    await new Promise((r) => setTimeout(r, 30));

    const PW = 612, PH = 792, M = 42;
    const pages = [];
    const images = [];
    let imgCounter = 0;

    function addChartImage(chartId, w, h) {
      const url = CHARTS.renderToDataURL(chartId, w || 520, h || 360);
      const bytes = dataUrlToBytes(url);
      const name = `Im${++imgCounter}`;
      images.push({ name, w: w || 520, h: h || 360, bytes });
      return name;
    }

    function newPage(headerRight) {
      const ops = [];
      const pageNum = pages.length + 1;
      const p = { ops, imgNames: [], pageNum, headerRight };
      pages.push(p);
      return p;
    }

    function text(p, x, y, str, font, size, rgb, stripMd) {
      p.ops.push(`BT /${font} ${size} Tf ${rgb} rg 1 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)} Tm (${pdfEsc(str, stripMd)}) Tj ET`);
    }

    function rect(p, x, y, w, h, rgb) {
      p.ops.push(`${rgb} rg ${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re f`);
    }

    function placeImg(p, imgName, x, y, w, h) {
      p.imgNames.push(imgName);
      p.ops.push(`q ${w.toFixed(1)} 0 0 ${h.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)} cm /${imgName} Do Q`);
    }

    function drawFooter(p) {
      rect(p, M, 34, PW - M * 2, 0.7, "0.80 0.82 0.85");
      text(p, M, 22, "(c) 2026 Superior Brass | v1.1 (Dec 24, 2026) | Educational Reference Only - Not Financial, Tax, or Legal Advice | CC BY-NC-ND 4.0 & MIT", "F1", 7.0, "0.42 0.46 0.52", false);
      text(p, PW - M - 40, 22, `Page ${p.pageNum}`, "F2", 7.8, "0.25 0.32 0.40", false);
    }

    // ---- COVER PAGE ----
    const cov = newPage("");
    rect(cov, 0, 0, PW, PH, "0.07 0.14 0.24");
    rect(cov, 0, PH - 8, PW, 8, "0.89 0.70 0.35");
    text(cov, M, PH - 74, "VOL. 02  |  SUPERIOR BRASS  |  THE PROMPT GUIDE SERIES  |  v1.1  |  DEC 24, 2026", "F2", 9.2, "0.90 0.73 0.40", false);
    text(cov, M, PH - 118, "The Prompt Guide: Finance", "F2", 30, "1 1 1", false);
    text(cov, M, PH - 144, `${DATA.terms.length} Personal Finance, Investing, Tax, Business & Valuation Prompts (${toolObj.label} Edition)`, "F1", 10.6, "0.84 0.89 0.94", false);

    const covImg = addChartImage("cover_wealth_frontier", 760, 450);
    placeImg(cov, covImg, M, PH - 480, PW - M * 2, 310);

    rect(cov, M, 126, PW - M * 2, 72, "0.14 0.22 0.34");
    text(cov, M + 14, 178, "IMPORTANT DISCLAIMER: NOT FINANCIAL, INVESTMENT, TAX, OR LEGAL ADVICE", "F2", 8.8, "0.95 0.80 0.48", false);
    const discLines = wrapLines("All formulas, charts, and prompts in this book are strictly educational illustrations and modeling templates. Verify all math independently and consult a qualified fiduciary advisor, CPA, or licensed attorney before making financial or tax decisions.", PW - M * 2 - 28, 8.5, false);
    discLines.forEach((ln, idx) => text(cov, M + 14, 162 - idx * 11.5, ln, "F1", 8.5, "0.92 0.94 0.96", false));

    text(cov, M, 74, `5 Progression Acts  |  ${DATA.chapters.length} Chapters  |  ${DATA.terms.length} Illustrated Terms  |  5 Synced Tools  |  100% Offline`, "F2", 9.5, "0.89 0.70 0.35", false);
    text(cov, M, 52, "Copyright (c) 2026 Superior Brass. Client-side mathematical charts. CC BY-NC-ND 4.0 (content) & MIT (code).", "F1", 8.2, "0.72 0.78 0.86", false);

    // ---- TERMS PAGES (2 Terms per Page -> 38 crisp Term Spreads) ----
    const chMap = Object.fromEntries(DATA.chapters.map((c) => [c.id, c]));
    for (let i = 0; i < DATA.terms.length; i += 2) {
      const p = newPage(`${toolObj.label} Edition`);
      rect(p, M, PH - 36, PW - M * 2, 1.2, "0.08 0.17 0.28");
      text(p, M, PH - 28, "THE PROMPT GUIDE: FINANCE", "F2", 8.5, "0.08 0.17 0.28", false);
      text(p, PW - M - 140, PH - 28, `${toolObj.label} Edition`, "F1", 8.2, "0.42 0.46 0.52", false);

      [DATA.terms[i], DATA.terms[i + 1]].forEach((t, slot) => {
        if (!t) return;
        const topY = slot === 0 ? PH - 56 : PH / 2 - 12;
        const ch = chMap[t.chapter];

        // Header
        text(p, M, topY, `${t.num} / ${(ch ? ch.title : "").toUpperCase()}  (${t.level})`, "F2", 7.8, "0.65 0.42 0.10", false);
        text(p, M, topY - 16, t.title, "F2", 13.5, "0.08 0.17 0.28", false);

        // Chart on left, TLDR + Math on right
        const imgW = 162, imgH = 122;
        const chImg = addChartImage(t.chartId, 480, 360);
        placeImg(p, chImg, M, topY - 26 - imgH, imgW, imgH);

        const rx = M + imgW + 14;
        const rw = PW - M - rx;
        let cy = topY - 34;

        const tldrLines = wrapLines(`TL;DR: ${t.tldr}`, rw, 8.6, false).slice(0, 4);
        tldrLines.forEach((ln) => { text(p, rx, cy, ln, "F2", 8.6, "0.14 0.17 0.22", true); cy -= 11; });
        cy -= 4;

        const ruleLines = wrapLines(`Rule: ${t.bestRule}`, rw, 8.2, false).slice(0, 3);
        ruleLines.forEach((ln) => { text(p, rx, cy, ln, "F1", 8.2, "0.25 0.30 0.36", true); cy -= 10.5; });
        cy -= 4;

        const mathLines = wrapLines(`Math: ${t.coreMath.replace(/\n/g, " | ")}`, rw, 7.6, true).slice(0, 3);
        mathLines.forEach((ln) => { text(p, rx, cy, ln, "F3", 7.6, "0.08 0.17 0.28", false); cy -= 10; });

        // Copy-paste box below
        const boxTop = topY - 158;
        const promptText = t.prompts[toolId] || t.prompts.plain;
        const pLines = wrapLines(promptText, PW - M * 2 - 16, 7.6, true).slice(0, 7);
        const boxH = Math.max(46, pLines.length * 10 + 22);
        rect(p, M, boxTop - boxH, PW - M * 2, boxH, "0.95 0.95 0.93");
        text(p, M + 8, boxTop - 12, `${toolObj.label.toUpperCase()} COPY-PASTE:`, "F2", 7.4, "0.08 0.17 0.28", false);
        pLines.forEach((ln, idx) => text(p, M + 8, boxTop - 24 - idx * 9.8, ln, "F3", 7.6, "0.12 0.15 0.19", false));
      });

      drawFooter(p);
    }

    // ---- ASSEMBLE BINARY PDF 1.4 ----
    const enc = new TextEncoder();
    const chunks = [];
    const offsets = [0];
    let byteLen = 0;

    function pushStr(s) { const b = enc.encode(s); chunks.push(b); byteLen += b.length; }
    function pushBytes(b) { chunks.push(b); byteLen += b.length; }

    pushStr("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");

    const f1Id = 3, f2Id = 4, f3Id = 5;
    const imgStartId = 6;
    const imgIdMap = {};
    images.forEach((im, idx) => { imgIdMap[im.name] = imgStartId + idx; });
    const pageStartId = imgStartId + images.length;
    const pageIds = pages.map((_, idx) => pageStartId + idx * 2);

    function writeObj(id, bodyStr) {
      offsets[id] = byteLen;
      pushStr(`${id} 0 obj\n${bodyStr}\nendobj\n`);
    }

    writeObj(1, `<< /Type /Catalog /Pages 2 0 R >>`);
    writeObj(2, `<< /Type /Pages /Count ${pageIds.length} /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] >>`);
    writeObj(f1Id, `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>`);
    writeObj(f2Id, `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>`);
    writeObj(f3Id, `<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>`);

    images.forEach((im) => {
      const id = imgIdMap[im.name];
      offsets[id] = byteLen;
      pushStr(`${id} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bytes.length} >>\nstream\n`);
      pushBytes(im.bytes);
      pushStr(`\nendstream\nendobj\n`);
    });

    pages.forEach((p, idx) => {
      const pId = pageStartId + idx * 2;
      const cId = pId + 1;
      const streamStr = p.ops.join("\n");
      const streamBytes = enc.encode(streamStr);
      const uniqueImgs = Array.from(new Set(p.imgNames));
      const xobj = uniqueImgs.length ? `/XObject << ${uniqueImgs.map((n) => `/${n} ${imgIdMap[n]} 0 R`).join(" ")} >>` : "";
      writeObj(pId, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /Font << /F1 ${f1Id} 0 R /F2 ${f2Id} 0 R /F3 ${f3Id} 0 R >> ${xobj} >> /Contents ${cId} 0 R >>`);
      offsets[cId] = byteLen;
      pushStr(`${cId} 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n`);
      pushBytes(streamBytes);
      pushStr(`\nendstream\nendobj\n`);
    });

    const totalObjs = pageStartId + pages.length * 2 - 1;
    const xrefPos = byteLen;
    pushStr(`xref\n0 ${totalObjs + 1}\n0000000000 65535 f \n`);
    for (let i = 1; i <= totalObjs; i++) {
      pushStr(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
    }
    pushStr(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);

    const blob = new Blob(chunks, { type: "application/pdf" });
    const filename = `The-Prompt-Guide-Finance-${toolId}.pdf`;
    const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";

    if (isLocal) {
      try {
        const resp = await fetch(`/save-pdf?name=${encodeURIComponent(filename)}`, {
          method: "POST",
          headers: { "Content-Type": "application/pdf", "X-FPG-Local": "1" },
          body: blob
        });
        if (resp.ok) {
          const banner = document.getElementById("pdf-ready-banner");
          document.getElementById("pdf-ready-text").textContent = `Saved ${filename} (${pages.length} pages)!`;
          document.getElementById("pdf-ready-link").href = filename;
          banner.classList.add("open");
        }
      } catch {}
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    if (showToast) showToast(`Exported ${filename} (${pages.length} pages)`);
  }

  window.FINANCE_PDF_EXPORTER = { exportBook };
})();
