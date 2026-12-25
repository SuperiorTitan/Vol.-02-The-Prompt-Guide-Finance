// The Financial Prompt Guide — Core Metadata, Interactive Sections & Acts I-III (Terms 01-52)
// Educational reference & modeling toolkit only — NOT financial, investment, tax, or legal advice.

(function () {
  const TOOLS = [
    { id: "plain",  label: "Plain English / AI", short: "Plain / AI",   lang: "AI Prompt" },
    { id: "sheets", label: "Excel / Sheets",     short: "Excel/Sheets", lang: "Formula" },
    { id: "python", label: "Python (pandas)",    short: "Python",       lang: "Python" },
    { id: "sql",    label: "SQL (Ledger)",       short: "SQL",          lang: "SQL" },
    { id: "audit",  label: "AI Stress-Test",     short: "Stress-Test",  lang: "Red-Flag Prompt" }
  ];

  const ACTS = [
    { id: "act-1", num: "ACT I",   title: "Personal Cash Flow & Debt Foundations",      subtitle: "Beginner entry point: tracking money in/out, building safety nets, and eliminating high-interest debt." },
    { id: "act-2", num: "ACT II",  title: "Compounding, Investing & Portfolio Craft",   subtitle: "Beginner to Intermediate: how growth compounds, index funds, diversification, and behavioral discipline." },
    { id: "act-3", num: "ACT III", title: "Taxes, Retirement & Major Life Decisions",   subtitle: "Intermediate: marginal brackets, tax-advantaged accounts (US examples), withdrawal math, rent vs. buy, and fee drag." },
    { id: "act-4", num: "ACT IV",  title: "Small Business & Financial Statements",      subtitle: "Intermediate to Advanced: reading P&L, Balance Sheet, and Cash Flow statements plus margins, runway, and pricing." },
    { id: "act-5", num: "ACT V",   title: "Valuation, Quantitative Modeling & Red Flags", subtitle: "Advanced to Expert: EV/EBITDA, DCF sensitivity, Monte Carlo cones, Sharpe/Kelly sizing, and accounting traps." }
  ];

  const CHAPTERS = [
    { id: "ch-01", act: "act-1", num: "01", title: "Cash Flow & Budgeting Systems",         range: "Terms 01-04", desc: "Seeing where every dollar goes before optimizing anything else." },
    { id: "ch-02", act: "act-1", num: "02", title: "Safety Nets, Liquidity & Inflation",    range: "Terms 05-08", desc: "Cash runway, net worth tracking, and purchasing-power erosion." },
    { id: "ch-03", act: "act-1", num: "03", title: "Credit, Loans & Debt Elimination",      range: "Terms 09-15", desc: "APR vs. APY, avalanche/snowball, credit cards, car & student loans, and amortization." },
    { id: "ch-04", act: "act-2", num: "04", title: "Compounding, Bull/Bear & Market Cycles", range: "Terms 16-21", desc: "Rule of 72, DCA, index funds, total return, bull/bear markets, and macro cycles." },
    { id: "ch-05", act: "act-2", num: "05", title: "Asset Classes & Diversification",       range: "Terms 22-25", desc: "Equities, bond duration, glide paths, and drift-band rebalancing." },
    { id: "ch-trade", act: "act-2", num: "06", title: "Brokerages, Orders, Options & Crypto", range: "Terms 26-30", desc: "Buying/selling stocks, order types & spreads, options/margin warnings, and crypto basics." },
    { id: "ch-06", act: "act-2", num: "07", title: "Behavioral Finance & Risk Discipline",  range: "Terms 31-34", desc: "Investment policy statements, drawdowns, sequence risk, and biases." },
    { id: "ch-07", act: "act-3", num: "08", title: "Tax Mechanics, Forms & Asset Location", range: "Terms 35-40", desc: "Brackets, deductions vs. credits, W-4/1099, tax forms, capital gains, and asset location." },
    { id: "ch-08", act: "act-3", num: "09", title: "401(k), Roth IRA, Withdrawal & Hygiene", range: "Terms 41-47", desc: "401(k)s, Roth/Trad IRAs, match/HSA, withdrawal math, and beneficiary hygiene." },
    { id: "ch-09", act: "act-3", num: "10", title: "Mortgages, Major Purchases & Fees",     range: "Terms 48-52", desc: "Mortgages (PITI/PMI/15 vs 30-yr), rent vs. buy TCO, sunk costs, insurance, and AUM drag." },
    { id: "ch-10", act: "act-4", num: "11", title: "The Three Financial Statements",        range: "Terms 53-56", desc: "Income statement, balance sheet, cash flow statement, and working capital." },
    { id: "ch-11", act: "act-4", num: "12", title: "Small Business & Indie Unit Economics", range: "Terms 57-60", desc: "Margins, break-even volume, burn rate, runway, and CAC/LTV." },
    { id: "ch-12", act: "act-4", num: "13", title: "Pricing, Tax Hygiene & Retention",      range: "Terms 61-64", desc: "Value pricing, quarterly tax reserves, AR aging, and cohort churn." },
    { id: "ch-13", act: "act-5", num: "14", title: "Corporate Valuation & Multiples",       range: "Terms 65-68", desc: "Enterprise value, P/E vs. PEG, EBITDA vs. FCF, and ROIC." },
    { id: "ch-14", act: "act-5", num: "15", title: "DCF, WACC & Sensitivity Modeling",      range: "Terms 69-72", desc: "Discounted cash flow, discount rates, sensitivity grids, and Monte Carlo." },
    { id: "ch-15", act: "act-5", num: "16", title: "Quant Risk & Accounting Red Flags",     range: "Terms 73-76", desc: "Sharpe/Sortino, Kelly sizing, earnings quality, and dilution traps." }
  ];

  const COMPARISONS = [
    {
      id: "comp-01",
      eyebrow: "Controlled Comparison 01 / Fee Drag",
      title: "Why a 1% Annual Fee Costs Far More Than 1%",
      tldr: "Identical $500/month contributions earning 7% before fees over 30 years. Because percentage fees skim your entire growing balance every single year—and erase future compounding on those skimmed dollars—a 1.00% fee removes a huge share of your ending balance (monthly contributions: ~17%; one lump sum: ~24.5%).",
      cols: 2,
      shots: [
        { chartId: "comp01_01_003", badge: "0.03% Index Fee", title: "Low-Cost Index (~$606k)", note: "Baseline: $180,000 contributed, 6.97% net return. Nearly all compounding stays in your account.", prompt: "Model $500/month for 30 years at 7.0% gross return with a 0.03% annual expense ratio. Show total contributed, total fees paid, and ending balance." },
        { chartId: "comp01_02_050", badge: "0.50% Mid Fee", title: "Active Fund (~$553k)", note: "A 0.50% fee trims ~$53,000 in ending wealth compared to a 0.03% baseline—almost 9 years of contributions.", prompt: "Compare a 0.50% annual fee against a 0.03% baseline on $500/month for 30 years at 7.0% gross return. Quantify both direct fees and lost compounding." },
        { chartId: "comp01_03_100", badge: "1.00% Fee", title: "1% AUM / Fund (~$502k)", note: "Roughly $104,000 lower ending balance (~17% of final wealth gone) from just one percentage point of annual drag.", prompt: "Compute exact fee drag of a 1.00% annual expense ratio on $500/month for 30 years at 7.0% gross return vs. 0.03%, expressing the loss in dollars and percent of final balance." },
        { chartId: "comp01_04_150", badge: "1.50% Layered", title: "Advisor + Fund (~$456k)", note: "Combining a 1% AUM fee with 0.5% fund fees cuts ending wealth by ~$150,000 (~25% of potential balance).", prompt: "Audit layered fees (e.g., 1.00% advisory AUM + 0.50% underlying fund ER) over 30 years on $500/month at 7.0% gross return, showing the compounding drag table by decade." }
      ]
    },
    {
      id: "comp-02",
      eyebrow: "Controlled Comparison 02 / Debt Elimination",
      title: "Minimum Payments vs. Snowball vs. Avalanche",
      tldr: "Three identical debts ($2,000 @ 8% APR, $5,500 @ 14% APR, $8,500 @ 25% APR — $16,000 total) with $700/month total budget. Avalanche pays the highest APR first (29 months, ~$3,660 interest); Snowball pays the smallest balance first (30 months, ~$4,858 interest — fast early win, ~$1,198 more interest).",
      cols: 3,
      shots: [
        { chartId: "comp02_01_min", badge: "Minimums Only", title: "Minimum Payment Trap", note: "Paying only ~2.5% minimums drags payoff past a decade and can burn more in interest than the original $16,000 balance.", prompt: "Build a month-by-month amortization schedule showing how long minimum payments take on $2,000 @ 8%, $5,500 @ 14%, and $8,500 @ 25%, and total interest paid." },
        { chartId: "comp02_02_snow", badge: "Debt Snowball", title: "Smallest First (~$4.9k Int)", note: "Clears the $2,000 loan quickly for momentum while the 25% APR card accrues longer—finishes in 30 months (~$4,858 interest).", prompt: "Model Debt Snowball (smallest balance first, rolling freed minimums forward) with $700/month total across my debts. Output payoff order, completion month, and total interest." },
        { chartId: "comp02_03_aval", badge: "Debt Avalanche", title: "Highest APR (~$3.7k Int)", note: "Mathematically minimizes total interest: attacks the 25% APR card first, finishing in 29 months (~$3,660 interest — saving ~$1,198 vs. Snowball).", prompt: "Model Debt Avalanche (highest APR first, rolling freed minimums forward) with $700/month total across my debts. Compare exact interest saved vs. Snowball." }
      ]
    },
    {
      id: "comp-03",
      eyebrow: "Controlled Comparison 03 / Time Horizon",
      title: "Starting at Age 25 vs. 35 vs. 45 (Same Monthly Amount)",
      tldr: "Identical $400/month contribution earning 7% real return until age 65. Because exponential growth does its heaviest lifting in the final decade, starting 10 years earlier more than doubles ending wealth even though contributions rise by only one third.",
      cols: 3,
      shots: [
        { chartId: "comp03_01_25", badge: "Start Age 25 (40 yrs)", title: "~$1.05M at Age 65", note: "$192,000 contributed; ~$858,000 from compounding. Time does over 80% of the work.", prompt: "Calculate ending balance at age 65 for $400/month starting at age 25 (40 years) at 7.0% annual real return, separating principal contributed from compounding growth." },
        { chartId: "comp03_02_35", badge: "Start Age 35 (30 yrs)", title: "~$488k at Age 65", note: "$144,000 contributed; ~$344,000 from compounding. Waiting 10 years cuts the final portfolio by more than half.", prompt: "Compare starting $400/month at age 35 vs. age 25 at 7.0% real return until age 65, and solve for the monthly contribution required at 35 to catch up." },
        { chartId: "comp03_03_45", badge: "Start Age 45 (20 yrs)", title: "~$208k at Age 65", note: "$96,000 contributed; ~$112,000 from compounding. Still valuable—catching up requires raising savings rate rather than chasing risky yields.", prompt: "Calculate ending balance at age 65 for $400/month starting at age 45 (20 years) at 7.0% real return, and build a catch-up sensitivity table for higher savings rates." }
      ]
    }
  ];

  const PLAYBOOK = [
    {
      id: "pb-budget-audit",
      tag: "ACT I · PERSONAL CASH FLOW",
      title: "90-Day Cash Flow & Leak Audit",
      when: "Use when money disappears each month and you want a clean zero-guilt diagnostic table.",
      prompts: {
        plain: "Analyze my last 90 days of expenses (pasted below with personal info removed). Categorize every line into Fixed Needs, Variable Wants, Irregular Sinking Funds, and Debt/Savings. Compute my Fixed-Cost Ratio (% of net take-home), list the top 5 recurring subscription/convenience leaks by annualized cost, and propose 3 concrete cuts without touching core essentials. Educational analysis only.",
        sheets: "=SUMIFS(Ledger!$D:$D, Ledger!$C:$C, A2)  // Sum by category\n=SUMIFS(Ledger!$D:$D, Ledger!$E:$E, \"Fixed\") / NetIncome  // Fixed-Cost Ratio (target <= 50-60%)\n=SUMIFS(Ledger!$D:$D, Ledger!$F:$F, \"Recurring\") * 12  // Annualized subscription load",
        python: "import pandas as pd\ndf = pd.read_csv('transactions.csv')  # 90-day export: date, merchant, category, bucket, amount\nfixed_ratio = df.loc[df['bucket']=='Fixed', 'amount'].sum() / net_income_90d\ntop_leaks = (df.groupby('merchant')['amount'].agg(['count','sum'])\n               .assign(annualized=lambda x: x['sum']*4).sort_values('annualized', ascending=False).head(10))",
        sql: "WITH agg AS (\n  SELECT category, bucket, SUM(amount) AS qtr_spend\n  FROM transactions\n  WHERE txn_date >= CURRENT_DATE - INTERVAL '90 days' AND amount > 0\n  GROUP BY category, bucket\n)\nSELECT category, bucket,\n  ROUND(qtr_spend, 2) AS qtr_spend,\n  ROUND(qtr_spend * 4, 2) AS annualized_spend,\n  ROUND(100.0 * qtr_spend / NULLIF(SUM(qtr_spend) OVER (), 0), 1) AS pct_of_spend\nFROM agg ORDER BY qtr_spend DESC;",
        audit: "Review my budget below skeptically: flag any annual or irregular costs I forgot to budget (car repair, medical deductible, annual renewals, taxes), check if my fixed costs leave zero margin for a 15% income drop, and calculate my true monthly savings rate excluding debt principal transfers."
      }
    },
    {
      id: "pb-debt-plan",
      tag: "ACT I · DEBT ELIMINATION",
      title: "Debt Avalanche vs. Snowball Schedule",
      when: "Use when carrying multiple credit cards, auto loans, or student loans and picking a payoff order.",
      prompts: {
        plain: "Here are my debts (balance, APR, minimum payment) and my total monthly debt budget. Build two month-by-month payoff plans: (1) Debt Avalanche (highest APR first) and (2) Debt Snowball (smallest balance first). Output a comparison table showing payoff date, total interest paid, exact dollar difference between strategies, and how much faster I finish if I add $150/month extra.",
        sheets: "=NPER(APR/12, -MonthlyPayment, Balance)  // Exact months to payoff\n=(NPER(APR/12, -MonthlyPayment, Balance) * MonthlyPayment) - Balance  // Approx total interest (or =-CUMIPMT(APR/12, TermMonths, Balance, 1, TermMonths, 0) for fixed-term loans)\n// Sort debt table descending by APR for Avalanche or ascending by Balance for Snowball",
        python: "def payoff_sim(debts, extra, strategy='avalanche'):\n    # debts: list of dicts {name, bal, apr, min_pay}\n    debts = [dict(d) for d in debts]\n    months, total_int = 0, 0.0\n    while any(d['bal'] > 0.01 for d in debts) and months < 600:\n        months += 1; pool = extra\n        for d in debts:\n            if d['bal'] <= 0: pool += d['min_pay']; continue\n            interest = d['bal'] * (d['apr']/12); total_int += interest; d['bal'] += interest\n            pay = min(d['bal'], d['min_pay']); d['bal'] -= pay; pool += (d['min_pay'] - pay)\n        order = sorted([d for d in debts if d['bal']>0], key=lambda x: -x['apr'] if strategy=='avalanche' else x['bal'])\n        for d in order:\n            if pool <= 0: break\n            add = min(d['bal'], pool); d['bal'] -= add; pool -= add\n    return months, round(total_int, 2)",
        sql: "-- Single-debt payoff schedule (use Python payoff_sim for multi-debt avalanche vs. snowball)\nWITH RECURSIVE sched AS (\n  SELECT 0 AS m, balance, 0.0 AS cum_int FROM debts WHERE debt_id = 1\n  UNION ALL\n  SELECT sched.m + 1,\n    GREATEST(0, sched.balance * (1 + d.apr/12.0) - d.payment),\n    sched.cum_int + sched.balance * (d.apr/12.0)\n  FROM sched JOIN debts d ON d.debt_id = 1\n  WHERE sched.balance > 0.01 AND sched.m < 360\n) SELECT MAX(m) AS months_to_payoff, ROUND(MAX(cum_int), 2) AS total_interest FROM sched;",
        audit: "Inspect my debt payoff plan for hidden traps: check for deferred-interest promos that back-charge interest if not paid by deadline, prepayment penalties, variable-rate reset dates, and whether paying off low-APR debt (<4%) is draining my emergency fund below 3 months of essential expenses."
      }
    },
    {
      id: "pb-portfolio-fee",
      tag: "ACT II-III · INVESTING & FEES",
      title: "Portfolio Fee, Overlap & Drift Audit",
      when: "Use before rebalancing or evaluating funds, robo-advisors, or advisory fee schedules.",
      prompts: {
        plain: "Review my current holdings table (ticker/asset class, dollar value, expense ratio, account type: Taxable vs. Tax-Advantaged). Compute my weighted-average expense ratio, total annual dollar fee, 20-year compounded fee drag at 7% gross return, asset-class allocation vs. my target weights, and flag obvious fund overlap or tax-inefficient placement. Educational modeling only, not investment advice.",
        sheets: "=SUMPRODUCT(Values, ExpenseRatios) / SUM(Values)  // Weighted-Average Expense Ratio\n=SUM(Values) * WeightedER  // Year-1 Dollar Fee\n=B2/SUM($B$2:$B$10) - TargetPct  // Allocation Drift (rebalance if ABS(drift) > 5%)",
        python: "import pandas as pd\nw = df['value'] / df['value'].sum()\nweighted_er = (w * df['expense_ratio']).sum()\ndf['actual_pct'] = w\ndf['drift_pct'] = df['actual_pct'] - df['target_pct']\ndf['rebalance_dollars'] = -df['drift_pct'] * df['value'].sum()",
        sql: "WITH tot AS (SELECT SUM(market_value) AS nav FROM holdings)\nSELECT asset_class,\n  ROUND(SUM(market_value), 2) AS value,\n  ROUND(SUM(market_value) / MAX(nav), 4) AS actual_wt,\n  ROUND(SUM(market_value * expense_ratio) / SUM(market_value), 5) AS weighted_er\nFROM holdings CROSS JOIN tot GROUP BY asset_class;",
        audit: "Cross-examine this portfolio for illusion of diversification: check whether multiple ETFs hold the same top-10 mega-cap stocks, calculate total layered fees (advisory + fund ER + bid-ask/load), estimate taxable capital-gains hit before selling any taxable lot, and stress-test a -35% equity drawdown."
      }
    },
    {
      id: "pb-biz-runway",
      tag: "ACT IV · SMALL BUSINESS & INDIE",
      title: "Small-Business Cash Runway & Margin Check",
      when: "Use monthly for an indie studio, freelance business, or startup to stay Default Alive.",
      prompts: {
        plain: "Using my monthly cash balance, revenue, direct COGS, and fixed operating expenses below, calculate Gross Margin %, Net Monthly Burn Rate, Cash Runway (months), Break-Even Monthly Revenue, and a 3-scenario cash forecast (Base, -25% Revenue, +15% Costs). Highlight the exact month cash drops below a 3-month safety buffer.",
        sheets: "=(Revenue - COGS) / Revenue  // Gross Margin %\n=FixedCosts / GrossMarginPct  // Break-Even Monthly Revenue\n=CashBalance / MAX(0.01, MonthlyExpenses - MonthlyRevenue)  // Net Runway (months)",
        python: "gross_margin = (rev - cogs) / rev\nnet_burn = max(0.0, (cogs + opex) - rev)\nrunway_months = float('inf') if net_burn == 0 else cash / net_burn\nbreakeven_rev = opex / gross_margin",
        sql: "SELECT DATE_TRUNC('month', txn_date) AS mo,\n  SUM(CASE WHEN acct_type='Revenue' THEN amount ELSE 0 END) AS rev,\n  SUM(CASE WHEN acct_type='COGS' THEN amount ELSE 0 END) AS cogs,\n  SUM(CASE WHEN acct_type='OpEx' THEN amount ELSE 0 END) AS opex,\n  SUM(CASE WHEN acct_type='Revenue' THEN amount ELSE -amount END) AS net_cash_flow\nFROM ledger GROUP BY 1 ORDER BY 1;",
        audit: "Stress-test my small-business numbers for cash-flow blindsides: check Accounts Receivable > 45 days overdue, unreserved quarterly self-employment/income taxes (typically 25-35% of net profit), annual software renewals hitting in one month, and customer concentration (>25% revenue from one client)."
      }
    },
    {
      id: "pb-10k-skeptic",
      tag: "ACT V · STATEMENT ANALYSIS",
      title: "Annual Report (10-K) Skeptic Breakdown",
      when: "Use when reading a public company's financial statements to separate real cash generation from spin.",
      prompts: {
        plain: "Read the pasted financial statement excerpts (Income Statement, Balance Sheet, Cash Flow Statement). Compute 3-year trends for Revenue Growth, Gross/Operating Margin, Free Cash Flow (Operating Cash Flow - CapEx), FCF Conversion (FCF / Net Income), Stock-Based Compensation as % of Revenue, Net Debt / EBITDA, and ROIC. List the top 3 concrete strengths and top 3 quantitative risks backed strictly by cited line items. Educational analysis only.",
        sheets: "=OperatingCashFlow - CapEx  // Free Cash Flow (FCF)\n=FCF / NetIncome  // Earnings Quality / Cash Conversion (watch if consistently < 0.8x)\n=(TotalDebt - Cash) / EBITDA  // Net Leverage Ratio",
        python: "df['fcf'] = df['ocf'] - df['capex']\ndf['fcf_conversion'] = df['fcf'] / df['net_income']\ndf['sbc_pct_rev'] = df['sbc'] / df['revenue']\ndf['fcf_ex_sbc'] = df['fcf'] - df['sbc']",
        sql: "SELECT fiscal_year, revenue, net_income, (ocf - capex) AS fcf,\n  ROUND((ocf - capex) / NULLIF(net_income, 0), 2) AS fcf_to_ni,\n  ROUND((total_debt - cash) / NULLIF(ebitda, 0), 2) AS net_debt_to_ebitda\nFROM financials ORDER BY fiscal_year;",
        audit: "Act as a skeptical forensic accounting analyst reviewing these statements: flag any gap where Net Income grows while Operating Cash Flow shrinks, Receivables growing faster than Revenue (channel stuffing risk), rising Inventory days, recurring 'one-time' Adjusted EBITDA add-backs, share-count dilution, and near-term debt maturity walls."
      }
    },
    {
      id: "pb-model-audit",
      tag: "ACT V · MODEL HYGIENE",
      title: "Spreadsheet & DCF Model Sanity Audit",
      when: "Use before trusting any forecast spreadsheet, mortgage calculator, or valuation model.",
      prompts: {
        plain: "Audit my financial model assumptions and formulas below: check unit consistency (monthly vs. annual rates), verify whether cash flows and discount rates are both Nominal or both Real (never mix them!), check what percentage of total value comes from Terminal Value, and build a 5x5 two-way sensitivity table varying the two highest-leverage assumptions.",
        sheets: "=NPV(WACC, FCF_Range) + TerminalValue / (1 + WACC)^N  // Check Terminal Value % of EV\n// Never mix Nominal cash flows with Real discount rate — use Fisher: (1+Nom)/(1+Inf)-1",
        python: "pv_fcfs = sum(cf / ((1 + wacc)**(t+1)) for t, cf in enumerate(fcfs))\ntv = fcfs[-1] * (1 + g) / (wacc - g)\npv_tv = tv / ((1 + wacc)**len(fcfs))\ntv_share = pv_tv / (pv_fcfs + pv_tv)  # Red flag if > 75-80%",
        sql: "SELECT wacc, term_g,\n  ROUND(pv_explicit + (last_fcf * (1 + term_g) / (wacc - term_g)) / POWER(1 + wacc, 5), 2) AS ev\nFROM dcf_grid WHERE wacc > term_g + 0.015;",
        audit: "Try to break this valuation/forecast model: verify Balance Sheet balances (Assets = Liabilities + Equity) in every forecast year, test if terminal growth rate exceeds long-run GDP growth, check for hardcoded numbers buried inside formulas, and test a recession year (-20% revenue, margin compression) to see if covenants break."
      }
    }
  ];

  const DIAGNOSE = [
    {
      id: "diag-paycheck-leak",
      symptom: "\"I make decent money, but nothing is left at the end of the month\"",
      cause: "Fixed commitments (housing, car payment, recurring subscriptions) quietly crossed 65%+ of net take-home pay, while irregular annual bills hit like emergencies.",
      fix: "Compute your true Fixed-Cost Ratio (target <= 50-60% of net pay) and create monthly Sinking Funds for irregular costs (car maintenance, annual renewals, medical).",
      relatedTerms: ["fixed-cost-ratio", "sinking-funds", "zero-based-budgeting"],
      toolFix: {
        plain: "Audit my last 60 days of bank/card transactions: separate Fixed Needs, Variable Wants, and Irregular bills; compute Fixed-Cost Ratio (% of net income) and list the exact monthly sinking-fund amounts needed to stop 'surprise' bills.",
        sheets: "=SUMIFS(Spend, Type, \"Fixed\") / NetTakeHome  // If > 0.60, trim fixed commitments before micro-cutting coffees",
        python: "fixed_ratio = df[df['type']=='Fixed']['amt'].sum() / net_income\nsinking_monthly = irregular_annual_bills.sum() / 12",
        sql: "SELECT type, ROUND(100.0*SUM(amount)/NULLIF(:net_income, 0), 1) AS pct_net FROM expenses GROUP BY type;",
        audit: "List every recurring charge and financing payment in my budget that reduces my monthly flexibility, and calculate how many months of expenses my current cash covers if income drops 25%."
      }
    },
    {
      id: "diag-credit-treadmill",
      symptom: "\"I make my credit card payments every month, yet the balance barely moves\"",
      cause: "High APRs (20-29%) compound daily; minimum payments often cover ~80% interest and almost no principal.",
      fix: "Switch from percentage minimums to a fixed Avalanche payment targeting the highest-APR balance first while paying minimums on the rest.",
      relatedTerms: ["apr-vs-apy", "debt-avalanche-snowball", "amortization-extra-principal"],
      toolFix: {
        plain: "Calculate exact monthly interest accruing on each of my cards (Balance * APR / 12), show how much of my minimum payment actually reduces principal, and build a Debt Avalanche schedule with a fixed monthly budget.",
        sheets: "=Balance * (APR/12)  // Monthly interest burn\n=NPER(APR/12, -FixedPayment, Balance)  // Months to $0",
        python: "monthly_interest = balance * (apr / 12)\nprincipal_reduction = payment - monthly_interest",
        sql: "SELECT card_name, balance, apr, ROUND(balance * apr / 12.0, 2) AS monthly_int FROM cards ORDER BY apr DESC;",
        audit: "Check my card statements for deferred-interest promotions, balance-transfer fees (3-5%), and whether new charges are losing the interest-free grace period while carrying a balance."
      }
    },
    {
      id: "diag-tax-bracket-myth",
      symptom: "\"I got a raise/bonus and worry a higher tax bracket will make me take home less\"",
      cause: "Confusing Marginal Tax Rate (rate on the *next* dollar earned) with Effective Tax Rate (average rate across *all* dollars).",
      fix: "In progressive tax brackets, only the income *above* the threshold is taxed at the higher rate—a raise almost never lowers net take-home pay (excluding rare cliff-based benefit phaseouts).",
      relatedTerms: ["marginal-vs-effective-tax", "pretax-vs-roth"],
      toolFix: {
        plain: "Compute both my Marginal Tax Rate and Effective Tax Rate before and after a $10,000 raise using progressive bracket math (educational illustration—verify current-year brackets), showing exact incremental tax and net extra take-home pay.",
        sheets: "=SUMPRODUCT((TaxableIncome > BracketFloor) * (TaxableIncome - BracketFloor), MarginalDiff)  // Progressive tax total",
        python: "def prog_tax(inc, brackets):  # e.g. [(0,0.10),(12000,0.12),(48000,0.22)] — substitute current-year IRS tables\n    tax = 0.0\n    for i, (fl, r) in enumerate(brackets):\n        top = brackets[i+1][0] if i+1 < len(brackets) else float('inf')\n        if inc > fl: tax += (min(inc, top) - fl) * r\n    return tax, tax / max(inc, 1)",
        sql: "SELECT SUM(GREATEST(0, LEAST(:income, ceiling) - floor) * rate) AS total_tax,\n  ROUND(SUM(GREATEST(0, LEAST(:income, ceiling) - floor) * rate) / NULLIF(:income, 0), 4) AS effective_rate\nFROM tax_brackets;",
        audit: "Beyond marginal income tax brackets, check whether this extra income triggers any real phaseouts or benefit cliffs (such as subsidy thresholds, credit phaseouts, or higher payroll surtaxes) in my jurisdiction."
      }
    },
    {
      id: "diag-cash-inflation",
      symptom: "\"My savings feel safe in a 0.05% checking account, why does everything feel more expensive?\"",
      cause: "Nominal dollars stayed flat while inflation eroded real purchasing power every year.",
      fix: "Keep checking strictly for 1 month of bills + buffer; hold Emergency Runway in a liquid high-yield savings / money market vehicle and compute Real Return via the Fisher equation.",
      relatedTerms: ["inflation-real-return", "high-yield-liquidity", "emergency-fund-runway"],
      toolFix: {
        plain: "Compare $25,000 sitting in a 0.05% checking account vs. a 4.25% high-yield account over 5 years assuming 2.8% annual inflation. Show nominal dollars, real purchasing power in today's dollars, and exact annual opportunity cost.",
        sheets: "=(1 + NominalRate) / (1 + InflationRate) - 1  // Exact Real Return (Fisher)\n=PV(InflationRate, Years, 0, -FutureNominal)  // Purchasing power in today's dollars",
        python: "real_r = (1 + nom_r) / (1 + infl) - 1\nreal_val = principal * ((1 + real_r) ** years)",
        sql: "SELECT acct, ROUND(bal * POWER((1 + apy)/(1 + 0.028), 5), 2) AS real_5yr_value FROM cash_accounts;",
        audit: "Verify FDIC/NCUA (or local equivalent) deposit insurance limits, withdrawal/transfer delays, teaser APY expiration dates, and after-tax real yield since cash interest is taxed as ordinary income."
      }
    },
    {
      id: "diag-fee-drag",
      symptom: "\"My managed account charges 'only 1.25%'—is that really a big deal?\"",
      cause: "Percentage fees are charged on your entire balance every year (win or lose), compounding away both the fee itself and all future growth on those dollars.",
      fix: "Model your exact weighted-average fee + advisory AUM over your full 20-30 year horizon against a low-cost benchmark before deciding whether the service justifies the dollar cost.",
      relatedTerms: ["fee-drag-aum", "index-funds-expense-ratios", "compound-growth-rule-72"],
      toolFix: {
        plain: "Model my current balance and monthly contributions over 25 years at 7% gross return comparing 0.05% total fees vs. 1.25% total fees. Show the exact dollar difference, percent of ending wealth lost, and equivalent flat annual dollar cost.",
        sheets: "=FV((0.07-0.0005)/12, 300, -500, -25000) - FV((0.07-0.0125)/12, 300, -500, -25000)  // Exact 25-yr fee drag",
        python: "def fv(p, m, r, yrs): n=yrs*12; mr=r/12; return p*(1+mr)**n + m*(((1+mr)**n - 1)/mr)\ndrag = fv(25000, 500, 0.0695, 25) - fv(25000, 500, 0.0575, 25)",
        sql: "SELECT fee_bps, ROUND(principal*POWER(1+(0.07-fee_bps/10000.0), 25), 2) AS end_val FROM fee_scenarios;",
        audit: "Check the ADV Part 2 / fee schedule for layered costs: advisory AUM %, underlying fund expense ratios, 12b-1 marketing fees, front/back sales loads, and account wrap fees."
      }
    },
    {
      id: "diag-dividend-trap",
      symptom: "\"This stock pays a 10% dividend yield—isn't that guaranteed free income?\"",
      cause: "High yields often signal a distressed stock price that just crashed (Yield = Dividend / Price), and dividends drop share price dollar-for-dollar on the ex-dividend date while creating taxable events in taxable accounts.",
      fix: "Evaluate Total Return (Price Change + Reinvested Dividends) and Free Cash Flow Payout Ratio (Dividends / FCF); a payout ratio above 100% cannot last without debt or cuts.",
      relatedTerms: ["total-return-vs-dividend", "ebitda-vs-fcf", "earnings-quality"],
      toolFix: {
        plain: "Audit this high-dividend security: compute its FCF Payout Ratio (Total Dividends Paid / Free Cash Flow) over the last 3 years, check if debt rose to fund dividends, and compare its 5-year Total Return vs. a broad index.",
        sheets: "=DividendsPaid / (OperatingCashFlow - CapEx)  // FCF Payout Ratio (red flag if > 0.85-1.00)",
        python: "fcf_payout = dividends_paid / (ocf - capex)\ntotal_return = (end_price - start_price + dividends_per_share) / start_price",
        sql: "SELECT ticker, ROUND(div_paid / NULLIF(ocf - capex, 0), 2) AS fcf_payout_ratio FROM fundamentals;",
        audit: "Check whether the high yield comes from a falling share price, return of capital (ROC) distributions shrinking NAV, rising net debt, or cyclical peak earnings right before a dividend cut."
      }
    },
    {
      id: "diag-panic-selling",
      symptom: "\"The market dropped 20% and I'm tempted to sell everything and wait until it feels safe\"",
      cause: "Loss aversion makes drops feel ~2x as painful as equivalent gains, and waiting for 'clear skies' locks in losses and misses the sharpest recovery days.",
      fix: "Check your written Investment Policy Statement (IPS) and asset allocation BEFORE acting; verify your short-term cash buffer covers 1-3 years of needs so equities don't have to be sold in a trough.",
      relatedTerms: ["investment-policy-statement", "bull-bear-markets", "volatility-max-drawdown", "cognitive-biases"],
      toolFix: {
        plain: "Help me draft a calm 1-page Investment Policy Statement (IPS) specifying my target stock/bond allocation, cash buffer, exact rebalancing drift bands (+/- 5%), and written rules for handling a -30% market drawdown. Educational template only.",
        sheets: "=MAX(0, (PeakValue - CurrentValue) / PeakValue)  // Current Drawdown %\n=IF(ABS(ActualStockPct - TargetStockPct) >= 0.05, \"REBALANCE\", \"HOLD\")",
        python: "roll_max = nav.cummax()\ndrawdown = (nav - roll_max) / roll_max\nmax_dd = drawdown.min()",
        sql: "SELECT dt, nav, ROUND((nav - MAX(nav) OVER (ORDER BY dt)) / NULLIF(MAX(nav) OVER (ORDER BY dt), 0), 4) AS drawdown FROM portfolio_daily;",
        audit: "Test whether my actual asset allocation exceeds my true risk tolerance: calculate the exact dollar drop my portfolio would suffer in a -35% equity bear market and verify my emergency cash keeps me from forced selling."
      }
    },
    {
      id: "diag-rent-vs-buy",
      symptom: "\"Everyone says renting is throwing money away—is buying always cheaper?\"",
      cause: "Comparing only mortgage principal+interest against rent ignores unrecoverable ownership costs: property taxes, insurance, maintenance (~1-2%/yr), HOA, closing/selling friction (~8-10% round-trip), and opportunity cost of the down payment.",
      fix: "Run a full Total Cost of Ownership (TCO) comparison over your realistic holding period (often 5-7+ years to break even on transaction costs).",
      relatedTerms: ["rent-vs-buy-tco", "opportunity-cost-sunk-cost", "amortization-extra-principal"],
      toolFix: {
        plain: "Run a 7-year Rent vs. Buy Total Cost of Ownership model comparing monthly rent (growing 3%/yr) vs. home purchase price, down payment, mortgage APR, property tax, insurance, 1.5%/yr maintenance, 6% selling costs, and 6% opportunity cost on invested down payment.",
        sheets: "=PMT(Rate/12, 360, -Loan) + (Price*(TaxRate+MaintRate))/12 + InsMonthly + HOA  // True monthly cash outflow",
        python: "unrecoverable_yr1 = loan*apr + price*(prop_tax + maint_rate) + ins + down_pmt*alt_return",
        sql: "SELECT yr, cum_rent_cost, cum_buy_unrecoverable, (cum_buy_unrecoverable - cum_rent_cost) AS buy_minus_rent FROM housing_model;",
        audit: "Stress-test this purchase if I have to move in Year 3 (losing round-trip closing costs), if a $15,000 roof/HVAC repair hits in Year 2, or if property taxes/insurance jump 20%."
      }
    },
    {
      id: "diag-profit-no-cash",
      symptom: "\"My small business looks profitable on the P&L, but my bank account is running dry\"",
      cause: "Accrual Profit != Cash Flow: unpaid customer invoices (Accounts Receivable), upfront inventory purchases, loan principal repayments, and owner draws don't appear as P&L expenses.",
      fix: "Reconcile Net Income directly to Operating Cash Flow every month and track Working Capital + Accounts Receivable Aging (>30/60/90 days).",
      relatedTerms: ["cash-flow-statement", "working-capital-ccc", "ar-aging-invoicing"],
      toolFix: {
        plain: "Reconcile my business Net Income to actual change in bank cash this quarter: list changes in Accounts Receivable, Inventory, Accounts Payable, CapEx, Debt Principal paid, and Owner Draws so I can see exactly where the cash went.",
        sheets: "=NetIncome + Depreciation - DeltaAR - DeltaInventory + DeltaAP - CapEx - DebtPrincipal  // Cash Bridge",
        python: "ocf = net_income + da - delta_ar - delta_inv + delta_ap\nnet_cash_change = ocf - capex - debt_principal - owner_draws",
        sql: "SELECT CASE WHEN CURRENT_DATE - due_date <= 30 THEN '1-30d' WHEN CURRENT_DATE - due_date <= 60 THEN '31-60d' ELSE '60d+' END AS bucket,\n  ROUND(SUM(amount_due), 2) AS overdue_ar FROM invoices WHERE status='OPEN' AND due_date < CURRENT_DATE GROUP BY 1;",
        audit: "Audit my working capital cycle: identify clients paying >45 days late, check if I'm offering Net-60 to customers while paying suppliers Net-15, and verify whether tax liabilities are sitting unreserved in operating cash."
      }
    },
    {
      id: "diag-pricing-burnout",
      symptom: "\"My freelance/indie sales are growing, yet I'm working harder and barely breaking even\"",
      cause: "Underpricing on low Gross Margin or ignoring fixed overhead + unbilled admin hours means each extra sale adds tiny Contribution Margin.",
      fix: "Calculate true Contribution Margin per unit/hour and Break-Even Volume, then test a Value-Based price increase vs. volume loss.",
      relatedTerms: ["margins-gross-op-net", "breakeven-contribution", "value-based-pricing"],
      toolFix: {
        plain: "Compute my unit Contribution Margin (Price - Direct Variable Costs), Gross Margin %, and monthly Break-Even Volume. Then show how much volume I could afford to lose if I raised prices by 15% and still earn the exact same gross profit.",
        sheets: "=(Price - VarCost) / Price  // Contribution Margin %\n=FixedMonthlyCosts / (Price - VarCost)  // Break-Even Units",
        python: "cm = price - var_cost\nnew_cm = price*1.15 - var_cost\nmax_vol_loss_pct = 1 - (cm / new_cm)  # Breakeven volume drop for +15% price",
        sql: "SELECT sku, ROUND(AVG(price - var_cost), 2) AS unit_cm, ROUND(100.0*SUM(price - var_cost)/NULLIF(SUM(price), 0), 1) AS gm_pct FROM orders GROUP BY sku;",
        audit: "Check hidden variable costs omitted from COGS: payment processor fees (2.9%+$0.30), refunds/chargebacks, customer support hours, shipping subsidies, and platform marketplace cuts."
      }
    },
    {
      id: "diag-cac-ltv-illusion",
      symptom: "\"Our ads bring in lots of customers, but marketing spend is eating our cash\"",
      cause: "Overstating LTV by using gross revenue instead of Gross Margin, ignoring churn, or having a CAC Payback Period longer than your cash runway.",
      fix: "Calculate LTV strictly on Gross Margin (`ARPU * GrossMargin% / MonthlyChurn`) and track months to CAC Payback (target < 12 months for bootstrapped/indie businesses).",
      relatedTerms: ["unit-economics-cac-ltv", "cohort-retention-churn", "burn-rate-runway"],
      toolFix: {
        plain: "Audit my unit economics using paid acquisition spend, new customers, ARPU, Gross Margin %, and monthly churn. Compute true Gross-Margin LTV, LTV:CAC ratio, and exact CAC Payback Months.",
        sheets: "=(ARPU * GrossMarginPct) / MonthlyChurn  // True Gross-Margin LTV\n=CAC / (ARPU * GrossMarginPct)  // CAC Payback (months)",
        python: "ltv = (arpu * gross_margin) / monthly_churn\npayback_months = cac / (arpu * gross_margin)\nltv_cac = ltv / cac",
        sql: "SELECT cohort_month, COUNT(DISTINCT user_id) AS users,\n  ROUND(SUM(gross_margin_dollars) / NULLIF(COUNT(DISTINCT user_id), 0), 2) AS cum_gm_per_user\nFROM cohort_rev GROUP BY 1 ORDER BY 1;",
        audit: "Check if blended CAC hides terrible paid-ad economics behind free organic traffic, verify churn by cohort (not overall average), and check if LTV assumes unrealistic 10-year customer lifetimes."
      }
    },
    {
      id: "diag-cheap-pe-trap",
      symptom: "\"This company trades at a tiny 6x P/E ratio—is it automatically a bargain?\"",
      cause: "Low P/E can be a classic Value Trap caused by heavy debt (invisible in Market Cap), one-time accounting gains, or cyclical peak earnings about to collapse.",
      fix: "Switch from P/E to Enterprise Value / Free Cash Flow (`EV / FCF`), inspect Net Debt / EBITDA, and verify 5-year Return on Invested Capital (ROIC).",
      relatedTerms: ["enterprise-value", "pe-forward-peg", "ebitda-vs-fcf"],
      toolFix: {
        plain: "Evaluate whether this low-P/E company is cheap or a value trap: calculate Enterprise Value (Market Cap + Debt - Cash), EV/FCF, Net Debt/EBITDA, 5-year FCF trend, and check for one-time non-operating gains in Net Income.",
        sheets: "=(MarketCap + TotalDebt - Cash) / (OCF - CapEx)  // EV / FCF (accounts for debt & real cash)",
        python: "ev = mkt_cap + total_debt - cash\nev_to_fcf = ev / (ocf - capex)\nnet_leverage = (total_debt - cash) / ebitda",
        sql: "SELECT ticker, ROUND((mkt_cap + debt - cash) / NULLIF(ocf - capex, 0), 1) AS ev_fcf,\n  ROUND((debt - cash) / NULLIF(ebitda, 0), 2) AS net_lev FROM comps;",
        audit: "Search the notes for looming debt maturities within 24 months, shrinking core unit volumes masked by price hikes, pension/lease liabilities, or asset sales inflating GAAP Net Income."
      }
    },
    {
      id: "diag-dcf-garbage",
      symptom: "\"My DCF valuation says the company is worth 3x its price—should I trust it?\"",
      cause: "Small tweaks to WACC or Terminal Growth Rate can swing a DCF by +/- 50%—Terminal Value is commonly 65–80% of value; if it exceeds ~80%, your explicit forecast is doing too little work.",
      fix: "Check Terminal Value % of Enterprise Value, run a 5x5 WACC vs. Terminal Growth sensitivity table, and verify implied Exit Multiple stays sane.",
      relatedTerms: ["dcf-terminal-value", "wacc-discount-rate", "sensitivity-scenario-tables"],
      toolFix: {
        plain: "Stress-test my DCF model: show what % of Enterprise Value comes from Terminal Value, compute the implied Terminal EV/FCF exit multiple, and output a 5x5 sensitivity table varying WACC (+/- 1.5%) and terminal growth (1.5% to 3.5%).",
        sheets: "=FCF_N*(1+g)/(WACC-g)  // Terminal Value; check implied multiple = (1+g)/(WACC-g)",
        python: "for w in [0.08, 0.09, 0.10, 0.11]:\n    pv_w = sum(cf / ((1 + w)**(i+1)) for i, cf in enumerate(fcfs))\n    row = [round(pv_w + (fcfs[-1]*(1+g)/(w-g))/((1+w)**len(fcfs)), 1) for g in [0.015, 0.02, 0.025, 0.03]]",
        sql: "SELECT wacc, g, ROUND((1+g)/(wacc-g), 1) AS implied_exit_mult FROM sensitivity_grid WHERE wacc > g;",
        audit: "Challenge every optimistic input: cap g at or below long-run nominal GDP growth (~4%), and in practice use ~2–3% (inflation / risk-free proxy). Does projected operating margin exceed the industry's 10-year ceiling? Are stock-based compensation dilution and maintenance CapEx properly deducted?"
      }
    },
    {
      id: "diag-overbet-blowup",
      symptom: "\"I found a high-conviction trade/project—how much of my capital is safe to risk?\"",
      cause: "Sizing a bet on gut conviction ignores fat tails and compounding asymmetry: a -50% loss requires a +100% gain just to get back to even.",
      fix: "Calculate the asymmetric recovery hurdle, cap single-position risk using Half-Kelly or Fractional Kelly (or fixed % risk cap), and verify survival under correlated drawdowns.",
      relatedTerms: ["kelly-criterion-sizing", "sharpe-sortino", "monte-carlo-fat-tails"],
      toolFix: {
        plain: "Compute the mathematical Full Kelly and Quarter-Kelly position size for my estimated win probability and win/loss payoff ratio, plus show the exact recovery gain % needed if the position drops 30%, 50%, or 75%.",
        sheets: "=(b*p - (1-p)) / b  // Full Kelly fraction (practitioners commonly cap at 0.25x-0.5x Kelly)\n=1 / (1 - DrawdownPct) - 1  // Gain needed to recover",
        python: "full_kelly = (payoff_b * p_win - (1 - p_win)) / payoff_b\nquarter_kelly = max(0.0, 0.25 * full_kelly)\nrecovery_needed = (1 / (1 - drawdown)) - 1",
        sql: "SELECT drawdown_pct, ROUND((1.0 / NULLIF(1.0 - drawdown_pct, 0) - 1.0) * 100, 1) AS gain_needed_pct FROM dd_table WHERE drawdown_pct < 1.0;",
        audit: "Stress-test what happens if my win probability is overestimated by 15 percentage points or if 3 'uncorrelated' positions drop together during a liquidity crunch."
      }
    },
    {
      id: "diag-market-order-slippage",
      symptom: "\"I placed a Market Order on a stock or crypto and filled at a much worse price than quoted\"",
      cause: "Market orders prioritize instant speed over price—in thinly traded tickers, right at the 9:30 AM market open, or during volatile swings, your order walks through a wide Bid-Ask spread.",
      fix: "Check the Bid-Ask spread first and use a Limit Order specifying the exact maximum price you will pay (or minimum price you will accept).",
      relatedTerms: ["order-types-bid-ask", "brokerages-buying-selling"],
      toolFix: {
        plain: "Calculate the Bid-Ask Spread % and slippage dollar cost for my intended trade below, and give me a clean Limit Order checklist for trading during regular liquid market hours. Educational mechanics only, not trade advice.",
        sheets: "=(AskPrice - BidPrice) / AskPrice  // Bid-Ask Spread %\n=(FillPrice - MidPrice) * Shares  // Buy-Order Execution Slippage ($; flip sign for Sell)",
        python: "spread_pct = (ask - bid) / ask\nslippage_dollars = (fill_px - (bid + ask) / 2) * shares  # buy-order slippage (flip sign for sell)",
        sql: "SELECT ticker, bid, ask, ROUND((ask - bid) / NULLIF(ask, 0) * 100, 3) AS spread_pct FROM quotes ORDER BY spread_pct DESC;",
        audit: "Check whether I am trading outside regular exchange hours (pre-market/after-hours spreads widen sharply), using a thinly traded ETF/altcoin, or placing a Stop-Loss that could trigger far below my price on an overnight gap."
      }
    },
    {
      id: "diag-crypto-swap-taxes",
      symptom: "\"I swapped Coin A for Coin B without cashing out to dollars—do I owe taxes?\"",
      cause: "In the US (and many jurisdictions), crypto is taxed as property: trading one coin for another, spending crypto, or earning staking rewards generally triggers a taxable event at fair market value—even if zero dollars hit your bank.",
      fix: "Log date, USD fair market value, cost basis, and fees for every buy, swap, and reward immediately so you never face a surprise tax bill after a coin later drops.",
      relatedTerms: ["crypto-security-taxes", "crypto-mechanics-custody", "capital-gains-short-long"],
      toolFix: {
        plain: "Build a clean crypto cost-basis & swap tracking table template (timestamp, asset disposed, FMV in local currency, original cost basis, fees, holding period > 1 yr vs <= 1 yr, realized gain/loss) so I can hand accurate records to a CPA. Educational template only, not tax advice.",
        sheets: "=(DisposeFMV - Fees) - OriginalBasis  // Realized Gain/Loss on Swap or Sale\n=IF(DisposeDate - AcquireDate > 365, \"Long-Term\", \"Short-Term\")",
        python: "realized_gain = (dispose_fmv - tx_fee) - cost_basis\nis_long_term = (dispose_dt - acquire_dt).days > 365",
        sql: "SELECT tx_id, asset, ROUND((fmv_usd - fee_usd) - basis_usd, 2) AS realized_gain_usd,\n  CASE WHEN tx_date - acq_date > 365 THEN 'LONG_TERM' ELSE 'SHORT_TERM' END AS term FROM crypto_disposals;",
        audit: "Verify every taxable crypto event is logged across all exchanges and self-custody wallets (swaps, NFT mints/sales, staking/airdrops, and spending), and confirm current tax rules in my jurisdiction with a CPA."
      }
    }
  ];

  const ROSETTA = [
    { id: "compound-growth-rule-72", name: "Future Value (Compounding)", plain: "Growth on principal + prior growth", math: "r=annual/12, n=yrs*12: P(1+r)^n + PMT[((1+r)^n - 1)/r]", sheets: "=FV(annual/12, yrs*12, -pmt, -P)", python: "r=annual/12; n=yrs*12; P*(1+r)**n + pmt*((1+r)**n-1)/r", sql: "CASE WHEN annual=0 THEN p + pmt*yrs*12 ELSE p*POWER(1+annual/12.0, yrs*12) + pmt*(POWER(1+annual/12.0, yrs*12)-1)/NULLIF(annual/12.0, 0) END" },
    { id: "inflation-real-return", name: "Real Return (Fisher)", plain: "Return after purchasing-power erosion", math: "(1 + r_nom) / (1 + i) - 1", sheets: "=(1+B2)/(1+C2)-1", python: "(1 + r_nom)/(1 + infl) - 1", sql: "(1.0 + r_nom)/(1.0 + infl) - 1.0" },
    { id: "apr-vs-apy", name: "APY from APR", plain: "True annual rate with compounding", math: "(1 + APR/n)^n - 1", sheets: "=EFFECT(APR, 12)", python: "(1 + apr/n)**n - 1", sql: "POWER(1 + apr/12.0, 12) - 1" },
    { id: "amortization-extra-principal", name: "Monthly Loan Payment", plain: "Fixed payment covering P + I", math: "P * [r(1+r)^n / ((1+r)^n - 1)]", sheets: "=PMT(APR/12, Months, -Loan)", python: "P*(r*(1+r)**n)/((1+r)**n-1)", sql: "p*(r*POWER(1+r,n))/NULLIF(POWER(1+r,n)-1, 0)" },
    { id: "emergency-fund-runway", name: "Emergency / Cash Runway", plain: "Months you survive on zero income", math: "LiquidCash / EssentialMonthlyBurn", sheets: "=Cash / EssentialMonthlySpend", python: "cash / essential_burn", sql: "cash / NULLIF(monthly_burn, 0)" },
    { id: "marginal-vs-effective-tax", name: "Effective Tax Rate", plain: "Average % of total income paid in tax", math: "TotalTax / TotalIncome", sheets: "=TotalTax / GrossIncome", python: "total_tax / gross_income", sql: "SUM(tax) / NULLIF(SUM(inc), 0)" },
    { id: "index-funds-expense-ratios", name: "Weighted Expense Ratio", plain: "Blended annual % fee across holdings", math: "Sum(w_i * ER_i)", sheets: "=SUMPRODUCT(Vals, ERs)/SUM(Vals)", python: "(df.val*df.er).sum()/df.val.sum()", sql: "SUM(val*er)/NULLIF(SUM(val),0)" },
    { id: "volatility-max-drawdown", name: "Max Drawdown", plain: "Worst peak-to-trough drop", math: "min((Nav_t - Peak_t) / Peak_t)", sheets: "Col C: =B2/MAX($B$2:B2)-1 then =MIN(C2:C99)", python: "((s - s.cummax())/s.cummax()).min()", sql: "WITH p AS (SELECT d, v, MAX(v) OVER (ORDER BY d) AS pk FROM nav) SELECT MIN(v / NULLIF(pk, 0) - 1) AS max_drawdown FROM p;" },
    { id: "margins-gross-op-net", name: "Gross Margin %", plain: "Share of revenue left after direct costs", math: "(Revenue - COGS) / Revenue", sheets: "=(Rev - COGS) / Rev", python: "(rev - cogs) / rev", sql: "(rev - cogs) / NULLIF(rev, 0)" },
    { id: "breakeven-contribution", name: "Break-Even Volume", plain: "Units needed to cover all fixed costs", math: "FixedCosts / (Price - VarCost)", sheets: "=FixedCosts / (Price - VarCost)", python: "fixed_costs / (price - var_cost)", sql: "fixed_costs / NULLIF(price - vc, 0)" },
    { id: "unit-economics-cac-ltv", name: "Gross-Margin LTV", plain: "Lifetime gross profit per customer", math: "(ARPU * GrossMargin%) / Churn", sheets: "=(ARPU * GM_Pct) / ChurnRate", python: "(arpu * gm_pct) / churn_rate", sql: "(arpu * gm_pct) / NULLIF(churn, 0)" },
    { id: "enterprise-value", name: "Enterprise Value (EV)", plain: "True takeover cost including debt", math: "MarketCap + TotalDebt + PreferredEquity + MinorityInterest - Cash", sheets: "=MktCap + Debt + PreferredEquity + MinorityInterest - Cash", python: "mkt_cap + total_debt + preferred_equity + minority_interest - cash", sql: "mkt_cap + total_debt + preferred_equity + minority_interest - cash" },
    { id: "ebitda-vs-fcf", name: "Free Cash Flow (FCF)", plain: "Cash generated after keeping assets running", math: "OperatingCashFlow - CapEx", sheets: "=OCF - CapEx", python: "ocf - capex", sql: "ocf - capex" },
    { id: "roic-moats", name: "ROIC", plain: "After-tax return on all capital deployed", math: "NOPAT / (Debt + Equity - Cash)", sheets: "=EBIT*(1-Tax) / InvestedCapital", python: "(ebit*(1-tax)) / invested_cap", sql: "(ebit*(1-tax)) / NULLIF(inv_cap,0)" },
    { id: "dcf-terminal-value", name: "Gordon Terminal Value", plain: "Present value of steady perpetuity", math: "FCF_N * (1 + g) / (WACC - g)", sheets: "=FCF_N*(1+g)/(WACC-g)", python: "fcf_n * (1 + g) / (wacc - g)", sql: "fcf_n * (1+g) / NULLIF(wacc-g, 0)" },
    { id: "sharpe-sortino", name: "Sharpe Ratio", plain: "Excess return earned per unit of risk", math: "(R_p - R_f) / StdDev(R_p)", sheets: "=(AvgRet - Rf) / STDEV.S(Rets)", python: "(r.mean() - rf) / r.std(ddof=1)", sql: "(AVG(r) - :rf) / NULLIF(STDDEV_SAMP(r),0)" }
  ];

  const BUILDER_PRESETS = [
    { label: "Personal Monthly Audit", text: "A $65,000/yr household rebuilding an emergency fund, eliminating 22% APR credit cards, and cutting fixed-cost creep" },
    { label: "30-Yr Index Plan", text: "A 30-year long-term index portfolio comparing low-cost ETFs, asset location, and annual rebalancing drift bands" },
    { label: "Indie Studio Cash Flow", text: "A bootstrapped indie software/game studio tracking monthly burn, runway, pricing margins, and quarterly tax reserves" },
    { label: "Public Stock 10-K Audit", text: "A skeptical fundamental valuation of a mature public company testing EV/FCF, ROIC, DCF sensitivity, and earnings quality" }
  ];

  const STARTER_KITS = [
    { id: "kit-beginner", label: "Beginner Cash & Debt Reset", tool: "plain", subject: "Organizing monthly take-home pay, building a 4-month emergency runway, and eliminating high-APR credit card debt", notes: "Prioritize stability first before investing beyond employer match. Educational plan only.", terms: ["zero-based-budgeting", "emergency-fund-runway", "debt-avalanche-snowball", "sinking-funds"] },
    { id: "kit-indexer", label: "Simple Long-Term Indexer", tool: "sheets", subject: "Building a low-fee, tax-aware, rebalanced long-term index portfolio across a 401(k) and Roth IRA with a written Investment Policy Statement", notes: "Track weighted expense ratio, real returns, and +/- 5% drift bands.", terms: ["401k-workplace-plans", "roth-ira-traditional-ira", "index-funds-expense-ratios", "bull-bear-markets", "systematic-rebalancing", "fee-drag-aum"] },
    { id: "kit-indie-biz", label: "Indie / Freelance Finance OS", tool: "python", subject: "Managing cash flow, quarterly tax reserves, gross margins, and runway for a solo or small indie business", notes: "Separate business and personal accounts; reserve tax % automatically on every paid invoice.", terms: ["cash-flow-statement", "margins-gross-op-net", "burn-rate-runway", "quarterly-taxes-ledger", "ar-aging-invoicing"] },
    { id: "kit-quant-audit", label: "Deep Valuation & Red-Flag Audit", tool: "audit", subject: "Cross-examining a public company's 10-K valuation, DCF sensitivity, and forensic earnings quality", notes: "Focus on real cash conversion, dilution, and downside scenarios.", terms: ["enterprise-value", "ebitda-vs-fcf", "dcf-terminal-value", "sensitivity-scenario-tables", "earnings-quality", "debt-covenants-dilution"] }
  ];

  const ADVISOR_RULES = [
    { type: "conflict", whenAll: ["debt-avalanche-snowball", "kelly-criterion-sizing"], title: "Priority Check: High-APR Debt vs. Active Risk Sizing", text: "Paying off a 20%+ APR debt delivers certain, tax-free interest savings that almost no risky sizing strategy can reliably beat. Clear high-APR debt before sizing speculative positions." },
    { type: "perf", whenAll: ["dcf-terminal-value"], missingAny: ["sensitivity-scenario-tables"], title: "Modeling Tip: Pair DCF with Sensitivity Tables", text: "A single-point DCF estimate hides huge sensitivity to WACC and terminal growth. Consider adding Two-Way Sensitivity Tables (#71) to show a valuation range instead of one false-precision number." },
    { type: "perf", whenAll: ["compound-growth-rule-72"], missingAny: ["inflation-real-return"], title: "Real vs. Nominal Check", text: "Long-term nominal compounding curves look larger than actual future purchasing power. Pair with Inflation & Real Return (#08) to check numbers in today's dollars." },
    { type: "synergy", whenAll: ["ebitda-vs-fcf", "earnings-quality"], title: "Strong Fundamental Pairing", text: "Pairing Free Cash Flow (#67) with Earnings Quality (#75) catches accrual-accounting traps early—even when GAAP Net Income looks smooth." },
    { type: "synergy", whenAll: ["index-funds-expense-ratios", "systematic-rebalancing"], title: "Low-Friction Portfolio Core", text: "Combining low-cost broad funds (#18) with drift-band rebalancing (#25) keeps fees minimal and enforces buying lower / trimming higher automatically." }
  ];

  // Helper to construct concise, uniform term objects cleanly
  const TERMS_ACTS_1_3 = [
    // ================= CHAPTER 01: CASH FLOW & BUDGETING =================
    {
      id: "net-income-vs-cash-flow", num: "01", chapter: "ch-01", level: "Beginner", chartId: "term_01_cashflow",
      title: "Net Income vs. Free Cash Flow (Personal)",
      tldr: "Gross salary is a vanity number; your real fuel is net take-home cash minus total monthly cash outflows.",
      inDepth: "Most financial frustration starts when people plan expenses around **gross salary** (before taxes, health premiums, and payroll deductions) instead of actual **net take-home cash** hitting the checking account.\n\n**Personal Free Cash Flow** (`Net Take-Home - Essential Needs - Discretionary Wants - Minimum Debt Payments`) is the single number that funds every future goal—emergency savings, extra debt payoff, or investing. Growing this gap matters far more early on than chasing an extra 1% investment return.",
      whatToLookFor: "Compare the tall Gross Pay bar on the left against the thinner Net Take-Home bar and the final green Surplus slice at the far right.",
      bestRule: "Build every budget from **net cash deposited** on your bank statement—never from gross offer-letter salary.",
      coreMath: "Personal Free Cash Flow = Net Take-Home Pay - (Fixed Needs + Variable Wants + Minimum Debt Payments)\nSavings Rate % = (Debt Extra Principal + Savings + Investments) / Net Take-Home Pay",
      pitfall: "Counting employer-matched retirement contributions or gross salary while ignoring tax withholdings makes budgets look balanced on paper while checking balances fall.",
      prompts: {
        plain: "Calculate my true monthly Net Take-Home Pay and Personal Free Cash Flow from the paystub and expense totals below. Compute my Savings Rate (% of net pay) and show how much extra monthly cash flow a 5% expense cut creates over 12 months. Educational calculation only.",
        sheets: "=GrossPay - Taxes - PreTaxDeductions  // Net Take-Home\n=NetTakeHome - SUM(Expenses)  // Monthly Personal Free Cash Flow\n=(Savings + ExtraDebtPay) / NetTakeHome  // Net Savings Rate %",
        python: "net_pay = gross_pay - taxes - benefits\nfree_cf = net_pay - (fixed_needs + variable_wants + min_debt)\nsavings_rate = (savings + extra_debt) / net_pay",
        sql: "SELECT month, SUM(net_income) AS net_in, SUM(outflows) AS cash_out,\n  SUM(net_income) - SUM(outflows) AS free_cash_flow\nFROM personal_ledger GROUP BY month ORDER BY month;",
        audit: "Check my personal cash flow math for blind spots: did I use 26 biweekly paychecks divided by 12 correctly (not just 2x biweekly)? Did I include annual insurance, property tax, and subscription renewals amortized monthly?"
      }
    },
    {
      id: "zero-based-budgeting", num: "02", chapter: "ch-01", level: "Beginner", chartId: "term_02_budget",
      title: "Zero-Based & 50/30/20 Budgeting",
      tldr: "Two practical ways to assign every net dollar a job—50/30/20 for quick guardrails, Zero-Based for tight control.",
      inDepth: "The **50/30/20 framework** is a fast sanity check: roughly 50% of net pay to Needs, 30% to Wants, and 20% to Savings/Debt payoff. It works best as a starting diagnostic, not a rigid law (high-cost cities often push Needs higher).\n\n**Zero-Based Budgeting** assigns every single dollar of expected monthly net income to a named category (including savings and fun money) until `Income - Assigned = $0`. It eliminates accidental drift because unassigned dollars stop sitting invisibly in checking.",
      whatToLookFor: "Notice the clean 50% / 30% / 20% baseline bar compared against an overloaded 68% Needs bar that squeezes savings down to 4%.",
      bestRule: "Start with **50/30/20** to diagnose your big ratios, then switch to **Zero-Based** for 60 days whenever cash feels tight.",
      coreMath: "Zero-Based Rule: Net Monthly Income - Sum(All Assigned Categories including Savings) = $0\n50/30/20 Ratios: Needs/Net, Wants/Net, (Savings + Extra Debt)/Net",
      pitfall: "Treating a budget as punishment with zero 'guilt-free fun' line item almost always causes abandonment by week three.",
      prompts: {
        plain: "Build a Zero-Based monthly budget from my net monthly income and current expenses below, and compare my actual percentages against the 50/30/20 guideline. Include a realistic 'Guilt-Free Fun' category so the plan is sustainable. Educational template only.",
        sheets: "=NetIncome - SUM(B2:B20)  // Target = $0 (every dollar assigned)\n=SUMIFS(B2:B20, C2:C20, \"Needs\") / NetIncome  // Needs %",
        python: "unassigned = net_income - sum(categories.values())\nratios = {k: sum(v for c,v in items if c==k)/net_income for k in ['Needs','Wants','Save']}",
        sql: "SELECT bucket, ROUND(SUM(budget_amt),2) AS assigned,\n  ROUND(100.0*SUM(budget_amt)/NULLIF(:net_income, 0), 1) AS pct_of_net\nFROM monthly_budget GROUP BY bucket;",
        audit: "Inspect my budget categories for hidden optimism: compare my budgeted grocery/dining/utilities lines against my actual 90-day bank averages so the budget reflects reality rather than wishful thinking."
      }
    },
    {
      id: "fixed-cost-ratio", num: "03", chapter: "ch-01", level: "Beginner", chartId: "term_03_fixed_creep",
      title: "Fixed-Cost Ratio & Lifestyle Creep",
      tldr: "Keeping recurring commitments (housing, car, subscriptions) low matters far more than skipping occasional small treats.",
      inDepth: "**Fixed costs** are bills you owe every month even if your income drops tomorrow: rent/mortgage, auto loans, insurance, utilities, childcare, and recurring subscriptions. When your Fixed-Cost Ratio climbs above 65-70% of net pay, even one bad week feels like a crisis.\n\n**Lifestyle creep** happens when every raise immediately converts into higher permanent fixed costs (a pricier lease, larger car note, upgraded tiers). Locking in a rule—such as directing 50% of every future raise to savings/debt before upgrading lifestyle—keeps creep in check automatically.",
      whatToLookFor: "Watch how the red Fixed Costs curve climbs alongside rising income on the left, while capping fixed costs on the right opens a wide green wealth gap.",
      bestRule: "Protect your **big three** (housing, transport, recurring subscriptions) first—keeping total fixed costs under ~50-60% of net pay buys real resilience.",
      coreMath: "Fixed-Cost Ratio = Total Monthly Fixed Commitments / Net Monthly Take-Home Pay\nRaise Split Rule: New Savings Increase >= 0.50 * (New Net Pay - Old Net Pay)",
      pitfall: "Obsessing over a $5 coffee while signing a $650/month 72-month car loan that locks up 15% of net take-home for six years.",
      prompts: {
        plain: "Calculate my Fixed-Cost Ratio from my recurring bills below, rank my top 5 fixed commitments by % of net take-home pay, and model a 50/50 raise-split plan showing how much wealth accumulates if I save half of future raises. Educational calculation only.",
        sheets: "=SUM(FixedBillsRange) / NetMonthlyPay  // Fixed-Cost Ratio\n=(NewNet - OldNet) * 0.50  // Anti-Lifestyle-Creep automatic savings bump",
        python: "fixed_ratio = sum(fixed_bills.values()) / net_pay\nfor name, amt in sorted(fixed_bills.items(), key=lambda x: -x[1]):\n    print(f'{name}: {amt/net_pay:.1%}')",
        sql: "SELECT bill_name, monthly_amt, ROUND(100.0*monthly_amt/NULLIF(:net_pay, 0), 1) AS pct_net\nFROM recurring_bills ORDER BY monthly_amt DESC;",
        audit: "Stress-test my fixed obligations: if my income dropped 25% next month, which fixed contracts cannot be canceled within 30 days, and how many months before my checking account goes negative?"
      }
    },
    {
      id: "sinking-funds", num: "04", chapter: "ch-01", level: "Beginner", chartId: "term_04_sinking",
      title: "Sinking Funds & Irregular Expenses",
      tldr: "Car repairs, holidays, and annual insurance aren't emergencies—divide their yearly cost by 12 and set it aside monthly.",
      inDepth: "Most budgets break not on groceries, but on **predictable irregular expenses**: tires, annual car registration, dental work, laptop replacement, travel, and annual subscriptions. When unbudgeted, they hit credit cards or raid your real emergency fund.\n\nA **Sinking Fund** turns jagged annual spikes into smooth monthly line items (`Expected Annual Cost / 12`) parked in a separate high-yield savings bucket. When the $900 brake job arrives, the cash is already waiting.",
      whatToLookFor: "Compare the jagged red cash spikes hitting checking without sinking funds against the calm sawtooth reserve smoothly absorbing each bill.",
      bestRule: "List every non-monthly bill from the past 12 months, add 15% buffer, divide by 12, and auto-transfer that exact amount on payday.",
      coreMath: "Monthly Sinking Transfer = Sum(Expected Annual Irregular Costs) / 12\nTarget Bucket Balance at Month m = Monthly Transfer * m - Claims Paid",
      pitfall: "Mixing sinking-fund cash with your true Emergency Fund—then feeling discouraged every time normal car maintenance 'drains' your emergency savings.",
      prompts: {
        plain: "Turn my list of irregular annual/semi-annual expenses below into a Sinking Fund schedule showing exact monthly auto-transfer amounts per bucket, due months, and the minimum starting balance needed so the fund never dips below $0.",
        sheets: "=AnnualCost / 12  // Monthly sinking contribution\n=SUM(MonthlySinkingRange)  // Total automated payday transfer",
        python: "sinking = {k: round(v / 12, 2) for k, v in annual_irregulars.items()}\ntotal_monthly_transfer = sum(sinking.values())",
        sql: "SELECT category, annual_est, ROUND(annual_est / 12.0, 2) AS monthly_reserve,\n  SUM(ROUND(annual_est / 12.0, 2)) OVER () AS total_monthly\nFROM irregular_expenses;",
        audit: "Review my sinking-fund list for commonly forgotten irregular costs: home/renter deductibles, vehicle registration & tires, medical out-of-pocket max, annual software/domain renewals, and gifts/travel."
      }
    },

    // ================= CHAPTER 02: SAFETY NETS, LIQUIDITY & INFLATION =================
    {
      id: "emergency-fund-runway", num: "05", chapter: "ch-02", level: "Beginner", chartId: "term_05_runway",
      title: "Emergency Fund Runway",
      tldr: "Cash reserves measured in months of bare-bones essential survival—your defense against forced debt or panic selling.",
      inDepth: "An **Emergency Fund** is insurance, not an investment. Its job is to absorb job loss, medical deductibles, or urgent relocation without forcing you to swipe a 25% APR credit card or sell stocks during a recession.\n\nSize it by **essential monthly expenses** (housing, food, utilities, insurance, minimum debt payments)—not full lifestyle spending. Stable dual-income households often target 3-6 months; single-income, freelance, or variable-commission earners commonly target 6-12 months.",
      whatToLookFor: "Notice the runway gauge measuring liquid cash divided by bare-bones monthly burn across 3, 6, and 9-month resilience zones.",
      bestRule: "Calculate runway using **essential survival burn**, keep it in instant-access insured cash, and never invest your core emergency fund in volatile equities.",
      coreMath: "Emergency Runway (Months) = Liquid Cash Reserves / Essential Monthly Expenses\nTarget Fund = Essential Monthly Expenses * Target Months (e.g., 3-6 stable, 6-12 variable)",
      pitfall: "Counting illiquid home equity, volatile crypto/stocks, or available credit card limits as an 'emergency fund'—credit lines can be slashed right when you lose income.",
      prompts: {
        plain: "Calculate my bare-bones Essential Monthly Burn from the expenses below (excluding discretionary wants I would pause during a layoff), compute my current Emergency Runway in months, and give me a milestone savings timeline to reach 3 and 6 months.",
        sheets: "=LiquidCash / SUM(EssentialExpenses)  // Current Runway (Months)\n=MAX(0, (EssentialBurn * TargetMonths) - LiquidCash) / MonthlySave  // Months to Goal",
        python: "runway = liquid_cash / essential_monthly_burn\ngap_6mo = max(0.0, essential_monthly_burn * 6 - liquid_cash)",
        sql: "SELECT ROUND(cash_bal / NULLIF(essential_burn, 0), 1) AS runway_months,\n  GREATEST(0, essential_burn * 6 - cash_bal) AS needed_for_6mo FROM household_snapshot;",
        audit: "Stress-test my emergency runway: did I include COBRA/private health insurance premiums if I lost employer coverage, plus my insurance deductibles?"
      }
    },
    {
      id: "high-yield-liquidity", num: "06", chapter: "ch-02", level: "Beginner", chartId: "term_06_liquidity",
      title: "High-Yield Cash & Money Market Liquidity",
      tldr: "Where idle cash sits matters—compare APY, liquidity speed, deposit insurance, and local tax treatment.",
      inDepth: "Cash you need within 0-3 years (emergency fund, tax reserve, down payment) needs **principal safety and fast liquidity** first, yield second. Leaving $20,000 in a 0.05% brick-and-mortar checking account instead of a competitive high-yield savings account (HYSA), money market fund, or Treasury bill ladder quietly surrenders hundreds to thousands in low-risk interest.\n\nUnderstand the **liquidity spectrum**: checking (instant, ~0% yield), HYSA (1-3 day ACH transfer, variable APY, deposit-insured up to statutory limits), Money Market Funds & short T-bills (market yield; US Treasury interest is generally exempt from state/local income tax—verify current rules).",
      whatToLookFor: "Compare yield vs. access speed across checking, HYSA, money market funds (MMF), and short T-bills—notice the huge jump from checking to HYSA with near-zero extra risk.",
      bestRule: "Keep ~1 month of bills in checking for autopay safety, and sweep excess short-term cash into an insured high-yield or Treasury cash tier.",
      coreMath: "After-Tax Yield = Pre-Tax APY * (1 - Marginal Tax Rate)\nTax-Equivalent Yield (State-Exempt T-Bill) = TBill_Yield / (1 - State_Tax_Rate)",
      pitfall: "Chasing an extra 0.5% yield in uninsured fintech apps, locked long-term CDs with early penalties, or risky yield products with cash you actually need next month.",
      prompts: {
        plain: "Compare after-tax annual interest on my short-term cash balance across: (1) 0.05% checking, (2) a High-Yield Savings Account, and (3) short-term government T-bills (accounting for state tax exemption if applicable in my region). Educational illustration only.",
        sheets: "=CashBal * HYSA_APY * (1 - FedRate - StateRate)  // After-tax HYSA interest\n=CashBal * TBill_APY * (1 - FedRate)  // After-tax US T-Bill (state-exempt)",
        python: "hysa_net = bal * hysa_apy * (1 - fed - state)\ntbill_net = bal * tbill_apy * (1 - fed)",
        sql: "SELECT account_name, balance, apy,\n  ROUND(balance * apy * (1 - :marg_tax), 2) AS est_after_tax_interest\nFROM cash_tiers ORDER BY est_after_tax_interest DESC;",
        audit: "Check each cash vehicle for hidden catches: minimum balance requirements, monthly transfer limits, teaser promotional rates that expire in 90 days, and actual bank vs. fintech pass-through insurance."
      }
    },
    {
      id: "net-worth-statement", num: "07", chapter: "ch-02", level: "Beginner", chartId: "term_07_networth",
      title: "Personal Net Worth (Assets vs. Liabilities)",
      tldr: "Your true financial scoreboard: everything you own minus everything you owe—tracked quarterly to see real progress.",
      inDepth: "Income measures speed; **Net Worth** (`Total Assets - Total Liabilities`) measures actual distance traveled. Someone earning $200k who spends $205k builds negative net worth, while someone earning $65k who saves steadily builds durable independence.\n\nSplit assets into **Liquid / Investable Assets** (cash, index funds, retirement accounts) vs. **Illiquid / Use Assets** (primary home, car—which depreciates). Tracking **Investable Net Worth** separately keeps home-price swings from masking whether your retirement savings are actually on track.",
      whatToLookFor: "See Assets stacked above zero, Liabilities stacked below zero, and the crisp gold Net Worth line tracking the true difference over time.",
      bestRule: "Update your Net Worth sheet **once per quarter** (not daily) and track **Investable Net Worth** separately from home or vehicle value.",
      coreMath: "Total Net Worth = Total Assets - Total Liabilities\nInvestable Net Worth = (Cash + Brokerage + Retirement Accounts) - Non-Mortgage Debts",
      pitfall: "Inflating net worth with optimistic resale guesses for furniture, collectibles, or depreciating cars—or ignoring embedded taxes on pre-tax retirement accounts.",
      prompts: {
        plain: "Organize my assets and liabilities below into a clean Personal Net Worth statement separating Liquid Cash, Investable Assets, Illiquid Use Assets, High-APR Debt, and Low-APR Debt. Compute Total Net Worth, Investable Net Worth, and Debt-to-Asset ratio.",
        sheets: "=SUM(AssetsRange) - SUM(LiabilitiesRange)  // Total Net Worth\n=SUM(LiquidAndInvestRange) - SUM(NonMortgageDebt)  // Investable Net Worth",
        python: "net_worth = sum(assets.values()) - sum(liabilities.values())\ndebt_to_asset = sum(liabilities.values()) / max(sum(assets.values()), 1)",
        sql: "SELECT snapshot_date,\n  SUM(CASE WHEN side='Asset' THEN value ELSE 0 END) AS assets,\n  SUM(CASE WHEN side='Liability' THEN value ELSE 0 END) AS liabilities,\n  SUM(CASE WHEN side='Asset' THEN value ELSE -value END) AS net_worth\nFROM net_worth_log GROUP BY snapshot_date ORDER BY snapshot_date;",
        audit: "Sanity-check my Net Worth sheet: flag any depreciating assets valued above realistic resale value, note which retirement balances carry future withdrawal taxes, and check if any liability has a variable APR."
      }
    },
    {
      id: "inflation-real-return", num: "08", chapter: "ch-02", level: "Beginner", chartId: "term_08_inflation",
      title: "Inflation, Purchasing Power & Real Return",
      tldr: "A 7% return during 3% inflation does not grow your buying power by 7%—use the Fisher formula to stay honest.",
      inDepth: "**Inflation** quietly shrinks what a dollar buys over time. At 3% annual inflation, prices roughly double every 24 years—meaning $100,000 sitting under a mattress loses half its purchasing power in a single career.\n\nAlways distinguish **Nominal Return** (raw account statement percentage) from **Real Return** (actual purchasing power gained after inflation). For rough mental math, `Nominal - Inflation` is close; for exact modeling, use the **Fisher equation**: `(1 + r_nominal) / (1 + inflation) - 1`.",
      whatToLookFor: "Compare the higher dashed Nominal curve against the solid Real (Today's Dollars) curve—and watch the shrinking red Cash Purchasing Power line at the bottom.",
      bestRule: "Model every long-term goal (10+ years) in **today's inflation-adjusted dollars** so a future target like $1,000,000 doesn't fool you.",
      coreMath: "Exact Real Return (Fisher) = (1 + r_nominal) / (1 + inflation) - 1\nFuture Purchasing Power of Cash = Cash / (1 + inflation)^years",
      pitfall: "Mixing nominal expected returns (say 8-9%) with today's living expenses when estimating retirement targets—overstating future lifestyle affordability by a large margin over 20+ years.",
      prompts: {
        plain: "Convert my nominal investment return and future dollar goal below into Real (today's purchasing-power) terms using the exact Fisher equation across 2%, 3%, and 4% inflation scenarios. Show how much $100,000 in idle cash loses over 10, 20, and 30 years.",
        sheets: "=(1 + NominalRate) / (1 + InflationRate) - 1  // Exact Fisher Real Return\n=CurrentCash / POWER(1 + InflationRate, Years)  // Future Real Value of Cash",
        python: "real_return = (1 + nom_rate) / (1 + infl_rate) - 1\ncash_real_value = cash / ((1 + infl_rate) ** years)",
        sql: "SELECT yr, ROUND(100000 / POWER(1 + 0.03, yr), 2) AS real_purchasing_power FROM years_seq;",
        audit: "Check my retirement or business forecast for nominal/real mismatches: verify whether income growth, expense inflation, and investment return assumptions are all consistently real or all consistently nominal."
      }
    },

    // ================= CHAPTER 03: CREDIT & DEBT ELIMINATION =================
    {
      id: "apr-vs-apy", num: "09", chapter: "ch-03", level: "Beginner", chartId: "term_09_apr_apy",
      title: "APR vs. APY & Compounding Frequency",
      tldr: "Lenders advertise APR (looks smaller); savings accounts advertise APY (looks bigger). Compounding frequency is the gap.",
      inDepth: "**APR (Annual Percentage Rate)** is the stated simple yearly rate before intra-year compounding. **APY (Annual Percentage Yield)** includes the effect of compounding monthly or daily (`(1 + APR/n)^n - 1`).\n\nOn a 24% APR credit card compounded daily, the true effective annual interest rate (APY) is **27.11%**—over 3 percentage points higher than the headline APR! Knowing this conversion lets you compare loan offers and savings yields apples-to-apples.",
      whatToLookFor: "See how identical 24% APR climbs from 24.0% (annual) to 26.82% (monthly) to 27.11% (daily compounding).",
      bestRule: "Always convert **APR → APY** (`=EFFECT(APR, n)`) when comparing loans or yields with different compounding schedules.",
      coreMath: "APY = (1 + APR / n)^n - 1   (n = 12 monthly, n = 365 daily)\nContinuous limit: APY_max = e^APR - 1",
      pitfall: "Assuming '0% APR for 12 months' retail financing is harmless—many store cards use **deferred interest**, retroactively charging ~28% APR back to Day 1 if even $1 remains unpaid on Day 366.",
      prompts: {
        plain: "Convert the stated APRs and compounding frequencies below into exact Effective Annual Yield (APY), calculate the daily and monthly interest accrual in dollars, and flag whether any promotional offer contains deferred-interest risk.",
        sheets: "=EFFECT(APR, 365)  // True APY for daily compounding\n=NOMINAL(APY, 12)  // Convert APY back to monthly-compounded APR",
        python: "apy_daily = (1 + apr / 365) ** 365 - 1\napy_monthly = (1 + apr / 12) ** 12 - 1",
        sql: "SELECT product, apr, comp_per_yr,\n  ROUND((POWER(1 + apr / comp_per_yr, comp_per_yr) - 1) * 100, 3) AS true_apy_pct\nFROM rate_offers;",
        audit: "Read the fine print of these loan/card terms: distinguish true '0% intro APR' from 'no interest if paid in full' (deferred interest), and calculate effective APR including origination fees."
      }
    },
    {
      id: "debt-avalanche-snowball", num: "10", chapter: "ch-03", level: "Beginner", chartId: "term_10_avalanche",
      title: "Debt Avalanche vs. Debt Snowball",
      tldr: "Avalanche targets highest APR first (saves the most money); Snowball targets smallest balance first (quickest wins).",
      inDepth: "Both strategies pay minimums on every debt and throw 100% of extra cash at one target debt, rolling each paid-off minimum into the next balance.\n\n**Debt Avalanche** (highest APR first) mathematically minimizes total interest paid. **Debt Snowball** (smallest balance first) frees up individual accounts faster, which helps people who need visible early wins to stay consistent. Compare the exact dollar difference between both on your actual numbers—sometimes the gap is small ($150), other times it exceeds $1,000+.",
      whatToLookFor: "Compare total interest paid and payoff month between Minimums, Snowball, and Avalanche on the exact same monthly budget.",
      bestRule: "Run **both** math tables on your real balances: pick **Avalanche** if it saves meaningful interest, or **Snowball** if the dollar gap is small and a quick early win keeps you moving.",
      coreMath: "Monthly Interest_i = Balance_i * (APR_i / 12)\nRollover Pool = Fixed Extra Budget + Sum(Minimums of Paid-Off Debts)",
      pitfall: "Paying extra toward a low-APR student or auto loan (4-6%) while leaving a 24% APR credit card revolving.",
      prompts: {
        plain: "Run a side-by-side Debt Avalanche vs. Debt Snowball simulation on my debts below with my fixed monthly debt budget. Output payoff order, final debt-free date, total interest for each, and exact dollar difference.",
        sheets: "// Sort debts by APR desc (Avalanche) or Balance asc (Snowball)\n=MIN(PrevBal*(1+APR/12), MinPay + ExtraPool)  // Monthly applied payment",
        python: "avalanche = sorted(debts, key=lambda d: -d['apr'])  # highest APR first\nsnowball  = sorted(debts, key=lambda d: d['bal'])   # smallest balance first\nmo_interest = sum(d['bal'] * d['apr'] / 12 for d in debts)  # pair with Playbook 2 payoff_sim()",
        sql: "SELECT debt_name, balance, apr, min_payment,\n  RANK() OVER (ORDER BY apr DESC) AS avalanche_order,\n  RANK() OVER (ORDER BY balance ASC) AS snowball_order\nFROM debts ORDER BY avalanche_order;",
        audit: "Check if consolidating or refinancing high-APR debt into a lower fixed rate actually saves net interest after origination fees, AND verify you won't re-run balances on the freed cards."
      }
    },
    {
      id: "credit-utilization-score", num: "11", chapter: "ch-03", level: "Beginner", chartId: "term_11_credit",
      title: "Credit Utilization & Score Mechanics",
      tldr: "Payment history and balance-to-limit ratio drive ~65% of a typical US credit score—carrying a balance NEVER helps your score.",
      inDepth: "In standard US scoring models (such as FICO — exact weights vary by model), the two largest factors by far are **Payment History (~35%)** (never missing a due date) and **Amounts Owed / Utilization (~30%)** (`Reported Statement Balance / Total Credit Limit`), followed by Length of History (~15%), New Credit (~10%), and Credit Mix (~10%).\n\nOne persistent myth costs people thousands in interest: **you do NOT need to carry a balance or pay interest to build credit.** Paying your full statement balance on time every month builds credit at $0 interest while keeping utilization low (ideally under 10-30%).",
      whatToLookFor: "See the exact weight breakdown and how reported utilization above 30% sharply drags down score impact even when you pay on time.",
      bestRule: "Set **autopay for at least the statement minimum** as a safety net, pay the **full statement balance** every month, and keep utilization under **10-30%** before major loan applications.",
      coreMath: "Credit Utilization % = Total Reported Statement Balances / Total Revolving Credit Limits\nPer-Card Utilization % = Card Balance / Card Limit (both overall & per-card matter)",
      pitfall: "Closing your oldest no-annual-fee credit card out of neatness—which simultaneously shrinks total available credit (spiking utilization) and eventually reduces account age.",
      prompts: {
        plain: "Calculate my overall and per-card Credit Utilization % from my balances and limits below, show how much balance paydown is needed to get every card under 10% and 30% before statement closing date, and build an autopay reminder checklist. Educational overview only.",
        sheets: "=SUM(Balances) / SUM(Limits)  // Overall Utilization %\n=MAX(0, Balance - (Limit * 0.10))  // Paydown needed to hit 10% utilization",
        python: "overall_util = df['balance'].sum() / df['limit'].sum()\ndf['util_pct'] = df['balance'] / df['limit']\ndf['pay_to_10pct'] = (df['balance'] - 0.10*df['limit']).clip(lower=0)",
        sql: "SELECT card, balance, credit_limit, ROUND(100.0*balance/NULLIF(credit_limit, 0), 1) AS util_pct,\n  ROUND(GREATEST(0, balance - 0.10*credit_limit), 2) AS paydown_for_10pct\nFROM credit_cards ORDER BY util_pct DESC;",
        audit: "Check my credit setup for score traps: any card over 30% individual utilization, statement closing date vs. payment due date timing, annual fees on unused cards (product-change instead of closing), and missed autopay setups."
      }
    },
    {
      id: "amortization-extra-principal", num: "12", chapter: "ch-03", level: "Beginner", chartId: "term_12_amortization",
      title: "Amortization Schedules & Extra Principal",
      tldr: "Early mortgage and auto payments are heavily front-loaded with interest—small extra principal payments early cut years off the back.",
      inDepth: "On a standard fixed-rate **amortizing loan** (like a 30-year mortgage or 60-month auto loan), your monthly payment stays identical, but the split changes dramatically over time. In Year 1 of a 30-year 6.5% mortgage, **over 80% of every payment goes strictly to interest** and under 20% reduces principal.\n\nBecause interest is calculated on the remaining balance each month, adding even **$100-$200/month designated strictly to principal** early in the loan skips entire chunks of the amortization schedule—saving tens of thousands in interest without refinancing.",
      whatToLookFor: "Watch the tall red Interest curve dominate the first half of the loan while green Principal slowly takes over near the end.",
      bestRule: "Before paying extra principal on a low-rate mortgage, compare its **after-tax loan rate** against your high-APR debts, emergency fund, and long-term investment alternatives.",
      coreMath: "Monthly Payment PMT = P * [r(1+r)^n] / [(1+r)^n - 1]\nMonth k Interest = Remaining_Balance_(k-1) * r   |   Principal_k = PMT - Interest_k",
      pitfall: "Sending extra money without instructing the servicer **'apply strictly to principal'**—some servicers merely push your next due date forward ('paid ahead') without reducing interest.",
      prompts: {
        plain: "Build a full loan amortization summary for my loan (Principal, APR, Term) comparing: (1) standard schedule, (2) +$150/month extra principal, and (3) one extra monthly payment per year. Show exact interest saved and months shaved off.",
        sheets: "=PMT(APR/12, Years*12, -Principal)  // Fixed Monthly Payment\n=IPMT(APR/12, MonthNum, Years*12, -Principal)  // Interest in Month k\n=PPMT(APR/12, MonthNum, Years*12, -Principal)  // Principal in Month k",
        python: "r = apr / 12; n = years * 12\npmt = P / n if r == 0 else P * (r*(1+r)**n) / ((1+r)**n - 1)\n# Iterate months deducting interest = bal*r, principal = pmt + extra - interest",
        sql: "WITH RECURSIVE amort AS (\n  SELECT 1 AS mo, :P AS start_bal, :P*(:apr/12.0) AS int_pd, LEAST(:P, :pmt - :P*(:apr/12.0)) AS prin_pd\n  UNION ALL\n  SELECT mo+1, start_bal-prin_pd, (start_bal-prin_pd)*(:apr/12.0), LEAST(start_bal-prin_pd, :pmt-(start_bal-prin_pd)*(:apr/12.0))\n  FROM amort WHERE start_bal - prin_pd > 0.01 AND mo < 360\n) SELECT MAX(mo) AS months, ROUND(SUM(int_pd), 2) AS total_interest FROM amort;",
        audit: "Check the loan contract for prepayment penalties, escrow changes (property tax/insurance increases aren't fixed even on a fixed-rate mortgage), and PMI drop-off rules at 78-80% LTV."
      }
    },
    {
      id: "credit-card-rewards-discipline", num: "13", chapter: "ch-03", level: "Beginner", chartId: "term_cc_rewards",
      title: "Credit Cards, Rewards & Avoiding the Points Trap",
      tldr: "Treat a credit card strictly like a debit card with autopay on the full statement balance—carrying a 24% APR balance for just one month wipes out the 2% cash-back reward on that spend.",
      inDepth: "Used with strict discipline, a no-annual-fee credit card gives you **fraud protection** (banks fight disputes with their money, not your checking balance), credit-history building, and simple **1.5%-2% cash back** on bills you were already paying. Used loosely, studies often find credit cards can trigger higher discretionary spending alongside ~20%-29% APR interest.\n\nKeep three clear math guardrails:\n\n- **Rule of Zero Interest:** Pay the **full statement balance** every month by autopay—never buy anything on a card that isn't already sitting in checking.\n- **Annual-Fee Break-Even:** Never pay a $95 or $395 annual fee unless your *normal existing spending* earns enough incremental rewards (minus any credits you would truly buy anyway) to beat a free 2% cash-back card (`Annual Fee / Extra Reward %`).\n- **Points Value Trap:** Spending an extra $1,500 on stuff you didn't need just to unlock a $400 sign-up bonus leaves you **$1,100 poorer**, not $400 richer.",
      whatToLookFor: "Compare earning +$20 cash back on $1,000 of spend against paying -$240 in 24% APR interest if that same balance revolves for a year.",
      bestRule: "If you have ever carried a revolving credit card balance, skip points optimization completely—use a **simple debit card or one flat no-fee card on full-balance autopay** until zero-balance habits are locked in.",
      coreMath: "Annual-Fee Break-Even Spend = Annual_Fee / (Card_Reward_Rate - Free_2Pct_Baseline)\nExample: $95 fee with 3% dining vs 2% free card => $95 / 0.01 = $9,500/yr dining spend just to break even!",
      pitfall: "Valuing travel points at inflated influencer 'cents per point' while paying $500+/year in annual fees and spending extra on luxury upgrades you would never pay cash for.",
      prompts: {
        plain: "Evaluate whether a credit card with an annual fee is worth keeping using my actual past 12 months of normal spending by category below. Compare net rewards (after the annual fee) against a simple $0-fee 2% flat cash-back card, and flag any 'coupon-book' credits I wouldn't normally buy. Educational math only.",
        sheets: "=(AnnualSpend * CardRate) - AnnualFee - (AnnualSpend * 0.02)  // Net Edge vs. Free 2% Card\n=AnnualFee / (CardRate - 0.02)  // Spend Required Just to Break Even",
        python: "net_vs_free = (spend * card_rate - annual_fee) - (spend * 0.02)\nbreakeven_spend = annual_fee / max(card_rate - 0.02, 1e-6)",
        sql: "SELECT card_name, annual_fee, ROUND(SUM(cat_spend * rate) - annual_fee, 2) AS net_rewards,\n  ROUND(SUM(cat_spend * 0.02), 2) AS free_2pct_baseline FROM card_eval GROUP BY card_name, annual_fee;",
        audit: "Check every open credit card for: (1) full-statement autopay turned ON, (2) any annual fee I'm not cleanly beating with normal spending (call to product-change to a $0-fee version rather than closing your oldest card), and (3) sneaky foreign-transaction fees."
      }
    },
    {
      id: "car-loans-refinancing", num: "14", chapter: "ch-03", level: "Beginner", chartId: "term_car_negative_eq",
      title: "Car Loans, Negative Equity & Refinancing Math",
      tldr: "Stretching an auto loan to 72-84 months lowers the monthly payment only by trapping you underwater—and refinancing any loan only pays off if you keep it past the fee break-even month.",
      inDepth: "Dealerships love negotiating on **monthly payment** instead of **out-the-door total price** because extending a loan from 48 to 84 months makes an overpriced vehicle look affordable while hiding thousands in extra interest. Worse, new cars lose value rapidly in Years 1-3 while long-term loans pay off almost no principal early—leaving you with **Negative Equity ('underwater')**, where you owe more than the car is worth.\n\nTwo practical tools protect you on both cars and mortgages:\n\n- **Auto Sanity Check (Illustrative 20/3/8 or 20/4/10 Guideline):** Put **~20% down**, finance for **no longer than 36-48 months**, and keep total monthly auto costs (payment + insurance + fuel) conservative relative to net pay—so you stay above water.\n- **Refinancing Break-Even Formula:** Whether refinancing a car loan or mortgage, divide total **Upfront Closing / Origination Fees** by **Monthly Payment / Interest Savings** (`Break-Even Months = Refi_Fees / Monthly_Savings`), and avoid resetting a 22-year remaining mortgage back to 30 years without comparing total remaining interest!",
      whatToLookFor: "Spot the shaded red Underwater Zone in Years 1-4 where the 84-month loan balance sits above the car's rapidly depreciating resale value.",
      bestRule: "Negotiate strictly on **Out-the-Door Price** (never monthly payment), bring a **pre-approved credit-union rate** before visiting a dealer, and always verify **Refinancing Break-Even Months** before paying closing costs.",
      coreMath: "Negative Equity = Remaining_Loan_Balance - Realistic_Resale_Value\nRefinance Break-Even (Months) = Total_Refi_Closing_Fees / Monthly_Savings",
      pitfall: "Rolling $6,000 of negative equity from an old trade-in directly into a brand-new 84-month car loan—compounding debt on top of a depreciating asset.",
      prompts: {
        plain: "Compare two financing quotes below (e.g., 48-month vs. 72-month auto loan, or my current loan vs. a refinance offer with closing fees). Compute total interest paid, month-by-month remaining balance vs. estimated resale value (flagging any negative equity), and exact Refinance Break-Even Months. Educational math only.",
        sheets: "=PMT(APR/12, Months, -LoanAmt) * Months - LoanAmt  // Total Interest Over Full Term\n=RefiClosingFees / (OldMonthlyPmt - NewMonthlyPmt)  // Simple Refinance Break-Even Months",
        python: "total_int = (pmt * n) - loan\nrefi_breakeven_mo = closing_fees / max(old_pmt - new_pmt, 1e-6)",
        sql: "SELECT term_mo, apr, ROUND(pmt, 2) AS monthly_pmt, ROUND(pmt*term_mo - loan, 2) AS total_interest\nFROM loan_quotes ORDER BY total_interest ASC;",
        audit: "Inspect any dealer financing sheet for hidden add-ons padded into the loan (VIN etching, paint protection, inflated extended warranties, rate markups above your credit-union pre-approval), and check if GAP coverage is needed when down payment is under 20%."
      }
    },
    {
      id: "student-loans-bills-priority", num: "15", chapter: "ch-03", level: "Beginner", chartId: "term_student_bills",
      title: "Student Loans, Essential Bills & Debt Triage",
      tldr: "When money is tight, pay survival bills first, never let bills silently go to collections, and understand Federal vs. Private student loan protections before ever refinancing.",
      inDepth: "When bills pile up, panic makes people pay whichever creditor calls loudest instead of following a clear survival order. Use the **4-Tier Bill Triage Ladder**:\n\n- **Tier 1 — Survival Essentials:** Rent/mortgage, basic groceries, utilities, essential work transport, and basic health coverage.\n- **Tier 2 — Minimums & Secured Debts:** Pay minimums on every open account to avoid 30-day late credit-report dings, late fees, and vehicle repossession; call providers *before* missing a due date to request hardship plans or due-date shifts.\n- **Tier 3 — High-APR Unsecured Debt:** Attack 15%-29% credit cards and payday/personal loans aggressively.\n- **Tier 4 — Student Loans (US Federal vs. Private):** **Private student loans** behave like ordinary debt (refinance freely whenever a lower fixed APR saves money). **Federal student loans** carry unique statutory protections (Income-Driven Repayment options, deferment/forbearance, and potential public-service or statutory forgiveness programs). Federal plan names and eligibility changed starting 2026 under the July 2025 law (new Repayment Assistance Plan, SAVE ended); check StudentAid.gov for current plans. Refinancing federal loans into a private loan **permanently forfeits** all federal protections.",
      whatToLookFor: "Follow the 4-tier priority staircase from Tier 1 Survival Bills down to Tier 4 Low-APR & Federal Student Loans.",
      bestRule: "Call billers or loan servicers **before** a payment is 30 days late to ask for hardship/payment plans, enable the **0.25% autopay discount** on student loans if cash flow is stable, and never refinance Federal student loans privately without checking whether you need federal protections.",
      coreMath: "Effective Rate with Autopay Discount = Stated_APR - 0.25%\nMonthly Federal/Private Interest Accrual = Principal * (APR / 365.25) * Days_in_Cycle",
      pitfall: "Ignoring medical bills or utility balances until they hit collections—many hospitals offer income-based charity care or 0% payment plans if you request an itemized bill and call billing early.",
      prompts: {
        plain: "Help me organize my monthly bills and student/personal loans below into a calm 4-Tier Triage Plan (Survival Bills -> Minimums -> High-APR -> Low-APR/Student Loans). Separate any Federal vs. Private student loans so I don't accidentally lose federal protections, and draft a short script for negotiating a bill payment plan. Educational checklist only, not legal/financial advice.",
        sheets: "=Principal * (APR / 365) * 30  // Approx 30-Day Daily-Accrual Student Loan Interest\n=SUMIFS(BillAmt, PriorityTier, \"<=2\")  // Bare-Bones Monthly Must-Pay Total",
        python: "daily_int = principal * (apr / 365.25)\ntier1_2_total = sum(b['amt'] for b in bills if b['tier'] <= 2)",
        sql: "SELECT tier, COUNT(*) AS bills, ROUND(SUM(monthly_amt), 2) AS total_due\nFROM monthly_obligations GROUP BY tier ORDER BY tier ASC;",
        audit: "Check every student loan group individually (often one servicer hides 6-8 separate mini-loans with different APRs so you can Avalanche the highest-APR group!), verify autopay 0.25% discount is active, and request itemized bills for any large medical charge."
      }
    },

    // ================= CHAPTER 04: COMPOUNDING, BULL/BEAR & MARKET CYCLES =================
    {
      id: "compound-growth-rule-72", num: "16", chapter: "ch-04", level: "Beginner", chartId: "term_13_compound",
      title: "Compound Growth & the Rule of 72",
      tldr: "Growth earning growth creates a hockey-stick curve—and dividing 72 by your return rate estimates doubling time in seconds.",
      inDepth: "In the early years of saving, your own contributions do nearly all the heavy lifting—which makes compounding feel painfully slow at first. Around year 10-15, annual investment growth begins matching and then dwarfing your annual contributions.\n\nThe **Rule of 72** gives an instant mental estimate of how many years an investment takes to double: `Years to Double ≈ 72 / Annual Return %`. At 7% real return, money roughly doubles every ~10.3 years (exact formula: `ln(2) / ln(1 + r)` = 10.24 years). It works in reverse for debt too: a 24% APR debt doubles in ~3 years if unpaid!",
      whatToLookFor: "Notice the steady blue Principal wedge vs. the steepening gold Total Value curve where compounding growth overtakes contributions by Year 19.",
      bestRule: "Focus on **savings rate and consistency** in Years 1-10, and let **time and low fees** carry Years 15-30.",
      coreMath: "FV = P(1+r)^n + PMT * [((1+r)^n - 1) / r]\nExact Doubling Time = ln(2) / ln(1 + r)   |   Rule of 72 ≈ 72 / (r * 100)",
      pitfall: "Using average arithmetic returns instead of geometric (CAGR) returns—a +50% year followed by a -50% year averages 0% arithmetically, yet leaves you down -25% in real dollars!",
      prompts: {
        plain: "Project my starting balance and monthly contributions over 10, 20, and 30 years at 5%, 7%, and 9% annualized returns. Separate Principal Contributed from Compounding Growth in a table and compute exact doubling time vs. Rule of 72.",
        sheets: "=FV(AnnualRate/12, Years*12, -MonthlyContrib, -StartBal)  // Future Value\n=LN(2) / LN(1 + AnnualRate)  // Exact Doubling Time (Years)\n=(EndVal/StartVal)^(1/Years) - 1  // True Geometric CAGR",
        python: "import math\ncagr = (end_val / start_val) ** (1 / years) - 1\nexact_double = math.log(2) / math.log(1 + r)\nrule_72 = 72 / (r * 100)",
        sql: "SELECT yr, ROUND(CASE WHEN :r = 0 THEN :P + :pmt*yr*12 ELSE :P*POWER(1+:r/12.0, yr*12) + :pmt*(POWER(1+:r/12.0, yr*12)-1)/NULLIF(:r/12.0, 0) END, 2) AS fv,\n  (:P + :pmt*yr*12) AS contributed FROM years_1_to_30;",
        audit: "Check any projected wealth chart for unrealistic straight-line returns: real markets fluctuate wildly (volatility drag reduces geometric CAGR below arithmetic average by roughly `0.5 * variance`)."
      }
    },
    {
      id: "dca-vs-lump-sum", num: "17", chapter: "ch-04", level: "Beginner", chartId: "term_14_dca",
      title: "Dollar-Cost Averaging vs. Lump Sum",
      tldr: "Investing each paycheck automatically (DCA) builds consistent investing habits; for a windfall, historical math favors Lump Sum ~2/3 of the time, while short DCA calms nerves.",
      inDepth: "**Dollar-Cost Averaging (DCA)** means investing a fixed dollar amount on a fixed schedule (like every payday) regardless of headlines. Automatically, you buy more shares when prices are down and fewer shares when prices are high.\n\nWhen you already hold a large cash windfall (inheritance, bonus, home sale), historical equity data shows investing as a **Lump Sum** beats spreading it over 12 months roughly two-thirds of the time simply because markets rise more years than they fall. However, if investing all at once would make you panic-sell during a drop, a strict 3-6 month automated DCA schedule is a sensible behavioral compromise.",
      whatToLookFor: "See how fixed $500 monthly buys purchase 10 shares at $50, 12.5 shares at $40, and 8.3 shares at $60—pulling average cost below the simple average price.",
      bestRule: "Automate **paycheck DCA** on payday so timing decisions disappear; for a sudden lump sum, pick either immediate deployment or a fixed calendar schedule and stick to it.",
      coreMath: "Average Share Cost (Harmonic Mean) = Total Dollars Invested / Total Shares Purchased\nNote: Harmonic Mean <= Arithmetic Mean of Share Prices (strictly lower whenever prices vary)",
      pitfall: "Calling it 'DCA' while actually hoarding cash on the sidelines waiting for a 'crash'—cash sitting out of the market misses dividends and unexpected rallies.",
      prompts: {
        plain: "Compare investing a $30,000 windfall today as a Lump Sum vs. Dollar-Cost Averaging $5,000/month over 6 months across three scenarios: (1) steadily rising market, (2) immediate -20% drop then recovery, and (3) flat volatile market. Educational illustration only.",
        sheets: "=SUM(DollarsInvested) / SUM(SharesBought)  // True DCA Average Cost per Share\n=AVERAGE(SharePrices)  // Simple average price (higher than DCA cost)",
        python: "shares = [contrib / p for p in prices]\navg_cost = (contrib * len(prices)) / sum(shares)\nsimple_avg = sum(prices) / len(prices)",
        sql: "SELECT ROUND(SUM(dollars_invested) / NULLIF(SUM(dollars_invested / NULLIF(unit_price, 0)), 0), 4) AS dca_avg_cost,\n  ROUND(AVG(unit_price), 4) AS simple_avg_price FROM dca_buys;",
        audit: "Check if cash waiting to be DCA'd is at least earning money-market yield during the deployment window, and ensure the deployment schedule has fixed calendar dates rather than 'when the news looks better'."
      }
    },
    {
      id: "index-funds-expense-ratios", num: "18", chapter: "ch-04", level: "Beginner", chartId: "term_15_index_er",
      title: "Index Funds, ETFs & Expense Ratios",
      tldr: "Broad market index funds own hundreds or thousands of companies in one click for tiny annual fees (often 0.03%-0.10%).",
      inDepth: "Instead of betting your savings on picking individual winning stocks (or paying an active manager 1%+ per year to try), a **broad index fund or ETF** passively tracks an entire market benchmark (such as total US equities, total international equities, or total investment-grade bonds) at rock-bottom cost.\n\nThe **Expense Ratio (ER)** is the annual percentage deducted automatically from fund returns. Over 15-20 year spans, SPIVA scorecards consistently show the large majority of high-fee actively managed funds trail their low-cost index benchmarks after fees.",
      whatToLookFor: "Compare a 0.03% broad index ER against 0.75%-1.25% active fund fees and see how single-stock concentration risk collapses inside a broad index.",
      bestRule: "Check three numbers on any fund fact sheet: **Expense Ratio**, **Benchmark / Holdings Count**, and **Turnover Ratio** (lower turnover = lower hidden tax drag).",
      coreMath: "Annual Fund Cost = Account Balance * Expense Ratio\nWeighted Portfolio ER = Sum(Holding_Weight_i * ER_i)",
      pitfall: "Owning 7 different 'tech/growth/S&P' ETFs thinking you're diversified when all 7 hold the exact same top-10 mega-cap stocks.",
      prompts: {
        plain: "Analyze my list of funds/ETFs below: calculate my Weighted-Average Expense Ratio, annual dollar cost, and flag overlapping holdings or high-fee funds (>0.25% ER) compared to broad low-cost index structures. Educational analysis only, not investment advice.",
        sheets: "=SUMPRODUCT(B2:B10, C2:C10) / SUM(B2:B10)  // Weighted Expense Ratio\n=SUM(B2:B10) * WeightedER  // Annual Dollar Fee",
        python: "weighted_er = (df['balance'] * df['er']).sum() / df['balance'].sum()\nannual_fee = df['balance'].sum() * weighted_er",
        sql: "SELECT ROUND(SUM(balance * er) / NULLIF(SUM(balance), 0) * 100, 4) AS weighted_er_pct,\n  ROUND(SUM(balance * er), 2) AS annual_fee_dollars FROM fund_holdings;",
        audit: "Inspect fund fact sheets for hidden costs beyond headline ER: front/back-end sales loads, wide ETF bid-ask spreads on thinly traded niche funds, and high portfolio turnover triggering taxable capital-gains distributions."
      }
    },
    {
      id: "total-return-vs-dividend", num: "19", chapter: "ch-04", level: "Beginner", chartId: "term_16_total_return",
      title: "Total Return vs. Dividend Yield Illusion",
      tldr: "A dividend is not free bonus money—the stock price drops by the dividend amount on payout day. Always judge Total Return.",
      inDepth: "Many beginners gravitate toward high-dividend stocks thinking a 5% dividend works like 5% bank interest. In reality, when a $100 company pays a $5 cash dividend, $5 leaves the company's balance sheet and the stock opens around **$95** on the ex-dividend date—your total wealth is still $100 ($95 stock + $5 cash), except in a taxable account you now owe taxes on that $5!\n\nWhat actually grows wealth is **Total Return** (`Price Appreciation + Reinvested Dividends`). Whether a company returns cash via dividends, share buybacks, or reinvests at high ROIC, always compare total after-tax return—never dividend yield in isolation.",
      whatToLookFor: "See the stock price step down by the exact cash payout on ex-dividend day, proving Total Return (price + cash) is what actually changes wealth.",
      bestRule: "Judge every investment by **After-Tax Total Return**—and check whether a high dividend is actually covered by **Free Cash Flow**.",
      coreMath: "Total Return % = (Ending Price - Starting Price + Dividends Received) / Starting Price\nEx-Dividend Price ≈ Pre-Ex Price - Dividend Per Share",
      pitfall: "Chasing 8-12% 'yield traps' where the share price falls 15% per year while paying out 10% taxable distributions—losing money in real total return.",
      prompts: {
        plain: "Compare two investments over 5 years: Asset A (2% dividend, 6% price growth) vs. Asset B (7% dividend, -1% price growth) in both a Tax-Advantaged account and a Taxable account (15% qualified dividend tax). Show true After-Tax Total Return for both.",
        sheets: "=(EndPrice - StartPrice + TotalDivs) / StartPrice  // Pre-Tax Total Return\n=((1+PriceG)*(1 + DivY*(1-TaxRate)))^Years - 1  // Compounded After-Tax Return",
        python: "after_tax_annual = (1 + price_g) * (1 + div_yield * (1 - div_tax)) - 1\nend_val = principal * ((1 + after_tax_annual) ** years)",
        sql: "SELECT ticker, ROUND((end_px - start_px + divs) / NULLIF(start_px, 0) * 100, 2) AS total_return_pct,\n  ROUND(divs / NULLIF(start_px, 0) * 100, 2) AS yield_component_pct FROM asset_perf;",
        audit: "Check if a high-yield fund's distributions include Return of Capital (ROC) that steadily erodes Net Asset Value, and verify whether dividends are 'qualified' or taxed at higher ordinary income rates."
      }
    },
    {
      id: "bull-bear-markets", num: "20", chapter: "ch-04", level: "Beginner", chartId: "term_bull_bear",
      title: "Bull Markets, Bear Markets & Corrections",
      tldr: "A -10% drop is a routine Correction, -20% from peak is a Bear Market, and +20% from trough is a Bull Market—historically, bears are sharp and loud while bulls are longer and quieter.",
      inDepth: "Financial news uses three standard yardsticks to label market regimes:\n\n- **Correction (`-10%` to `-19.9%` from recent peak):** Routine market weather—broad US equities historically experience a 10% pullback roughly once every 1 to 2 years.\n- **Bear Market (`-20%` or more from peak):** Painful, scary declines often paired with recessions or rate shocks. Historically, post-WWII US bear markets have averaged roughly ~1 year in length and ~30-35% peak-to-trough depth, though severe ones (2000-2002, 2008-2009) ran deeper and longer.\n- **Bull Market (`+20%` or more from closing trough):** Extended expansions that historically lasted several years on average and produced the bulk of long-term compounding (some analysts also wait for a new all-time high before calling a full new bull cycle). Crucially, bear markets are only confirmed *after* much of the drop already happened—and some of the market's strongest rebound days occur right in the middle of bear-market fear.",
      whatToLookFor: "Compare the brief steep red Bear Market dip against the much longer emerald Bull Market climbs before and after it.",
      bestRule: "Treat **-10% corrections** and occasional **-20%+ bear markets** as the normal admission ticket for long-term equity returns—size your cash buffer and allocation *before* a bear starts so you never have to sell in one.",
      coreMath: "Drawdown from Peak = (Current_Index - 52Wk_or_AllTime_Peak) / Peak\nCorrection <= -10%   |   Bear Market <= -20%   |   Bull Market >= +20% from Trough",
      pitfall: "Selling everything after headlines officially declare a 'Bear Market' at -20%—locking in losses right when valuations have already compressed.",
      prompts: {
        plain: "Given a historical index price series (or my portfolio values), label every -10% Correction, -20% Bear Market, and +20% Bull Market regime, calculate the duration and peak-to-trough depth of each bear market, and show how many months recovery took. Educational historical analysis only.",
        sheets: "=(Price - MAX($B$2:B2)) / MAX($B$2:B2)  // Running Drawdown from Peak\n=IF(Drawdown <= -0.20, \"BEAR\", IF(Drawdown <= -0.10, \"CORRECTION\", \"NORMAL/BULL\"))",
        python: "dd = (px - px.cummax()) / px.cummax()\nregime = np.where(dd <= -0.20, 'Bear', np.where(dd <= -0.10, 'Correction', 'Bull/Normal'))",
        sql: "WITH pk AS (SELECT dt, px, MAX(px) OVER (ORDER BY dt) AS peak FROM idx)\nSELECT dt, ROUND((px - peak)/NULLIF(peak, 0)*100, 1) AS dd_pct,\n  CASE WHEN (px-peak)/NULLIF(peak, 0) <= -0.20 THEN 'BEAR' WHEN (px-peak)/NULLIF(peak, 0) <= -0.10 THEN 'CORRECTION' ELSE 'BULL' END AS regime FROM pk;",
        audit: "Check whether my current asset mix and emergency cash runway can survive a 2-to-3 year bear market without forcing me to liquidate equities to pay rent or bills."
      }
    },
    {
      id: "market-cycles-recessions", num: "21", chapter: "ch-04", level: "Beginner", chartId: "term_market_cycles",
      title: "Market Cycles, Booms & Recessions",
      tldr: "Stock markets look 6-12 months ahead—they often fall *before* a recession is announced and start recovering while economic headlines still look terrible.",
      inDepth: "Economies move through repeating **macro cycles**: **Expansion** (rising jobs, credit, and profits), **Peak** (tight labor, inflation pressure, central banks raising interest rates), **Contraction / Recession** (slowing demand, layoffs, falling earnings), and **Trough / Recovery** (rate cuts, inventory rebuild, early profit rebound).\n\nThe beginner trap is assuming the stock market waits for good economic news. Markets are **forward-looking discounting machines**: equity prices typically peak months *before* GDP officially turns negative, and frequently bottom months *before* unemployment stops rising. Waiting for the TV news to announce 'the recession is officially over' can miss a large share of the early recovery.",
      whatToLookFor: "Notice the dashed sky-blue Stock Market wave turning down AND bottoming cleanly *ahead* of the solid gold Economic Activity wave.",
      bestRule: "Never time broad index contributions off lagging recession headlines—by the time a recession is officially declared, markets have already priced much of it in.",
      coreMath: "Lead-Lag Effect: Equity_Cycle(t) ≈ Economic_Cycle(t + 6 to 9 months)\nMarket valuations compress first (rising rates / fear), then earnings dip, then multiples re-expand before earnings recover.",
      pitfall: "Pausing automatic 401(k)/IRA paycheck contributions during a recession—stopping right when your fixed dollars would buy the most discounted shares.",
      prompts: {
        plain: "Explain the 4 stages of the economic and market cycle (Expansion, Peak, Contraction, Trough), clarify why equity prices typically lead lagging indicators like unemployment and GDP, and map a checklist of defensive personal-finance habits (cash runway, debt, skills) to prepare before any downturn. Educational overview only.",
        sheets: "// Track Price vs. 200-Day Moving Average (Descriptive Only, Not Timing Advice)\n=IF(CurrentIdx > AVERAGE(Last200Days), \"Above 200d Avg\", \"Below 200d Avg\")",
        python: "df['ma_200'] = df['price'].rolling(200).mean()\ndf['yoy_ret'] = df['price'].pct_change(252)",
        sql: "SELECT dt, px, ROUND(AVG(px) OVER (ORDER BY dt ROWS BETWEEN 199 PRECEDING AND CURRENT ROW), 2) AS ma200 FROM idx_daily;",
        audit: "Evaluate how resilient my *personal income* is during a recession: if my industry is cyclical (tech, sales, construction, hospitality), check whether my emergency fund covers 6-9+ months rather than just 3."
      }
    },

    // ================= CHAPTER 05: ASSET CLASSES & DIVERSIFICATION =================
    {
      id: "equities-bonds-correlation", num: "22", chapter: "ch-05", level: "Intermediate", chartId: "term_17_correlation",
      title: "Equities, Bonds & Asset Correlation",
      tldr: "True diversification requires assets that don't always crash together—correlation measures how tightly two assets move in lockstep.",
      inDepth: "Owning 50 different US large-cap tech stocks feels diversified until a sector downturn drops all 50 together. **Correlation (`ρ`, from `-1.0` to `+1.0`)** measures how similarly two assets move: `+1.0` moves identically, `0.0` moves independently, and `-1.0` moves oppositely.\n\nEquities drive long-term real growth (higher volatility); high-grade government bonds historically dampen stock crashes (lower volatility and often low/negative correlation during recessions, though inflation shocks like 2022 can drop both together); cash provides zero-duration stability.",
      whatToLookFor: "Notice how combining two imperfectly correlated paths produces a visibly smoother portfolio curve with smaller drawdowns than either volatile asset alone.",
      bestRule: "Diversify across **distinct economic drivers** (domestic equities, international equities, investment-grade bonds, cash)—not just ten variations of the same stock index.",
      coreMath: "Portfolio Variance (2-asset) = w1^2*σ1^2 + w2^2*σ2^2 + 2*w1*w2*ρ*σ1*σ2\nLower ρ reduces portfolio volatility σ_p without proportionally sacrificing expected return.",
      pitfall: "Assuming historical stock/bond negative correlation is a law of physics—during sudden inflation spikes, long-duration bonds and equities can sell off simultaneously.",
      prompts: {
        plain: "Explain the correlation matrix of my asset classes below, calculate overall portfolio volatility vs. individual asset volatilities, and identify any pairs with correlation > 0.85 that offer little real diversification benefit. Educational modeling only.",
        sheets: "=CORREL(AssetA_Returns, AssetB_Returns)  // Pairwise Correlation (-1 to +1)\n=SQRT(w1^2*s1^2 + w2^2*s2^2 + 2*w1*w2*CORREL(A,B)*s1*s2)  // 2-Asset Volatility",
        python: "corr_matrix = returns_df.corr()\nport_vol = np.sqrt(weights.T @ (returns_df.cov() * 252) @ weights)",
        sql: "SELECT CORR(a.ret, b.ret) AS pair_correlation\nFROM monthly_returns a JOIN monthly_returns b ON a.dt = b.dt\nWHERE a.asset='US_EQ' AND b.asset='AGG_BOND';",
        audit: "Test how my portfolio's correlations behave during crisis months (worst 10% of equity returns)—correlations between risky assets often spike toward +1.0 right when you need protection most."
      }
    },
    {
      id: "bond-duration-rate-risk", num: "23", chapter: "ch-05", level: "Intermediate", chartId: "term_18_duration",
      title: "Bond Duration, Yield & Interest-Rate Risk",
      tldr: "Bond prices move opposite to interest rates—and Duration tells you roughly how much a bond drops if rates jump 1%.",
      inDepth: "Many people are shocked to discover that 'safe' long-term government bond funds can fall 20-30% when interest rates rise quickly. Why? If you hold an older 2% bond and new bonds pay 5%, nobody will pay full face value for your 2% bond.\n\n**Modified Duration** (measured in years) is the exact ruler for this risk: `Approx Price Change % ≈ -Modified Duration * Yield Change %`. A 1-year T-bill drops ~1% if rates jump +1%; a fund with a ~15-year duration (roughly 20–25+ year maturities) drops about **15%**!",
      whatToLookFor: "See the steep downward slope of a 15-year duration bond compared to the nearly flat 2-year short bond as yields rise from 2% to 6%.",
      bestRule: "Match your bond fund's **duration** to your actual spending horizon (short duration for 1-3 year cash needs; intermediate duration for balanced long-term portfolios).",
      coreMath: "Approx Bond Price Change % ≈ -Modified_Duration * ΔYield + 0.5 * Convexity * (ΔYield)^2\nRule of Thumb: +1% rate spike => roughly -(Duration)% immediate price drop",
      pitfall: "Buying a 20-year Treasury ETF thinking 'Treasury = zero volatility'—credit risk is near zero, but interest-rate duration risk is substantial.",
      prompts: {
        plain: "Estimate the immediate price impact on my bond funds below if interest rates rise by +1.0% and +2.0% using each fund's Modified Duration, and compare how long higher reinvested yields take to break even. Educational illustration only.",
        sheets: "=-ModifiedDuration * YieldShock  // First-order price change %\n=MDURATION(Settlement, Maturity, Coupon, Yield, 2)  // Excel Modified Duration",
        python: "pct_change = -mod_duration * delta_y + 0.5 * convexity * (delta_y ** 2)\ndollar_impact = bond_value * pct_change",
        sql: "SELECT fund, value, mod_duration,\n  ROUND(value * (-mod_duration * 0.01), 2) AS impact_plus_100bps\nFROM bond_holdings;",
        audit: "Check the duration AND credit quality (investment-grade vs. high-yield junk) of my bond funds—high-yield 'junk' bonds often crash right alongside stocks during recessions."
      }
    },
    {
      id: "asset-allocation-glide", num: "24", chapter: "ch-05", level: "Intermediate", chartId: "term_19_allocation",
      title: "Asset Allocation & Glide Paths",
      tldr: "How you split money across stocks, bonds, and cash explains the vast majority of your portfolio's risk and return swings.",
      inDepth: "**Asset Allocation** (e.g., 80/20, 60/40, or 40/60 stocks-to-bonds/cash) sets both your long-term growth engine and your worst-case drawdown tolerance. High stock allocation maximizes long-term growth potential for 20+ year horizons; adding bonds and cash narrows the range of bad outcomes as a major spending date approaches.\n\nA **Glide Path** gradually shifts allocation more conservatively over time (for example, stepping down equity exposure 5-10 years before retirement) so a sudden bear market right before withdrawals doesn't derail your timeline.",
      whatToLookFor: "Follow the smooth band transition from growth-heavy equities early in a career to a balanced shock-absorbing mix near spending years.",
      bestRule: "Pick an allocation based on **two constraints**: your **time horizon** AND the **maximum percentage drop** you can watch without panic selling.",
      coreMath: "Expected Return E[R_p] = Sum(w_i * E[R_i])\nIllustrative Equity Crash Proxy: Max Bear Drawdown ≈ (-0.40 to -0.50) * Equity_Weight",
      pitfall: "Choosing 100% equities during a bull market when you actually need the money in 3 years for a house down payment.",
      prompts: {
        plain: "Compare three illustrative asset allocations (90/10, 70/30, 50/50 stocks/bonds) for my time horizon and balance: show illustrative long-term real growth ranges AND estimated dollar loss during a severe -40% to -50% equity bear market (e.g. -45% illustrative crash). Educational illustration only, not investment advice.",
        sheets: "=SUMPRODUCT(Weights, ExpectedReturns)  // Portfolio Expected Return\n=TotalVal * EquityWeight * EQUITY_CRASH  // Illustrative bear stress test (set EQUITY_CRASH = -0.45)",
        python: "EQUITY_CRASH = -0.45  # illustrative equity bear market (-0.40 to -0.50)\nstress_drop = total_val * (w_eq * EQUITY_CRASH + w_bond * -0.05)\nexp_ret = w_eq * r_eq + w_bond * r_bond",
        sql: "WITH params AS (SELECT -0.45 AS equity_crash)  -- illustrative (-0.40 to -0.50)\nSELECT m.profile, m.eq_wt, m.bond_wt,\n  ROUND(:bal * (m.eq_wt * p.equity_crash + m.bond_wt * -0.05), 0) AS bear_stress_dollars\nFROM allocation_models m CROSS JOIN params p;",
        audit: "Verify that short-term goals (<5 years) are completely carved out of my risky equity allocation before calculating overall portfolio weights."
      }
    },
    {
      id: "systematic-rebalancing", num: "25", chapter: "ch-05", level: "Intermediate", chartId: "term_20_rebalance",
      title: "Systematic Rebalancing & Drift Bands",
      tldr: "When stocks surge past your target weight, trimming back to target mechanically locks in gains and controls risk.",
      inDepth: "Left untouched, a 70/30 stock/bond portfolio can silently drift to 85/15 after a long bull run—exposing you to far more crash risk right near a market peak. **Systematic Rebalancing** restores your target weights on a preset rule: either **Calendar** (once a year) or **Drift Bands** (whenever any asset drifts +/- 5 percentage points from target).\n\nThe cleanest, zero-tax way to rebalance while still contributing is **Cash-Flow Rebalancing**: simply direct new monthly deposits and dividends into whichever asset class is currently underweight.",
      whatToLookFor: "Watch the stock line drift upward toward the dashed +5% band, trigger a clean rebalance step back to target, and keep risk bounded.",
      bestRule: "Rebalance with **new contributions first** (zero capital gains tax), and use **+/- 5% drift bands** or an annual check instead of tinkering every week.",
      coreMath: "Drift_i = Actual_Weight_i - Target_Weight_i\nTrade Dollars_i = (Target_Weight_i * Total_Portfolio) - Current_Value_i",
      pitfall: "Triggering unnecessary short-term capital gains taxes in a taxable brokerage when you could have rebalanced inside a tax-advantaged account or with new cash.",
      prompts: {
        plain: "Calculate my current portfolio drift against my target weights below, flag any holding exceeding a +/- 5% drift band, and tell me exactly how to allocate my next $2,000 contribution to reduce drift without selling taxable shares.",
        sheets: "=CurrentVal / SUM($CurrentVals) - TargetWt  // Drift %\n=(TargetWt * (SUM($CurrentVals) + NewCash)) - CurrentVal  // Exact Buy/Sell Amount",
        python: "new_tot = df['val'].sum() + new_cash\ndf['target_val'] = df['target_wt'] * new_tot\ndf['buy_only'] = (df['target_val'] - df['val']).clip(lower=0)\ndf['alloc_cash'] = df['buy_only'] / max(df['buy_only'].sum(), 1e-9) * new_cash",
        sql: "SELECT asset, val, target_wt,\n  ROUND(val / SUM(val) OVER () - target_wt, 4) AS drift,\n  ROUND(target_wt * (SUM(val) OVER () + :new_cash) - val, 2) AS delta_dollars\nFROM portfolio;",
        audit: "Before executing rebalance sells, check if any sale occurs inside a taxable account (estimate realized capital gains) and verify no wash-sale trigger across linked accounts."
      }
    },

    // ================= CHAPTER 06: BROKERAGES, ORDERS & CRYPTO BASICS =================
    {
      id: "brokerages-buying-selling", num: "26", chapter: "ch-trade", level: "Beginner", chartId: "term_brokerages",
      title: "Brokerages: Where & How to Buy and Sell Stocks",
      tldr: "A regulated online brokerage is the gateway to stock exchanges—evaluate platforms on regulation (FINRA/SIPC in the US), $0 stock/ETF commissions, low-cost fund access, and fractional shares.",
      inDepth: "You don't buy stocks or ETFs directly from a company—you open an account at a **regulated retail brokerage** (such as major established US brokerages registered with FINRA/SEC and covered by **SIPC**, or your country's regulated equivalent). Crucially, **SIPC protects against broker insolvency/missing assets up to statutory limits—it does NOT insure against normal stock market losses**.\n\nThe practical 4-step workflow for buying or selling:\n\n- **1. Choose Account Type First:** Decide whether this money belongs in a tax-advantaged **IRA / Roth IRA** or a standard **Taxable Brokerage** account.\n- **2. Fund & Wait for Cash Availability:** Link a bank via ACH transfer; remember newly deposited cash may take 1-3 business days to settle fully (good-faith violations happen if you buy and sell before cash settles in a cash account).\n- **3. Search Exact Ticker Symbol:** Verify the exact ticker (e.g., an index ETF vs. an individual stock) and check its Expense Ratio and daily trading volume.\n- **4. Place Order & Track Settlement:** Choose **Buy** or **Sell**, pick share count (or dollar amount via fractional shares), choose your **Order Type** (see next card), submit during regular exchange hours, and note **T+1 settlement** (in US equities, trade cash/shares settle 1 business day after execution).",
      whatToLookFor: "Follow the 4-stage execution pipeline from Account Type & Bank Funding through Ticker/Order Entry to T+1 Settlement.",
      bestRule: "Verify any brokerage is **regulated in your jurisdiction** (e.g., FINRA BrokerCheck in the US), confirm **$0 online stock/ETF commissions**, disable **margin borrowing** unless you fully understand liquidation risk, and turn on **app-based 2FA**.",
      coreMath: "Total Trade Cost = (Fill_Price * Shares) + Commission ($0 at most US brokers) + Hidden_Spread_Cost\nUS Settlement Clock: Trade Date (T) -> Cash & Shares Settle on T+1 Business Day",
      pitfall: "Accidentally turning on **margin** or options trading in a gamified brokerage app—letting you borrow money against volatile stocks and risk forced margin-call liquidation.",
      prompts: {
        plain: "Build a neutral, brand-agnostic comparison checklist for evaluating 3 regulated online brokerages in my country: regulatory oversight (e.g., FINRA/SIPC), stock/ETF commissions, fractional-share support, cash sweep yield, expense ratios on core index funds, customer support, and 2FA security. Educational comparison only.",
        sheets: "=Shares * FillPrice + Commission  // Total Cost Basis of Purchase\n=(SellPrice - BuyPrice) * Shares - TotalFees  // Realized P&L Before Tax",
        python: "cost_basis = shares * buy_px + buy_fee\nnet_proceeds = shares * sell_px - sell_fee\nrealized_pnl = net_proceeds - cost_basis",
        sql: "SELECT ticker, SUM(shares) AS qty, ROUND(SUM(shares * buy_px + fee) / NULLIF(SUM(shares), 0), 4) AS avg_cost_basis\nFROM trade_fills WHERE side='BUY' GROUP BY ticker;",
        audit: "Check my brokerage account settings for safety: confirm margin borrowing is OFF (cash account), verify cash sweep account APY (some brokers default idle cash to 0.01%), check for account transfer (ACATS) or inactivity fees, and verify hardware/app 2FA is active."
      }
    },
    {
      id: "order-types-bid-ask", num: "27", chapter: "ch-trade", level: "Beginner", chartId: "term_order_types",
      title: "Order Types: Market, Limit, Stop & Bid-Ask Spread",
      tldr: "Market Orders guarantee speed, not price; Limit Orders cap the exact price you pay or accept—always inspect the Bid-Ask spread before clicking Buy or Sell.",
      inDepth: "Every stock or ETF has **two live prices**, not one: the **Bid** (highest price buyers will pay right now—what you get if you sell immediately) and the **Ask** (lowest price sellers demand right now—what you pay if you buy immediately). The gap between them is the **Bid-Ask Spread**, which is an invisible transaction cost.\n\nKnow the four core order types before trading:\n\n- **Market Order:** Executes immediately at whatever price is available. Fine for ultra-liquid broad ETFs during midday regular hours; risky at the 9:30 AM open, after-hours, or on thinly traded stocks/crypto.\n- **Limit Order:** Sets your exact ceiling (**Buy Limit**) or floor (**Sell Limit**). Guarantees your price (or better), though the order may stay unfilled if the market moves away.\n- **Stop Order (Stop-Loss):** Sits dormant until price crosses your trigger, then converts into a **Market Order**—beware overnight earnings gaps where a $90 stop can fill at $72!\n- **Stop-Limit Order:** Converts into a **Limit Order** when triggered—protects price, but risks not filling at all during a fast crash.",
      whatToLookFor: "See the Bid stack (green buyers) and Ask stack (red sellers) separated by the golden Bid-Ask Spread—and where a Buy Limit sits safely below the Ask.",
      bestRule: "Use **Limit Orders** during regular market hours (avoid the volatile first/last 15 minutes of the trading day) and check that the **Bid-Ask Spread** is tight (typically `< 0.05%` on major liquid ETFs).",
      coreMath: "Bid-Ask Spread ($) = Ask - Bid   |   Spread % = (Ask - Bid) / Ask\nBuy-Order Slippage = (Actual_Fill_Price - Midpoint_Price) * Shares   (Sell: Midpoint - Fill)",
      pitfall: "Placing a Market Order on a Sunday night for Monday's 9:30 AM market open—if breaking news gaps the stock +12% at the open, your market order blindly pays the spike.",
      prompts: {
        plain: "Given a stock/ETF's current Bid, Ask, and my intended trade size below, calculate the Bid-Ask Spread % and dollar spread cost, explain the exact behavioral difference between Market, Limit, Stop, and Stop-Limit orders for this trade, and list slippage guardrails. Educational mechanics only, not trade advice.",
        sheets: "=(Ask - Bid) / Ask  // Bid-Ask Spread %\n=((Ask + Bid) / 2)  // Midpoint Fair Reference Price\n=(FillPrice - Midpoint) * Shares  // Buy-Order Slippage ($; flip sign for Sell)",
        python: "spread_pct = (ask - bid) / ask\nmid = (bid + ask) / 2\nslippage = (fill_px - mid) * shares  # buy-order slippage (flip sign for sell)",
        sql: "SELECT ticker, bid, ask, ROUND((ask - bid) / NULLIF(ask, 0) * 100, 4) AS spread_pct FROM live_quotes;",
        audit: "Review my planned order before submitting: am I trading during regular liquid exchange hours? Is my Limit price typed carefully (no fat-finger extra zero)? Have I checked Time-in-Force (Day vs. Good-Til-Canceled)?"
      }
    },
    {
      id: "crypto-mechanics-custody", num: "28", chapter: "ch-trade", level: "Intermediate", chartId: "term_crypto_custody",
      title: "Crypto Basics: Volatility, Custody & Fees (Overview)",
      tldr: "Cryptocurrencies run on public blockchains with 24/7 trading, extreme volatility (-70% to -85% historical drawdowns), and a core custody tradeoff: exchange convenience vs. self-custody responsibility.",
      inDepth: "Unlike stocks (which represent legal ownership claims on company earnings and cash flows), **cryptocurrencies** are digital bearer assets tracked on decentralized public ledgers (**blockchains**). Broadly, beginners encounter three distinct categories: major network assets (like **Bitcoin** or **Ethereum**), speculative smaller **altcoins** (extreme failure and illiquidity risk), and **stablecoins** (tokens designed to track $1—which still carry issuer-reserve or de-peg risks).\n\nUnderstand the three core mechanics before touching a single dollar:\n\n- **Custody Tradeoff:** Leaving crypto on a **centralized exchange** is convenient (password recovery exists), but exposes you to exchange insolvency or freezes (crypto is generally *not* FDIC/SIPC insured). **Self-custody** (a hardware wallet holding your private keys offline) removes exchange counterparty risk—but if you lose your 12/24-word recovery phrase, **nobody can ever reset it**.\n- **Layered Costs:** Watch *both* exchange trading spreads (beginner 'simple buy' screens often hide 1.5%-3% spreads vs. lower-fee order-book screens) AND blockchain **network gas fees** when moving coins on-chain.\n- **Extreme Drawdowns:** Historically, even the largest crypto assets have experienced **-70% to -85% peak-to-trough crashes**—position sizing must reflect true downside risk.",
      whatToLookFor: "Compare historical peak-to-trough drawdown severity across Investment-Grade Bonds (~-18%), Broad Equities (~-50%), Major Crypto (~-80%), and Small Altcoins (-95%+).",
      bestRule: "If you ever study or allocate to speculative digital assets, treat them as **high-risk venture exposure** (size small enough that a -80% drop never threatens your rent, debt payoff, or core retirement), and always compare **order-book limit fees** vs. instant-buy spreads.",
      coreMath: "All-In Crypto Buy Cost = Spot_Price * (1 + Exchange_Spread% + Fee%) + OnChain_Network_Fee\nAsymmetric Crash Math: A -80% drawdown requires a +400% gain just to break even.",
      pitfall: "Using a crypto exchange's 'Quick Buy' button with a hidden 2.5% spread + card fee—losing 5% round-trip before the asset moves a penny—or chasing '15% guaranteed yield' lending platforms that later freeze withdrawals.",
      prompts: {
        plain: "Compare total round-trip costs (exchange fee + hidden spread + on-chain withdrawal gas fee) across two crypto execution paths below, and build a neutral Custody Decision Matrix comparing Exchange Custody vs. Hardware Self-Custody vs. Regulated Spot ETFs (where available). Educational overview only, not investment advice.",
        sheets: "=(FillPx - SpotMid) / SpotMid + FeePct  // True All-In Execution Cost %\n=1 / (1 - 0.80) - 1  // +400% Gain Required After -80% Drawdown",
        python: "all_in_cost_pct = ((fill_px - spot_mid) / spot_mid) + fee_pct + (gas_usd / trade_usd)\nrecovery_80 = (1 / (1 - 0.80)) - 1  # 4.0 (+400%)",
        sql: "SELECT venue, trade_usd, fee_usd, spread_usd, gas_usd,\n  ROUND((fee_usd + spread_usd + gas_usd) / NULLIF(trade_usd, 0) * 100, 2) AS total_cost_pct FROM crypto_quotes;",
        audit: "Stress-test any crypto allocation: what happens to my overall net worth if crypto drops -80%? Is any asset sitting on an unregulated offshore exchange or yield-lending platform with counterparty freeze risk?"
      }
    },
    {
      id: "crypto-security-taxes", num: "29", chapter: "ch-trade", level: "Intermediate", chartId: "term_crypto_security",
      title: "Crypto Security, Scam Red Flags & Tax Events",
      tldr: "Blockchain transactions are irreversible: protect your seed phrase strictly offline, verify every contract/URL, and remember crypto-to-crypto swaps are usually taxable events.",
      inDepth: "Because blockchain transfers cannot be reversed by a bank fraud department, **operational security** and **tax record-keeping** are non-negotiable:\n\n- **Seed Phrase Hygiene:** Your 12- or 24-word recovery phrase *is* the master key to every fund in a self-custody wallet. Write it strictly on paper or stamped metal stored offline—**never** take a screenshot, save it in cloud notes/email, or type it into *any* website or support chat.\n- **Common Scam Red Flags:** Fake 'support' DMs asking to 'validate your wallet', phishing links signing blind token-approval drainer transactions, influencer 'guaranteed APY' or meme-coin pump-and-dumps (rug pulls), and 'send 1 coin, get 2 back' giveaways.\n- **Tax Events (US & Many Jurisdictions):** Selling crypto for cash, **swapping Coin A directly for Coin B**, buying goods/services with crypto, and receiving staking/mining/airdrop rewards are generally **taxable events** measured in local-currency fair market value on that exact timestamp—broker Form 1099-DA reporting is now in effect in the US (gross proceeds starting with 2025 transactions; cost basis from 2026); confirm exact rules with a qualified CPA.",
      whatToLookFor: "Review the 4 critical failure modes (Seed Leak, Phishing Approval, Exchange Insolvency, Unlogged Tax Swaps) ranked by irreversibility.",
      bestRule: "Send a **tiny $5-$10 test transaction** first whenever transferring to a new wallet address, never enter a seed phrase on any internet-connected device, and export CSV transaction logs **quarterly** while exchange history is still accessible.",
      coreMath: "Taxable Gain on Swap/Sale = (Fair_Market_Value_at_Disposal - Tx_Fees) - Cost_Basis\nNote: Swapping Coin A -> Coin B triggers realized gain/loss even if zero fiat cash is withdrawn.",
      pitfall: "Racking up $40,000 in realized short-term gains swapping altcoins in December, reinvesting 100% into another coin that crashes -80% in February—and still owing taxes on December's realized gains!",
      prompts: {
        plain: "Create a personal Crypto Security & Tax-Hygiene Audit Checklist covering: hardware 2FA (never SMS-only), offline seed-phrase backup, test-transfer protocol, token-approval revocation checks, and quarterly CSV cost-basis logging for a CPA. Educational checklist only, not tax or security-consulting advice.",
        sheets: "=(DisposalFMV_USD - GasFee_USD) - AcquisitionCostBasis_USD  // Realized Gain/Loss\n=SUMIFS(GainCol, TermCol, \"Short-Term\")  // Taxable Short-Term Crypto Total",
        python: "df['realized_pnl'] = (df['disposal_fmv'] - df['fee_usd']) - df['cost_basis']\nst_pnl = df.loc[df['hold_days'] <= 365, 'realized_pnl'].sum()",
        sql: "SELECT event_type, COUNT(*) AS tx_cnt, ROUND(SUM((fmv_usd - fee_usd) - basis_usd), 2) AS net_gain_usd\nFROM crypto_tax_log WHERE tax_year = :tax_year GROUP BY event_type;",
        audit: "Audit my crypto safety & tax readiness: (1) is SMS 2FA replaced with an authenticator app or hardware key? (2) have I ever typed my seed phrase into a computer/phone? (3) did I log every DeFi swap, bridge, and staking payout with exact USD value at the time?"
      }
    },
    {
      id: "options-margin-warnings", num: "30", chapter: "ch-trade", level: "Advanced", chartId: "term_options_margin",
      title: "Options, Theta Decay & Margin Call Warnings",
      tldr: "Options expire worthless rapidly from Theta time decay, and margin borrowing magnifies losses until your broker forcibly sells your shares at the bottom—understand the math before ever enabling them.",
      inDepth: "Modern brokerage apps make enabling **Options** and **Margin Borrowing** feel as casual as toggling dark mode—yet both can turn recoverable market dips into permanent account wipeouts. Understand the core mechanics strictly as **risk literacy**:\n\n- **Calls & Puts:** A **Call** gives the buyer the right (not obligation) to buy 100 shares at a strike price before an expiration date; a **Put** gives the right to sell. Unlike stocks (which you can hold through a multi-year recovery), options have a hard **expiration clock**.\n- **Theta (Time Decay):** Every day an option approaches expiration, its time value erodes—and decay accelerates sharply in the final 30-45 days. Even if you guess the stock's direction right, being slightly *late* or overpaying for implied volatility (**IV Crush** after earnings) still loses money.\n- **Short-Option Asymmetry & Margin Calls:** Buying a Call/Put caps your loss at 100% of the premium paid; **selling uncovered ('naked') calls carries theoretically unlimited loss**. Similarly, **Margin Borrowing** charges steep interest and magnifies drops: at 2x leverage, a -30% stock decline wipes out **-60% of your equity** and can trigger a **Margin Call**—where the broker legally liquidates your holdings without your permission at the worst possible price.",
      whatToLookFor: "Watch the steep cliff of the golden Theta Time Decay curve accelerating toward $0 in the final 30 days before expiration.",
      bestRule: "Keep **Margin disabled (Cash Account)** and **Options turned off** for core long-term investing—never risk money in expiring derivatives or borrowed leverage that you aren't fully prepared to lose 100% of.",
      coreMath: "Option Break-Even (Long Call) = Strike_Price + Premium_Paid   |   1 Contract = 100 Shares\nLeveraged Equity Return = Leverage * Asset_Return - (Leverage - 1) * Margin_APR\nMargin Maintenance Alert: Forced liquidation triggers if Equity / Market_Value falls below broker maintenance % (often 25%-35%).",
      pitfall: "Buying cheap weekly 'lottery ticket' out-of-the-money calls right before an earnings report—the stock actually goes UP +4%, yet the option still plunges -60% overnight from **IV Crush** and Theta decay.",
      prompts: {
        plain: "Explain the exact downside math of an illustrative options contract or 2x margin loan below (break-even stock price, 100-share notional exposure, Theta decay curve over the final 30 days, and exact stock price that triggers a 30% maintenance Margin Call). Educational risk-literacy math only, NOT trading advice.",
        sheets: "=StrikePrice + PremiumPaid  // Long Call Expiration Break-Even\n=MarginLoan / (1 - MaintMarginPct)  // Portfolio Value Where Margin Call Triggers",
        python: "call_breakeven = strike + premium\nnotional_exposure = strike * 100 * contracts\nmargin_call_val = margin_loan / (1 - maint_req)",
        sql: "SELECT ticker, margin_loan, maint_req,\n  ROUND(margin_loan / NULLIF(1 - maint_req, 0), 2) AS margin_call_trigger_val FROM margin_stress;",
        audit: "Stress-test any leveraged or options position for worst-case tail risk: calculate exact dollar loss on a -25% overnight gap, check annual margin interest rate (often 8%-13%+), and verify total notional exposure across all contracts."
      }
    },

    // ================= CHAPTER 07: BEHAVIORAL FINANCE & RISK DISCIPLINE =================
    {
      id: "investment-policy-statement", num: "31", chapter: "ch-06", level: "Intermediate", chartId: "term_21_ips",
      title: "Investment Policy Statement (IPS)",
      tldr: "A 1-page written contract with your calmer self defining goals, allocation, fee caps, and crash rules before emotions strike.",
      inDepth: "Institutional endowments are designed not to make portfolio changes based on breaking news—they follow a written **Investment Policy Statement (IPS)**. An individual IPS takes one page and answers five questions in advance: Why am I investing? What is my target allocation? What is my maximum allowed expense ratio? When do I rebalance? What exactly do I do during a -30% crash?\n\nWriting your rules on a calm Tuesday prevents making irreversible mistakes on a terrifying Friday.",
      whatToLookFor: "See the clean 5-pillar decision gate: Goal & Horizon → Target Allocation → Fee Ceiling → Drift Rebalance → Bear Market Protocol.",
      bestRule: "Review your IPS **once a year** (not when headlines scream) and only change it when your *life circumstances* change—not when market prices move.",
      coreMath: "IPS Decision Check: Life Change? (Yes -> Review IPS) | Market Headline Only? (No -> Follow Existing Rules)",
      pitfall: "Keeping your plan strictly 'in your head'—hindsight quietly rewrites your risk tolerance during both euphoria and panic.",
      prompts: {
        plain: "Help me draft a crisp 1-page personal Investment Policy Statement (IPS) template using my horizon, risk tolerance, target asset mix, max fee cap, and rebalancing rules below, including a specific 'Bear Market Cooling-Off Protocol' (e.g., 72-hour wait before any non-scheduled trade). Educational template only.",
        sheets: "// IPS Compliance Check Row\n=IF(AND(WeightedER<=0.0020, MAX(ABS(Drifts))<=0.05, CashMonths>=6), \"IN POLICY\", \"REVIEW\")",
        python: "ips_ok = (weighted_er <= 0.002) and (max(abs(drifts)) <= 0.05) and (runway_mo >= 6)",
        sql: "SELECT CASE WHEN weighted_er <= 0.002 AND max_abs_drift <= 0.05 THEN 'COMPLIANT' ELSE 'ACTION_NEEDED' END AS ips_status FROM port_summary;",
        audit: "Stress-test my draft IPS for vague loopholes like 'I will buy great opportunities' or 'I will reduce risk if markets look overvalued'—replace subjective triggers with objective numeric rules."
      }
    },
    {
      id: "volatility-max-drawdown", num: "32", chapter: "ch-06", level: "Intermediate", chartId: "term_22_drawdown",
      title: "Volatility, Max Drawdown & Recovery Math",
      tldr: "Losses hurt asymmetrically: a -50% crash requires a +100% gain just to get back to even.",
      inDepth: "**Volatility** (standard deviation of returns) measures how bumpy the ride is, while **Max Drawdown** measures the worst peak-to-trough drop you actually had to live through. Two portfolios with the exact same 8% average return can feel completely different if one drops -18% in a bad year and the other drops -55%.\n\nCompounding math is asymmetric: losing 20% takes +25% to recover; losing 50% takes **+100%**; losing 80% takes **+400%**. Controlling catastrophic drawdowns is just as important as seeking upside.",
      whatToLookFor: "Follow the underwater drawdown curve dipping below 0% and compare the steep nonlinear jump in the Gain-Needed-to-Recover curve.",
      bestRule: "Always translate any portfolio's historical Max Drawdown into **exact dollars** (`Balance * MaxDrawdown%`) to test whether you could actually sit through it.",
      coreMath: "Drawdown_t = (Value_t - Running_Peak_t) / Running_Peak_t\nGain Needed to Recover = (1 / (1 - Loss_Fraction)) - 1",
      pitfall: "Judging a strategy solely by its trailing 1-year return while ignoring a -60% historical drawdown that would have shaken you out at the bottom.",
      prompts: {
        plain: "Build an asymmetric loss-and-recovery table for drawdowns of -10%, -25%, -40%, -50%, and -75% on my portfolio balance, showing exact dollar loss, % gain required to break even, and years to recover at 7% annual return.",
        sheets: "=1 / (1 - LossPct) - 1  // Gain % Required to Break Even\n=LN(1 / (1 - LossPct)) / LN(1 + AnnualRet)  // Years to Recover",
        python: "import math\nfor dd in [0.10, 0.25, 0.40, 0.50, 0.75]:\n    rec = 1/(1-dd) - 1\n    yrs = math.log(1/(1-dd)) / math.log(1.07)",
        sql: "WITH peaks AS (SELECT dt, val, MAX(val) OVER (ORDER BY dt) AS pk FROM nav)\nSELECT MIN((val - pk) / NULLIF(pk, 0)) AS max_drawdown FROM peaks;",
        audit: "Compare my portfolio's worst historical drawdown against my cash needs over the next 3-5 years to confirm I will never be forced to liquidate at a trough."
      }
    },
    {
      id: "sequence-of-returns-risk", num: "33", chapter: "ch-06", level: "Intermediate", chartId: "term_23_sequence",
      title: "Sequence-of-Returns Risk",
      tldr: "When you are withdrawing money, the *order* of returns matters enormously—a crash in Year 1 of retirement hurts far more than a crash in Year 20.",
      inDepth: "Two portfolios experiencing the exact same returns in reverse order finish with the **exact same balance** (for a single lump sum with no contributions or withdrawals). With regular contributions (DCA), early losses actually help a saver by buying more shares cheaply while late losses hurt most. The moment you start taking withdrawals (retirement or business drawdowns), **order becomes critical** in the opposite direction.\n\nIf a -30% crash hits in Years 1-2 while you are selling shares to pay living bills, you liquidate far more shares at depressed prices—so fewer shares remain to ride the eventual recovery. Holding a 1-3 year cash/short-bond buffer or using flexible spending guardrails sharply reduces this risk.",
      whatToLookFor: "Both curves share the exact same 7% average annual return—yet the red Early-Crash path depletes years sooner than the green Late-Crash path under identical withdrawals.",
      bestRule: "Build a **1-3 year safe cash/short-bond buffer** or flexible withdrawal rule during the 'fragile decade' (5 years before through 5 years after starting withdrawals).",
      coreMath: "End_t = (Start_t - Withdrawal_t) * (1 + r_t)\nNote: Early negative r_t permanently shrinks the base compounded by later positive r_t.",
      pitfall: "Testing a retirement plan solely with a smooth constant 7% return every year—which completely hides sequence-of-returns failure modes.",
      prompts: {
        plain: "Simulate a $1,000,000 portfolio withdrawing $40,000/year (inflation-adjusted) under two sequences with the exact same average return: (A) -25% and -15% in Years 1-2 followed by strong gains, vs. (B) strong gains early and the crash in Years 18-19. Educational simulation only.",
        sheets: "=(PrevBal - AnnualDraw) * (1 + YearReturn)  // Run forward & reversed return columns side by side",
        python: "def sim_seq(bal, draw, rets):\n    path = [bal]\n    for r in rets: bal = max(0, (bal - draw) * (1 + r)); path.append(bal)\n    return path",
        sql: "-- Compare forward vs. reversed return order in recursive CTE withdrawal schedule\nSELECT seq_name, MIN(end_bal) AS min_bal, MAX(yr) AS years_survived FROM seq_sim GROUP BY seq_name;",
        audit: "Stress-test my withdrawal plan against a 1970s-style stagflation or 2000-2002 back-to-back bear market right at Year 1, and test how a 10% discretionary spending trim during down years improves survival."
      }
    },
    {
      id: "cognitive-biases", num: "34", chapter: "ch-06", level: "Intermediate", chartId: "term_24_biases",
      title: "Cognitive Biases (Loss Aversion & Recency)",
      tldr: "Your brain evolved for physical survival, not compound markets—knowing the main behavioral traps prevents expensive unforced errors.",
      inDepth: "Studies of investor returns vs. fund returns consistently find a **'behavior gap'**: investors earn less than the very funds they own because they pile in after multi-year rallies (**Recency Bias / FOMO**) and bail out near the bottom (**Loss Aversion**—losses hurt roughly twice as much as equal gains feel good).\n\nOther costly traps include **Anchoring** (refusing to sell a broken asset until it 'gets back to what I paid') and **Confirmation Bias** (reading only bullish threads on things you already own). Automation and checklists beat willpower.",
      whatToLookFor: "Compare the smooth Asset Return bar against the shorter Average Investor Return bar eroded by buying high and selling low.",
      bestRule: "Replace emotional decisions with **automation** (scheduled payday investing, automatic rebalancing) and **pre-commitments** (a written IPS + 72-hour cooling-off rule).",
      coreMath: "Behavior Gap = Investor Dollar-Weighted Return (IRR / XIRR) - Fund Time-Weighted Return (TWR)  (negative = timing drag)",
      pitfall: "Checking portfolio balances 5 times a day—higher check frequency mathematically increases the odds of seeing red and triggers impulsive trading.",
      prompts: {
        plain: "Act as a neutral behavioral finance coach. Review my proposed financial move below and explicitly check whether I'm falling for Loss Aversion, Recency Bias, Anchoring to my purchase price, or Confirmation Bias—and suggest one objective pre-commitment rule.",
        sheets: "=XIRR(CashFlows, Dates) - FundTWR  // Measure your personal Behavior Gap vs. the benchmark",
        python: "# Compare time-weighted return (TWR) vs money-weighted IRR to quantify timing drag\ntwr = np.prod([1 + r for r in period_rets]) - 1",
        sql: "SELECT yr, AVG(fund_twr) AS fund_ret, AVG(investor_irr) AS inv_ret,\n  ROUND((AVG(investor_irr) - AVG(fund_twr))*100, 2) AS behavior_gap_pct FROM study GROUP BY yr;",
        audit: "Write a 3-point 'Pre-Mortem' before I make this purchase or trade: assume it goes badly 18 months from now—what are the 3 most likely reasons my current thesis was wrong?"
      }
    },

    // ================= CHAPTER 07: TAX MECHANICS & ASSET LOCATION =================
    {
      id: "marginal-vs-effective-tax", num: "35", chapter: "ch-07", level: "Intermediate", chartId: "term_25_brackets",
      title: "Marginal vs. Effective Tax Rate",
      tldr: "Your marginal bracket only applies to your top slice of income—never to your entire paycheck.",
      inDepth: "In progressive income tax systems, income fills tiered buckets one by one. Moving into a higher tax bracket only taxes the **additional dollars above that bracket's floor** at the higher rate; every dollar below stays taxed at the lower rates.\n\nKnow which rate to use for which question: use your **Effective Tax Rate** (`Total Tax / Total Income`) to budget your overall cash flow, and use your **Marginal Tax Rate** to evaluate the exact tax impact of an extra dollar of bonus, side income, or pre-tax retirement deduction.",
      whatToLookFor: "See the stair-step marginal bracket bars rising left-to-right while the purple Effective Tax Rate bar (14.8%) stays well below the 22% top bracket.",
      bestRule: "Use **Effective Rate** for total budget planning, and **Marginal Rate** for decisions on your *next* dollar (side hustle, bonus, pre-tax deduction).",
      coreMath: "Total Tax = Sum_i [ max(0, min(TaxableIncome, Cap_i) - Floor_i) * Rate_i ]\nEffective Rate = Total Tax / Gross Income   |   Marginal Rate = Rate on next $1 earned",
      pitfall: "Turning down overtime or a raise out of fear that 'entering a higher bracket' will shrink take-home pay—or confusing taxable income (after standard/itemized deductions) with gross income.",
      prompts: {
        plain: "Using the progressive tax brackets for my filing status and current tax year (which I will verify against official tables), compute my Taxable Income, exact tax paid inside each bracket tier, Marginal Rate, and Effective Rate. Educational math only, not tax advice.",
        sheets: "=SUMPRODUCT(--(TaxInc > Floors), (TaxInc - Floors), MarginalRateDiffs)  // Progressive Bracket Sum\n=TotalTax / GrossIncome  // Effective Tax Rate",
        python: "def bracket_tax(taxable, brackets):\n    # brackets = [(0,0.10),(12000,0.12),(48000,0.22)] — illustrative tiers; substitute current-year IRS tables\n    return sum(max(0, min(taxable, brackets[i+1][0] if i+1<len(brackets) else taxable) - fl)*r for i,(fl,r) in enumerate(brackets))",
        sql: "SELECT bracket_rate, GREATEST(0, LEAST(:taxable, upper_lim) - lower_lim) AS dollars_in_tier,\n  ROUND(GREATEST(0, LEAST(:taxable, upper_lim) - lower_lim) * bracket_rate, 2) AS tier_tax\nFROM current_tax_brackets;",
        audit: "Verify I am using current-year official brackets for my jurisdiction, include payroll/FICA and state/local taxes separately, and check if any credits phase out near my income level."
      }
    },
    {
      id: "deductions-credits-w4-1099", num: "36", chapter: "ch-07", level: "Beginner", chartId: "term_deductions_credits",
      title: "Deductions vs. Credits, W-4 & 1099 Taxes (US Example)",
      tldr: "A tax credit cuts your tax bill dollar-for-dollar, whereas a deduction only saves your marginal bracket %—and a giant April tax refund isn't free money, just over-withheld paychecks.",
      inDepth: "Four everyday tax mechanics explain most paycheck and April filing surprises (US structural overview — verify current-year rules and limits with a CPA or official IRS guidance):\n\n- **Tax Deduction vs. Tax Credit:** A **$1,000 deduction** shrinks your *taxable income* (saving **$220** if you are in the 22% marginal bracket). A **$1,000 tax credit** shrinks your *actual tax owed* by a full **$1,000**—making credits far more valuable.\n- **Standard vs. Itemized Deductions:** You take whichever is larger—never both. Most households take the **Standard Deduction**, meaning mortgage interest, property taxes, or charity only cut your federal tax bill by the amount your *total* itemized deductions exceed the standard baseline.\n- **W-4 Withholding & Refund Illusion:** Getting a $3,500 tax refund simply means too much tax was withheld from your paychecks all year—you gave the government an interest-free loan instead of paying down debt or earning HYSA yield.\n- **W-2 vs. 1099 (Self-Employment Tax):** W-2 employers pay half of Social Security/Medicare (FICA) payroll taxes. On **1099 side-hustle or freelance net profit**, you pay *both* halves (Self-Employment Tax: 15.3% on 92.35% of net profit up to statutory Social Security wage caps, with half deductible) *on top of* income tax—reserve ~25%-35% of net profit immediately.",
      whatToLookFor: "Compare the dollar tax savings of a $1,000 Deduction across 12%, 22%, and 32% brackets ($120-$320) against the full $1,000 dollar-for-dollar savings of a Tax Credit.",
      bestRule: "Re-check your **W-4 withholding** after any raise, marriage, child, or second job (aiming close to $0 owed / $0 refund), and never buy a bigger house or spend $1,000 just 'for the tax write-off'—spending $1.00 to save $0.22 still loses $0.78!",
      coreMath: "Deduction Tax Savings = Deduction_Amount * Marginal_Tax_Rate\nCredit Tax Savings = Credit_Amount (100% dollar-for-dollar up to liability / refundability rules)\nNet Refund / Balance Due = Total_Withheld_and_Estimated_Paid - Actual_Total_Tax_Owed",
      pitfall: "Doing $12,000 of 1099 gig or freelance work alongside a W-2 job, spending every dollar of it, and getting ambushed in April by both marginal income tax AND self-employment payroll tax.",
      prompts: {
        plain: "Compare the exact dollar tax savings of a Deduction vs. a Tax Credit at my marginal tax rate below, check whether my estimated itemized expenses beat the current-year Standard Deduction for my filing status, and estimate how much to set aside for Self-Employment + income tax on my side-hustle net profit. Educational math only, NOT tax advice.",
        sheets: "=DeductionAmt * MarginalRate  // Tax Saved by a Deduction\n=MAX(StandardDeduction, SUM(ItemizedRange))  // Optimal Deduction Choice\n=Net1099Profit * 0.9235 * 0.153  // Approx US Self-Employment FICA Estimate",
        python: "deduction_savings = deduction * marginal_rate\nchosen_ded = max(std_deduction, sum(itemized))\nse_tax_est = net_1099 * 0.9235 * 0.153  # verify statutory Social Security wage base",
        sql: "SELECT scenario, deduction, marginal_rate, ROUND(deduction * marginal_rate, 2) AS ded_tax_saved,\n  credit_amt AS credit_tax_saved FROM tax_compare;",
        audit: "Review my tax assumptions for classic errors: (1) am I assuming mortgage interest is 'fully deductible' even though I take the Standard Deduction? (2) did I update W-4 withholding for a second job or spouse's income? (3) did I reserve separate cash for 1099 self-employment tax?"
      }
    },
    {
      id: "tax-forms-filing-hygiene", num: "37", chapter: "ch-07", level: "Beginner", chartId: "term_tax_forms",
      title: "Tax Forms Cheat Sheet & Filing Hygiene (US Example)",
      tldr: "Know which forms arrive from employers, banks, brokerages, and lenders—and don't rush to file in January before mid-February brokerage 1099-B statements land.",
      inDepth: "Half of tax-season anxiety is simply not knowing what the envelopes and PDFs mean. Map every core US tax form to its financial source before filing (always verify exact rules and dates with official IRS guidance or a CPA):\n\n- **Work & Gig Income (`W-2` & `1099-NEC`):** Employers issue a **W-2** showing wages and taxes already withheld; freelance/contract clients paying over statutory thresholds send **1099-NEC** (the 1099-NEC/MISC filing threshold rose from $600 to $2,000 for payments made after 2025; income remains reportable regardless).\n- **Bank Interest & Dividends (`1099-INT` & `1099-DIV`):** HYSAs, CDs, and Treasury interest show up on **1099-INT**; brokerage/ETF dividends show up on **1099-DIV** (separating lower-taxed Qualified Dividends from Ordinary Dividends).\n- **Stock, ETF & Crypto Sales (`1099-B` & `1099-DA`):** Brokerage consolidated **1099-B** forms report realized sales, cost basis, and wash sales—often arriving **mid-to-late February** (and occasionally corrected in March). Digital-asset brokers now report covered disposals on **Form 1099-DA** (gross proceeds starting with 2025 transactions; cost basis from 2026).\n- **Loans & Retirement (`1098`, `1098-E`, `1099-R`, `5498`):** Mortgage interest/taxes (**1098**), student loan interest (**1098-E**), retirement withdrawals/rollovers (**1099-R**), and IRA/HSA contribution confirmations (**5498 / 5498-SA**, informational—usually arrive in May).",
      whatToLookFor: "Use the 4-bucket visual map to match every account you own (Employer, Bank, Brokerage/Crypto, Mortgage/IRA) to its expected tax document before filing.",
      bestRule: "Build a **1-page Tax Document Checklist** listing every employer, bank, brokerage, and loan from the prior year, wait until *every* expected 1099 arrives (especially mid-February consolidated brokerage forms), and save filed returns + PDFs in an encrypted folder for at least 7 years.",
      coreMath: "Pre-Filing Completeness Check = (Forms_Received == All_Active_Prior_Year_Accounts)\nNote: Filing an extension grants more time to FILE—not more time to PAY any balance owed.",
      pitfall: "Filing on January 28 the moment your W-2 drops, then getting a $400 HYSA `1099-INT` and a consolidated brokerage `1099-B` three weeks later—forcing a messy amended return (`1040-X`).",
      prompts: {
        plain: "Turn my list of jobs, bank accounts, brokerages, crypto exchanges, loans, and retirement accounts from last year into a personalized Tax Document Checklist mapping each account to the expected US form (W-2, 1099-INT/DIV/B/NEC/R, 1098/1098-E, 5498) and typical arrival window so I don't file early by mistake. Educational organization checklist only, NOT tax advice.",
        sheets: "// Tax Season Readiness Tracker:\n// Institution | AcctType | ExpectedForm | TypicalMonth | Received(Y/N) | =COUNTIF(E2:E20,\"N\")  // Missing Forms Left",
        python: "missing_forms = [f for f in expected_forms if not f['received']]\nready_to_file = (len(missing_forms) == 0)",
        sql: "SELECT institution, expected_form, received_flag FROM tax_doc_checklist WHERE tax_year = :yr AND received_flag = 'N';",
        audit: "Audit my prior-year account list for commonly forgotten tax documents: closed online HYSAs that earned >$10 interest, old employer 401(k) rollovers (1099-R), HSA distributions (1099-SA), side-hustle platforms, and corrected brokerage 1099-Bs."
      }
    },
    {
      id: "capital-gains-short-long", num: "38", chapter: "ch-07", level: "Intermediate", chartId: "term_26_capgains",
      title: "Short-Term vs. Long-Term Capital Gains",
      tldr: "Holding an appreciated taxable investment past the long-term threshold (1 year in the US) can slash your tax rate on profits dramatically.",
      inDepth: "You only owe capital gains tax in a **taxable brokerage account** when you **realize** (sell) a gain—unrealized paper gains compound tax-deferred until sold.\n\nIn the US (check rules in your country), selling a winner held **1 year or less** triggers **Short-Term Capital Gains** taxed at higher ordinary income rates. Holding **more than 1 year** qualifies for lower **Long-Term Capital Gains** tiers. Simply waiting a few extra weeks past the 1-year mark on a winning lot can save 10-20 percentage points in tax.",
      whatToLookFor: "Compare the tall Short-Term ordinary tax bite at Day 364 against the much smaller Long-Term capital gains bar at Day 366.",
      bestRule: "Check **specific tax-lot purchase dates** before selling in a taxable account—never sell a 355-day winner by accident when waiting 11 days drops the tax rate.",
      coreMath: "Realized Gain = Sale Proceeds - Cost Basis\nAfter-Tax Proceeds = Sale Proceeds - max(0, Realized Gain) * Applicable_CapGains_Rate",
      pitfall: "Forgetting that switching from one fund to another inside a taxable brokerage is a **taxable sale**, or forgetting reinvested dividends create separate mini tax lots with their own 1-year clocks.",
      prompts: {
        plain: "Review my taxable brokerage lots below (purchase date, shares, cost basis, current price). Separate Short-Term (<=1 yr) vs. Long-Term (>1 yr) lots and show the exact tax difference between selling FIFO vs. Specific-ID highest-cost lots. Educational math only, not tax advice.",
        sheets: "=IF(TODAY() - BuyDate > 365, \"Long-Term\", \"Short-Term\")  // US Holding Period Check\n=(CurrentPx - BasisPx) * Shares * IF(Term=\"Long-Term\", LT_Rate, ST_Rate)",
        python: "df['days'] = (pd.Timestamp.today() - df['buy_date']).dt.days\ndf['gain'] = (df['cur_px'] - df['basis_px']) * df['shares']\ndf['est_tax'] = df['gain'].clip(lower=0) * np.where(df['days']>365, lt_rate, st_rate)",
        sql: "SELECT lot_id, shares, ROUND((:cur_px - basis_px)*shares, 2) AS unrealized_gain,\n  CASE WHEN CURRENT_DATE - buy_date > 365 THEN 'LONG_TERM' ELSE 'SHORT_TERM' END AS term\nFROM tax_lots ORDER BY term, unrealized_gain ASC;",
        audit: "Before selling taxable lots, confirm my broker's cost-basis method (Specific ID vs. FIFO), check for reinvested dividend lots under 1 year old, and verify local capital-gains rules with a CPA."
      }
    },
    {
      id: "tax-loss-harvesting", num: "39", chapter: "ch-07", level: "Intermediate", chartId: "term_27_tlh",
      title: "Tax-Loss Harvesting & Wash-Sale Rules",
      tldr: "Selling a temporary loser in a taxable account to offset taxable gains while staying invested in a similar (not identical) fund.",
      inDepth: "During market dips, **Tax-Loss Harvesting (US Example)** lets you sell a losing position in a taxable account, realize the capital loss to offset realized gains (and up to the statutory annual ordinary-income cap, carrying unused losses forward), and immediately reinvest the proceeds into a similar but **not 'substantially identical'** fund so you stay invested.\n\nThe critical trap is the **Wash-Sale Rule (US)**: buying a substantially identical security within **30 days before OR 30 days after** the sale (a 61-day window—across *all* your accounts, including IRAs and automatic dividend reinvestments!) disallows the tax loss. A loss disallowed by a repurchase inside an IRA is permanently lost, not deferred. Wash-sale treatment of crypto is unsettled; confirm with a CPA.",
      whatToLookFor: "Trace the 61-day Wash-Sale danger zone (-30 days through +30 days) around the harvest date and the smooth swap from Fund A to non-identical Fund B.",
      bestRule: "Remember Tax-Loss Harvesting is mostly **tax deferral** (your new cost basis is lower)—only harvest in taxable accounts, turn off auto-DRIP on the sold fund, and check the 30-day window across *every* household account.",
      coreMath: "Immediate Tax Savings ≈ Realized Loss * Marginal_Tax_Offset_Rate\nNote: New Cost Basis drops by the harvested loss, deferring tax until future sale.",
      pitfall: "Triggering an accidental wash sale via a $12 automatic dividend reinvestment (DRIP) or a spouse's IRA buying the same ticker within 30 days.",
      prompts: {
        plain: "Evaluate whether harvesting the unrealized losses in my taxable lots below makes sense: calculate immediate tax deferral, flag any purchases or DRIP reinvestments in the last 30 days across all accounts, and explain the cost-basis reset tradeoff. Educational illustration only, not tax advice.",
        sheets: "=IF(CurrentVal < CostBasis, CostBasis - CurrentVal, 0)  // Harvestable Loss\n=IF(ABS(LastBuyDate - SellDate) <= 30, \"WASH-SALE RISK\", \"CLEAR\")",
        python: "wash_risk = any(abs((buy_dt - sell_dt).days) <= 30 for buy_dt in all_account_buys)\nharvest_loss = max(0.0, basis - current_val)",
        sql: "SELECT lot_id, (basis - cur_val) AS loss, last_buy_date,\n  CASE WHEN ABS(CURRENT_DATE - last_buy_date) <= 30 THEN 'WASH_RISK' ELSE 'OK' END AS status\nFROM taxable_lots WHERE cur_val < basis;",
        audit: "Check ALL accounts (yours, spouse's, IRAs, 401k) for recent purchases or auto-DRIP on the same ticker within 30 days before/after, and verify with a tax professional whether your replacement ETF avoids 'substantially identical' status."
      }
    },
    {
      id: "tax-location", num: "40", chapter: "ch-07", level: "Intermediate", chartId: "term_28_location",
      title: "Asset Location (Taxable vs. Tax-Advantaged)",
      tldr: "Put tax-inefficient income generators in sheltered accounts and low-turnover broad index equities in taxable accounts.",
      inDepth: "Asset **Allocation** decides *what* you own; Asset **Location** decides *which account bucket* holds each piece across your **Taxable Brokerage**, **Tax-Deferred (e.g., Traditional 401k/IRA)**, and **Tax-Free (e.g., Roth IRA)** accounts.\n\nAssets throwing off high ordinary-income distributions (taxable corporate bonds, REITs, high-turnover funds) bleed more tax inside a taxable account, so they often fit better inside tax-advantaged buckets. Broad, low-turnover equity index ETFs generate mostly qualified dividends and deferred gains, making them relatively tax-friendly in taxable accounts (and eligible for foreign tax credits on international funds).",
      whatToLookFor: "Compare annual tax drag across asset types (0.25% Index ETF up to 2.10% REIT / high-turnover funds)—shelter the tallest red/gold bars inside tax-advantaged accounts first.",
      bestRule: "Treat all your accounts as **one unified portfolio** for asset allocation, then optimize tax location without making your setup so complex you stop rebalancing.",
      coreMath: "Tax Drag ≈ Yield * Ordinary_Tax_Rate + Turnover_Distributions * CapGains_Rate\nPlace highest Tax-Drag assets inside tax-sheltered buckets first.",
      pitfall: "Forgetting that $100k inside a Pre-Tax Traditional account is worth *less* after taxes than $100k inside a Roth account when computing true after-tax asset allocation.",
      prompts: {
        plain: "Review my current holdings across Taxable, Pre-Tax (Traditional), and Tax-Free (Roth) accounts below. Show my unified portfolio allocation and suggest a cleaner tax-location arrangement (without triggering unnecessary taxable sales). Educational framework only, not tax/investment advice.",
        sheets: "// After-Tax Weight Adjustment\n=IF(AcctType=\"PreTax\", Balance*(1-EstFutureTaxRate), Balance)  // Tax-Adjusted Value",
        python: "df['after_tax_val'] = np.where(df['acct']=='PreTax', df['val']*(1-est_tax), df['val'])\nafter_tax_weights = df.groupby('asset_class')['after_tax_val'].sum() / df['after_tax_val'].sum()",
        sql: "SELECT acct_type, asset_class, ROUND(SUM(value), 2) AS val,\n  ROUND(SUM(value * est_tax_drag), 2) AS est_annual_tax_drag\nFROM holdings GROUP BY acct_type, asset_class ORDER BY est_annual_tax_drag DESC;",
        audit: "Check that moving bonds into tax-advantaged accounts doesn't leave you without accessible cash/short-bonds if you plan early withdrawals before retirement penalty-free ages."
      }
    },

    // ================= CHAPTER 08: 401(K), ROTH IRA & WITHDRAWAL MATH =================
    {
      id: "401k-workplace-plans", num: "41", chapter: "ch-08", level: "Beginner", chartId: "term_401k_plans",
      title: "401(k) & Workplace Retirement Plans (US Example)",
      tldr: "An employer-sponsored tax-sheltered retirement account funded straight from your paycheck—capture any employer match first, check vesting, and pick low-fee funds inside the menu.",
      inDepth: "A **401(k)** (or **403(b)** for nonprofits/schools, **TSP** for federal employees — US Examples) is an account container provided by your employer, *not* an investment by itself. Money deducted from your paycheck goes into the account, and you choose investments from your employer's plan menu (typically a low-cost **Target-Date Index Fund** or broad stock/bond index funds).\n\nMost modern plans offer two tax buckets: **Traditional 401(k)** (reduces taxable income today; taxed upon withdrawal in retirement) and **Roth 401(k)** (taxed today; qualified withdrawals grow and come out tax-free). Check current-year IRS contribution limits annually, confirm your **employer match** and **vesting schedule** (how long you must work there to keep matched dollars), and remember early withdrawals before age 59½ generally trigger income tax plus a 10% penalty unless a statutory exception (such as the Rule of 55 when separating from an employer) applies.",
      whatToLookFor: "See how a 6% deferral ($4.8k) plus a 4% employer match (+$3.2k) immediately puts $8.0k inside the 401(k) on an $80k salary—before any compounding or Pre-Tax deferral benefit.",
      bestRule: "Log into your 401(k) portal and check **two numbers today**: your contribution % (at least enough for the full match) and the **Expense Ratio** of the funds selected (watch out for 0.80%+ default active funds when a 0.04% index option is sitting right next to it).",
      coreMath: "Annual Contribution = Gross_Salary * Deferral_Pct (verify current IRS statutory cap)\nEmployer Match = Gross_Salary * min(Deferral_Pct, Match_Cap) * Match_Rate",
      pitfall: "Leaving a job and **cashing out** an old 401(k) instead of leaving it or doing a direct trustee-to-trustee rollover—losing 25-40% immediately to taxes and early-withdrawal penalties.",
      prompts: {
        plain: "Review my workplace 401(k) fund menu below (fund names and expense ratios) plus my employer match formula. Identify the lowest-cost broad index or target-date options, calculate the exact % of salary needed to capture 100% of the match across all paychecks, and list key questions to check in my Summary Plan Description. Educational overview only, not financial/tax advice.",
        sheets: "=Salary * DeferralPct  // Annual Employee 401(k) Contribution (check current IRS cap)\n=Salary * MIN(DeferralPct, MatchCap) * MatchRate  // Annual Employer Match",
        python: "emp_contrib = min(annual_irs_cap, salary * deferral_pct)\nmatch = salary * min(deferral_pct, match_cap) * match_rate\ntotal_401k_yr = emp_contrib + match",
        sql: "SELECT fund_name, asset_class, er_pct FROM plan_401k_menu ORDER BY asset_class, er_pct ASC;",
        audit: "Audit my 401(k) plan for hidden drags: check plan-level administrative/recordkeeping fees, confirm whether a year-end match true-up exists, verify my vesting % before changing jobs, and double-check designated beneficiaries."
      }
    },
    {
      id: "roth-ira-traditional-ira", num: "42", chapter: "ch-08", level: "Beginner", chartId: "term_roth_ira",
      title: "Roth IRA & Traditional IRA Mechanics (US Example)",
      tldr: "An Individual Retirement Account you open yourself at any low-cost brokerage—Roth IRA dollars are taxed upfront, grow tax-free, and come out tax-free in retirement (just don't forget to actually invest the cash!).",
      inDepth: "Unlike a 401(k) tied to your employer, an **IRA (Individual Retirement Account — US Example)** is owned directly by you at any brokerage you choose, giving you access to virtually any low-cost ETF or index fund (often 0.03% ER) with zero employer plan fees. You generally need **earned income** (wages/self-employment, or a qualifying **Spousal IRA** when married filing jointly) to contribute, subject to annual statutory dollar caps and income phaseouts (always verify current-year IRS tables).\n\n- **Roth IRA:** Funded with after-tax dollars; investment growth and qualified retirement withdrawals are **tax-free**, and there are no lifetime Required Minimum Distributions (RMDs) for the original owner. Original *contributions* (not earnings) have more flexible withdrawal rules under US tax law—verify exact 5-year and ordering rules before ever touching it.\n- **Traditional IRA:** May be tax-deductible today depending on income and workplace-plan coverage; grows tax-deferred and is taxed on withdrawal.",
      whatToLookFor: "Compare the tall emerald Invested Roth IRA curve against the flat dashed red Uninvested Settlement Cash curve—depositing money is only Step 1; buying an investment is Step 2!",
      bestRule: "After transferring money into a Roth IRA, **verify your Positions tab shows an actual fund/ETF—not just 'Settlement Fund / Cash'**—and check current-year IRS income limits before contributing.",
      coreMath: "Monthly Roth FV (Tax-Free Qualified) = PMT * [((1 + r/12)^(12*N) - 1) / (r/12)]\nSettlement Cash Trap Cost = Invested_FV - Uninvested_Cash_FV",
      pitfall: "The most common Roth IRA rookie mistake: auto-depositing money every month for years without setting up automatic fund purchases—leaving thousands sitting uninvested in cash!",
      prompts: {
        plain: "Walk me through a beginner-friendly checklist for opening and funding a Roth IRA vs. Traditional IRA (US educational example): verify earned-income and current-year IRS income/contribution limits, explain the 2-step process (Deposit Cash -> Buy Low-Cost Fund), and compare 30-year tax-free Roth growth vs. a regular taxable brokerage. Educational overview only, not tax/investment advice.",
        sheets: "=FV(RealReturn/12, Years*12, -MonthlyIRA)  // Illustrative Tax-Free Roth IRA Growth\n// Compare vs Taxable: subtract annual dividend drag & long-term capital gains on final gain",
        python: "roth_fv = pmt * (((1 + r/12)**(yrs*12) - 1) / (r/12))\ntaxable_gain = roth_fv - (pmt * yrs * 12)\ntaxable_net = roth_fv - taxable_gain * ltcg_rate  # simplified cap-gains comparison",
        sql: "SELECT acct_type, ROUND(end_val, 0) AS gross_end, ROUND(after_tax_end, 0) AS net_spendable FROM ira_vs_taxable;",
        audit: "Check my IRA setup for compliance & execution traps: (1) confirm cash is actually invested (not sitting in money-market settlement), (2) verify MAGI is below current-year Roth phaseout limits (or consult a CPA about pro-rata rules before any Backdoor Roth), and (3) confirm beneficiary designations are filled out."
      }
    },
    {
      id: "pretax-vs-roth", num: "43", chapter: "ch-08", level: "Intermediate", chartId: "term_29_roth_trad",
      title: "Pre-Tax (Traditional) vs. Post-Tax (Roth) Math",
      tldr: "If your tax rate today equals your tax rate in retirement, Traditional and Roth produce the exact same after-tax wealth—rate arbitrage decides the winner.",
      inDepth: "This surprises almost everyone: because multiplication is commutative (`(1 - t) * (1 + r)^n = (1 + r)^n * (1 - t)`), contributing the same **pre-tax equivalent dollars** to Traditional vs. Roth yields **identical** after-tax money when tax rates stay constant.\n\nThe real difference is **tax-rate arbitrage** (US Example): **Roth** wins when your marginal tax rate *today* is lower than your expected tax rate *in retirement* (early career, low-income years). **Traditional (Pre-Tax)** often wins in peak earning years because deductions save at your *top marginal bracket* today, while withdrawals fill *lower progressive brackets* later. Holding both creates flexible tax-bracket control in retirement.",
      whatToLookFor: "Compare identical pre-tax contributions across three scenarios: Tax Rate Lower Later (Traditional wins), Equal (Tie), and Higher Later (Roth wins).",
      bestRule: "Compare your **current marginal tax rate** against your realistic **effective/marginal withdrawal rate** in retirement—and check current-year statutory eligibility and contribution caps.",
      coreMath: "Traditional After-Tax = PreTax_Contrib * (1 + r)^n * (1 - t_retire)\nRoth After-Tax = [PreTax_Contrib * (1 - t_now)] * (1 + r)^n\nRatio (Trad / Roth) = (1 - t_retire) / (1 - t_now)",
      pitfall: "Comparing $5,000 Traditional to $5,000 Roth without accounting for the tax savings from the Traditional deduction—$5,000 Roth actually costs more pre-tax earnings today.",
      prompts: {
        plain: "Compare Traditional (Pre-Tax) vs. Roth (Post-Tax) on an apples-to-apples pre-tax dollar basis using my current marginal rate and three future retirement effective/marginal tax scenarios (lower, same, higher). Educational math only, not tax advice.",
        sheets: "=PreTaxAmt * (1+r)^Yrs * (1 - TaxRetire)  // Traditional After-Tax\n=PreTaxAmt * (1 - TaxNow) * (1+r)^Yrs  // Roth After-Tax",
        python: "trad_net = pretax * ((1 + r)**yrs) * (1 - t_retire)\nroth_net = (pretax * (1 - t_now)) * ((1 + r)**yrs)\nadvantage_pct = (trad_net / roth_net) - 1",
        sql: "SELECT t_now, t_retire, ROUND((1 - t_retire) / NULLIF(1 - t_now, 0) - 1, 4) AS trad_over_roth_edge FROM tax_scenarios;",
        audit: "Check state income taxes (moving from a high-tax state to a no-income-tax state favors Pre-Tax), employer match rules, Required Minimum Distributions (RMDs), and current-year IRS income limits with a CPA."
      }
    },
    {
      id: "employer-match-hsa", num: "44", chapter: "ch-08", level: "Intermediate", chartId: "term_30_match_hsa",
      title: "Employer Match & Triple-Tax-Advantaged HSA (US)",
      tldr: "An employer retirement match adds an immediate 50%-100% boost on vested contributions; an HSA (when eligible) offers triple tax shelter for healthcare.",
      inDepth: "In US workplace plans (401k/403b), an **employer match** (e.g., 100% match up to 4% of salary) is part of your compensation—leaving it on the table means walking away from an immediate 100% boost on vested contributions before market compounding even begins (just check your plan's **vesting schedule**).\n\nFor those enrolled in a qualifying High-Deductible Health Plan (HDHP, US Example), a **Health Savings Account (HSA)** offers a unique **triple tax advantage**: pre-tax contributions (and FICA-free via payroll), tax-free investment growth, and tax-free withdrawals for qualified medical expenses (check current-year statutory rules and state exceptions like CA/NJ).",
      whatToLookFor: "See the instant 100% Match step-up jump on Day 1 compared to unmatched contributions, plus the triple-tax stack of an invested HSA.",
      bestRule: "Capture **100% of any employer match** immediately (even while paying down moderate debt), and check whether your plan requires spreading contributions across every paycheck to avoid missing a 'true-up'.",
      coreMath: "Instant Match Return = Employer_Match / Employee_Contribution (typically 50% to 100%)\nHSA Tax Shield ≈ Pre-Tax Deduction + FICA Savings (payroll) + Tax-Free Growth + Tax-Free Qualified Use",
      pitfall: "Front-loading a 401(k) max by August at an employer with **no year-end true-up**—accidentally forfeiting the employer match on your September-December paychecks!",
      prompts: {
        plain: "Calculate the exact annual dollar value of my employer match formula below, check my per-paycheck contribution % needed to capture 100% of the match evenly across all pay periods, and compare HSA tax savings vs. a regular taxable account (US educational example, verify current-year caps).",
        sheets: "=Salary * MIN(EmpContribPct, MatchCapPct) * MatchRate  // Annual Employer Match Dollars\n=AnnualGoal / PaychecksPerYear  // Even per-paycheck contribution to protect match",
        python: "match_dollars = salary * min(contrib_pct, cap_pct) * match_rate\ninstant_roi = match_dollars / max(salary * contrib_pct, 1)",
        sql: "SELECT emp_pct, ROUND(salary * LEAST(emp_pct, match_cap) * match_rate, 2) AS annual_match FROM match_grid;",
        audit: "Check your HR benefits summary for: (1) vesting schedule cliff/graded dates, (2) whether a year-end true-up exists if you max out early, (3) HSA investment minimums/fees, and (4) whether your state taxes HSA gains."
      }
    },
    {
      id: "safe-withdrawal-4pct", num: "45", chapter: "ch-08", level: "Intermediate", chartId: "term_31_swr",
      title: "Safe Withdrawal Rates & the 4% Guideline",
      tldr: "The '4% rule' is a historical 30-year backtest starting point (25x annual expenses)—not a guarantee. Longer horizons or high fees call for flexibility.",
      inDepth: "Derived from historical US market studies (Bengen / Trinity Study), the **4% Guideline** found that withdrawing 4% of a balanced stock/bond portfolio in Year 1 and adjusting that dollar amount for inflation each year survived almost all historical 30-year windows.\n\nCrucial caveats: it assumed a **30-year horizon**, **zero advisory fees**, and **rigid inflation-adjusted spending**. For early retirement (40-50 year horizons), many researchers model **3.25%-3.5%**, OR use **flexible guardrails** (trimming discretionary spending 10% during bear markets, which boosts safe starting rates dramatically).",
      whatToLookFor: "Compare historical 30-year portfolio survival across 3.5%, 4.0%, 4.5%, and 5.5% initial withdrawal rates—notice how sharply failure odds climb above 4.5%.",
      bestRule: "Use `25x to 30x Annual Expenses` as a **planning compass**, subtract expected pensions/Social Security first, and plan **flexible spending guardrails** for downturns.",
      coreMath: "Target Portfolio = (Annual Spending - Guaranteed Income) / Withdrawal_Rate\nAt 4.0% => 25x Net Annual Spending   |   At 3.5% => 28.6x Net Annual Spending",
      pitfall: "Forgetting to include **retirement taxes and healthcare premiums** inside 'Annual Spending'—underestimating the required portfolio by 15–25% in some cases.",
      prompts: {
        plain: "Estimate my illustrative financial independence target across 3.5%, 4.0%, and 4.5% withdrawal rates using my expected annual living expenses (including estimated taxes and healthcare) minus any expected pension/Social Security income. Educational modeling only, not financial advice.",
        sheets: "=(AnnualSpend - GuaranteedIncome) / WithdrawalRate  // Target Portfolio\n=(Portfolio * WithdrawalRate) / 12  // Illustrative Monthly Pre-Tax Draw",
        python: "for swr in [0.0325, 0.035, 0.04, 0.045]:\n    target = max(0, annual_spend - guaranteed_inc) / swr",
        sql: "SELECT swr, ROUND((:annual_spend - :guaranteed) / NULLIF(swr, 0), 0) AS target_nest_egg FROM swr_rates;",
        audit: "Stress-test my withdrawal target: did I budget for lumpy expenses (car replacements every 8-10 years, roof/home repairs, healthcare before Medicare)? Did I deduct fund/advisory fees from expected real returns?"
      }
    },
    {
      id: "coast-lean-full-targets", num: "46", chapter: "ch-08", level: "Intermediate", chartId: "term_32_coast",
      title: "Coast, Lean & Full Independence Math",
      tldr: "Coast FI calculates the balance where compounding alone reaches your retirement goal—even if you never invest another dollar.",
      inDepth: "Financial independence isn't binary (all-or-nothing at age 65). Breaking it into milestones makes progress tangible:\n\n- **Coast Milestone:** Today's balance that, left untouched to compound at a conservative real return until target retirement age, grows to your full target (`Full_Target / (1 + r_real)^Years`). Once reached, you only need to earn enough to cover current bills.\n- **Lean vs. Core vs. Fat Targets:** Mapping bare-bones essentials, comfortable baseline, and generous lifestyle targets lets you see exact years saved per +5% savings-rate bump.",
      whatToLookFor: "See the Coast curve bending upward on zero new contributions once it crosses the golden Coast Threshold, meeting the full retirement target line cleanly.",
      bestRule: "Check your **Coast Number** early—realizing you're closer to financial flexibility than a distant 30-year finish line prevents burnout.",
      coreMath: "Coast Number = Full_Target / (1 + r_real)^(Target_Age - Current_Age)\nFull_Target = Annual_Retirement_Spend / Safe_Withdrawal_Rate",
      pitfall: "Calculating a Coast Number using an aggressive 10% nominal return instead of a conservative ~4.5-6% *real* after-fee return.",
      prompts: {
        plain: "Calculate my Lean, Core, and Coast milestones using my current age, target retirement age, current invested balance, expected annual retirement spend, and conservative 5% real return (after inflation and fees). Show how many years remain to reach Coast and Full targets. Educational math only.",
        sheets: "=FullTarget / POWER(1 + RealReturn, RetireAge - CurrentAge)  // Coast Milestone Today\n=NPER(RealReturn/12, -MonthlySave, -CurrentBal, FullTarget) / 12  // Years to Full Target",
        python: "coast_now = full_target / ((1 + r_real) ** (retire_age - current_age))\ngap_to_coast = max(0.0, coast_now - current_invested)",
        sql: "SELECT current_age, ROUND(:full_target / POWER(1 + :r_real, :retire_age - current_age), 0) AS coast_target FROM age_grid;",
        audit: "Sensitivity-check my Coast Number at 4.0%, 5.0%, and 6.0% real returns—notice how sensitive long horizons are to a 1% return difference, and build in a safety margin."
      }
    },
    {
      id: "beneficiaries-account-hygiene", num: "47", chapter: "ch-08", level: "Beginner", chartId: "term_beneficiaries",
      title: "Beneficiaries, TOD & Offline Account Hygiene",
      tldr: "Account beneficiary forms on 401(k)s, IRAs, and banks generally override a written will—takes 15 minutes a year to verify and saves families months of probate headaches.",
      inDepth: "Most people assume estate hygiene is only for millionaires with complex trusts. In reality, four simple 15-minute administrative checks protect any household—even with modest savings (strictly an educational organization checklist; consult a **licensed estate attorney** in your state/country for legal documents like wills, powers of attorney, or trusts):\n\n- **Primary & Contingent Beneficiaries (401k / IRA / Life Insurance):** In the US, beneficiary forms on retirement accounts and life insurance are contractual—they generally pass directly outside probate and **override what your will says**. Leaving an ex-spouse or blank beneficiary by accident is a classic, heartbreaking mistake.\n- **POD / TOD Designations:** Most checking/savings accounts allow free **Payable-on-Death (POD)** designations, and taxable brokerages allow **Transfer-on-Death (TOD)** beneficiaries—often taking two minutes inside account settings.\n- **Annual Life-Event Review:** Re-check every beneficiary after marriage, divorce, birth of a child, or changing jobs.\n- **Offline 'In Case of Emergency' Map:** Keep a simple encrypted or locked physical sheet listing *which* banks, brokerages, 401(k) custodians, insurers, and recurring bills exist—never storing raw passwords or crypto seed phrases in plain text—so a trusted family member isn't hunting through mystery emails.",
      whatToLookFor: "Review the 4-item annual hygiene checklist: Retirement Beneficiaries, Bank POD / Brokerage TOD, Life-Event Review, and Offline Account Map.",
      bestRule: "Put a **15-minute calendar reminder once a year** (e.g., tax season) to verify Primary and Contingent beneficiaries on every 401(k), IRA, HSA, brokerage, bank account, and life policy.",
      coreMath: "Contractual Hierarchy (General US Principle): Named Beneficiary / POD / TOD Form -> Usually Supersedes Will (Verify with a licensed estate attorney in your jurisdiction).",
      pitfall: "Updating a will after divorce or remarriage while forgetting that an old 401(k) or life-insurance beneficiary form from 10 years ago still lists the wrong person.",
      prompts: {
        plain: "Build a clean, non-legal 'In Case of Emergency' Financial Account Map template (columns: Institution, Account Type, Ownership/Joint vs. Individual, Primary Beneficiary, Contingent Beneficiary, Last Verified Date, Contact/Agent — with zero password/account-number fields) plus a list of questions to bring to a licensed estate attorney. Educational organization template only, NOT legal advice.",
        sheets: "// Annual Beneficiary Audit Tracker Columns:\n// Institution | AcctType | PrimaryBeneficiary | ContingentBeneficiary | POD_TOD_Set | LastVerifiedDate | =IF(TODAY()-F2>365,\"REVIEW\",\"OK\")",
        python: "# Flag any account whose beneficiary verification date is older than 365 days\ndf['needs_review'] = (pd.Timestamp.today() - pd.to_datetime(df['last_verified'])).dt.days > 365",
        sql: "SELECT institution, acct_type, primary_ben, last_verified,\n  CASE WHEN CURRENT_DATE - last_verified > 365 OR primary_ben IS NULL THEN 'REVIEW' ELSE 'OK' END AS status\nFROM account_hygiene;",
        audit: "Check every single financial account I own (including old forgotten employer 401(k)s, HSAs, online HYSAs, brokerage accounts, and workplace life insurance) for missing or outdated Primary and Contingent beneficiaries."
      }
    },

    // ================= CHAPTER 09: MORTGAGES, MAJOR PURCHASES & FEES =================
    {
      id: "mortgages-home-financing", num: "48", chapter: "ch-09", level: "Beginner", chartId: "term_mortgages",
      title: "Mortgages: PITI, 15 vs. 30-Yr, PMI & Points",
      tldr: "Your real monthly housing bill is PITI (Principal, Interest, Taxes, Insurance) + HOA + maintenance—compare 15- vs. 30-year total interest, avoid PMI traps, and always calculate discount-point break-even months.",
      inDepth: "A mortgage is usually the largest single contract most households ever sign. Understanding its four moving parts protects you from becoming 'house poor':\n\n- **PITI + HOA (Not Just P&I):** Even on a fixed-rate mortgage, only **Principal & Interest** stay fixed. **Property Taxes**, **Homeowners Insurance**, and **HOA dues** inside your escrow payment can climb every year—build a 15-20% cash buffer above P&I.\n- **30-Yr Fixed vs. 15-Yr Fixed vs. ARM:** A **30-year fixed** gives lower required payments and cash-flow flexibility (you can optionally pay extra principal when times are good); a **15-year fixed** usually carries a lower APR and saves hundreds of thousands in lifetime interest at a steeper required payment. **ARMs (Adjustable-Rate Mortgages)** start lower for 5-7 years, then reset to market rates—always stress-test the worst-case reset cap!\n- **LTV & PMI:** Putting under **20% down** on a conventional US loan adds **PMI (Private Mortgage Insurance)**—an extra monthly cost that protects the *lender*, not you (track when your Loan-to-Value crosses 78%-80% to request cancellation).\n- **Discount Points:** Paying '1 point' (1% of loan amount upfront) to lower your rate by ~0.25% only wins if you keep that exact mortgage past `Point_Cost / Monthly_Savings` without selling or refinancing.",
      whatToLookFor: "Compare a $320k loan across 30-Yr Fixed (6.5% -> ~$408k total interest) vs. 15-Yr Fixed (5.8% -> ~$160k total interest) alongside their monthly payment gap.",
      bestRule: "Get **Loan Estimates from at least 3 competing lenders** (local credit union, online lender, mortgage broker) on the exact same day and compare **Section A Origination Fees + APR** side by side—multiple mortgage pulls inside a short shopping window count as one credit inquiry under standard US scoring rules.",
      coreMath: "Monthly PITI = PMT(APR/12, N, -Loan) + (Annual_Tax + Annual_Ins)/12 + PMI + HOA\nPoints Break-Even (Months) = Upfront_Point_Dollars / Monthly_Payment_Savings\nLoan-to-Value (LTV) = Loan_Balance / Appraised_Home_Value",
      pitfall: "Spending up to the maximum pre-approval number a bank hands you—lenders qualify you on **gross income (DTI)** without knowing your childcare, retirement savings, car repairs, or life goals.",
      prompts: {
        plain: "Compare a 30-Year Fixed vs. 15-Year Fixed mortgage (and optional discount points) for my home price, down payment, APRs, property tax %, insurance, HOA, and PMI below. Compute full monthly PITI, total lifetime interest, exact Points Break-Even Months, and monthly payment if property taxes/insurance rise 20%. Educational math only, not lending/financial advice.",
        sheets: "=PMT(APR/12, Years*12, -Loan) + (TaxYr + InsYr)/12 + PMI + HOA  // True Monthly PITI\n=PMT(APR/12, Years*12, -Loan)*(Years*12) - Loan  // Total Lifetime Interest\n=PointsCost / (PmtNoPts - PmtWithPts)  // Points Break-Even Months",
        python: "def mort(loan, apr, yrs):\n    r=apr/12; n=yrs*12; pmt=loan/n if r==0 else loan*(r*(1+r)**n)/((1+r)**n-1)\n    return round(pmt,2), round(pmt*n - loan, 0)\npmt30, int30 = mort(320000, 0.065, 30)\npmt15, int15 = mort(320000, 0.058, 15)",
        sql: "SELECT term_yrs, apr, ROUND(pmt, 2) AS pi_monthly, ROUND(pmt + tax_mo + ins_mo + pmi, 2) AS piti_monthly,\n  ROUND(pmt*term_yrs*12 - loan, 0) AS lifetime_interest FROM mortgage_quotes;",
        audit: "Compare my official Loan Estimates line by line: verify Section A lender origination/junk fees, check whether the quoted low rate secretly includes 'discount points' I have to pay upfront, confirm zero prepayment penalty, and check exact PMI removal rules."
      }
    },
    {
      id: "rent-vs-buy-tco", num: "49", chapter: "ch-09", level: "Intermediate", chartId: "term_33_rent_buy",
      title: "Rent vs. Buy Total Cost of Ownership",
      tldr: "Compare *unrecoverable* costs on both sides (rent vs. interest + taxes + maintenance + opportunity cost)—not just rent vs. mortgage.",
      inDepth: "Comparing a $2,200 rent check directly to a $2,200 mortgage payment is apples-to-oranges. Part of a mortgage builds equity (recoverable), while **property tax, homeowners insurance, maintenance (~1-2% of home value/year), HOA fees, mortgage interest, closing/selling costs (~8-10% round-trip), and the opportunity cost of your down payment** are unrecoverable.\n\nA handy screening shortcut is the **5% Rule** (illustrative heuristic): `Home Price * 5% / 12` roughly estimates monthly unrecoverable ownership cost (1% property tax + 1% maintenance + ~3% cost of capital). Always run a full spreadsheet for your exact local tax rate, mortgage APR, and holding horizon.",
      whatToLookFor: "See the gold cumulative Buy cost start higher (closing friction) and cross below the blue Rent cost around Year 6-8 depending on local rent-to-price ratio.",
      bestRule: "If there is a strong chance you will move within **5 years**, high round-trip transaction costs (~8-10%) heavily tilt the pure math toward renting.",
      coreMath: "Unrecoverable Buy Cost (Yr 1) ≈ Mortgage_Interest + Property_Tax + Insurance + Maintenance + HOA + (DownPayment * Alt_Return)\nRound-Trip Transaction Drag ≈ (2-4% Buy Closing) + (5-7% Sell Costs)",
      pitfall: "Assuming 'home prices always go up 6% every year' while forgetting maintenance, property tax reassessments, and roof/HVAC capital repairs.",
      prompts: {
        plain: "Build a year-by-year 10-year Rent vs. Buy Total Cost of Ownership table using my local rent, home price, down payment, mortgage APR, property tax %, maintenance %, closing/selling costs, and invested down-payment return. Identify the exact break-even year. Educational model only.",
        sheets: "=PMT(APR/12, 360, -Loan) + (Price*(TaxPct+MaintPct))/12 + Ins + HOA  // True Monthly Ownership Outflow",
        python: "buy_nw = home_price*(1+apprec)**yrs*(1-sell_cost_pct) - rem_loan\nrent_nw = down_pmt*(1+alt_r)**yrs + extra_mo_saved*(((1+alt_r/12)**(yrs*12)-1)/(alt_r/12))\nbuy_edge = buy_nw - rent_nw",
        sql: "SELECT yr, rent_net_worth, buy_net_worth, (buy_net_worth - rent_net_worth) AS buy_advantage FROM tco_sim ORDER BY yr;",
        audit: "Stress-test this home purchase: what happens if home appreciation is only 2%/yr (matching inflation), a $12,000 repair hits in Year 2, or I need to relocate in Year 4?"
      }
    },
    {
      id: "opportunity-cost-sunk-cost", num: "50", chapter: "ch-09", level: "Beginner", chartId: "term_34_opp_sunk",
      title: "Opportunity Cost & Sunk Cost Fallacy",
      tldr: "Every dollar spent has a hidden price tag—what it could have become. And past money already gone should never dictate future choices.",
      inDepth: "**Opportunity Cost** is the value of the best alternative you give up when choosing Option A. A $40,000 car upgrade doesn't just cost $40,000—at 6% real return over 20 years, its opportunity cost is roughly **$128,000** in future purchasing power.\n\nThe **Sunk Cost Fallacy** is throwing *more* good money or time after a failing project, money-pit car, or bad investment simply because you've already spent so much. Ask the clean **Zero-Based Reset Question**: *\"If I held this exact cash today instead of owning this asset/project, would I buy into it right now?\"*",
      whatToLookFor: "Compare upfront $5k-$40k spending choices against their 20-year compounded Opportunity Cost shadow at 6% real return.",
      bestRule: "Ignore what you **already spent**—evaluate every forward decision strictly on **future incremental costs vs. future incremental benefits**.",
      coreMath: "Opportunity Cost (N yrs) = Upfront_Spend * (1 + r_real)^N\nForward Decision Rule: Continue ONLY if Future_Benefit > Future_Incremental_Cost",
      pitfall: "Holding a losing stock waiting to 'break even', or sinking $6,000 of repairs into a $4,000 car solely because you spent $3,000 on it last year.",
      prompts: {
        plain: "Help me evaluate this financial choice using Opportunity Cost and Sunk Cost analysis: strip out all past non-recoverable costs, calculate the 10-year and 20-year real opportunity cost of each forward option, and apply the 'If I had cash today' test.",
        sheets: "=UpfrontCost * POWER(1 + RealReturn, Years)  // Compounded Opportunity Cost\n=MonthlyCost * ((POWER(1+RealReturn/12, Years*12)-1)/(RealReturn/12))  // Recurring Opp Cost",
        python: "opp_cost_lump = spend * ((1 + r_real) ** years)\nopp_cost_monthly = mo_spend * (((1 + r_real/12)**(years*12) - 1) / (r_real/12))",
        sql: "SELECT choice, forward_cost, ROUND(forward_cost * POWER(1.06, 20), 0) AS opp_cost_20yr FROM decisions;",
        audit: "List every past cost or ego attachment I'm unconsciously dragging into this decision, and reframe the spreadsheet strictly around incremental cash flows starting tomorrow."
      }
    },
    {
      id: "insurance-catastrophic-risk", num: "51", chapter: "ch-09", level: "Intermediate", chartId: "term_35_insurance",
      title: "Insurance as Catastrophic Risk Transfer",
      tldr: "Insure what would financially ruin you (health, liability, disability, term life for dependents); self-insure small predictable annoyances.",
      inDepth: "Insurance has a **negative expected value** on average (insurers pay claims plus overhead and profit)—so buying insurance for a $600 phone or $400 appliance warranty rarely makes mathematical sense once you have an emergency fund.\n\nInstead, use insurance strictly to transfer **catastrophic tail risks** you cannot absorb out of pocket: **health out-of-pocket max**, **auto/home/umbrella liability**, **own-occupation disability** (protecting your paycheck), and simple **level Term Life** if others depend on your income. Raising deductibles (backed by your emergency fund) often lowers annual premiums meaningfully.",
      whatToLookFor: "See the risk matrix: High-Severity / Low-Frequency risks belong in the Transfer (Insure) quadrant; Low-Severity annoyances belong in Self-Insure.",
      bestRule: "Keep **insurance and investing separate**—buy pure catastrophic coverage (like Term Life + Disability + Umbrella) rather than high-fee bundled investment-insurance hybrids unless a fiduciary CPA proves a rare estate-tax need.",
      coreMath: "Deductible Break-Even (Years) = (High_Deductible - Low_Deductible) / Annual_Premium_Savings\nSelf-Insure Rule: If Max_Loss < Emergency_Fund_Buffer, skip extended warranties.",
      pitfall: "Carrying bare-minimum state auto liability limits (e.g., $25k property damage) when a single accident with a modern SUV or injury claim can exceed $250k+ and expose your assets/wages.",
      prompts: {
        plain: "Run a Deductible Break-Even analysis on my insurance quotes below (comparing lower vs. higher deductible premiums) and build a Catastrophic Coverage Gap checklist (health OOP max, liability limits, disability, term life if dependents). Educational checklist only, not insurance/legal advice.",
        sheets: "=(HighDeductible - LowDeductible) / (LowDedPremium - HighDedPremium)  // Years claim-free to break even",
        python: "breakeven_yrs = (high_ded - low_ded) / (prem_low_ded - prem_high_ded)",
        sql: "SELECT policy, (high_ded - low_ded) AS extra_risk, (prem_low - prem_high) AS yr_savings,\n  ROUND((high_ded - low_ded) / NULLIF(prem_low - prem_high, 0), 1) AS breakeven_yrs FROM quotes;",
        audit: "Audit my current policies for dangerous gaps: state-minimum auto liability, missing renter's/homeowner's replacement-cost endorsement, short-term vs. long-term disability coverage, and expensive retail warranties I can self-insure."
      }
    },
    {
      id: "fee-drag-aum", num: "52", chapter: "ch-09", level: "Intermediate", chartId: "term_36_fee_drag",
      title: "Fee Drag & AUM Percentage Compounding",
      tldr: "A 1% annual percentage fee takes 100% of its cut every year whether markets rise or fall—compare percentage AUM fees against flat-fee hourly advice.",
      inDepth: "In most industries, you pay more and get more. In investing, **you keep what you don't pay**. A 1.00% Assets-Under-Management (AUM) advisory fee on a $500,000 portfolio costs **$5,000/year**; on $1,500,000 it costs **$15,000/year** for virtually the same rebalancing work—and over 30 years of compounding at 7% gross return, a 1% annual drag strips away a huge slice of your final balance (monthly contributions: ~17%; one lump sum: ~24.5%).\n\nIf you want professional planning (tax strategy, estate review, retirement transitions), compare the lifetime cost of an AUM percentage advisor against a **fee-only fiduciary hourly or flat-retainer planner**.",
      whatToLookFor: "Watch the gold Fee Drag wedge widen exponentially in Years 15-30—small percentages turn into six-figure differences on long timelines.",
      bestRule: "Always translate any percentage fee (`0.85%`, `1.25%`) into **exact Year-1 dollars AND 25-year compounded wealth impact** before signing.",
      coreMath: "Effective Retention Ratio (N yrs) ≈ ((1 + r - fee) / (1 + r))^N\nExample: At r=7%, fee=1%, N=30 => (1.06/1.07)^30 ≈ 0.755 (monthly contributions: ~17%; one lump sum: ~24.5%)",
      pitfall: "Hearing 'it's only 1%—we earn 8% so you still keep 7%' without realizing 1% of your *entire principal* every year is ~12.5% of your annual return *compounded*.",
      prompts: {
        plain: "Compare the 25-year total wealth cost of paying a 1.00% AUM fee + 0.35% fund fees vs. a flat $2,500/year fee-only planning checkup + 0.05% index funds on my balance and monthly contributions below. Educational math only.",
        sheets: "=POWER((1 + GrossRet - AnnualFee) / (1 + GrossRet), Years)  // Fraction of Lump-Sum Wealth Kept\n=1 - RetentionRatio  // % of Terminal Wealth Lost to Fees",
        python: "kept_ratio = ((1 + gross_r - fee) / (1 + gross_r)) ** years\nlost_pct = 1 - kept_ratio",
        sql: "SELECT fee_pct, ROUND((1 - POWER((1 + 0.07 - fee_pct)/1.07, 30)) * 100, 1) AS pct_wealth_lost_30yr FROM fees;",
        audit: "Ask any financial professional in writing: 'Are you a fiduciary 100% of the time? What is my exact all-in dollar cost this year (advisory + fund ERs + commissions + spreads)?'"
      }
    }
  ];

  window.FINANCE_DATA = {
    tools: TOOLS,
    acts: ACTS,
    chapters: CHAPTERS,
    comparisons: COMPARISONS,
    playbook: PLAYBOOK,
    diagnose: DIAGNOSE,
    rosetta: ROSETTA,
    builderPresets: BUILDER_PRESETS,
    starterKits: STARTER_KITS,
    advisorRules: ADVISOR_RULES,
    terms: TERMS_ACTS_1_3
  };
})();
