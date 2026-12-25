// The Financial Prompt Guide — Real-Time Local Financial Sandbox
// Live compounding, inflation (Fisher), and annual fee-drag visualizer synced to the active tool.

(function () {
  const DEFAULTS = {
    principal: 5000,
    monthly: 500,
    ret: 7.5,
    infl: 2.5,
    fee: 0.75,
    years: 30,
    real: true
  };

  let st = { ...DEFAULTS };
  let activeTab = "tool"; // 'tool' | 'formula'
  let activeTool = "plain";

  function fmtUSD(n) {
    return "$" + Math.round(n).toLocaleString("en-US");
  }

  function simulate() {
    const yrs = st.years;
    const nomR = st.ret / 100;
    const infl = st.infl / 100;
    const fee = st.fee / 100;

    // When Real mode is checked, apply exact Fisher real rates assuming contributions keep pace with inflation
    const effGross = st.real ? ((1 + nomR) / (1 + infl) - 1) : nomR;
    const effNet = st.real ? ((1 + (nomR - fee)) / (1 + infl) - 1) : (nomR - fee);

    const grossPts = [], netPts = [], contribPts = [];
    let gBal = st.principal, nBal = st.principal, contrib = st.principal;
    const gm = effGross / 12;
    const nm = effNet / 12;

    grossPts.push(gBal); netPts.push(nBal); contribPts.push(contrib);

    for (let y = 1; y <= yrs; y++) {
      for (let m = 0; m < 12; m++) {
        gBal = gBal * (1 + gm) + st.monthly;
        nBal = nBal * (1 + nm) + st.monthly;
        contrib += st.monthly;
      }
      grossPts.push(gBal);
      netPts.push(nBal);
      contribPts.push(contrib);
    }

    const endGross = grossPts[yrs];
    const endNet = netPts[yrs];
    const feeLost = Math.max(0, endGross - endNet);
    return { grossPts, netPts, contribPts, totalContrib: contrib, endGross, endNet, feeLost, effGross, effNet };
  }

  function drawChart(sim) {
    const cv = document.getElementById("sandbox-canvas");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const w = cv.width, h = cv.height;

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#112238");
    bg.addColorStop(1, "#091320");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const x0 = 76, y0 = 44, pw = w - 104, ph = h - 98;
    const yMax = Math.max(sim.endGross, sim.totalContrib, 10000) * 1.12;

    // Grid
    ctx.strokeStyle = "rgba(180,206,232,0.12)";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#9bb0c7";
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.textAlign = "right";
    for (let i = 0; i <= 4; i++) {
      const y = y0 + (ph * i) / 4;
      const val = yMax * (1 - i / 4);
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + pw, y); ctx.stroke();
      const lbl = val >= 1e6 ? `$${(val / 1e6).toFixed(2)}M` : `$${Math.round(val / 1e3)}k`;
      ctx.fillText(lbl, x0 - 10, y + 4);
    }

    ctx.strokeStyle = "rgba(180,206,232,0.35)";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 + ph); ctx.lineTo(x0 + pw, y0 + ph); ctx.stroke();

    const drawCurve = (pts, col, fill, dashed, lw) => {
      const xAt = (i) => x0 + (pw * i) / Math.max(1, pts.length - 1);
      const yAt = (v) => y0 + ph - (v / yMax) * ph;
      if (fill) {
        ctx.save();
        ctx.beginPath(); ctx.moveTo(xAt(0), y0 + ph);
        pts.forEach((v, i) => ctx.lineTo(xAt(i), yAt(v)));
        ctx.lineTo(xAt(pts.length - 1), y0 + ph); ctx.closePath();
        ctx.fillStyle = fill; ctx.fill(); ctx.restore();
      }
      ctx.save();
      ctx.strokeStyle = col; ctx.lineWidth = lw;
      if (dashed) ctx.setLineDash([7, 5]);
      ctx.beginPath();
      pts.forEach((v, i) => { if (i === 0) ctx.moveTo(xAt(i), yAt(v)); else ctx.lineTo(xAt(i), yAt(v)); });
      ctx.stroke(); ctx.restore();
    };

    drawCurve(sim.grossPts, "#e4b259", "rgba(228,178,89,0.16)", true, 2.5);
    drawCurve(sim.netPts, "#4fd197", "rgba(79,209,151,0.22)", false, 3.8);
    drawCurve(sim.contribPts, "#69b4ff", "rgba(105,180,255,0.14)", true, 2.2);

    // X-axis year ticks
    ctx.fillStyle = "#9bb0c7";
    ctx.textAlign = "center";
    [0, Math.round(st.years * 0.25), Math.round(st.years * 0.5), Math.round(st.years * 0.75), st.years].forEach((yr) => {
      const x = x0 + (pw * yr) / st.years;
      ctx.fillText(`Yr ${yr}`, x, y0 + ph + 22);
    });

    // Bottom legend
    const leg = [
      { col: "#e4b259", lbl: `0% Fee (${fmtUSD(sim.endGross)})` },
      { col: "#4fd197", lbl: `Net @ ${st.fee.toFixed(2)}% Fee (${fmtUSD(sim.endNet)})` },
      { col: "#69b4ff", lbl: `Contributed (${fmtUSD(sim.totalContrib)})` }
    ];
    let lx = x0;
    ctx.font = '600 12px Inter, sans-serif'; ctx.textAlign = "left";
    leg.forEach((it) => {
      ctx.fillStyle = it.col; ctx.fillRect(lx, h - 20, 12, 10);
      ctx.fillStyle = "#e9eff6"; ctx.fillText(it.lbl, lx + 17, h - 11);
      lx += ctx.measureText(it.lbl).width + 36;
    });
  }

  function buildOutput(sim) {
    const realMode = st.real ? "inflation-adjusted (today's real dollars)" : "raw nominal future dollars";
    const netNom = (st.ret - st.fee).toFixed(2);
    const realNet = (((1 + (st.ret - st.fee) / 100) / (1 + st.infl / 100) - 1) * 100).toFixed(2);

    if (activeTab === "formula") {
      return `Monthly Compounding FV = P*(1 + r/12)^(12*N) + PMT*[((1 + r/12)^(12*N) - 1) / (r/12)]\nInputs: P=${fmtUSD(st.principal)}, PMT=${fmtUSD(st.monthly)}/mo, Nominal=${st.ret.toFixed(2)}%, Fee=${st.fee.toFixed(2)}%, Net Nominal=${netNom}%, Inflation=${st.infl.toFixed(2)}% (Fisher Real Net ≈ ${realNet}%), Horizon=${st.years} yrs.\nResult (${realMode}): Net Ending ≈ ${fmtUSD(sim.endNet)} | Lost to Fee Drag ≈ ${fmtUSD(sim.feeLost)}.`;
    }

    if (activeTool === "sheets") {
      const rNet = sim.effNet.toFixed(5);
      const rGross = sim.effGross.toFixed(5);
      return `// Net Ending Balance (${realMode}; effective annual rate = ${(sim.effNet * 100).toFixed(2)}%):\n=FV(${rNet}/12, ${st.years}*12, -${st.monthly}, -${st.principal})\n// Dollar Fee Drag vs. 0% Fee (Fisher Real Rate = (1+r)/(1+infl)-1):\n=FV(${rGross}/12, ${st.years}*12, -${st.monthly}, -${st.principal}) - FV(${rNet}/12, ${st.years}*12, -${st.monthly}, -${st.principal})`;
    }
    if (activeTool === "python") {
      return `P, pmt, yrs = ${st.principal}, ${st.monthly}, ${st.years}\nr_nom, fee, infl = ${(st.ret / 100).toFixed(4)}, ${(st.fee / 100).toFixed(4)}, ${(st.infl / 100).toFixed(4)}\nreal = ${st.real ? "True" : "False"}\nr_gross = ((1 + r_nom)/(1 + infl) - 1) if real else r_nom\nr_net   = ((1 + r_nom - fee)/(1 + infl) - 1) if real else (r_nom - fee)\ndef fv_mo(rate):\n    m, n = rate / 12, yrs * 12\n    if abs(rate) < 1e-12: return P + pmt * n  # zero-rate guard\n    return P*(1+m)**n + pmt*(((1+m)**n - 1)/m)\nnet_end, fee_drag = fv_mo(r_net), fv_mo(r_gross) - fv_mo(r_net)`;
    }
    if (activeTool === "sql") {
      const rm = (sim.effNet / 12).toFixed(6);
      return `WITH p AS (SELECT ${rm} AS m, ${st.years * 12} AS n)\nSELECT ROUND(CASE WHEN m = 0 THEN ${st.principal} + ${st.monthly} * n ELSE ${st.principal}*POWER(1+m, n) + ${st.monthly}*(POWER(1+m, n)-1)/NULLIF(m, 0) END, 2) AS net_ending_balance FROM p;`;
    }
    if (activeTool === "audit") {
      return `Stress-test my ${st.years}-year savings projection (${fmtUSD(st.principal)} start, ${fmtUSD(st.monthly)}/mo, ${st.ret.toFixed(2)}% nominal return, ${st.infl.toFixed(2)}% inflation, ${st.fee.toFixed(2)}% annual fee -> ${fmtUSD(sim.endNet)} ${realMode}): quantify the impact of a -30% crash in Year 1 or Year ${Math.max(2, st.years - 2)}, estimate after-tax drag if held in a taxable account, and check whether cutting the ${st.fee.toFixed(2)}% fee saves ${fmtUSD(sim.feeLost)}. Educational analysis only.`;
    }
    return `Model a ${st.years}-year investment plan starting with ${fmtUSD(st.principal)} plus ${fmtUSD(st.monthly)}/month assuming ${st.ret.toFixed(2)}% nominal annual return, ${st.infl.toFixed(2)}% inflation, and a ${st.fee.toFixed(2)}% annual fee (${realMode}). Output a 5-year milestone table separating contributions, net growth (${fmtUSD(sim.endNet)}), and compounded fee drag (${fmtUSD(sim.feeLost)}). Educational illustration only, not investment advice.`;
  }

  function update() {
    document.getElementById("val-principal").textContent = fmtUSD(st.principal);
    document.getElementById("val-monthly").textContent = `${fmtUSD(st.monthly)} / mo`;
    document.getElementById("val-return").textContent = `${st.ret.toFixed(2)}%`;
    document.getElementById("val-inflation").textContent = `${st.infl.toFixed(2)}%`;
    document.getElementById("val-fee").textContent = `${st.fee.toFixed(2)}%`;
    document.getElementById("val-years").textContent = `${st.years} years`;

    const sim = simulate();
    document.getElementById("kpi-contributed").textContent = fmtUSD(sim.totalContrib);
    document.getElementById("kpi-ending").textContent = fmtUSD(sim.endNet);
    document.getElementById("kpi-fees").textContent = fmtUSD(sim.feeLost);

    drawChart(sim);
    const out = document.getElementById("sandbox-prompt-text");
    if (out) out.textContent = buildOutput(sim);
  }

  function bind() {
    const map = [
      ["sl-principal", "principal", parseFloat],
      ["sl-monthly", "monthly", parseFloat],
      ["sl-return", "ret", parseFloat],
      ["sl-inflation", "infl", parseFloat],
      ["sl-fee", "fee", parseFloat],
      ["sl-years", "years", parseInt]
    ];
    map.forEach(([id, key, fn]) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", () => { st[key] = fn(el.value, 10); update(); });
    });
    const realCb = document.getElementById("sl-real");
    if (realCb) realCb.addEventListener("change", () => { st.real = realCb.checked; update(); });

    const resetBtn = document.getElementById("sandbox-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        st = { ...DEFAULTS };
        document.getElementById("sl-principal").value = st.principal;
        document.getElementById("sl-monthly").value = st.monthly;
        document.getElementById("sl-return").value = st.ret;
        document.getElementById("sl-inflation").value = st.infl;
        document.getElementById("sl-fee").value = st.fee;
        document.getElementById("sl-years").value = st.years;
        document.getElementById("sl-real").checked = st.real;
        update();
      });
    }

    document.querySelectorAll("[data-sandbox-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.getAttribute("data-sandbox-tab");
        document.querySelectorAll("[data-sandbox-tab]").forEach((b) => b.classList.toggle("active", b === btn));
        update();
      });
    });

    const copyBtn = document.getElementById("sandbox-copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const txt = document.getElementById("sandbox-prompt-text").textContent;
        if (window.FPG_API) window.FPG_API.copyText(txt, copyBtn);
      });
    }

    const sendBtn = document.getElementById("sandbox-send-builder");
    if (sendBtn) {
      sendBtn.addEventListener("click", () => {
        if (window.FPG_API) {
          window.FPG_API.loadCustomStack({
            name: `${st.years}-Yr Sandbox (${st.fee.toFixed(2)}% Fee)`,
            subject: `A ${st.years}-year compounding plan (${fmtUSD(st.principal)} start + ${fmtUSD(st.monthly)}/mo at ${st.ret.toFixed(2)}% nominal, ${st.infl.toFixed(2)}% inflation, ${st.fee.toFixed(2)}% fee)`,
            notes: document.getElementById("sandbox-prompt-text").textContent,
            tool: activeTool,
            terms: ["compound-growth-rule-72", "inflation-real-return", "fee-drag-aum", "index-funds-expense-ratios"]
          });
        }
      });
    }
  }

  window.FINANCE_SANDBOX = {
    setTool(toolId, label) {
      activeTool = toolId;
      const tab = document.getElementById("sandbox-tool-tab");
      if (tab && label) tab.textContent = `${label} Output`;
      update();
    },
    init() {
      bind();
      update();
    }
  };
})();
