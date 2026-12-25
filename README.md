# The Prompt Guide: Finance

*Vol. 02 · Superior Brass · The Prompt Guide Series · v1.1 · Last checked: Dec 24, 2026*

An offline-first, interactive educational reference and formula toolkit covering **76 personal finance, credit cards, car & home mortgages, student loans, taxes, investing, stock trading, options warnings, crypto basics, 401(k)/Roth IRA, bull/bear market, small-business, valuation, and quantitative risk terms**—ordered from day-one beginner cash flow to advanced DCF modeling and accounting red flags, synced live across **5 tools** (**Plain English / AI Prompt**, **Excel / Google Sheets**, **Python**, **SQL**, and **AI Stress-Test**).

> **Important Disclaimer — Not Financial, Investment, Tax, or Legal Advice:**
> This project is strictly an educational reference, mathematical formula handbook, and prompt-engineering toolkit. Nothing in this repository, web app, interactive sandbox, or exported PDF recommends any security, asset allocation, tax strategy, or legal structure. Examples marked *(US Example)* illustrate structural mechanics without hardcoding volatile annual statutory limits. Always verify formulas independently and consult a qualified fiduciary advisor, CPA, or licensed attorney before making financial decisions.

## What's Inside

- **5 Progression Acts · 16 Chapters · 76 Illustrated Terms** (Beginner → Expert):
  1. **Act I — Personal Cash Flow & Debt Foundations:** Net take-home vs. free cash flow, 50/30/20 & zero-based budgeting, fixed-cost ratio & lifestyle creep, sinking funds, emergency fund runway, liquidity tiers, net worth, inflation (Fisher), APR vs. APY, debt avalanche vs. snowball, credit utilization, loan amortization, **credit cards & points discipline**, **car loans, negative equity & refinancing**, and **student loans & bill triage**.
  2. **Act II — Compounding, Investing, Trading, Options & Crypto Basics:** Compounding & Rule of 72, DCA vs. lump sum, index funds & expense ratios, total return vs. dividend illusion, bull/bear markets & corrections, market cycles & recessions, correlation, bond duration, asset allocation & glide paths, drift-band rebalancing, regulated brokerages & buying/selling stocks, Market/Limit/Stop orders & Bid-Ask spreads, crypto mechanics/custody, crypto security/taxes, **options, Theta decay & margin call warnings**, IPS, max drawdown, sequence-of-returns risk, and cognitive biases.
  3. **Act III — Taxes, Retirement, Mortgages & Major Life Decisions:** Marginal vs. effective tax brackets, **deductions vs. credits, W-4 & 1099 self-employment tax**, **tax forms cheat sheet (`W-2`, `1099`, `1098`, `5498`)**, short vs. long-term capital gains, tax-loss harvesting & wash sales, asset location, 401(k) workplace plans (US), Roth IRA & Traditional IRA mechanics (US), Traditional vs. Roth math, employer match & HSA (US examples), safe withdrawal rates, Coast FI math, **beneficiaries, TOD & offline account hygiene**, **mortgages (PITI, 15 vs. 30-yr, PMI & points)**, rent vs. buy TCO, opportunity/sunk cost, catastrophic insurance, and AUM fee drag.
  4. **Act IV — Small Business & Financial Statements:** P&L / Income Statement, Balance Sheet, Cash Flow Statement, Working Capital & CCC, Gross/Operating/Net margins, break-even volume, burn rate & Default Alive runway, CAC/LTV & payback, value pricing, quarterly tax vaults, AR aging, and cohort retention/churn.
  5. **Act V — Valuation, Quantitative Modeling & Red Flags:** Enterprise Value vs. Market Cap, P/E & Earnings Yield, EBITDA vs. Free Cash Flow, ROIC vs. WACC, DCF & Terminal Value, discount-rate sensitivity, 5x5 sensitivity grids, Monte Carlo fat-tail cones, Sharpe/Sortino, Kelly position sizing, earnings quality (NI vs. OCF), and debt maturity walls / share dilution.
- **Interactive Tools (100% Local — Your Numbers Never Leave Your Device):**
  - **5-Tool Live Switcher** (bottom bar) — rewrites every card, diagnostic fix, playbook, sandbox output, and PDF export
  - **Live Financial Sandbox** — drag compounding, inflation, and fee-drag sliders to update charts, KPIs, and copy-paste formulas in real time
  - **Diagnose My Numbers** — 16 common personal, investing, trading, crypto, and business traps mapped to exact math fixes
  - **3 Controlled Comparisons** + **Full-Screen Split Chart Inspector**
  - **5-Tool Financial Rosetta Stone** — 16 core formulas translated side-by-side
  - **Plan & Prompt Builder** — stack concepts, run sanity/conflict checks, save local checklists, and export Markdown (`.md`) or 39-page offline PDF
  - **Light & Dark Mode** (`☾` / `☀`) built in

## Running Locally (100% Offline)

Zero npm dependencies, zero remote scripts, and zero outbound network requests (fonts are bundled locally under `fonts/`).

```powershell
pwsh -NoProfile -File .\serve.ps1
```

Then open **http://localhost:4175/** in your browser.

## Changelog

- **v1.1 — Dec 24, 2026:** Full accuracy and consistency sweep across all 76 terms, Rosetta Stone, Playbook, Diagnose My Numbers, Live Financial Sandbox, cover caption, and PDF metadata (aligned cover `$5k start + $500/mo` caption and exact sandbox default KPIs; added zero-rate guards to Sandbox Python/SQL; corrected Rosetta Max Drawdown, Compounding, and Enterprise Value formulas; unified Kelly, DCF, PEG, asset-allocation, AR aging, CFF, and cash-conversion notes; updated 2025–2026 US student loan, 1099-NEC/MISC, Form 1099-DA, and IRA/crypto wash-sale rules; added visible version, last-checked metadata, and changelog).
- **v1.0 — Dec 19, 2026:** Initial offline release (5 progression acts, 16 chapters, 76 illustrated terms, 5 synced tools, Live Financial Sandbox, Plan Builder, and zero-dependency offline PDF exporter).

## Integrity & License

- Run `pwsh -NoProfile -File .\verify-checksums.ps1` to verify all tracked files against `SHA256SUMS.txt`.
- **Guide content, editorial compilation, prompts & charts:** [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/) (Free to read & share non-commercially with credit; commercial rights reserved by Superior Brass)
- **Static viewer scripts (`app.js`, `sandbox.js`, `pdf-export.js`, `serve.ps1`):** [MIT License](LICENSE)
- **Bundled local fonts (`fonts/`):** [SIL Open Font License 1.1](https://openfontlicense.org)
