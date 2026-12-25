// The Financial Prompt Guide — Lazy High-DPI Quantitative Chart Engine
// Renders crisp, mathematically verified Canvas 2D charts for Cover, 3 Comparisons, and all 76 Terms.
// Uses IntersectionObserver + rAF queue for instant startup (~1s) and ensureAllRendered() for PDF export.

(function () {
  const C = {
    bgTop: "#112238",
    bgBot: "#091320",
    grid: "rgba(180, 206, 232, 0.11)",
    axis: "rgba(180, 206, 232, 0.34)",
    text: "#e9eff6",
    muted: "#9bb0c7",
    gold: "#e4b259",
    goldFill: "rgba(228, 178, 89, 0.22)",
    blue: "#69b4ff",
    blueFill: "rgba(105, 180, 255, 0.22)",
    green: "#4fd197",
    greenFill: "rgba(79, 209, 151, 0.22)",
    red: "#f07167",
    redFill: "rgba(240, 113, 103, 0.22)",
    violet: "#b39ddb"
  };

  function fitText(ctx, text, x, y, maxW, px, family, weight) {
    let size = px;
    ctx.font = `${weight || 600} ${size}px ${family || "Inter, sans-serif"}`;
    let mw = ctx.measureText(text).width;
    if (maxW && mw > maxW) {
      size = Math.max(9, Math.floor(size * (maxW / mw)));
      ctx.font = `${weight || 600} ${size}px ${family || "Inter, sans-serif"}`;
    }
    ctx.fillText(text, x, y, maxW || undefined);
  }

  function setupBg(ctx, w, h, title, subtitle) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, C.bgTop);
    g.addColorStop(1, C.bgBot);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle top accent bar
    const bar = ctx.createLinearGradient(0, 0, w, 0);
    bar.addColorStop(0, C.blue);
    bar.addColorStop(0.55, C.gold);
    bar.addColorStop(1, C.green);
    ctx.fillStyle = bar;
    ctx.fillRect(0, 0, w, 4);

    if (title) {
      ctx.fillStyle = C.text;
      ctx.textAlign = "left";
      fitText(ctx, title, w * 0.06, h * 0.11, w * 0.88, Math.round(w * 0.032), "Inter, sans-serif", 700);
    }
    if (subtitle) {
      ctx.fillStyle = C.muted;
      ctx.textAlign = "left";
      fitText(ctx, subtitle, w * 0.06, h * 0.165, w * 0.88, Math.round(w * 0.021), "Inter, sans-serif", 500);
    }
  }

  function drawGrid(ctx, x0, y0, pw, ph, rows) {
    ctx.strokeStyle = C.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= rows; i++) {
      const y = y0 + (ph * i) / rows;
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + pw, y); ctx.stroke();
    }
    ctx.strokeStyle = C.axis;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 + ph); ctx.lineTo(x0 + pw, y0 + ph);
    ctx.stroke();
  }

  function fmtK(v) {
    const abs = Math.abs(v);
    const s = v < 0 ? "-" : "";
    if (abs >= 1e6) return `${s}$${(abs / 1e6).toFixed(2)}M`;
    if (abs >= 1e4) return `${s}$${Math.round(abs / 1e3)}k`;
    if (abs >= 1e3) return `${s}$${(abs / 1e3).toFixed(1)}k`;
    return `${s}$${Math.round(abs)}`;
  }

  function drawLineSeries(ctx, pts, x0, y0, pw, ph, yMin, yMax, color, fill, dashed, width) {
    if (!pts.length) return;
    const xAt = (i) => x0 + (pw * i) / Math.max(1, pts.length - 1);
    const yAt = (v) => y0 + ph - ((v - yMin) / Math.max(1e-9, yMax - yMin)) * ph;

    if (fill) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(xAt(0), y0 + ph);
      pts.forEach((v, i) => ctx.lineTo(xAt(i), yAt(v)));
      ctx.lineTo(xAt(pts.length - 1), y0 + ph);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width || 3;
    if (dashed) ctx.setLineDash([7, 5]);
    ctx.beginPath();
    pts.forEach((v, i) => {
      const x = xAt(i), y = yAt(v);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.restore();
  }

  function drawLegend(ctx, items, x, y, w) {
    const maxW = w - x - w * 0.05;
    let fontSize = Math.max(10, Math.round(w * 0.02));
    let gap = Math.max(18, Math.round(w * 0.045));
    const sw = Math.max(10, Math.round(w * 0.019));

    const measureTotal = (fs, g) => {
      ctx.font = `600 ${fs}px Inter, sans-serif`;
      return items.reduce((acc, it, idx) => acc + sw + 5 + ctx.measureText(it.label).width + (idx < items.length - 1 ? g : 0), 0);
    };

    let tot = measureTotal(fontSize, gap);
    if (tot > maxW) {
      const ratio = maxW / tot;
      fontSize = Math.max(9, Math.floor(fontSize * ratio));
      gap = Math.max(10, Math.floor(gap * ratio));
    }

    let cx = x;
    ctx.font = `600 ${fontSize}px Inter, sans-serif`;
    ctx.textAlign = "left";
    items.forEach((it) => {
      ctx.fillStyle = it.color;
      ctx.fillRect(cx, y - Math.round(fontSize * 0.72), sw, Math.round(fontSize * 0.72));
      ctx.fillStyle = C.text;
      ctx.fillText(it.label, cx + sw + 5, y);
      cx += sw + 5 + ctx.measureText(it.label).width + gap;
    });
  }

  function drawBars(ctx, w, h, title, subtitle, bars, ySuffix, maxOverride) {
    setupBg(ctx, w, h, title, subtitle);
    const x0 = w * 0.11, y0 = h * 0.24, pw = w * 0.82, ph = h * 0.58;
    const maxV = maxOverride || Math.max(...bars.map((b) => Math.abs(b.val)), 1) * 1.16;
    drawGrid(ctx, x0, y0, pw, ph, 4);

    const slot = pw / bars.length;
    const bw = Math.min(slot * 0.58, w * 0.14);
    bars.forEach((b, i) => {
      const bx = x0 + slot * i + (slot - bw) / 2;
      const bh = (Math.max(0, b.val) / maxV) * ph;
      const by = y0 + ph - bh;
      ctx.fillStyle = b.color || C.blue;
      ctx.fillRect(bx, by, bw, bh);

      ctx.fillStyle = C.text;
      ctx.textAlign = "center";
      const valTxt = b.valLabel || (ySuffix === "$" ? fmtK(b.val) : `${b.val}${ySuffix || ""}`);
      fitText(ctx, valTxt, bx + bw / 2, by - 8, slot * 0.92, Math.round(w * 0.023), '"JetBrains Mono", monospace', 700);

      ctx.fillStyle = C.muted;
      fitText(ctx, b.label, bx + bw / 2, y0 + ph + h * 0.055, slot * 0.92, Math.round(w * 0.02), "Inter, sans-serif", 600);
    });
  }

  function drawWaterfall(ctx, w, h, title, subtitle, steps) {
    setupBg(ctx, w, h, title, subtitle);
    const x0 = w * 0.10, y0 = h * 0.24, pw = w * 0.84, ph = h * 0.56;
    const maxV = Math.max(...steps.map((s) => Math.max(s.start || 0, s.end || 0, s.val || 0))) * 1.12;
    drawGrid(ctx, x0, y0, pw, ph, 4);

    const slot = pw / steps.length;
    const bw = slot * 0.62;
    const yAt = (v) => y0 + ph - (v / maxV) * ph;

    let run = 0;
    steps.forEach((s, i) => {
      const bx = x0 + slot * i + (slot - bw) / 2;
      let topV, botV, col;
      if (s.total) {
        topV = s.val; botV = 0; run = s.val; col = s.color || C.blue;
      } else {
        const next = run + s.delta;
        topV = Math.max(run, next); botV = Math.min(run, next);
        col = s.delta >= 0 ? C.green : C.red;
        run = next;
      }
      const yTop = yAt(topV), yBot = yAt(botV);
      ctx.fillStyle = col;
      ctx.fillRect(bx, yTop, bw, Math.max(3, yBot - yTop));

      ctx.fillStyle = C.text;
      ctx.textAlign = "center";
      fitText(ctx, s.tag || fmtK(s.total ? s.val : s.delta), bx + bw / 2, yTop - 7, slot * 0.92, Math.round(w * 0.022), '"JetBrains Mono", monospace', 700);

      ctx.fillStyle = C.muted;
      fitText(ctx, s.label, bx + bw / 2, y0 + ph + h * 0.055, slot * 0.92, Math.round(w * 0.019), "Inter, sans-serif", 600);
    });
  }

  function drawFeeComp(ctx, w, h, feePct, label) {
    const yrs = 30, m = 500, gross = 0.07;
    const gPts = [], nPts = [], cPts = [];
    for (let y = 0; y <= yrs; y++) {
      const n = y * 12;
      const rg = gross / 12, rn = (gross - feePct) / 12;
      gPts.push(n === 0 ? 0 : m * ((Math.pow(1 + rg, n) - 1) / rg));
      nPts.push(n === 0 ? 0 : m * ((Math.pow(1 + rn, n) - 1) / rn));
      cPts.push(m * n);
    }
    const endNet = nPts[yrs], lost = gPts[yrs] - endNet;
    setupBg(ctx, w, h, `30-Yr Growth @ ${(feePct * 100).toFixed(2)}% Fee`, `End: ${fmtK(endNet)} · Fee Drag: ${fmtK(lost)} (${label})`);
    const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.58;
    const yMax = 650000;
    drawGrid(ctx, x0, y0, pw, ph, 4);
    drawLineSeries(ctx, gPts, x0, y0, pw, ph, 0, yMax, C.gold, C.goldFill, true, 2.5);
    drawLineSeries(ctx, nPts, x0, y0, pw, ph, 0, yMax, C.green, C.greenFill, false, 3.5);
    drawLineSeries(ctx, cPts, x0, y0, pw, ph, 0, yMax, C.blue, null, true, 2);

    ctx.fillStyle = C.muted;
    ctx.font = `600 ${Math.round(w * 0.02)}px "JetBrains Mono", monospace`;
    ctx.textAlign = "right";
    [0, 200000, 400000, 600000].forEach((v) => {
      const y = y0 + ph - (v / yMax) * ph;
      ctx.fillText(fmtK(v), x0 - 8, y + 4);
    });
    drawLegend(ctx, [
      { label: "0% Gross", color: C.gold },
      { label: "Net After Fee", color: C.green },
      { label: "Contributed", color: C.blue }
    ], x0, h * 0.92, w);
  }

  function simDebt(strategy) {
    let debts = [
      { bal: 2000, apr: 0.08, min: 60 },
      { bal: 5500, apr: 0.14, min: 140 },
      { bal: 8500, apr: 0.25, min: 200 }
    ];
    const extra = strategy === "min" ? 0 : 300;
    const curve = [16000];
    let totInt = 0, mo = 0;
    while (debts.some((d) => d.bal > 0.5) && mo < 240) {
      mo++;
      let pool = extra;
      debts.forEach((d) => {
        if (d.bal <= 0) { if (strategy !== "min") pool += d.min; return; }
        const intr = d.bal * (d.apr / 12);
        totInt += intr;
        d.bal += intr;
        const pay = Math.min(d.bal, strategy === "min" ? Math.max(25, d.bal * 0.025) : d.min);
        d.bal -= pay;
        if (strategy !== "min") pool += Math.max(0, d.min - pay);
      });
      if (strategy !== "min") {
        const active = debts.filter((d) => d.bal > 0.5);
        active.sort((a, b) => strategy === "avalanche" ? b.apr - a.apr : a.bal - b.bal);
        active.forEach((d) => {
          if (pool <= 0) return;
          const add = Math.min(d.bal, pool);
          d.bal -= add; pool -= add;
        });
      }
      curve.push(debts.reduce((s, d) => s + d.bal, 0));
    }
    return { curve, months: mo, interest: totInt };
  }

  function drawDebtComp(ctx, w, h, strat, title) {
    const res = simDebt(strat);
    setupBg(ctx, w, h, title, `${res.months} mos · Total Interest: ${fmtK(res.interest)}`);
    const x0 = w * 0.13, y0 = h * 0.24, pw = w * 0.79, ph = h * 0.58;
    drawGrid(ctx, x0, y0, pw, ph, 4);
    const padded = res.curve.slice(0, 72);
    while (padded.length < 72) padded.push(0);
    const col = strat === "avalanche" ? C.green : strat === "snowball" ? C.gold : C.red;
    const fill = strat === "avalanche" ? C.greenFill : strat === "snowball" ? C.goldFill : C.redFill;
    drawLineSeries(ctx, padded, x0, y0, pw, ph, 0, 17000, col, fill, false, 3.5);
    ctx.fillStyle = C.muted;
    ctx.font = `600 ${Math.round(w * 0.02)}px "JetBrains Mono", monospace`;
    ctx.textAlign = "center";
    ctx.fillText("Month 0", x0 + 20, y0 + ph + h * 0.06);
    ctx.fillText("Month 36", x0 + pw * 0.5, y0 + ph + h * 0.06);
    ctx.fillText("Month 72", x0 + pw - 20, y0 + ph + h * 0.06);
  }

  function drawAgeComp(ctx, w, h, startAge) {
    const yrs = 65 - startAge, r = 0.07 / 12, m = 400;
    const pts = [], cPts = [];
    for (let a = 25; a <= 65; a++) {
      if (a < startAge) { pts.push(0); cPts.push(0); }
      else {
        const n = (a - startAge) * 12;
        pts.push(n === 0 ? 0 : m * ((Math.pow(1 + r, n) - 1) / r));
        cPts.push(m * n);
      }
    }
    const end = pts[pts.length - 1];
    setupBg(ctx, w, h, `Start at Age ${startAge} (${yrs} yrs)`, `$400/mo @ 7% Real → ${fmtK(end)} at Age 65`);
    const x0 = w * 0.13, y0 = h * 0.24, pw = w * 0.79, ph = h * 0.58;
    const yMax = 1100000;
    drawGrid(ctx, x0, y0, pw, ph, 4);
    const col = startAge === 25 ? C.green : startAge === 35 ? C.blue : C.gold;
    const fill = startAge === 25 ? C.greenFill : startAge === 35 ? C.blueFill : C.goldFill;
    drawLineSeries(ctx, pts, x0, y0, pw, ph, 0, yMax, col, fill, false, 3.5);
    drawLineSeries(ctx, cPts, x0, y0, pw, ph, 0, yMax, "#ffffff", null, true, 2);
    ctx.fillStyle = C.muted;
    ctx.font = `600 ${Math.round(w * 0.02)}px "JetBrains Mono", monospace`;
    ctx.textAlign = "center";
    ctx.fillText("Age 25", x0 + 18, y0 + ph + h * 0.06);
    ctx.fillText("Age 45", x0 + pw * 0.5, y0 + ph + h * 0.06);
    ctx.fillText("Age 65", x0 + pw - 18, y0 + ph + h * 0.06);
  }

  // Dedicated high-impact chart recipes keyed by chartId
  const RECIPES = {
    // 4 COVER HERO PLATES
    cover_wealth_frontier(ctx, w, h) {
      setupBg(ctx, w, h, "30-Year Compounding Frontier vs. Annual Fee Drag", "Illustrative $5k starting balance + $500/mo @ 7.0% Gross Return — 0.03% Index vs. 1.25% Layered Fee");
      const x0 = w * 0.09, y0 = h * 0.23, pw = w * 0.84, ph = h * 0.60;
      drawGrid(ctx, x0, y0, pw, ph, 5);
      const low = [], hi = [], contrib = [];
      for (let y = 0; y <= 30; y++) {
        const n = y * 12, r1 = 0.0697 / 12, r2 = 0.0575 / 12;
        low.push(n === 0 ? 5000 : 5000 * Math.pow(1 + r1, n) + 500 * ((Math.pow(1 + r1, n) - 1) / r1));
        hi.push(n === 0 ? 5000 : 5000 * Math.pow(1 + r2, n) + 500 * ((Math.pow(1 + r2, n) - 1) / r2));
        contrib.push(5000 + 500 * n);
      }
      const yMax = 700000;
      drawLineSeries(ctx, low, x0, y0, pw, ph, 0, yMax, C.green, C.greenFill, false, 4);
      drawLineSeries(ctx, hi, x0, y0, pw, ph, 0, yMax, C.gold, C.goldFill, false, 3.5);
      drawLineSeries(ctx, contrib, x0, y0, pw, ph, 0, yMax, C.blue, null, true, 2.5);

      ctx.fillStyle = C.text;
      ctx.font = `700 ${Math.round(w * 0.021)}px "JetBrains Mono", monospace`;
      ctx.textAlign = "right";
      ctx.fillText(`0.03% Index: ${fmtK(low[30])}`, x0 + pw - 8, y0 + 28);
      ctx.fillStyle = C.gold;
      ctx.fillText(`1.25% Fee: ${fmtK(hi[30])} (-${fmtK(low[30] - hi[30])})`, x0 + pw - 8, y0 + 56);
      drawLegend(ctx, [
        { label: "0.03% Index Net", color: C.green },
        { label: "1.25% Layered Fee", color: C.gold },
        { label: "Total Contributed", color: C.blue }
      ], x0, h * 0.92, w);
    },

    cover_efficient_frontier(ctx, w, h) {
      setupBg(ctx, w, h, "Portfolio Efficient Frontier (Risk vs. Return)", "Combining uncorrelated asset classes shifts return upward for the same volatility");
      const x0 = w * 0.11, y0 = h * 0.23, pw = w * 0.82, ph = h * 0.60;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      // Draw smooth frontier curve
      ctx.strokeStyle = C.gold; ctx.lineWidth = 4;
      ctx.beginPath();
      const pts = [
        [0.08, 0.22], [0.16, 0.36], [0.28, 0.52], [0.44, 0.67], [0.64, 0.80], [0.88, 0.90]
      ];
      pts.forEach((p, i) => {
        const px = x0 + p[0] * pw, py = y0 + ph - p[1] * ph;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();

      const labels = ["100% Cash", "20/80", "40/60", "60/40", "80/20", "100% Eq"];
      pts.forEach((p, i) => {
        const px = x0 + p[0] * pw, py = y0 + ph - p[1] * ph;
        ctx.fillStyle = i === 3 ? C.green : C.blue;
        ctx.beginPath(); ctx.arc(px, py, i === 3 ? 9 : 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = C.text;
        ctx.font = `700 ${Math.round(w * 0.018)}px Inter, sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(labels[i], px, py - 14);
      });
      ctx.fillStyle = C.muted;
      ctx.font = `600 ${Math.round(w * 0.02)}px Inter, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("Portfolio Annual Volatility (Standard Deviation) →", x0 + pw / 2, h * 0.92);
    },

    cover_fcf_waterfall(ctx, w, h) {
      drawWaterfall(ctx, w, h, "From Revenue to True Owner Free Cash Flow", "Why top-line revenue and EBITDA tell only part of the business story", [
        { label: "Revenue", val: 1000, total: true, color: C.blue, tag: "$1,000" },
        { label: "COGS", delta: -320, tag: "-$320" },
        { label: "OpEx", delta: -410, tag: "-$410" },
        { label: "Taxes/Int", delta: -70, tag: "-$70" },
        { label: "CapEx", delta: -65, tag: "-$65" },
        { label: "Owner FCF", val: 135, total: true, color: C.green, tag: "$135" }
      ]);
    },

    cover_monte_carlo(ctx, w, h) {
      setupBg(ctx, w, h, "Monte Carlo Wealth Cone (10th / 50th / 90th)", "Simulating randomized fat-tail return paths instead of straight-line averages");
      const x0 = w * 0.10, y0 = h * 0.23, pw = w * 0.83, ph = h * 0.60;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const p90 = [], p50 = [], p10 = [];
      for (let t = 0; t <= 25; t++) {
        p90.push(100 * Math.pow(1.11, t));
        p50.push(100 * Math.pow(1.068, t));
        p10.push(100 * Math.pow(1.022, t));
      }
      const yMax = p90[25] * 1.06;
      drawLineSeries(ctx, p90, x0, y0, pw, ph, 0, yMax, C.green, "rgba(79,209,151,0.14)", false, 3);
      drawLineSeries(ctx, p50, x0, y0, pw, ph, 0, yMax, C.gold, "rgba(228,178,89,0.16)", false, 4);
      drawLineSeries(ctx, p10, x0, y0, pw, ph, 0, yMax, C.red, "rgba(240,113,103,0.12)", true, 3);
      drawLegend(ctx, [
        { label: "90th Upside", color: C.green },
        { label: "50th Median", color: C.gold },
        { label: "10th Downside", color: C.red }
      ], x0, h * 0.92, w);
    },

    // COMPARISONS
    comp01_01_003: (ctx, w, h) => drawFeeComp(ctx, w, h, 0.0003, "Index Baseline"),
    comp01_02_050: (ctx, w, h) => drawFeeComp(ctx, w, h, 0.0050, "Mid Active"),
    comp01_03_100: (ctx, w, h) => drawFeeComp(ctx, w, h, 0.0100, "1% Annual Fee"),
    comp01_04_150: (ctx, w, h) => drawFeeComp(ctx, w, h, 0.0150, "Layered AUM+ER"),

    comp02_01_min:  (ctx, w, h) => drawDebtComp(ctx, w, h, "min", "Minimum Payments Only"),
    comp02_02_snow: (ctx, w, h) => drawDebtComp(ctx, w, h, "snowball", "Debt Snowball (Smallest First)"),
    comp02_03_aval: (ctx, w, h) => drawDebtComp(ctx, w, h, "avalanche", "Debt Avalanche (Highest APR)"),

    comp03_01_25: (ctx, w, h) => drawAgeComp(ctx, w, h, 25),
    comp03_02_35: (ctx, w, h) => drawAgeComp(ctx, w, h, 35),
    comp03_03_45: (ctx, w, h) => drawAgeComp(ctx, w, h, 45),

    // ACT I TERMS (01-15)
    term_01_cashflow: (ctx, w, h) => drawWaterfall(ctx, w, h, "Gross Pay → Free Cash Flow", "Monthly household cash bridge", [
      { label: "Gross", val: 6000, total: true, color: C.blue },
      { label: "Taxes", delta: -1440 },
      { label: "Needs", delta: -2350 },
      { label: "Wants", delta: -1150 },
      { label: "Surplus", val: 1060, total: true, color: C.green }
    ]),
    term_02_budget: (ctx, w, h) => drawBars(ctx, w, h, "50 / 30 / 20 Baseline vs. Squeezed", "Share of Net Take-Home Pay (%)", [
      { label: "Needs", val: 50, color: C.blue },
      { label: "Wants", val: 30, color: C.gold },
      { label: "Save/Debt", val: 20, color: C.green },
      { label: "Creep Needs", val: 68, color: C.red },
      { label: "Leftover", val: 4, color: C.muted }
    ], "%", 80),
    term_03_fixed_creep(ctx, w, h) {
      setupBg(ctx, w, h, "Income Growth vs. Lifestyle Creep", "Capping fixed costs widens your real wealth gap");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const inc = [50, 56, 63, 71, 80, 90, 102];
      const creep = [44, 51, 59, 67, 76, 86, 97];
      const capped = [40, 42, 45, 48, 51, 55, 59];
      drawLineSeries(ctx, inc, x0, y0, pw, ph, 30, 110, C.green, C.greenFill, false, 3.5);
      drawLineSeries(ctx, creep, x0, y0, pw, ph, 30, 110, C.red, null, true, 3);
      drawLineSeries(ctx, capped, x0, y0, pw, ph, 30, 110, C.blue, C.blueFill, false, 3);
      drawLegend(ctx, [{ label: "Net Income", color: C.green }, { label: "Creep", color: C.red }, { label: "Capped Fixed", color: C.blue }], x0, h * 0.92, w);
    },
    term_04_sinking(ctx, w, h) {
      setupBg(ctx, w, h, "Sinking Fund Sawtooth Reserve", "Smooth monthly funding absorbs irregular spikes");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const smooth = [250, 500, 750, 1000, 400, 650, 900, 1150, 350, 600, 850, 1100];
      const spikes = [0, 0, 0, 0, -850, 0, 0, 0, -1050, 0, 0, -700];
      drawLineSeries(ctx, smooth, x0, y0, pw, ph, -1100, 1300, C.green, C.greenFill, false, 3.5);
      drawLineSeries(ctx, spikes, x0, y0, pw, ph, -1100, 1300, C.red, null, false, 2.5);
      drawLegend(ctx, [{ label: "Sinking Fund Bal", color: C.green }, { label: "Unfunded Shock", color: C.red }], x0, h * 0.92, w);
    },
    term_05_runway: (ctx, w, h) => drawBars(ctx, w, h, "Emergency Cash Runway Zones", "Months of bare-bones essential survival", [
      { label: "Fragile", val: 1, color: C.red, valLabel: "1 mo" },
      { label: "Starter", val: 3, color: C.gold, valLabel: "3 mo" },
      { label: "Solid", val: 6, color: C.blue, valLabel: "6 mo" },
      { label: "Freelance", val: 9, color: C.green, valLabel: "9 mo" }
    ], " mo", 11),
    term_06_liquidity: (ctx, w, h) => drawBars(ctx, w, h, "Short-Term Cash Yield Comparison", "Illustrative APY % across liquid cash tiers", [
      { label: "Checking", val: 0.05, color: C.red, valLabel: "0.05%" },
      { label: "HYSA", val: 4.1, color: C.blue, valLabel: "4.1%" },
      { label: "MMF", val: 4.3, color: C.gold, valLabel: "4.3%" },
      { label: "3m T-Bill", val: 4.4, color: C.green, valLabel: "4.4%*" }
    ], "%", 5.5),
    term_07_networth(ctx, w, h) {
      setupBg(ctx, w, h, "Personal Net Worth Progression", "Assets rising + Debt falling = steep Net Worth lift");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const assets = [20, 42, 72, 115, 168, 235];
      const debt = [-38, -30, -21, -12, -5, 0];
      const nw = assets.map((a, i) => a + debt[i]);
      drawLineSeries(ctx, assets, x0, y0, pw, ph, -50, 260, C.blue, null, true, 2.5);
      drawLineSeries(ctx, debt, x0, y0, pw, ph, -50, 260, C.red, null, true, 2.5);
      drawLineSeries(ctx, nw, x0, y0, pw, ph, -50, 260, C.gold, C.goldFill, false, 4);
      drawLegend(ctx, [{ label: "Assets", color: C.blue }, { label: "Net Worth", color: C.gold }, { label: "Debt", color: C.red }], x0, h * 0.92, w);
    },
    term_08_inflation(ctx, w, h) {
      setupBg(ctx, w, h, "Nominal Growth vs. Real Purchasing Power", "3% inflation halves idle cash over ~24 years");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const nom = [], real = [], cash = [];
      for (let y = 0; y <= 25; y++) {
        nom.push(100 * Math.pow(1.075, y));
        real.push(100 * Math.pow(1.075 / 1.03, y));
        cash.push(100 / Math.pow(1.03, y));
      }
      drawLineSeries(ctx, nom, x0, y0, pw, ph, 0, 650, C.gold, null, true, 3);
      drawLineSeries(ctx, real, x0, y0, pw, ph, 0, 650, C.green, C.greenFill, false, 3.5);
      drawLineSeries(ctx, cash, x0, y0, pw, ph, 0, 650, C.red, null, false, 3);
      drawLegend(ctx, [{ label: "Nominal", color: C.gold }, { label: "Real $", color: C.green }, { label: "Idle Cash", color: C.red }], x0, h * 0.92, w);
    },
    term_09_apr_apy: (ctx, w, h) => drawBars(ctx, w, h, "24% Stated APR → True Effective APY", "Compounding frequency quietly lifts real cost", [
      { label: "Annual", val: 24.0, color: C.blue, valLabel: "24.00%" },
      { label: "Quarterly", val: 26.25, color: C.gold, valLabel: "26.25%" },
      { label: "Monthly", val: 26.82, color: C.red, valLabel: "26.82%" },
      { label: "Daily", val: 27.11, color: "#ff5549", valLabel: "27.11%" }
    ], "%", 31),
    term_10_avalanche(ctx, w, h) {
      const m = simDebt("min"), s = simDebt("snowball"), a = simDebt("avalanche");
      drawBars(ctx, w, h, "Total Interest Paid by Strategy", "$16k mixed debt ($2k@8%, $5.5k@14%, $8.5k@25%)", [
        { label: "Minimums", val: Math.round(m.interest), color: C.red },
        { label: "Snowball", val: Math.round(s.interest), color: C.gold },
        { label: "Avalanche", val: Math.round(a.interest), color: C.green }
      ], "$", Math.round(m.interest * 1.14));
    },
    term_11_credit: (ctx, w, h) => drawBars(ctx, w, h, "Typical US Credit Score Weights", "On-time payment + low utilization = 65%", [
      { label: "Pay Hist", val: 35, color: C.green },
      { label: "Utiliz.", val: 30, color: C.blue },
      { label: "Age", val: 15, color: C.gold },
      { label: "New", val: 10, color: C.violet },
      { label: "Mix", val: 10, color: C.muted }
    ], "%", 42),
    term_12_amortization(ctx, w, h) {
      setupBg(ctx, w, h, "30-Yr Mortgage Payment Split (6.5% APR)", "Early payments are >80% interest; principal builds late");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const intr = [], prin = [];
      let bal = 300000; const r = 0.065 / 12, pmt = bal * (r * Math.pow(1 + r, 360)) / (Math.pow(1 + r, 360) - 1);
      for (let y = 0; y < 30; y++) {
        let yi = 0, yp = 0;
        for (let m = 0; m < 12; m++) { const i = bal * r; yi += i; yp += (pmt - i); bal -= (pmt - i); }
        intr.push(yi / 12); prin.push(yp / 12);
      }
      drawLineSeries(ctx, intr, x0, y0, pw, ph, 0, pmt * 1.05, C.red, C.redFill, false, 3.5);
      drawLineSeries(ctx, prin, x0, y0, pw, ph, 0, pmt * 1.05, C.green, C.greenFill, false, 3.5);
      drawLegend(ctx, [{ label: "Monthly Interest", color: C.red }, { label: "Monthly Principal", color: C.green }], x0, h * 0.92, w);
    },
    term_cc_rewards: (ctx, w, h) => drawBars(ctx, w, h, "Rewards vs. 24% APR Interest ($1k Balance)", "1 yr at 24% APR wipes out 12x a 2% cash-back reward", [
      { label: "2% Cashback", val: 20, color: C.green, valLabel: "+$20" },
      { label: "1 Mo 24% APR", val: 20, color: C.gold, valLabel: "-$20" },
      { label: "6 Mo 24% APR", val: 120, color: C.red, valLabel: "-$120" },
      { label: "12 Mo 24% APR", val: 240, color: "#d9382e", valLabel: "-$240" }
    ], "$", 280),
    term_car_negative_eq(ctx, w, h) {
      setupBg(ctx, w, h, "84-Mo Car Loan vs. Rapid Resale Depreciation", "Red gap = Negative Equity (owing more than car value)");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      // Exact amortization: $35k car, $2k down ($33k financed @ 8% APR for 84 mos = $514.35/mo)
      const r = 0.08 / 12, n = 84;
      let bal = 33000;
      const pmt = bal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const loan = [33];
      for (let y = 1; y <= 7; y++) {
        for (let m = 0; m < 12; m++) bal = Math.max(0, bal * (1 + r) - pmt);
        loan.push(Math.round(bal / 100) / 10);
      }
      const val  = [35, 26.5, 22.0, 18.5, 15.6, 13.2, 11.2, 9.5];
      drawLineSeries(ctx, loan, x0, y0, pw, ph, 0, 38, C.red, C.redFill, false, 3.5);
      drawLineSeries(ctx, val, x0, y0, pw, ph, 0, 38, C.blue, C.blueFill, false, 3.5);
      drawLegend(ctx, [{ label: "84-Mo Loan Bal", color: C.red }, { label: "Car Resale Value", color: C.blue }], x0, h * 0.92, w);
    },
    term_student_bills(ctx, w, h) {
      setupBg(ctx, w, h, "4-Tier Essential Bills & Debt Triage Ladder", "Protect survival & federal loan options before extras");
      const tiers = [
        { n: "1", title: "Survival Essentials", sub: "Housing · Utilities · Food · Work Transport", col: C.green },
        { n: "2", title: "Minimums & Secured", sub: "Prevent 30d credit dings & repossession", col: C.blue },
        { n: "3", title: "High-APR Unsecured", sub: "15-29% credit cards & personal loans", col: C.red },
        { n: "4", title: "Student & Low-APR", sub: "Protect Federal IDR/deferment before refi", col: C.gold }
      ];
      const x0 = w * 0.08, bw = w * 0.84, bh = h * 0.14, gap = h * 0.032;
      tiers.forEach((s, i) => {
        const y = h * 0.23 + i * (bh + gap);
        ctx.fillStyle = "rgba(255,255,255,0.04)"; ctx.fillRect(x0, y, bw, bh);
        ctx.fillStyle = s.col; ctx.fillRect(x0, y, 8, bh);
        ctx.strokeStyle = "rgba(180,206,232,0.22)"; ctx.strokeRect(x0, y, bw, bh);
        ctx.fillStyle = s.col; ctx.textAlign = "left";
        fitText(ctx, `TIER ${s.n} · ${s.title}`, x0 + 22, y + bh * 0.44, bw - 34, Math.round(w * 0.025), "Inter, sans-serif", 700);
        ctx.fillStyle = C.muted;
        fitText(ctx, s.sub, x0 + 22, y + bh * 0.78, bw - 34, Math.round(w * 0.02), "Inter, sans-serif", 500);
      });
    },

    // ACT II TERMS (16-34)
    term_13_compound(ctx, w, h) {
      setupBg(ctx, w, h, "Rule of 72 & Hockey-Stick Growth", "$500/mo @ 7% — Growth overtakes principal in Yr 19");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const tot = [], prin = [];
      for (let y = 0; y <= 30; y++) {
        const n = y * 12, r = 0.07 / 12;
        tot.push(n === 0 ? 0 : 500 * ((Math.pow(1 + r, n) - 1) / r));
        prin.push(500 * n);
      }
      drawLineSeries(ctx, tot, x0, y0, pw, ph, 0, 650000, C.gold, C.goldFill, false, 4);
      drawLineSeries(ctx, prin, x0, y0, pw, ph, 0, 650000, C.blue, C.blueFill, false, 3);
      drawLegend(ctx, [{ label: "Total Value", color: C.gold }, { label: "Principal", color: C.blue }], x0, h * 0.92, w);
    },
    term_14_dca(ctx, w, h) {
      setupBg(ctx, w, h, "DCA Harmonic Average Cost Effect", "Fixed $ buys more shares in dips, fewer at peaks");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const px = [50, 42, 34, 38, 48, 58, 54, 62];
      const arithMean = px.reduce((s, v) => s + v, 0) / px.length;
      const harmMean = px.length / px.reduce((s, v) => s + 1 / v, 0);
      const avg = px.map(() => arithMean), dca = px.map(() => harmMean);
      drawLineSeries(ctx, px, x0, y0, pw, ph, 25, 70, C.blue, C.blueFill, false, 3.5);
      drawLineSeries(ctx, avg, x0, y0, pw, ph, 25, 70, C.red, null, true, 2);
      drawLineSeries(ctx, dca, x0, y0, pw, ph, 25, 70, C.green, null, false, 3);
      drawLegend(ctx, [{ label: "Share Px", color: C.blue }, { label: "Avg Px", color: C.red }, { label: "DCA Cost", color: C.green }], x0, h * 0.92, w);
    },
    term_15_index_er: (ctx, w, h) => drawBars(ctx, w, h, "Annual Expense Ratio Comparison", "Basis points skimmed every single year", [
      { label: "Broad ETF", val: 0.03, color: C.green, valLabel: "0.03%" },
      { label: "Target Date", val: 0.12, color: C.blue, valLabel: "0.12%" },
      { label: "Active Avg", val: 0.68, color: C.gold, valLabel: "0.68%" },
      { label: "High Fee", val: 1.25, color: C.red, valLabel: "1.25%" }
    ], "%", 1.5),
    term_16_total_return: (ctx, w, h) => drawBars(ctx, w, h, "Ex-Dividend Reality Check", "$100 Stock pays $5 Div → $95 Stock + $5 Cash", [
      { label: "Pre-Ex", val: 100, color: C.blue, valLabel: "$100" },
      { label: "Post Stock", val: 95, color: C.gold, valLabel: "$95" },
      { label: "Cash Div", val: 5, color: C.green, valLabel: "+$5" },
      { label: "Total", val: 100, color: C.blue, valLabel: "$100" }
    ], "$", 118),
    term_bull_bear(ctx, w, h) {
      setupBg(ctx, w, h, "Bull Markets, Corrections & Bear Markets", "Bears are steep & loud; Bulls run longer & build wealth");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const pts = [100, 114, 128, 115, 134, 152, 168, 148, 124, 116, 136, 158, 182, 206, 228];
      // Full curve in subtle green fill, then highlight Bear segment (-31%) in red
      drawLineSeries(ctx, pts, x0, y0, pw, ph, 90, 245, C.green, C.greenFill, false, 3.5);
      // Draw red bear segment explicitly
      const xAt = (i) => x0 + (pw * i) / (pts.length - 1);
      const yAt = (v) => y0 + ph - ((v - 90) / (245 - 90)) * ph;
      ctx.save();
      ctx.strokeStyle = C.red; ctx.lineWidth = 4.2;
      ctx.beginPath();
      [6, 7, 8, 9].forEach((idx, k) => { if (k === 0) ctx.moveTo(xAt(idx), yAt(pts[idx])); else ctx.lineTo(xAt(idx), yAt(pts[idx])); });
      ctx.stroke();
      // Mark -10% correction dot & -31% bear trough dot
      ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(xAt(3), yAt(115), 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(xAt(9), yAt(116), 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawLegend(ctx, [{ label: "Bull (+20%+)", color: C.green }, { label: "Correction (-10%)", color: C.gold }, { label: "Bear (-20%+)", color: C.red }], x0, h * 0.92, w);
    },
    term_market_cycles(ctx, w, h) {
      setupBg(ctx, w, h, "Market Cycle Leads Economic Headlines", "Stocks typically peak & bottom 6-9 mos ahead of GDP");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const mkt = [], econ = [];
      for (let i = 0; i <= 32; i++) {
        const t = (i / 32) * Math.PI * 2;
        mkt.push(50 + 36 * Math.sin(t + 0.85));
        econ.push(50 + 34 * Math.sin(t));
      }
      drawLineSeries(ctx, econ, x0, y0, pw, ph, 5, 95, C.gold, C.goldFill, false, 3.5);
      drawLineSeries(ctx, mkt, x0, y0, pw, ph, 5, 95, C.blue, null, true, 3.5);
      drawLegend(ctx, [{ label: "Stock Market (Leads)", color: C.blue }, { label: "Economy / GDP (Lags)", color: C.gold }], x0, h * 0.92, w);
    },
    term_17_correlation(ctx, w, h) {
      setupBg(ctx, w, h, "Blending Low-Correlation Assets", "Combined 60/40 curve dampens extreme swings");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const eq = [100, 118, 86, 108, 134, 102, 146, 170];
      const bd = [100, 99, 109, 106, 105, 114, 112, 116];
      const mix = eq.map((v, i) => 0.6 * v + 0.4 * bd[i]);
      drawLineSeries(ctx, eq, x0, y0, pw, ph, 75, 180, C.blue, null, true, 2.5);
      drawLineSeries(ctx, bd, x0, y0, pw, ph, 75, 180, C.gold, null, true, 2.5);
      drawLineSeries(ctx, mix, x0, y0, pw, ph, 75, 180, C.green, C.greenFill, false, 4);
      drawLegend(ctx, [{ label: "Equities", color: C.blue }, { label: "Bonds", color: C.gold }, { label: "60/40 Mix", color: C.green }], x0, h * 0.92, w);
    },
    term_18_duration(ctx, w, h) {
      setupBg(ctx, w, h, "Bond Price vs. +Yield Shock (Duration)", "Long-duration bonds swing far harder on rate hikes");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const shortB = [100, 98.0, 96.1, 94.2, 92.4];
      const midB = [100, 94, 88.5, 83.2, 78.5];
      const longB = [100, 86, 74, 63.5, 55];
      drawLineSeries(ctx, shortB, x0, y0, pw, ph, 45, 108, C.green, null, false, 3.5);
      drawLineSeries(ctx, midB, x0, y0, pw, ph, 45, 108, C.gold, null, false, 3.5);
      drawLineSeries(ctx, longB, x0, y0, pw, ph, 45, 108, C.red, C.redFill, false, 3.5);
      drawLegend(ctx, [{ label: "2yr Dur", color: C.green }, { label: "6yr Dur", color: C.gold }, { label: "15yr Dur", color: C.red }], x0, h * 0.92, w);
    },
    term_19_allocation(ctx, w, h) {
      setupBg(ctx, w, h, "Illustrative Lifecycle Glide Path", "Gradually stepping down equity risk near retirement");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const eq = [90, 88, 82, 72, 60, 50, 45];
      const bd = [10, 12, 18, 28, 40, 50, 55];
      drawLineSeries(ctx, eq, x0, y0, pw, ph, 0, 100, C.blue, C.blueFill, false, 3.5);
      drawLineSeries(ctx, bd, x0, y0, pw, ph, 0, 100, C.gold, C.goldFill, false, 3.5);
      drawLegend(ctx, [{ label: "Equities %", color: C.blue }, { label: "Bonds/Cash %", color: C.gold }], x0, h * 0.92, w);
    },
    term_20_rebalance(ctx, w, h) {
      setupBg(ctx, w, h, "±5% Rebalancing Drift Band Trigger", "Mechanically trims rallies & buys dips back to 70%");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const drift = [70, 72, 74.5, 76, 70, 68, 64.5, 70, 73];
      const hi = drift.map(() => 75), lo = drift.map(() => 65);
      drawLineSeries(ctx, hi, x0, y0, pw, ph, 60, 80, C.red, null, true, 2);
      drawLineSeries(ctx, lo, x0, y0, pw, ph, 60, 80, C.green, null, true, 2);
      drawLineSeries(ctx, drift, x0, y0, pw, ph, 60, 80, C.gold, null, false, 3.5);
      drawLegend(ctx, [{ label: "Actual %", color: C.gold }, { label: "+5% Trim", color: C.red }, { label: "-5% Buy", color: C.green }], x0, h * 0.92, w);
    },
    term_brokerages(ctx, w, h) {
      setupBg(ctx, w, h, "4-Step Regulated Brokerage Trade Flow", "Account -> Fund -> Exact Ticker & Limit -> T+1 Settle");
      const steps = [
        { n: "1", title: "Account Type", sub: "IRA vs. Taxable · Cash (No Margin)", col: C.blue },
        { n: "2", title: "Fund via ACH", sub: "1-3d bank settle · Check sweep APY", col: C.violet },
        { n: "3", title: "Ticker & Order", sub: "Verify ER · Regular hours · Limit", col: C.gold },
        { n: "4", title: "T+1 Settlement", sub: "Shares & cash finalize next biz day", col: C.green }
      ];
      const x0 = w * 0.08, bw = w * 0.84, bh = h * 0.14, gap = h * 0.032;
      steps.forEach((s, i) => {
        const y = h * 0.23 + i * (bh + gap);
        ctx.fillStyle = "rgba(255,255,255,0.04)";
        ctx.fillRect(x0, y, bw, bh);
        ctx.fillStyle = s.col;
        ctx.fillRect(x0, y, 8, bh);
        ctx.strokeStyle = "rgba(180,206,232,0.22)";
        ctx.strokeRect(x0, y, bw, bh);

        ctx.fillStyle = s.col; ctx.textAlign = "left";
        fitText(ctx, `STEP ${s.n} · ${s.title}`, x0 + 22, y + bh * 0.44, bw - 34, Math.round(w * 0.026), "Inter, sans-serif", 700);
        ctx.fillStyle = C.muted;
        fitText(ctx, s.sub, x0 + 22, y + bh * 0.78, bw - 34, Math.round(w * 0.021), "Inter, sans-serif", 500);
      });
    },
    term_order_types(ctx, w, h) {
      setupBg(ctx, w, h, "Order Book & Bid-Ask Spread Mechanics", "Buyers bid left (green); Sellers ask right (red)");
      const x0 = w * 0.10, y0 = h * 0.25, pw = w * 0.80, ph = h * 0.54;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const book = [
        { lbl: "$99.94", v: 78, col: C.green },
        { lbl: "$99.96", v: 58, col: C.green },
        { lbl: "$99.98", v: 42, col: C.green },
        { lbl: "SPREAD", v: 0, col: C.gold },
        { lbl: "$100.02", v: 45, col: C.red },
        { lbl: "$100.04", v: 64, col: C.red },
        { lbl: "$100.06", v: 82, col: C.red }
      ];
      const slot = pw / book.length;
      const bw = slot * 0.66;
      book.forEach((b, i) => {
        const bx = x0 + i * slot + (slot - bw) / 2;
        if (b.v > 0) {
          const bh = (b.v / 100) * ph;
          ctx.fillStyle = b.col;
          ctx.fillRect(bx, y0 + ph - bh, bw, bh);
          if (i === 2) {
            ctx.fillStyle = C.text; ctx.textAlign = "center";
            fitText(ctx, "BUY LIMIT", bx + bw / 2, y0 + ph - bh - 10, slot * 1.4, Math.round(w * 0.017), '"JetBrains Mono", monospace', 700);
          }
        } else {
          ctx.fillStyle = C.goldFill;
          ctx.fillRect(bx - 4, y0, bw + 8, ph);
          ctx.strokeStyle = C.gold; ctx.setLineDash([5, 4]);
          ctx.strokeRect(bx - 4, y0, bw + 8, ph); ctx.setLineDash([]);
        }
        ctx.fillStyle = b.v === 0 ? C.gold : C.muted; ctx.textAlign = "center";
        fitText(ctx, b.lbl, bx + bw / 2, y0 + ph + h * 0.055, slot * 0.94, Math.round(w * 0.018), '"JetBrains Mono", monospace', 700);
      });
      drawLegend(ctx, [{ label: "Bid (Sell Market)", color: C.green }, { label: "Spread Gap", color: C.gold }, { label: "Ask (Buy Market)", color: C.red }], x0, h * 0.92, w);
    },
    term_crypto_custody: (ctx, w, h) => drawBars(ctx, w, h, "Historical Peak-to-Trough Drawdowns", "Why crypto requires small sizing & strict custody rules", [
      { label: "IG Bonds", val: 18, color: C.blue, valLabel: "~-18%" },
      { label: "Broad Eq", val: 50, color: C.gold, valLabel: "~-50%" },
      { label: "Major Crypto", val: 80, color: C.red, valLabel: "~-80%" },
      { label: "Small Alts", val: 95, color: "#d9382e", valLabel: "-95%+" }
    ], "%", 112),
    term_crypto_security(ctx, w, h) {
      setupBg(ctx, w, h, "4 Irreversible Crypto Risks & Tax Traps", "No bank chargebacks: verify offline & log every swap");
      const x0 = w * 0.08, y0 = h * 0.24, pw = w * 0.84, ph = h * 0.62;
      const cards = [
        { x: x0, y: y0, title: "SEED PHRASE LEAK", sub: "Offline paper/metal only. Zero screenshots.", col: C.red, bg: C.redFill },
        { x: x0 + pw / 2 + 8, y: y0, title: "PHISHING DRAINERS", sub: "Never sign blind token approvals or DM links.", col: C.red, bg: C.redFill },
        { x: x0, y: y0 + ph / 2 + 8, title: "EXCHANGE FREEZE", sub: "Not FDIC/SIPC insured; beware yield traps.", col: C.gold, bg: C.goldFill },
        { x: x0 + pw / 2 + 8, y: y0 + ph / 2 + 8, title: "SWAP TAX EVENTS", sub: "Coin A -> Coin B is usually taxable (log USD).", col: C.blue, bg: C.blueFill }
      ];
      const cw = pw / 2 - 4, ch = ph / 2 - 4;
      cards.forEach((c) => {
        ctx.fillStyle = c.bg; ctx.fillRect(c.x, c.y, cw, ch);
        ctx.strokeStyle = c.col; ctx.lineWidth = 1.6; ctx.strokeRect(c.x, c.y, cw, ch);
        ctx.fillStyle = C.text; ctx.textAlign = "center";
        fitText(ctx, c.title, c.x + cw / 2, c.y + ch * 0.42, cw - 16, Math.round(w * 0.023), "Inter, sans-serif", 700);
        ctx.fillStyle = C.muted;
        fitText(ctx, c.sub, c.x + cw / 2, c.y + ch * 0.64, cw - 16, Math.round(w * 0.018), "Inter, sans-serif", 500);
      });
    },
    term_options_margin(ctx, w, h) {
      setupBg(ctx, w, h, "Option Theta Decay Curve (90d -> 0d Expiry)", "Time value collapses fastest in the final 30-45 days");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      // sqrt(T) time-value decay curve from 90 days down to 0 days
      const pts = [];
      for (let i = 0; i <= 18; i++) {
        const dLeft = 90 - i * 5;
        pts.push(100 * Math.sqrt(dLeft / 90));
      }
      drawLineSeries(ctx, pts, x0, y0, pw, ph, 0, 110, C.gold, C.goldFill, false, 3.8);
      ctx.fillStyle = C.red; ctx.textAlign = "right";
      fitText(ctx, "2x Margin: -30% stock -> -60% equity (Margin Call!)", x0 + pw - 6, y0 + 22, pw * 0.85, Math.round(w * 0.019), "Inter, sans-serif", 700);
      ctx.fillStyle = C.muted; ctx.textAlign = "center";
      ctx.font = `600 ${Math.round(w * 0.019)}px "JetBrains Mono", monospace`;
      ctx.fillText("90d Left", x0 + 24, y0 + ph + h * 0.06);
      ctx.fillText("30d Cliff", x0 + pw * 0.67, y0 + ph + h * 0.06);
      ctx.fillText("0d ($0)", x0 + pw - 16, y0 + ph + h * 0.06);
    },
    term_21_ips: (ctx, w, h) => drawBars(ctx, w, h, "5 Pillars of a Personal IPS", "Written rules decided before market stress", [
      { label: "Goal", val: 95, color: C.blue, valLabel: "1" },
      { label: "Alloc.", val: 95, color: C.green, valLabel: "2" },
      { label: "Fee Cap", val: 95, color: C.gold, valLabel: "3" },
      { label: "Drift", val: 95, color: C.violet, valLabel: "4" },
      { label: "Crash", val: 95, color: C.red, valLabel: "5" }
    ], "", 120),
    term_22_drawdown(ctx, w, h) {
      drawBars(ctx, w, h, "Asymmetric Loss → Recovery Hurdle", "Gain % required to get back to even", [
        { label: "-10%", val: 11, color: C.green, valLabel: "+11%" },
        { label: "-25%", val: 33, color: C.blue, valLabel: "+33%" },
        { label: "-50%", val: 100, color: C.gold, valLabel: "+100%" },
        { label: "-75%", val: 300, color: C.red, valLabel: "+300%" }
      ], "%", 340);
    },
    term_23_sequence(ctx, w, h) {
      setupBg(ctx, w, h, "Sequence Risk (Same 7% Avg Return!)", "Early crash under withdrawals vs. Late crash");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const good = [1000, 1140, 1280, 1390, 1460, 1510, 1440, 1290, 1180];
      const bad = [1000, 710, 560, 520, 480, 410, 320, 190, 45];
      drawLineSeries(ctx, good, x0, y0, pw, ph, 0, 1600, C.green, C.greenFill, false, 3.5);
      drawLineSeries(ctx, bad, x0, y0, pw, ph, 0, 1600, C.red, C.redFill, false, 3.5);
      drawLegend(ctx, [{ label: "Late Crash", color: C.green }, { label: "Early Crash", color: C.red }], x0, h * 0.92, w);
    },
    term_24_biases: (ctx, w, h) => drawBars(ctx, w, h, "The Investor Behavior Gap", "Illustrative timing drag from panic & FOMO", [
      { label: "Buy & Hold", val: 8.5, color: C.green, valLabel: "8.5%" },
      { label: "Investor Avg", val: 6.7, color: C.gold, valLabel: "6.7%" },
      { label: "Chasing", val: 4.1, color: C.red, valLabel: "4.1%" }
    ], "%", 10.5),

    // ACT III TERMS (35-52)
    term_25_brackets: (ctx, w, h) => drawBars(ctx, w, h, "Progressive Tax Tiers vs. Effective Rate", "Top rate hits only your top slice—never all pay", [
      { label: "10% Tier", val: 10, color: C.green },
      { label: "12% Tier", val: 12, color: C.blue },
      { label: "22% Tier", val: 22, color: C.gold },
      { label: "Effective", val: 14.8, color: C.violet, valLabel: "14.8%" }
    ], "%", 28),
    term_deductions_credits: (ctx, w, h) => drawBars(ctx, w, h, "Tax Saved: $1,000 Deduction vs. $1,000 Credit", "Deduction saves your bracket %; Credit saves full $1,000", [
      { label: "Ded @ 12%", val: 120, color: C.muted, valLabel: "$120" },
      { label: "Ded @ 22%", val: 220, color: C.blue, valLabel: "$220" },
      { label: "Ded @ 32%", val: 320, color: C.gold, valLabel: "$320" },
      { label: "$1k Credit", val: 1000, color: C.green, valLabel: "$1,000" }
    ], "$", 1160),
    term_tax_forms(ctx, w, h) {
      setupBg(ctx, w, h, "Core US Tax Forms Map (Check Before Filing)", "Wait for mid-Feb consolidated 1099-Bs before filing!");
      const x0 = w * 0.08, y0 = h * 0.24, pw = w * 0.84, ph = h * 0.62;
      const cards = [
        { x: x0, y: y0, title: "W-2  &  1099-NEC", sub: "Job wages & freelance/gig pay (Jan 31)", col: C.green, bg: C.greenFill },
        { x: x0 + pw / 2 + 8, y: y0, title: "1099-INT  &  1099-DIV", sub: "HYSA interest & fund dividends (Jan-Feb)", col: C.blue, bg: C.blueFill },
        { x: x0, y: y0 + ph / 2 + 8, title: "1099-B  &  1099-DA", sub: "Stock/ETF & crypto sales (Mid-Feb+)", col: C.gold, bg: C.goldFill },
        { x: x0 + pw / 2 + 8, y: y0 + ph / 2 + 8, title: "1098 / 1099-R / 5498", sub: "Mortgage, student loans, IRA/HSA logs", col: C.violet, bg: "rgba(182,146,255,0.16)" }
      ];
      const cw = pw / 2 - 4, ch = ph / 2 - 4;
      cards.forEach((c) => {
        ctx.fillStyle = c.bg; ctx.fillRect(c.x, c.y, cw, ch);
        ctx.strokeStyle = c.col; ctx.lineWidth = 1.6; ctx.strokeRect(c.x, c.y, cw, ch);
        ctx.fillStyle = C.text; ctx.textAlign = "center";
        fitText(ctx, c.title, c.x + cw / 2, c.y + ch * 0.42, cw - 16, Math.round(w * 0.023), "Inter, sans-serif", 700);
        ctx.fillStyle = C.muted;
        fitText(ctx, c.sub, c.x + cw / 2, c.y + ch * 0.65, cw - 16, Math.round(w * 0.018), "Inter, sans-serif", 500);
      });
    },
    term_26_capgains: (ctx, w, h) => drawBars(ctx, w, h, "Holding > 1 Year Slashes Cap-Gains Tax", "Illustrative US tax on $20k gain (Day 364 vs 366)", [
      { label: "Short-Term", val: 4800, color: C.red, valLabel: "$4.8k (24%)" },
      { label: "Long-Term", val: 3000, color: C.green, valLabel: "$3.0k (15%)" }
    ], "$", 5800),
    term_27_tlh(ctx, w, h) {
      setupBg(ctx, w, h, "61-Day Wash-Sale Danger Window (US)", "Do not buy identical ticker -30d to +30d around sale");
      const x0 = w * 0.10, y0 = h * 0.36, pw = w * 0.80, ph = h * 0.28;
      ctx.fillStyle = C.redFill; ctx.fillRect(x0 + pw * 0.15, y0, pw * 0.70, ph);
      ctx.strokeStyle = C.red; ctx.lineWidth = 2; ctx.strokeRect(x0 + pw * 0.15, y0, pw * 0.70, ph);
      ctx.strokeStyle = C.gold; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x0 + pw * 0.5, y0 - 18); ctx.lineTo(x0 + pw * 0.5, y0 + ph + 18); ctx.stroke();
      ctx.fillStyle = C.text; ctx.font = `700 ${Math.round(w * 0.024)}px Inter, sans-serif`; ctx.textAlign = "center";
      ctx.fillText("SELL DAY 0", x0 + pw * 0.5, y0 - 26);
      ctx.fillStyle = C.red;
      ctx.fillText("← 30 Days Before   |   30 Days After →", x0 + pw * 0.5, y0 + ph / 2 + 6);
      ctx.fillStyle = C.green;
      ctx.fillText("Swap immediately into NON-identical peer ETF", x0 + pw * 0.5, h * 0.82);
    },
    term_28_location: (ctx, w, h) => drawBars(ctx, w, h, "Annual Tax Drag by Asset Type", "Shelter highest-drag assets first", [
      { label: "Index ETF", val: 0.25, color: C.green, valLabel: "0.25%" },
      { label: "Intl ETF", val: 0.45, color: C.blue, valLabel: "0.45%" },
      { label: "Corp Bond", val: 1.4, color: C.gold, valLabel: "1.40%" },
      { label: "REIT / HiTO", val: 2.1, color: C.red, valLabel: "2.10%" }
    ], "%", 2.6),
    term_401k_plans: (ctx, w, h) => drawWaterfall(ctx, w, h, "401(k) Year-1 Balance Stack ($80k Salary)", "6% deferral + 4% match = $8.0k in account (Pre-Tax also defers ~$1.1k)", [
      { label: "Your 6%", val: 4800, total: true, color: C.blue, tag: "$4.8k" },
      { label: "+4% Match", delta: 3200, tag: "+$3.2k" },
      { label: "In 401(k)", val: 8000, total: true, color: C.green, tag: "$8.0k" }
    ]),
    term_roth_ira(ctx, w, h) {
      setupBg(ctx, w, h, "Roth IRA: Invested vs. Cash Settlement Trap", "$500/mo for 30 yrs — Never forget Step 2 (Buy Fund!)");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const inv = [], cash = [];
      for (let y = 0; y <= 30; y++) {
        const n = y * 12, r1 = 0.07 / 12, r2 = 0.015 / 12;
        inv.push(n === 0 ? 0 : 500 * ((Math.pow(1 + r1, n) - 1) / r1));
        cash.push(n === 0 ? 0 : 500 * ((Math.pow(1 + r2, n) - 1) / r2));
      }
      drawLineSeries(ctx, inv, x0, y0, pw, ph, 0, 650000, C.green, C.greenFill, false, 4);
      drawLineSeries(ctx, cash, x0, y0, pw, ph, 0, 650000, C.red, C.redFill, true, 3);
      drawLegend(ctx, [{ label: "Invested Roth (~$610k Tax-Free)", color: C.green }, { label: "Uninvested Cash (~$227k)", color: C.red }], x0, h * 0.92, w);
    },
    term_29_roth_trad: (ctx, w, h) => drawBars(ctx, w, h, "Traditional vs. Roth After-Tax Result", "Same $10k pre-tax @ 7% for 25 yrs (22% tax now)", [
      { label: "Retire 12% Trad", val: 47800, color: C.green },
      { label: "Retire 22% Tie", val: 42300, color: C.blue },
      { label: "Roth (22% Now)", val: 42300, color: C.gold },
      { label: "Retire 32% Trad", val: 36900, color: C.red }
    ], "$", 55000),
    term_30_match_hsa: (ctx, w, h) => drawBars(ctx, w, h, "Day-1 Value of $4,000 Contribution", "Employer Match + HSA Tax Shield Jump", [
      { label: "Taxable", val: 3120, color: C.muted },
      { label: "Pre-Tax", val: 4000, color: C.blue },
      { label: "HSA + FICA", val: 4306, color: C.gold },
      { label: "100% Match", val: 8000, color: C.green }
    ], "$", 9200),
    term_31_swr: (ctx, w, h) => drawBars(ctx, w, h, "Historical 30-Yr Survival by Rate", "Illustrative balanced portfolio (before fees)", [
      { label: "3.5%", val: 100, color: C.green, valLabel: "~100%" },
      { label: "4.0%", val: 95, color: C.blue, valLabel: "~95%" },
      { label: "4.5%", val: 82, color: C.gold, valLabel: "~82%" },
      { label: "5.5%", val: 58, color: C.red, valLabel: "~58%" }
    ], "%", 115),
    term_32_coast(ctx, w, h) {
      setupBg(ctx, w, h, "Coast Milestone Compounding Path", "Once Coast target is hit, zero new $ still hits goal");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const pts = [];
      for (let y = 0; y <= 30; y++) pts.push(y <= 8 ? 31.25 * y : 250 * Math.pow(1.06, y - 8));
      const tgt = pts.map(() => 900);
      drawLineSeries(ctx, pts, x0, y0, pw, ph, 0, 1000, C.green, C.greenFill, false, 3.5);
      drawLineSeries(ctx, tgt, x0, y0, pw, ph, 0, 1000, C.gold, null, true, 2.5);
      drawLegend(ctx, [{ label: "Coast Trajectory", color: C.green }, { label: "Full Target", color: C.gold }], x0, h * 0.92, w);
    },
    term_beneficiaries(ctx, w, h) {
      setupBg(ctx, w, h, "15-Minute Annual Account Hygiene Checklist", "Beneficiary forms generally override wills (verify legally)");
      const items = [
        { n: "1", title: "401(k) / IRA / HSA Beneficiaries", sub: "Set Primary & Contingent — overrides will", col: C.green },
        { n: "2", title: "Bank POD & Brokerage TOD", sub: "2-minute free setting avoids probate delays", col: C.blue },
        { n: "3", title: "Life-Event Annual Check", sub: "Re-verify after marriage, divorce, or kids", col: C.gold },
        { n: "4", title: "Offline Account Map", sub: "Institutions & contacts only (no plain passwords)", col: C.violet }
      ];
      const x0 = w * 0.08, bw = w * 0.84, bh = h * 0.14, gap = h * 0.032;
      items.forEach((s, i) => {
        const y = h * 0.23 + i * (bh + gap);
        ctx.fillStyle = "rgba(255,255,255,0.04)"; ctx.fillRect(x0, y, bw, bh);
        ctx.fillStyle = s.col; ctx.fillRect(x0, y, 8, bh);
        ctx.strokeStyle = "rgba(180,206,232,0.22)"; ctx.strokeRect(x0, y, bw, bh);
        ctx.fillStyle = s.col; ctx.textAlign = "left";
        fitText(ctx, `CHECK ${s.n} · ${s.title}`, x0 + 22, y + bh * 0.44, bw - 34, Math.round(w * 0.024), "Inter, sans-serif", 700);
        ctx.fillStyle = C.muted;
        fitText(ctx, s.sub, x0 + 22, y + bh * 0.78, bw - 34, Math.round(w * 0.019), "Inter, sans-serif", 500);
      });
    },
    term_mortgages: (ctx, w, h) => drawBars(ctx, w, h, "$320k Mortgage: 30-Yr vs. 15-Yr Total Interest", "30-Yr @ 6.5% ($2,023/mo) vs 15-Yr @ 5.8% ($2,666/mo)", [
      { label: "Principal", val: 320000, color: C.blue, valLabel: "$320k" },
      { label: "15-Yr Int", val: 160000, color: C.green, valLabel: "$160k" },
      { label: "30-Yr Int", val: 408000, color: C.red, valLabel: "$408k" }
    ], "$", 465000),
    term_33_rent_buy(ctx, w, h) {
      setupBg(ctx, w, h, "Cumulative Unrecoverable Cost: Rent vs. Buy", "Closing friction favors renting short-term; buying wins later");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const rent = [0, 26, 53, 81, 110, 141, 173, 206, 241, 277, 315];
      const buy = [32, 54, 76, 98, 120, 142, 163, 184, 205, 225, 244];
      drawLineSeries(ctx, rent, x0, y0, pw, ph, 0, 340, C.blue, null, false, 3.5);
      drawLineSeries(ctx, buy, x0, y0, pw, ph, 0, 340, C.gold, null, false, 3.5);
      drawLegend(ctx, [{ label: "Cumul. Rent", color: C.blue }, { label: "Unrecov. Buy", color: C.gold }], x0, h * 0.92, w);
    },
    term_34_opp_sunk: (ctx, w, h) => drawBars(ctx, w, h, "20-Yr Real Opportunity Cost (@ 6% Real)", "What upfront spend could have compounded into", [
      { label: "$5k Spend", val: 16000, color: C.blue },
      { label: "$15k Spend", val: 48100, color: C.gold },
      { label: "$40k Car", val: 128300, color: C.red }
    ], "$", 145000),
    term_35_insurance(ctx, w, h) {
      setupBg(ctx, w, h, "Risk Matrix: Insure vs. Self-Insure", "Transfer catastrophic tail risks; absorb small annoyances");
      const x0 = w * 0.10, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.60;
      ctx.fillStyle = C.redFill; ctx.fillRect(x0, y0, pw / 2, ph / 2);
      ctx.fillStyle = C.goldFill; ctx.fillRect(x0 + pw / 2, y0, pw / 2, ph / 2);
      ctx.fillStyle = C.greenFill; ctx.fillRect(x0, y0 + ph / 2, pw, ph / 2);
      ctx.strokeStyle = C.axis; ctx.strokeRect(x0, y0, pw, ph);
      ctx.beginPath(); ctx.moveTo(x0 + pw / 2, y0); ctx.lineTo(x0 + pw / 2, y0 + ph / 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x0, y0 + ph / 2); ctx.lineTo(x0 + pw, y0 + ph / 2); ctx.stroke();

      ctx.fillStyle = C.text; ctx.textAlign = "center";
      ctx.font = `700 ${Math.round(w * 0.025)}px Inter, sans-serif`;
      ctx.fillText("TRANSFER (INSURE)", x0 + pw * 0.25, y0 + ph * 0.22);
      ctx.fillText("AVOID / MITIGATE", x0 + pw * 0.75, y0 + ph * 0.22);
      ctx.fillText("SELF-INSURE (EMERGENCY FUND)", x0 + pw * 0.5, y0 + ph * 0.70);

      ctx.fillStyle = C.muted;
      ctx.font = `500 ${Math.round(w * 0.02)}px Inter, sans-serif`;
      ctx.fillText("Health · Liability · Disability · Term", x0 + pw * 0.25, y0 + ph * 0.31);
      ctx.fillText("High Freq + High Severity", x0 + pw * 0.75, y0 + ph * 0.31);
      ctx.fillText("Skip phone & appliance warranties once cash buffer is funded", x0 + pw * 0.5, y0 + ph * 0.79);
    },
    term_36_fee_drag: (ctx, w, h) => drawFeeComp(ctx, w, h, 0.0100, "1% AUM Drag"),

    // ACT IV TERMS (53-64)
    term_37_pl: (ctx, w, h) => drawWaterfall(ctx, w, h, "Income Statement (P&L) Waterfall", "Top-line Revenue to bottom-line Net Income", [
      { label: "Rev", val: 500, total: true, color: C.blue, tag: "$500k" },
      { label: "COGS", delta: -150, tag: "-$150k" },
      { label: "SG&A", delta: -190, tag: "-$190k" },
      { label: "R&D", delta: -60, tag: "-$60k" },
      { label: "Tax", delta: -25, tag: "-$25k" },
      { label: "Net Inc", val: 75, total: true, color: C.green, tag: "$75k" }
    ]),
    term_38_balance_sheet: (ctx, w, h) => drawBars(ctx, w, h, "Balance Sheet Equation", "Assets ($100) = Liabilities ($42) + Equity ($58)", [
      { label: "Cur Assets", val: 45, color: C.blue },
      { label: "Fixed/GW", val: 55, color: C.violet },
      { label: "Liabilities", val: 42, color: C.red },
      { label: "Equity", val: 58, color: C.green }
    ], "$", 70),
    term_39_cf_stmt: (ctx, w, h) => drawWaterfall(ctx, w, h, "Cash Flow Statement Bridge", "Operations fund CapEx & Debt Paydown", [
      { label: "Beg Cash", val: 120, total: true, color: C.muted, tag: "$120" },
      { label: "Oper CF", delta: 185, tag: "+$185" },
      { label: "CapEx", delta: -55, tag: "-$55" },
      { label: "Debt Pay", delta: -40, tag: "-$40" },
      { label: "End Cash", val: 210, total: true, color: C.green, tag: "$210" }
    ]),
    term_40_working_cap: (ctx, w, h) => drawBars(ctx, w, h, "Cash Conversion Cycle (Days)", "CCC = DIO (40) + DSO (45) - DPO (30) = 55 Days", [
      { label: "DIO Inv", val: 40, color: C.gold, valLabel: "+40d" },
      { label: "DSO AR", val: 45, color: C.red, valLabel: "+45d" },
      { label: "DPO AP", val: 30, color: C.green, valLabel: "-30d" },
      { label: "Net CCC", val: 55, color: C.blue, valLabel: "55d" }
    ], "d", 65),
    term_41_margins: (ctx, w, h) => drawBars(ctx, w, h, "Margin Cascade (% of Revenue)", "Software vs. Physical Product economics", [
      { label: "Gross", val: 74, color: C.blue },
      { label: "Operating", val: 24, color: C.gold },
      { label: "Net", val: 18, color: C.green },
      { label: "FCF", val: 21, color: C.violet }
    ], "%", 88),
    term_42_breakeven(ctx, w, h) {
      setupBg(ctx, w, h, "Break-Even Volume Crossing", "Revenue crosses Total Cost at 250 units/mo");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const rev = [0, 10, 20, 30, 40, 50];
      const cost = [15, 19, 23, 27, 31, 35];
      drawLineSeries(ctx, rev, x0, y0, pw, ph, 0, 55, C.green, null, false, 3.5);
      drawLineSeries(ctx, cost, x0, y0, pw, ph, 0, 55, C.red, null, false, 3.5);
      drawLegend(ctx, [{ label: "Total Revenue", color: C.green }, { label: "Fixed + Var Cost", color: C.red }], x0, h * 0.92, w);
    },
    term_43_runway(ctx, w, h) {
      setupBg(ctx, w, h, "Cash Runway: Default Dead vs. Default Alive", "Trimming burn early bends cash upward before $0");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const dead = [180, 152, 125, 98, 72, 46, 20, 0];
      const alive = [180, 160, 145, 136, 134, 140, 156, 182];
      drawLineSeries(ctx, alive, x0, y0, pw, ph, 0, 210, C.green, C.greenFill, false, 3.5);
      drawLineSeries(ctx, dead, x0, y0, pw, ph, 0, 210, C.red, C.redFill, true, 3);
      drawLegend(ctx, [{ label: "Default Alive", color: C.green }, { label: "Default Dead", color: C.red }], x0, h * 0.92, w);
    },
    term_44_cac_ltv(ctx, w, h) {
      setupBg(ctx, w, h, "CAC Payback Curve (Gross Margin $)", "Starts at -$600 CAC, crosses $0 at Month 8");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const cum = [-600, -525, -450, -375, -300, -225, -150, -75, 0, 75, 150, 225, 300, 375, 450];
      const zero = cum.map(() => 0);
      drawLineSeries(ctx, zero, x0, y0, pw, ph, -700, 600, C.gold, null, true, 2);
      drawLineSeries(ctx, cum, x0, y0, pw, ph, -700, 600, C.green, null, false, 3.5);
      drawLegend(ctx, [{ label: "Cumulative GM $", color: C.green }, { label: "Payback ($0)", color: C.gold }], x0, h * 0.92, w);
    },
    term_45_pricing: (ctx, w, h) => drawBars(ctx, w, h, "+10% Lever Impact on Operating Profit", "Price lifts profit ~3x harder than equal volume growth", [
      { label: "Baseline", val: 100, color: C.muted, valLabel: "$100k" },
      { label: "-10% OpEx", val: 107, color: C.gold, valLabel: "$107k" },
      { label: "+10% Vol", val: 117, color: C.blue, valLabel: "$117k" },
      { label: "+10% Price", val: 150, color: C.green, valLabel: "$150k" }
    ], "$", 170),
    term_46_quarterly_tax: (ctx, w, h) => drawBars(ctx, w, h, "Every Paid Invoice Split at the Gate", "Sweep 30% straight into Tax Vault before spending", [
      { label: "Invoice", val: 100, color: C.blue, valLabel: "100%" },
      { label: "Tax Vault", val: 30, color: C.gold, valLabel: "30%" },
      { label: "Biz Buffer", val: 15, color: C.violet, valLabel: "15%" },
      { label: "Owner Pay", val: 55, color: C.green, valLabel: "55%" }
    ], "%", 118),
    term_47_ar_aging: (ctx, w, h) => drawBars(ctx, w, h, "Accounts Receivable Aging Buckets", "Collectability drops sharply past 60 days", [
      { label: "Current", val: 42000, color: C.green },
      { label: "1-30d", val: 14000, color: C.blue },
      { label: "31-60d", val: 6500, color: C.gold },
      { label: "60d+", val: 4800, color: C.red }
    ], "$", 49000),
    term_48_cohorts(ctx, w, h) {
      setupBg(ctx, w, h, "Cohort Retention: Flattening vs. Leaky", "5%/mo churn loses 46% of customers every year");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const flat = [100, 86, 78, 73, 70, 69, 68, 68, 67];
      const leak = [100, 84, 70, 58, 47, 38, 30, 23, 17];
      drawLineSeries(ctx, flat, x0, y0, pw, ph, 0, 105, C.green, C.greenFill, false, 3.5);
      drawLineSeries(ctx, leak, x0, y0, pw, ph, 0, 105, C.red, C.redFill, true, 3);
      drawLegend(ctx, [{ label: "Healthy Smile/Flat", color: C.green }, { label: "Leaky Churn", color: C.red }], x0, h * 0.92, w);
    },

    // ACT V TERMS (65-76)
    term_49_ev: (ctx, w, h) => drawWaterfall(ctx, w, h, "Market Cap → Enterprise Value (EV)", "EV = Market Cap + Debt - Cash", [
      { label: "Mkt Cap", val: 100, total: true, color: C.blue, tag: "$100B" },
      { label: "+Debt", delta: 35, tag: "+$35B" },
      { label: "-Cash", delta: -15, tag: "-$15B" },
      { label: "EV", val: 120, total: true, color: C.gold, tag: "$120B" }
    ]),
    term_50_pe_peg: (ctx, w, h) => drawBars(ctx, w, h, "P/E Inverted → Implied Earnings Yield", "Compare 1 / (P/E) directly against 4.5% Treasury", [
      { label: "10x P/E", val: 10.0, color: C.green, valLabel: "10.0%" },
      { label: "20x P/E", val: 5.0, color: C.blue, valLabel: "5.0%" },
      { label: "T-Note", val: 4.5, color: C.gold, valLabel: "4.5%" },
      { label: "40x P/E", val: 2.5, color: C.red, valLabel: "2.5%" }
    ], "%", 12),
    term_51_ebitda_fcf: (ctx, w, h) => drawWaterfall(ctx, w, h, "EBITDA Illusion vs. Owner FCF", "Interest, taxes, CapEx & SBC eat EBITDA", [
      { label: "EBITDA", val: 200, total: true, color: C.blue, tag: "$200M" },
      { label: "Tax/Int", delta: -48, tag: "-$48M" },
      { label: "CapEx", delta: -62, tag: "-$62M" },
      { label: "SBC", delta: -34, tag: "-$34M" },
      { label: "Owner FCF", val: 56, total: true, color: C.green, tag: "$56M" }
    ]),
    term_52_roic: (ctx, w, h) => drawBars(ctx, w, h, "ROIC vs. WACC (Value Spread)", "Growth creates value only when ROIC > WACC", [
      { label: "Moat Co", val: 22, color: C.green, valLabel: "22%" },
      { label: "Solid Co", val: 13, color: C.blue, valLabel: "13%" },
      { label: "WACC", val: 9, color: C.gold, valLabel: "9% Hurdle" },
      { label: "Destroyer", val: 5.5, color: C.red, valLabel: "5.5%" }
    ], "%", 26),
    term_53_dcf: (ctx, w, h) => drawBars(ctx, w, h, "DCF Present Value Breakdown", "Notice Terminal Value driving ~70% of EV", [
      { label: "Yr 1 PV", val: 14, color: C.blue },
      { label: "Yr 2 PV", val: 15, color: C.blue },
      { label: "Yr 3 PV", val: 15.5, color: C.blue },
      { label: "Yr 4-5", val: 31, color: C.blue },
      { label: "Term PV", val: 168, color: C.gold }
    ], "$", 195),
    term_54_wacc(ctx, w, h) {
      setupBg(ctx, w, h, "Valuation Sensitivity to WACC (%)", "Each +1% rise in discount rate cuts EV sharply");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const evs = [295, 248, 212, 184, 162, 144];
      drawLineSeries(ctx, evs, x0, y0, pw, ph, 100, 320, C.gold, C.goldFill, false, 4);
      ctx.fillStyle = C.muted; ctx.font = `600 ${Math.round(w * 0.02)}px "JetBrains Mono", monospace`; ctx.textAlign = "center";
      ["7%", "8%", "9%", "10%", "11%", "12%"].forEach((lbl, i) => ctx.fillText(lbl, x0 + (pw * i) / 5, y0 + ph + h * 0.06));
    },
    term_55_sensitivity(ctx, w, h) {
      setupBg(ctx, w, h, "5x5 WACC vs. Terminal Growth Heatmap", "Green = Safety Margin · Red = Downside Risk");
      const x0 = w * 0.16, y0 = h * 0.26, pw = w * 0.76, ph = h * 0.58;
      const cols = 5, rows = 5, cw = pw / cols, ch = ph / rows;
      const vals = [
        [142, 152, 165, 181, 202],
        [121, 128, 137, 148, 161],
        [104, 110, 116, 124, 133],
        [91, 95, 100, 106, 112],
        [80, 84, 87, 92, 97]
      ];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const v = vals[r][c];
          ctx.fillStyle = v >= 130 ? "rgba(79,209,151,0.45)" : v >= 100 ? "rgba(228,178,89,0.42)" : "rgba(240,113,103,0.45)";
          ctx.fillRect(x0 + c * cw + 2, y0 + r * ch + 2, cw - 4, ch - 4);
          ctx.fillStyle = C.text; ctx.font = `700 ${Math.round(w * 0.023)}px "JetBrains Mono", monospace`; ctx.textAlign = "center";
          ctx.fillText(`$${v}`, x0 + c * cw + cw / 2, y0 + r * ch + ch * 0.62);
        }
      }
    },
    term_56_monte_carlo: (ctx, w, h) => RECIPES.cover_monte_carlo(ctx, w, h),
    term_57_sharpe(ctx, w, h) {
      setupBg(ctx, w, h, "Higher Raw Return vs. Higher Sharpe", "Smooth risk-adjusted compounding beats wild whipsaws");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const steady = [100, 108, 115, 124, 131, 142, 154, 166];
      const wild = [100, 138, 82, 145, 96, 168, 112, 174];
      drawLineSeries(ctx, wild, x0, y0, pw, ph, 70, 185, C.red, null, true, 2.5);
      drawLineSeries(ctx, steady, x0, y0, pw, ph, 70, 185, C.green, C.greenFill, false, 4);
      drawLegend(ctx, [{ label: "Sharpe 1.15 (Steady)", color: C.green }, { label: "Sharpe 0.45 (Wild)", color: C.red }], x0, h * 0.92, w);
    },
    term_58_kelly(ctx, w, h) {
      setupBg(ctx, w, h, "Kelly Growth Curve (>2x = Negative Growth)", "Half-Kelly: ~75% growth, ~25% variance | Quarter: ~44%, ~6%");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const pts = [];
      for (let i = 0; i <= 24; i++) {
        const k = i / 10; // 0 to 2.4x Kelly
        pts.push(2 * k - k * k);
      }
      const zero = pts.map(() => 0);
      drawLineSeries(ctx, zero, x0, y0, pw, ph, -1.0, 1.2, C.red, null, true, 2);
      drawLineSeries(ctx, pts, x0, y0, pw, ph, -1.0, 1.2, C.gold, null, false, 4);
      drawLegend(ctx, [{ label: "Geom. Growth (Peak = 1.0x Kelly)", color: C.gold }, { label: "Zero Growth (2.0x)", color: C.red }], x0, h * 0.92, w);
    },
    term_59_earnings_qual(ctx, w, h) {
      setupBg(ctx, w, h, "Forensic Warning: NI vs. Operating CF", "Diverging GAAP Net Income & falling OCF flags trouble");
      const x0 = w * 0.12, y0 = h * 0.24, pw = w * 0.80, ph = h * 0.56;
      drawGrid(ctx, x0, y0, pw, ph, 4);
      const ni = [40, 52, 66, 82, 98];
      const ocf = [44, 48, 42, 29, 14];
      drawLineSeries(ctx, ni, x0, y0, pw, ph, 0, 110, C.blue, null, false, 3.5);
      drawLineSeries(ctx, ocf, x0, y0, pw, ph, 0, 110, C.red, C.redFill, false, 3.5);
      drawLegend(ctx, [{ label: "GAAP Net Income", color: C.blue }, { label: "Operating CF", color: C.red }], x0, h * 0.92, w);
    },
    term_60_dilution: (ctx, w, h) => drawBars(ctx, w, h, "Debt Maturity Wall vs. Cash + FCF", "Watch Year-3 refinancing cliff & rising shares", [
      { label: "Yr 1 Due", val: 45, color: C.green, valLabel: "$45M" },
      { label: "Yr 2 Due", val: 60, color: C.blue, valLabel: "$60M" },
      { label: "Yr 3 WALL", val: 380, color: C.red, valLabel: "$380M!" },
      { label: "Cash+FCF", val: 140, color: C.gold, valLabel: "$140M" }
    ], "$", 430)
  };

  function renderToCanvas(canvas, chartId) {
    if (!canvas) return;
    const fn = RECIPES[chartId] || RECIPES.cover_wealth_frontier;
    const w = parseInt(canvas.getAttribute("width") || "720", 10);
    const h = parseInt(canvas.getAttribute("height") || "720", 10);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.save();
    fn(ctx, w, h);
    ctx.restore();
    canvas.dataset.ready = "true";
  }

  let lazyObserver = null;
  const queue = new Set();
  let scheduled = false;

  function drainQueue() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(() => {
      scheduled = false;
      const next = queue.values().next();
      if (next.done) return;
      const cv = next.value;
      queue.delete(cv);
      if (document.contains(cv) && cv.dataset.ready !== "true") {
        renderToCanvas(cv, cv.getAttribute("data-chart-id"));
      }
      if (queue.size > 0) drainQueue();
    });
  }

  window.FINANCE_CHARTS = {
    renderSingle(canvas, chartId) {
      renderToCanvas(canvas, chartId);
    },
    renderToDataURL(chartId, w, h) {
      const cv = document.createElement("canvas");
      cv.width = w || 720;
      cv.height = h || 540;
      renderToCanvas(cv, chartId);
      return cv.toDataURL("image/jpeg", 0.9);
    },
    renderAll() {
      if (lazyObserver) { lazyObserver.disconnect(); lazyObserver = null; }
      queue.clear();

      // Immediately render cover hero
      const cover = document.getElementById("cover-hero-canvas");
      if (cover) renderToCanvas(cover, cover.getAttribute("data-chart-id"));

      const canvases = Array.from(document.querySelectorAll("canvas[data-chart-id]"))
        .filter((el) => el.id !== "cover-hero-canvas" && el.dataset.ready !== "true");

      if (typeof window.IntersectionObserver === "function") {
        lazyObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              lazyObserver.unobserve(entry.target);
              queue.add(entry.target);
              drainQueue();
            }
          });
        }, { rootMargin: "450px 0px" });
        canvases.forEach((cv) => lazyObserver.observe(cv));
      } else {
        canvases.forEach((cv) => { queue.add(cv); drainQueue(); });
      }
    },
    async ensureAllRendered(onProgress) {
      const pending = Array.from(document.querySelectorAll("canvas[data-chart-id]"))
        .filter((el) => el.dataset.ready !== "true");
      for (let i = 0; i < pending.length; i++) {
        renderToCanvas(pending[i], pending[i].getAttribute("data-chart-id"));
        if ((i + 1) % 6 === 0) {
          if (onProgress) onProgress(i + 1, pending.length);
          await new Promise((r) => setTimeout(r, 0));
        }
      }
    }
  };
})();
