// The Financial Prompt Guide — Acts IV & V (Terms 53-76: Small Business, Statements, Valuation & Quant)
// Educational reference & modeling toolkit only — NOT financial, investment, tax, or legal advice.

(function () {
  const TERMS_ACTS_4_5 = [
    // ================= CHAPTER 10: THE THREE FINANCIAL STATEMENTS =================
    {
      id: "income-statement-pl", num: "53", chapter: "ch-10", level: "Intermediate", chartId: "term_37_pl",
      title: "Income Statement (P&L) & Accrual Timing",
      tldr: "Shows revenue earned and expenses incurred over a period—from top-line Revenue down to Net Income—but accrual profit is NOT cash.",
      inDepth: "The **Income Statement (Profit & Loss / P&L)** reads like a vertical waterfall over a quarter or year: **Revenue** minus **Cost of Goods Sold (COGS)** = **Gross Profit**, minus **Operating Expenses (SG&A, R&D)** = **Operating Income (EBIT)**, minus interest and taxes = **Net Income**.\n\nUnder **Accrual Accounting**, revenue is booked when earned (invoiced/delivered), not necessarily when cash hits the bank—and multi-year equipment purchases are spread out as non-cash **Depreciation**. That's why you must always read the P&L alongside the Cash Flow Statement.",
      whatToLookFor: "Follow the descending waterfall steps from 100% Revenue through COGS, OpEx, and Taxes down to final Net Profit.",
      bestRule: "Read a P&L **horizontally across 3-5 years** (as % of revenue — common-size margins) to spot creeping cost bloat immediately.",
      coreMath: "Gross Profit = Revenue - COGS   |   Operating Income (EBIT) = Gross Profit - OpEx\nNet Income = EBIT - Interest - Taxes (+/- Non-Operating Items)",
      pitfall: "Celebrating rising Revenue while Gross Margin % quietly shrinks because discounts, shipping, or cloud/COGS costs grew faster than sales.",
      prompts: {
        plain: "Convert my pasted Income Statement (P&L) into a Common-Size table showing every line item as a % of Revenue across all periods, compute YoY growth for Revenue, Gross Profit, EBIT, and Net Income, and flag any expense line growing faster than revenue.",
        sheets: "=B5 / $B$2  // Common-Size % of Revenue\n=(CurrentRev - PriorRev) / PriorRev  // YoY Revenue Growth %",
        python: "common_size = pl_df.div(pl_df.loc['Revenue'], axis=1) * 100\nyoy_growth = pl_df.pct_change(axis=1) * 100",
        sql: "SELECT period, revenue, cogs, opex, (revenue - cogs - opex) AS ebit,\n  ROUND(100.0*(revenue - cogs)/NULLIF(revenue,0), 1) AS gm_pct\nFROM income_stmt ORDER BY period;",
        audit: "Inspect the P&L for one-time 'other income' (asset sales, legal settlements, tax credits) boosting Net Income while core Operating Income (EBIT) stagnates or falls."
      }
    },
    {
      id: "balance-sheet-equation", num: "54", chapter: "ch-10", level: "Intermediate", chartId: "term_38_balance_sheet",
      title: "Balance Sheet (Assets = Liabilities + Equity)",
      tldr: "A point-in-time snapshot of what a company owns (Assets) funded by what it owes (Liabilities) plus owners' claim (Equity).",
      inDepth: "While the P&L is a movie of a quarter, the **Balance Sheet** is a freeze-frame photograph on one exact date—and it must always obey `Assets = Liabilities + Shareholders' Equity`.\n\nFocus first on **Liquidity** (`Current Assets / Current Liabilities` — can it pay bills due in the next 12 months?) and **Solvency / Leverage** (`Total Debt - Cash` vs. cash generation). Watch out for **Goodwill & Intangibles** piling up from overpriced acquisitions—if an acquisition flops, goodwill gets written down overnight.",
      whatToLookFor: "See the left Assets column balanced evenly against Liabilities + Equity on the right, highlighting Current vs. Long-Term buckets.",
      bestRule: "Always check **Cash vs. Short-Term Debt maturing within 12 months**—profitable companies go bankrupt from balance-sheet liquidity crunches, not bad stories.",
      coreMath: "Assets = Liabilities + Equity\nCurrent Ratio = Current Assets / Current Liabilities   |   Quick Ratio = (Cash + AR) / Current Liabilities",
      pitfall: "Assuming high Book Value (Equity) means real hard-asset safety when 60% of Assets is Acquisition Goodwill from past buyouts.",
      prompts: {
        plain: "Analyze this Balance Sheet snapshot: compute Current Ratio, Quick Ratio, Net Debt (Total Debt - Cash), Debt-to-Equity, and Tangible Book Value (Equity - Goodwill - Intangibles). Flag any near-term liquidity strain.",
        sheets: "=CurrentAssets / CurrentLiabilities  // Current Ratio\n=TotalEquity - Goodwill - Intangibles  // Tangible Book Value",
        python: "current_ratio = cur_assets / cur_liab\nnet_debt = (st_debt + lt_debt) - cash\ntangible_bv = equity - goodwill - intangibles",
        sql: "SELECT period, ROUND(cur_assets / NULLIF(cur_liab, 0), 2) AS current_ratio,\n  (st_debt + lt_debt - cash) AS net_debt,\n  (equity - goodwill - intangibles) AS tangible_equity FROM balance_sheet;",
        audit: "Check the footnotes for off-balance-sheet operating lease commitments, variable-rate debt exposure, restricted cash that cannot actually pay bills, and bloated Goodwill as % of Assets."
      }
    },
    {
      id: "cash-flow-statement", num: "55", chapter: "ch-10", level: "Intermediate", chartId: "term_39_cf_stmt",
      title: "Cash Flow Statement (Operating, Investing, Financing)",
      tldr: "Tracks actual cash moving in and out of the bank—far harder to manipulate than accounting profit.",
      inDepth: "The **Cash Flow Statement** splits every bank movement into three buckets:\n\n1. **Operating Cash Flow (OCF):** Cash generated (or burned) by core day-to-day operations—starts with Net Income, adds back non-cash expenses (Depreciation, Stock-Based Comp), and adjusts for Working Capital.\n2. **Investing Cash Flow (ICF):** Cash spent on capital equipment (**CapEx**), software, or acquisitions.\n3. **Financing Cash Flow (CFF):** Debt raised/repaid, equity issued/bought back, and dividends paid. Healthy mature companies fund Investing and Financing out of strong positive **Operating Cash Flow**.",
      whatToLookFor: "Compare Operating inflows, Investing outflows (CapEx), and Financing bars bridging Beginning Cash to Ending Cash.",
      bestRule: "When analyzing any business—yours or a public stock—start with **Operating Cash Flow minus CapEx (Free Cash Flow)** before trusting headline Net Income.",
      coreMath: "Net Change in Cash = Operating CF + Investing CF + Financing CF\nFree Cash Flow (FCF) = Operating Cash Flow - Capital Expenditures (CapEx)",
      pitfall: "Seeing Ending Cash rise and assuming operations are healthy—when the cash actually came from issuing new debt or diluting shareholders in Financing Cash Flow.",
      prompts: {
        plain: "Break down this Cash Flow Statement across Operating, Investing, and Financing cash flows. Calculate Free Cash Flow (OCF - CapEx), check whether the business self-funds its CapEx and dividends from Operations, and explain the biggest bridge driver between Net Income and OCF.",
        sheets: "=OCF - ABS(CapEx)  // Free Cash Flow\n=OCF / NetIncome  // Cash Conversion Ratio",
        python: "fcf = ocf - abs(capex)\nself_funded = ocf > (abs(capex) + abs(dividends))",
        sql: "SELECT fiscal_year, ocf, capex, (ocf - ABS(capex)) AS fcf,\n  (ocf + icf + fin_cf) AS net_cash_change FROM cash_flow_stmt ORDER BY fiscal_year;",
        audit: "Check whether Operating Cash Flow is propped up by delaying vendor payments (Accounts Payable spiking) or heavy Stock-Based Compensation add-backs that actually dilute owners."
      }
    },
    {
      id: "working-capital-ccc", num: "56", chapter: "ch-10", level: "Intermediate", chartId: "term_40_working_cap",
      title: "Working Capital & Cash Conversion Cycle",
      tldr: "How many days your cash stays trapped inside inventory and unpaid customer invoices before returning to your bank account.",
      inDepth: "**Net Working Capital** (`Current Assets - Current Liabilities`, or operating `AR + Inventory - AP`) measures the cash tied up running daily operations. Growing fast can paradoxically **bankrupt** a profitable business if you must pay suppliers upfront (Day 15) while customers pay invoices late (Day 60).\n\nThe **Cash Conversion Cycle (CCC)** measures this exact timing gap in days: `DIO (Days Inventory) + DSO (Days Sales Outstanding) - DPO (Days Payable Outstanding)`. Elite businesses (like subscription SaaS or Costco/Amazon models) achieve **negative CCC**—customers pay upfront before suppliers are due!",
      whatToLookFor: "Trace the timeline bar: Inventory days + Receivables days minus Supplier Payable days = exact Days Cash Is Trapped.",
      bestRule: "Shrink **DSO** (upfront deposits, automated invoicing, shorter net terms) and avoid over-ordering slow inventory before taking on working-capital debt.",
      coreMath: "CCC (Days) = DIO + DSO - DPO\nDSO = (AR / Revenue) * 365   |   DIO = (Inventory / COGS) * 365   |   DPO = (AP / COGS) * 365",
      pitfall: "Offering Net-60 invoice terms to land a big B2B client without modeling whether your bank balance survives paying payroll and suppliers for 60 days.",
      prompts: {
        plain: "Calculate my Days Sales Outstanding (DSO), Days Inventory Outstanding (DIO), Days Payable Outstanding (DPO), and Cash Conversion Cycle (CCC) from the figures below, and quantify how much cash is unlocked if I cut DSO by 15 days.",
        sheets: "=(AR / AnnualRev) * 365  // DSO\n=(Inv / AnnualCOGS) * 365  // DIO\n=(AP / AnnualCOGS) * 365  // DPO\n=DIO + DSO - DPO  // Cash Conversion Cycle (Days)",
        python: "dso = (ar / rev) * 365; dio = (inv / cogs) * 365; dpo = (ap / cogs) * 365\nccc = dio + dso - dpo\ncash_freed_15d = (rev / 365) * 15",
        sql: "SELECT period, ROUND((1.0*ar/NULLIF(rev,0))*365,1) AS dso, ROUND((1.0*inv/NULLIF(cogs,0))*365,1) AS dio,\n  ROUND((1.0*ap/NULLIF(cogs,0))*365,1) AS dpo, ROUND((1.0*inv/NULLIF(cogs,0) + 1.0*ar/NULLIF(rev,0) - 1.0*ap/NULLIF(cogs,0))*365,1) AS ccc_days FROM wc;",
        audit: "Check if DSO or DIO jumped sharply over the last 2 quarters—rising DSO signals uncollectible invoices or aggressive sales terms; rising DIO signals unsold obsolete stock."
      }
    },

    // ================= CHAPTER 11: SMALL BUSINESS & INDIE UNIT ECONOMICS =================
    {
      id: "margins-gross-op-net", num: "57", chapter: "ch-11", level: "Intermediate", chartId: "term_41_margins",
      title: "Gross, Operating & Net Profit Margins",
      tldr: "Gross Margin tells you if each sale makes money; Operating Margin tells you if the business model covers overhead; Net Margin is what's left after taxes.",
      inDepth: "Three margin tiers diagnose completely different problems:\n\n- **Gross Margin %** (`(Revenue - COGS) / Revenue`): measures direct product/service economics. Software/digital goods often run 70-85%; physical retail/food often runs 25-50%. Low Gross Margin means scaling volume won't save you.\n- **Operating Margin %** (`EBIT / Revenue`): measures efficiency after fixed overhead (rent, salaries, marketing, admin).\n- **Net Profit Margin %** (`Net Income / Revenue`): final bottom-line share after interest and taxes.",
      whatToLookFor: "Compare the three stepped margin bars side-by-side—a big drop between Gross and Operating points to overhead bloat, while low Gross points to pricing/COGS trouble.",
      bestRule: "Fix **Gross Margin** before scaling ads or hiring—pouring marketing fuel onto a 15% gross margin business accelerates losses.",
      coreMath: "Gross Margin % = (Rev - COGS) / Rev\nOperating Margin % = (Rev - COGS - OpEx) / Rev   |   Net Margin % = Net Income / Rev",
      pitfall: "Confusing **Markup** (`(Price - Cost) / Cost`) with **Margin** (`(Price - Cost) / Price`)—a 50% markup on a $100 item ($150 price) is only a **33.3% Gross Margin**, not 50%!",
      prompts: {
        plain: "Compute Gross Margin %, Operating Margin %, Net Margin %, and Markup % for each product/service line below. Identify which offerings carry the business and which ones lose money once indirect overhead is allocated.",
        sheets: "=(Price - DirectCost) / Price  // Gross Margin %\n=(Price - DirectCost) / DirectCost  // Markup % (never confuse with Margin!)",
        python: "gm = (rev - cogs) / rev\nop_m = (rev - cogs - opex) / rev\nnet_m = net_inc / rev",
        sql: "SELECT product_line, ROUND(100.0*(rev-cogs)/NULLIF(rev,0),1) AS gm_pct,\n  ROUND(100.0*(rev-cogs-opex)/NULLIF(rev,0),1) AS op_margin_pct FROM pnl_by_line;",
        audit: "Check that COGS includes all true direct fulfillment costs: payment processing fees, hosting/API usage per customer, contractor labor directly tied to delivery, packaging, and refund/chargeback rates."
      }
    },
    {
      id: "breakeven-contribution", num: "58", chapter: "ch-11", level: "Intermediate", chartId: "term_42_breakeven",
      title: "Break-Even Volume & Contribution Margin",
      tldr: "The exact number of units (or monthly revenue dollars) needed before your business stops losing money and starts generating profit.",
      inDepth: "**Contribution Margin** (`Unit Price - Direct Variable Cost`) is the exact dollar amount each additional sale contributes toward paying off fixed monthly overhead (rent, base salaries, software, insurance).\n\nDividing **Total Monthly Fixed Costs** by Unit Contribution Margin gives your **Break-Even Volume**. Knowing this exact threshold tells you immediately how many clients, SaaS seats, or units you must move each month before earning your first dollar of true profit—and how much breathing room your **Margin of Safety** provides.",
      whatToLookFor: "Find the exact intersection point where the rising Total Revenue line crosses above the Total Cost line—everything to the right is profit.",
      bestRule: "Know your exact **Break-Even Revenue** (`Fixed Costs / Gross Margin %`) and test how a 10-15% price increase drops your break-even hurdle dramatically.",
      coreMath: "Unit Contribution Margin (CM) = Price - Variable_Cost\nBreak-Even Units = Fixed_Costs / CM   |   Break-Even Revenue = Fixed_Costs / (CM / Price)",
      pitfall: "Forgetting to include **fair owner compensation** inside Fixed Costs—a business that 'breaks even' only because the founder works 60 hours/week for $0 isn't actually profitable.",
      prompts: {
        plain: "Calculate my Unit Contribution Margin, Contribution Margin %, monthly Break-Even Units, Break-Even Revenue, and Margin of Safety % from my fixed and variable costs below. Show a sensitivity table for +/- 10% price changes.",
        sheets: "=FixedCosts / (UnitPrice - UnitVarCost)  // Break-Even Units\n=(CurrentRev - BreakEvenRev) / CurrentRev  // Margin of Safety %",
        python: "cm = price - var_cost\nbe_units = fixed_costs / cm\nbe_rev = fixed_costs / (cm / price)\nmargin_of_safety = (actual_rev - be_rev) / actual_rev",
        sql: "SELECT product, ROUND(fixed_mo / NULLIF(price - var_cost, 0), 1) AS breakeven_units,\n  ROUND(fixed_mo / NULLIF((price - var_cost)/NULLIF(price, 0), 0), 2) AS breakeven_rev FROM unit_econ;",
        audit: "Verify that 'fixed costs' include realistic owner salary, quarterly tax reserves, annual software/insurance renewals divided by 12, and periodic equipment replacement."
      }
    },
    {
      id: "burn-rate-runway", num: "59", chapter: "ch-11", level: "Intermediate", chartId: "term_43_runway",
      title: "Burn Rate, Cash Runway & Default Alive",
      tldr: "Gross Burn is total cash out per month; Net Burn is cash out minus cash in. Dividing bank cash by Net Burn gives your survival clock.",
      inDepth: "For any indie studio, startup, or early-stage business, **Cash Runway** (`Cash Balance / Monthly Net Burn`) is oxygen. Distinguish **Gross Burn** (total monthly cash outflows) from **Net Burn** (`Cash Outflows - Cash Inflows`).\n\nPaul Graham's classic **Default Alive vs. Default Dead** test asks: *assuming current expenses and realistic revenue growth continue, will you reach profitability before cash hits zero—without needing external rescue capital?* Start cutting costs or raising cash at **9-12 months of runway**, never at 2 months.",
      whatToLookFor: "Compare the Base Case runway line hitting $0 in Month 14 against the trimmed Burn Case curving upward into positive cash flow (Default Alive).",
      bestRule: "Model runway with **collected cash receipts** (not booked contracts) and treat **3-4 months of cash** as your hard floor—not zero.",
      coreMath: "Net Monthly Burn = Monthly Cash Outflows - Monthly Cash Receipts\nCash Runway (Months) = Unrestricted Cash / Net Monthly Burn (if Net Burn > 0)",
      pitfall: "Computing runway on a single unusually strong launch month—when normal baseline monthly revenue is 50% lower.",
      prompts: {
        plain: "Build a 12-month monthly cash-flow runway forecast from my current unrestricted cash, fixed monthly burn, variable costs, and conservative/base/upside revenue paths. Identify the exact month cash crosses my 3-month floor and check if I am Default Alive.",
        sheets: "=CashBalance / MAX(0.01, MonthlyOutflows - MonthlyCashIn)  // Static Runway Months\n=PrevCash + CashIn - CashOut  // Rolling 12-Month Cash Balance Row",
        python: "net_burn = cash_out - cash_in\nrunway_mo = float('inf') if net_burn <= 0 else cash / net_burn",
        sql: "SELECT month, cash_in, cash_out, (cash_in - cash_out) AS net_cf,\n  :start_cash + SUM(cash_in - cash_out) OVER (ORDER BY month) AS ending_cash\nFROM monthly_forecast;",
        audit: "Exclude customer deposits, sales tax collected, and reserved payroll/income taxes from 'Unrestricted Cash'—spending tax cash is a fast path to legal trouble."
      }
    },
    {
      id: "unit-economics-cac-ltv", num: "60", chapter: "ch-11", level: "Advanced", chartId: "term_44_cac_ltv",
      title: "Unit Economics (CAC, LTV & Payback Period)",
      tldr: "Acquiring customers only works if Lifetime Gross Profit (LTV) comfortably exceeds Acquisition Cost (CAC)—and pays back fast enough for your cash.",
      inDepth: "**CAC (Customer Acquisition Cost)** is total sales + marketing spend divided by new paid customers acquired. **LTV (Lifetime Value)** must always be calculated on **Gross Margin dollars**—never raw top-line revenue: `LTV ≈ (Monthly ARPU * Gross Margin %) / Monthly Churn Rate`.\n\nA classic rule of thumb is **LTV:CAC >= 3:1** with **CAC Payback < 12 months** (especially for bootstrapped businesses without VC cash). Even a 5:1 LTV:CAC will bankrupt a cash-constrained company if Payback takes 30 months!",
      whatToLookFor: "See the upfront negative CAC bar climbing steadily by monthly Gross Margin dollars until crossing $0 at the Payback Month mark.",
      bestRule: "Track **Paid CAC separately from Organic traffic**—blending free organic signups hides unprofitable ad campaigns.",
      coreMath: "CAC = Paid Sales & Marketing Spend / New Paid Customers\nGross-Margin LTV = (ARPU * Gross_Margin%) / Monthly_Churn\nCAC Payback (Months) = CAC / (ARPU * Gross_Margin%)",
      pitfall: "Computing LTV using gross revenue instead of Gross Margin, or extrapolating 1% early churn into an absurd '8-year customer lifetime' on a 4-month-old product.",
      prompts: {
        plain: "Audit my unit economics from my marketing spend, new paid customers, ARPU, Gross Margin %, and monthly churn below. Compute Paid CAC, Gross-Margin LTV, LTV:CAC ratio, and CAC Payback Months across three churn scenarios.",
        sheets: "=PaidSpend / NewPaidCustomers  // Paid CAC\n=(ARPU * GrossMarginPct) / MonthlyChurn  // Gross-Margin LTV\n=CAC / (ARPU * GrossMarginPct)  // CAC Payback Months",
        python: "cac = paid_spend / new_paid\nltv = (arpu * gm_pct) / monthly_churn\npayback = cac / (arpu * gm_pct)\nratio = ltv / cac",
        sql: "SELECT channel, ROUND(spend/NULLIF(new_cust,0), 2) AS cac,\n  ROUND((arpu*gm)/NULLIF(churn,0), 2) AS ltv,\n  ROUND((spend/NULLIF(new_cust,0))/NULLIF(arpu*gm,0), 1) AS payback_mo FROM acq_channels;",
        audit: "Check whether sales salaries, agency retainers, free-trial hosting costs, and onboarding support hours are properly included inside CAC."
      }
    },

    // ================= CHAPTER 12: PRICING, TAX HYGIENE & RETENTION =================
    {
      id: "value-based-pricing", num: "61", chapter: "ch-12", level: "Intermediate", chartId: "term_45_pricing",
      title: "Value-Based vs. Cost-Plus Pricing",
      tldr: "Cost-plus pricing caps your upside at your costs; value-based pricing anchors on the measurable economic problem you solve—and price is your highest-leverage profit lever.",
      inDepth: "Because a **10% price increase** flows nearly **100% straight to operating profit** (zero extra COGS!), pricing is usually 2-4x more powerful for net profit than cutting overhead or chasing 10% more volume.\n\n**Cost-Plus Pricing** (`Cost * (1 + Markup)`) is simple but leaves huge value on the table for specialized software, design, or consulting. **Value-Based Pricing** asks what measurable time saved, revenue gained, or risk avoided the buyer gets—and uses 3 clear **Good / Better / Best tiers** to let different budgets self-select cleanly.",
      whatToLookFor: "Compare how a modest +10% price lift multiplies Operating Profit far more dramatically than a +10% volume bump (which drags COGS up too).",
      bestRule: "Calculate the **Break-Even Volume Drop** before raising prices—on a 40% gross margin product, a +10% price hike still increases profit even if you lose up to 20% of volume!",
      coreMath: "Max Tolerable Volume Drop % for Price Hike ΔP = 1 - (Old_CM / New_CM)\nExample: Price $100, Cost $60 (CM=$40). Raise to $110 (CM=$50) => 1 - 40/50 = 20% drop still breaks even!",
      pitfall: "Competing strictly on lowest price against large-scale incumbents—a race to the bottom with zero margin left for support or growth.",
      prompts: {
        plain: "Evaluate a 10% and 20% price increase on my offering below: calculate the exact Break-Even Volume Drop % (how many sales I could lose and still earn identical gross profit) and design a 3-tier Good/Better/Best pricing structure anchored on buyer outcomes.",
        sheets: "=1 - ((OldPrice - VarCost) / (NewPrice - VarCost))  // Max Volume Loss % to Keep Same Gross Profit",
        python: "old_cm = price - var_cost\nfor pct in [0.10, 0.15, 0.20]:\n    new_cm = price*(1+pct) - var_cost\n    max_drop = 1 - old_cm / new_cm",
        sql: "SELECT price_hike_pct, ROUND((1 - (price-vc)/NULLIF(price*(1+price_hike_pct)-vc, 0))*100, 1) AS max_vol_loss_pct FROM price_tests;",
        audit: "Check if grandfathered legacy users or heavy discounting are dragging Realized Average Selling Price (ASP) far below list price."
      }
    },
    {
      id: "quarterly-taxes-ledger", num: "62", chapter: "ch-12", level: "Intermediate", chartId: "term_46_quarterly_tax",
      title: "Quarterly Estimated Taxes & Separate Ledger",
      tldr: "When no employer withholds taxes from your freelance or indie income, automatically sweep a tax % from every paid invoice into a separate vault.",
      inDepth: "One of the most painful rookie mistakes for freelancers, indie devs, and small-business owners is spending 100% of gross revenue and getting hit with a large year-end tax bill plus underpayment penalties.\n\nTwo simple habits prevent most of these surprises: (1) maintain a **strictly separate business checking & card** (clean bookkeeping and legal hygiene—never commingle personal groceries with business expenses), and (2) automatically transfer a conservative **tax reserve percentage** (often 25-35% of net business profit in the US, covering both income and self-employment taxes—confirm your exact rate and quarterly due dates with a CPA!) into a dedicated tax savings account the day every payment clears.",
      whatToLookFor: "See every incoming invoice split cleanly at the gate: Operating Cash vs. locked Tax Reserve Vault draining smoothly on each quarterly due date.",
      bestRule: "Open a dedicated **business checking account + separate Tax Reserve savings sub-account** on Day 1—never treat tax money as spendable cash.",
      coreMath: "Quarterly Tax Reserve = (Gross Business Receipts - Deductible Business Expenses) * Est_Combined_Tax_Rate\nUS Safe Harbor Check: Verify current IRS prior-year % safe harbor rules with a CPA.",
      pitfall: "Waiting until April to sort 12 months of mixed personal/business bank statements—missing legitimate deductions and risking underpayment penalties.",
      prompts: {
        plain: "Build a quarterly estimated tax reserve tracker for my self-employed/indie income and deductible expenses below using my estimated combined income + self-employment tax rate (which I will confirm with a CPA). Show exact monthly sweep amounts and quarterly payment totals. Educational template only, not tax advice.",
        sheets: "=MAX(0, (QtrRevenue - QtrDeductibleExp) * EstTaxRate)  // Quarterly Tax Reserve\n=SUMIFS(LedgerAmt, Bucket, \"Deductible\")  // Clean Deduction Total",
        python: "net_profit = max(0.0, qtr_rev - qtr_exp)\ntax_reserve = net_profit * est_combined_rate",
        sql: "SELECT DATE_TRUNC('quarter', dt) AS qtr,\n  SUM(CASE WHEN kind='REV' THEN amt ELSE 0 END) AS rev,\n  SUM(CASE WHEN kind='EXP' THEN amt ELSE 0 END) AS exp,\n  ROUND(GREATEST(0, SUM(CASE WHEN kind='REV' THEN amt ELSE -amt END)) * :tax_rate, 2) AS tax_reserve\nFROM biz_ledger GROUP BY 1 ORDER BY 1;",
        audit: "Check my bookkeeping setup for common compliance gaps: mixed personal/business transactions, missing receipts for deductions, uncollected sales/VAT tax obligations by state/country, and missed quarterly installment dates."
      }
    },
    {
      id: "ar-aging-invoicing", num: "63", chapter: "ch-12", level: "Intermediate", chartId: "term_47_ar_aging",
      title: "Accounts Receivable Aging & Invoice Terms",
      tldr: "An unpaid invoice isn't revenue in the bank—collectability drops steeply once invoices pass 60-90 days overdue.",
      inDepth: "Every day an invoice sits unpaid, you are extending an interest-free loan to your customer—and historical collection data shows odds of collecting drop dramatically after 60-90+ days.\n\nAn **AR Aging Report** buckets every open invoice into `Current`, `1-30 Days`, `31-60 Days`, `61-90 Days`, and `90+ Days` overdue. Clean contract terms prevent aging before it starts: require **30-50% upfront deposit** on custom work, milestone billing, automated reminders at -3 / +1 / +7 / +15 days, and pause new deliverables whenever an invoice exceeds 30 days overdue.",
      whatToLookFor: "See open invoice dollars shift from healthy green (Current) through blue (1-30d) into amber (31-60d) and red danger (60d+ overdue).",
      bestRule: "Collect **upfront deposits** and bill on **milestones**, automate polite reminders, and review your **AR Aging buckets every Friday**.",
      coreMath: "Overdue % = Sum(Invoices Past Due Date) / Total Open AR\nBad Debt Allowance = Sum(Bucket_Balance_i * Historical_Default_Rate_i)",
      pitfall: "Continuing to ship months of extra work for a client who already owes two overdue invoices—compounding your loss.",
      prompts: {
        plain: "Categorize my open invoices below into an AR Aging summary (Current, 1-30, 31-60, 61-90, 90+ days overdue), calculate % overdue and weighted average days late, and draft 3 calm, professional follow-up reminder emails (Day +3, Day +15, Day +30).",
        sheets: "=TODAY() - DueDate  // Days Overdue\n=SUMIFS(Amt, DaysOverdue, \">30\", DaysOverdue, \"<=60\")  // 31-60d Bucket",
        python: "df['days_late'] = (pd.Timestamp.today() - df['due_date']).dt.days\nbins = [-float('inf'), 0, 30, 60, 90, float('inf')]\nlabels = ['Current', '1-30d', '31-60d', '61-90d', '90d+']\naging = df.groupby(pd.cut(df['days_late'], bins, labels=labels), observed=False)['amount'].sum()",
        sql: "SELECT CASE WHEN CURRENT_DATE <= due_date THEN 'Current' WHEN CURRENT_DATE - due_date <= 30 THEN '1-30d'\n  WHEN CURRENT_DATE - due_date <= 60 THEN '31-60d' WHEN CURRENT_DATE - due_date <= 90 THEN '61-90d'\n  ELSE '90d+' END AS bucket,\n  COUNT(*) AS inv_cnt, ROUND(SUM(amount), 2) AS open_ar\nFROM invoices WHERE paid_date IS NULL GROUP BY 1;",
        audit: "Check if a single client represents >30% of open AR or >25% of annual revenue (concentration risk), and verify written payment terms and late-fee/work-stoppage clauses exist before kickoff."
      }
    },
    {
      id: "cohort-retention-churn", num: "64", chapter: "ch-12", level: "Advanced", chartId: "term_48_cohorts",
      title: "Cohort Retention & Churn Compounding",
      tldr: "A 5% monthly churn rate sounds small until you compound it: you lose nearly half (46%) of your customer base every single year.",
      inDepth: "Blended overall revenue can look flat or growing while a leaky bucket silently kills a subscription business underneath. **Cohort Retention Analysis** groups customers by the month they signed up and tracks what % remain active in Month 1, 2, 3, 6, and 12.\n\nWatch how **monthly churn compounds**: `Annual Retention = (1 - Monthly_Churn)^12`. At 2% monthly churn, you keep 78.5% after a year; at 5% monthly churn, you keep only **54.0%**; at 10% monthly churn, **72% of customers vanish every year**! Always look for retention curves that **flatten out** into a stable core rather than sliding linearly to zero.",
      whatToLookFor: "Compare a healthy flattening cohort curve (retaining ~65% long-term) against a leaky-bucket curve sliding straight toward 0%.",
      bestRule: "Track both **Logo Churn** (% of customers leaving) and **Net Dollar Retention (NDR)** (existing cohort revenue including upgrades minus churn — NDR > 100% compounds organically!).",
      coreMath: "Annual Retained Fraction = (1 - Monthly_Churn)^12\nNet Dollar Retention (NDR) = (Start_MRR + Expansion - Contraction - Churn) / Start_MRR",
      pitfall: "Adding rapid new-user acquisition to mask 8-10% monthly churn—once ad costs rise, revenue hits a hard ceiling (`New MRR / Churn Rate`) and stalls.",
      prompts: {
        plain: "Analyze my subscription cohort table below: compute monthly logo churn, compounded annual retention `(1 - m)^12`, Net Dollar Retention (NDR), and the exact steady-state MRR ceiling (`New Monthly MRR / Monthly Churn`) if acquisition stays constant.",
        sheets: "=POWER(1 - MonthlyChurn, 12)  // Annual Retention Rate\n=NewMonthlyMRR / MonthlyChurn  // Steady-State MRR Ceiling\n=(StartMRR + Expansion - Contraction - ChurnMRR) / StartMRR  // Net Dollar Retention",
        python: "annual_ret = (1 - m_churn) ** 12\nmrr_ceiling = new_mrr / m_churn\nndr = (start_mrr + expansion - contraction - churn_mrr) / start_mrr",
        sql: "WITH c AS (\n  SELECT cohort_mo, period_num, COUNT(DISTINCT user_id) AS active\n  FROM user_activity GROUP BY 1, 2\n)\nSELECT cohort_mo, period_num, active,\n  ROUND(100.0 * active / NULLIF(FIRST_VALUE(active) OVER (PARTITION BY cohort_mo ORDER BY period_num), 0), 1) AS ret_pct\nFROM c ORDER BY 1, 2;",
        audit: "Separate voluntary cancellations from involuntary failed-card churn (dunning fixes can recover 20-40% of failed payments), and check if annual prepaid plans are distorting short-term monthly churn."
      }
    },

    // ================= CHAPTER 13: CORPORATE VALUATION & MULTIPLES =================
    {
      id: "enterprise-value", num: "65", chapter: "ch-13", level: "Advanced", chartId: "term_49_ev",
      title: "Enterprise Value (EV) vs. Market Cap",
      tldr: "Market Cap only prices the equity; Enterprise Value prices the entire business takeover cost—including debt you inherit minus cash in the register.",
      inDepth: "Imagine buying a house for $100,000 down, inheriting a $400,000 mortgage, and finding $20,000 cash on the kitchen table. The house didn't cost $100,000—it effectively cost **$480,000** (`$100k + $400k - $20k`).\n\nThat is **Enterprise Value (`EV = Market Cap + Total Debt + Preferred + Minority Interest - Cash & Short-Term Investments`)**. Because **Market Cap** ignores debt completely, comparing two companies on P/E when one is debt-free and the other is buried in leverage is misleading. Always pair **EV** with unlevered metrics (`EV / Revenue`, `EV / EBIT`, `EV / Unlevered FCF`)—never mix Market Cap with EBIT or EV with Net Income!",
      whatToLookFor: "Follow the Enterprise Value waterfall from $100B Market Cap, adding +$35B Total Debt and subtracting -$15B Cash to arrive at the true $120B takeover price (EV).",
      bestRule: "Match numerator to denominator strictly: **Market Cap** goes with **Equity metrics** (Net Income, Levered FCF); **Enterprise Value** goes with **Firm metrics** (Revenue, EBITDA, EBIT, Unlevered FCF).",
      coreMath: "Enterprise Value (EV) = Market Cap + Total Debt + Preferred Stock + Minority Interest - Unrestricted Cash",
      pitfall: "Computing `EV / Net Income` (mismatch! Net Income is already *after* interest paid to debt holders) or ignoring debt when screening 'cheap' P/E stocks.",
      prompts: {
        plain: "Compute Market Cap, Enterprise Value (EV), Net Debt, EV/EBIT, and EV/FCF for the two peer companies below, showing why their headline P/E ratios tell a completely different story once balance-sheet debt and cash are accounted for. Educational valuation only, not investment advice.",
        sheets: "=SharePrice * DilutedShares  // Market Cap\n=MarketCap + TotalDebt + Pref + MinInt - Cash  // Enterprise Value (EV)\n=EV / FCF  // Debt-Aware Cash Flow Multiple",
        python: "ev = mkt_cap + total_debt + pref + min_int - cash\nev_ebit = ev / ebit\nev_fcf = ev / fcf",
        sql: "SELECT ticker, mkt_cap, (mkt_cap + total_debt + pref + min_int - cash) AS ev,\n  ROUND((mkt_cap + total_debt + pref + min_int - cash) / NULLIF(ebit, 0), 1) AS ev_ebit FROM peers;",
        audit: "Check the balance sheet notes for operating lease liabilities, convertible bonds, underfunded pensions, and restricted cash that belong in true Enterprise Value."
      }
    },
    {
      id: "pe-forward-peg", num: "66", chapter: "ch-13", level: "Advanced", chartId: "term_50_pe_peg",
      title: "P/E, Forward P/E, Earnings Yield & PEG",
      tldr: "P/E shows how many years of current earnings you're paying upfront—invert it (`1 / P/E`) to see Earnings Yield, and check growth + debt before calling any multiple cheap.",
      inDepth: "The **Price-to-Earnings (P/E)** ratio (`Share Price / EPS`) is the most quoted shorthand in markets. Inverting it gives the **Earnings Yield** (`E/P = 1 / P/E`): a 20x P/E implies a 5.0% initial earnings yield; a 40x P/E implies only 2.5%.\n\n**Trailing P/E** uses actual past 12-month earnings (hard facts, backward-looking); **Forward P/E** uses analyst estimates (forward-looking, often optimistic); **PEG** (`P/E ÷ expected annual EPS growth in whole percent`, e.g. 15, not 0.15) roughly adjusts for growth—though PEG breaks down completely for cyclical stocks, negative earnings, or debt-heavy companies.",
      whatToLookFor: "Compare implied Earnings Yield (1 / P/E) across 10x, 20x, and 40x P/E multiples directly against an illustrative 4.5% Treasury yield baseline.",
      bestRule: "Flip any P/E upside down into **Earnings Yield (`1 / P/E`)** and **FCF Yield (`FCF / EV`)** so you can compare it directly to bond yields and hurdle rates.",
      coreMath: "P/E = Share Price / Diluted EPS   |   Earnings Yield = 1 / (P/E)\nPEG = P/E ÷ expected annual EPS growth in whole percent (e.g. 15, not 0.15)",
      pitfall: "Buying cyclical companies (commodities, shipping, autos) at their 'cheapest' 4x P/E right at the top of a boom—just before earnings collapse and the P/E jumps to 40x.",
      prompts: {
        plain: "Compare Trailing P/E, Forward P/E, Earnings Yield (`1/PE`), FCF Yield (`FCF/EV`), and 5-year historical median P/E for the companies below. Flag any big gap between GAAP EPS and Non-GAAP 'Adjusted' EPS. Educational analysis only.",
        sheets: "=Price / DilutedEPS  // Trailing P/E\n=1 / PE_Ratio  // Earnings Yield %\n=PE_Ratio / GrowthWholePct  // PEG = P/E / expected annual EPS growth in whole percent (e.g. 15, not 0.15)",
        python: "pe = price / eps\nearnings_yield = 1 / pe\npeg = pe / eps_growth_whole_pct  # whole percent (e.g. 15, not 0.15)",
        sql: "SELECT ticker, ROUND(price/NULLIF(eps_ttm,0), 1) AS pe_ttm,\n  ROUND(eps_ttm/NULLIF(price,0)*100, 2) AS earnings_yield_pct,\n  ROUND((price/NULLIF(eps_ttm,0))/NULLIF(eps_growth_whole_pct,0), 2) AS peg FROM stocks;",
        audit: "Inspect the gap between GAAP Diluted EPS and management's 'Adjusted EPS'—recurring stock-based compensation and 'restructuring' charges stripped out every single year are real economic costs."
      }
    },
    {
      id: "ebitda-vs-fcf", num: "67", chapter: "ch-13", level: "Advanced", chartId: "term_51_ebitda_fcf",
      title: "EBITDA vs. Free Cash Flow (FCF) Reality",
      tldr: "EBITDA ignores interest, taxes, working capital, and capital equipment replacement—Free Cash Flow shows what owners can actually spend.",
      inDepth: "**EBITDA** (`Operating Income + Depreciation + Amortization`) is widely used by bankers to compare operating scale across different tax/debt structures. But as Charlie Munger famously warned, treating EBITDA as real cash flow pretends **machines never wear out, taxes don't exist, and debt is free**.\n\nIn capital-intensive industries (telecom, airlines, manufacturing, cloud data centers), **Maintenance CapEx** consumes a large share of EBITDA every single year. **Free Cash Flow (`Operating Cash Flow - CapEx`)**—and even stricter, **FCF minus Stock-Based Compensation**—reveals the actual cash left over to repay debt, fund dividends, buy back shares, or reinvest.",
      whatToLookFor: "Watch the tall EBITDA bar shrink step-by-step after Taxes, Interest, Working Capital, CapEx, and Stock-Based Comp down to true Owner FCF.",
      bestRule: "Always compare **EBITDA alongside Free Cash Flow**—a wide, permanent chasm between high EBITDA and negative FCF is a major warning sign.",
      coreMath: "EBITDA = EBIT + Depreciation + Amortization\nFree Cash Flow (FCF) = Operating Cash Flow - CapEx\nOwner FCF (Strict) = FCF - Stock-Based Compensation (SBC)",
      pitfall: "Trusting management's 'Adjusted EBITDA' that adds back stock-based compensation, marketing costs, or recurring 'one-time' restructuring charges every single quarter.",
      prompts: {
        plain: "Build a clean bridge from Reported EBITDA down to Free Cash Flow (OCF - CapEx) and FCF-ex-SBC using the financial statement lines below. Calculate FCF / EBITDA conversion % and explain where the gap goes. Educational analysis only.",
        sheets: "=EBIT + Depreciation + Amortization  // EBITDA\n=OCF - CapEx  // Free Cash Flow\n=(OCF - CapEx - SBC) / Revenue  // Strict Owner FCF Margin %",
        python: "fcf = ocf - capex\nfcf_ex_sbc = fcf - sbc\nfcf_to_ebitda = fcf / ebitda",
        sql: "SELECT ticker, ebitda, (ocf - capex) AS fcf, (ocf - capex - sbc) AS owner_fcf,\n  ROUND((ocf - capex) / NULLIF(ebitda, 0) * 100, 1) AS fcf_conv_pct FROM financials;",
        audit: "Check whether management capitalizes normal operating costs (like routine software dev or customer acquisition) into CapEx to artificially inflate both EBITDA and Operating Cash Flow."
      }
    },
    {
      id: "roic-moats", num: "68", chapter: "ch-13", level: "Advanced", chartId: "term_52_roic",
      title: "Return on Invested Capital (ROIC) & Moats",
      tldr: "Growth only creates value when a business earns a higher Return on Invested Capital (ROIC) than its cost of funding that capital (WACC).",
      inDepth: "Revenue growth by itself can actually **destroy** shareholder value if a company spends $100 of new capital to earn only $4/year when its financing costs 9%. **ROIC** (`NOPAT / Invested Capital`) measures the exact after-tax cash-generating power of every dollar deployed into the business (debt + equity minus excess cash).\n\nSustained **ROIC > WACC** over 5-10 years is the clearest quantitative fingerprint of a genuine competitive **economic moat** (switching costs, network effects, cost scale, intangible brand).",
      whatToLookFor: "Compare a high-ROIC compounder (22% ROIC vs. 9% WACC -> wide positive value spread) against a value-destroying grower (5.5% ROIC < 9% WACC).",
      bestRule: "Track **ROIC minus WACC (Value Spread)** AND **Incremental ROIC** (`ΔNOPAT / ΔInvested Capital`) to verify whether new reinvested dollars still earn high returns.",
      coreMath: "NOPAT = EBIT * (1 - Effective_Tax_Rate)\nInvested Capital = Total Debt + Total Equity - Excess Cash\nROIC = NOPAT / Average_Invested_Capital   |   Value Creation requires ROIC > WACC",
      pitfall: "Using ROE (Return on Equity) alone—a company can artificially juice ROE simply by piling on dangerous amounts of debt, whereas ROIC includes *both* debt and equity.",
      prompts: {
        plain: "Calculate 3-year NOPAT, Invested Capital, ROIC %, Incremental ROIC %, and ROIC-minus-WACC spread from the financials below. Compare ROIC vs. ROE to check whether high ROE is driven by true business quality or financial leverage. Educational analysis only.",
        sheets: "=EBIT * (1 - TaxRate) / (TotalDebt + Equity - ExcessCash)  // ROIC\n=(NOPAT_Now - NOPAT_Prior) / (InvCap_Now - InvCap_Prior)  // Incremental ROIC",
        python: "nopat = ebit * (1 - tax_rate)\ninv_cap = total_debt + equity - excess_cash\nroic = nopat / inv_cap\nvalue_spread = roic - wacc",
        sql: "SELECT fy, ROUND((ebit*(1-tax_rate)) / NULLIF(debt+equity-cash, 0) * 100, 1) AS roic_pct,\n  ROUND(net_inc / NULLIF(equity, 0) * 100, 1) AS roe_pct FROM fundamentals ORDER BY fy;",
        audit: "Check if large goodwill write-downs artificially shrank Invested Capital (making current ROIC look deceptively high) or if R&D/leases are distorting capital intensity."
      }
    },

    // ================= CHAPTER 14: DCF, WACC & SENSITIVITY MODELING =================
    {
      id: "dcf-terminal-value", num: "69", chapter: "ch-14", level: "Expert", chartId: "term_53_dcf",
      title: "Discounted Cash Flow (DCF) & Terminal Value",
      tldr: "A business is worth the present value of all future free cash flows it will produce—but handle Terminal Value carefully because it is commonly 65–80% of value; if it exceeds ~80%, your explicit forecast is doing too little work.",
      inDepth: "A **Discounted Cash Flow (DCF)** model estimates intrinsic Enterprise Value in two parts: (1) the present value of explicit 5-to-10 year projected Unlevered Free Cash Flows discounted back at **WACC**, plus (2) the present value of the **Terminal Value** (value beyond Year N), estimated via either the **Gordon Growth Perpetuity** (`FCF_N * (1 + g) / (WACC - g)`) or a conservative Exit Multiple.\n\nThen bridge from Enterprise Value to Implied Equity Value per Share: `(EV - Total Debt + Cash) / Diluted Shares`. Treat a DCF as a **sanity check of embedded market expectations** (Reverse DCF: what growth does the current price imply?), not a crystal ball.",
      whatToLookFor: "See discounted cash-flow bars shrinking by time-value-of-money each year—and notice how huge the Terminal Value slice is on the right.",
      bestRule: "Run a **Reverse DCF** (solve for the growth rate required to justify today's price) and cap g at or below long-run nominal GDP growth (~4%), and in practice use ~2–3% (inflation / risk-free proxy).",
      coreMath: "EV = Sum_{t=1..N} [ FCF_t / (1 + WACC)^t ] + [ FCF_N*(1 + g) / (WACC - g) ] / (1 + WACC)^N\nImplied Share Value = (EV - Total Debt + Cash) / Fully Diluted Shares",
      pitfall: "Setting terminal growth `g` to 5-6% (implying the company eventually grows larger than the entire global economy) or forgetting to deduct net debt and stock-option dilution.",
      prompts: {
        plain: "Build a clean 5-year Unlevered DCF model using my projected Free Cash Flows, WACC, terminal growth rate (<= 3%), net debt, and diluted share count below. Report PV of Explicit FCFs, PV of Terminal Value (% of total EV), implied Exit EV/FCF multiple, and Reverse-DCF implied growth rate. Educational modeling only.",
        sheets: "=NPV(WACC, FCF1:FCF5) + (FCF5*(1+g)/(WACC-g)) / POWER(1+WACC, 5)  // DCF Enterprise Value\n=(EV - Debt + Cash) / DilutedShares  // Implied Value per Share",
        python: "pv_exp = sum(cf / ((1 + wacc)**(i+1)) for i, cf in enumerate(fcfs))\ntv = fcfs[-1] * (1 + g) / (wacc - g)\npv_tv = tv / ((1 + wacc)**len(fcfs))\nev = pv_exp + pv_tv; tv_share = pv_tv / ev",
        sql: "SELECT ROUND(SUM(fcf / POWER(1 + :wacc, yr)) + (:fcf_n*(1+:g)/NULLIF(:wacc-:g, 0))/POWER(1+:wacc, :n), 2) AS dcf_ev FROM fcf_proj;",
        audit: "Cross-check the DCF by verifying: (1) Terminal Value share (commonly 65–80% of value; if it exceeds ~80%, your explicit forecast is doing too little work), (2) implied Terminal EV/FCF multiple `(1+g)/(WACC-g)` stays realistic, (3) SBC dilution is deducted, and (4) mid-year vs. end-of-year discounting is consistent."
      }
    },
    {
      id: "wacc-discount-rate", num: "70", chapter: "ch-14", level: "Expert", chartId: "term_54_wacc",
      title: "WACC & Discount Rate Sensitivity",
      tldr: "WACC is the blended hurdle rate demanded by both equity and debt holders—and moving it by just 1% can swing a valuation by 15-25%.",
      inDepth: "A dollar 10 years from now is worth far less than a dollar today because of time and risk. **WACC (Weighted Average Cost of Capital)** blends the after-tax cost of debt (`K_d * (1 - TaxRate)`) and the cost of equity (`K_e`, often estimated via CAPM: `RiskFree + Beta * EquityRiskPremium`) weighted by their **market values** (never book values!).\n\nBecause high-growth businesses push most of their cash flows far into the future, they have high **equity duration**—meaning a +1-2% rise in interest rates / WACC compresses their present value much harder than a steady near-term cash cow.",
      whatToLookFor: "Watch present value drop steeply as WACC climbs from 7% to 12%—and notice how much sharper the drop is for long-duration cash flows.",
      bestRule: "Use **market-value weights** (Market Cap and Debt market value), keep cash flows and WACC strictly matched (**both nominal** or **both real**), and always test a +/- 1.5% WACC range.",
      coreMath: "WACC = (E / (E + D)) * K_e + (D / (E + D)) * K_d * (1 - TaxRate)\nCAPM Cost of Equity K_e = R_f + Beta * (E[R_m] - R_f)",
      pitfall: "Tweaking Beta or Equity Risk Premium down by 2% just to make a DCF hit a target price you already liked—precision theater!",
      prompts: {
        plain: "Compute Cost of Equity (CAPM), After-Tax Cost of Debt, market-value capital weights, and WACC from the inputs below, then show how Enterprise Value changes across a WACC range from -1.5% to +1.5% in 0.5% steps. Educational modeling only.",
        sheets: "=Rf + Beta * ERP  // Cost of Equity (Ke)\n=(E/(E+D))*Ke + (D/(E+D))*Kd*(1-Tax)  // WACC",
        python: "ke = rf + beta * erp\nwacc = (E/(E+D))*ke + (D/(E+D))*kd*(1 - tax_rate)",
        sql: "SELECT ROUND((1.0*e/NULLIF(e+d, 0))*(rf + beta*erp) + (1.0*d/NULLIF(e+d, 0))*kd*(1-tax), 4) AS wacc FROM cap_structure;",
        audit: "Check whether Cost of Debt uses current market yield-to-maturity (not an outdated 2% historical coupon from 2020), and verify CAPM beta reflects business risk rather than noisy 6-month price swings."
      }
    },
    {
      id: "sensitivity-scenario-tables", num: "71", chapter: "ch-14", level: "Expert", chartId: "term_55_sensitivity",
      title: "Two-Way Sensitivity & Scenario Tables",
      tldr: "Never trust a single-point forecast—map a 5x5 matrix of your two biggest drivers plus Bear, Base, and Bull scenarios.",
      inDepth: "Any forecast that hands you a single number like *'Fair value is $84.37'* or *'You will have $1,243,891'* creates dangerous false precision. Real-world inputs have wide error bars.\n\nA **Two-Way Sensitivity Table** varies your two highest-leverage assumptions across rows and columns (e.g., WACC vs. Terminal Growth, or Price vs. Churn, or Savings Rate vs. Real Return) so you can see immediately **which assumptions actually break the plan** and whether a solid margin of safety holds across reasonable downside cells.",
      whatToLookFor: "Scan the 5x5 color-coded heatmap: green cells show safety margin, amber marks borderline break-even, and red flags downside failure zones.",
      bestRule: "Build **Bear / Base / Bull** scenarios where assumptions move *together* realistically (in a recession, revenue falls AND margins compress AND borrowing costs rise simultaneously).",
      coreMath: "Grid Output(i, j) = Model(Param1_i, Param2_j)   for i in [1..5], j in [1..5]\nMargin of Safety = (Conservative_Cell - Market_Price) / Conservative_Cell",
      pitfall: "Varying trivial variables (like 0.1% office supplies) while ignoring the two monster levers (discount rate, terminal margin, or churn) that drive 85% of variance.",
      prompts: {
        plain: "Build a 5x5 Two-Way Sensitivity Table for my model below varying the two highest-impact assumptions, plus a 3-column Bear / Base / Bull scenario table with realistic correlated stresses. Highlight which exact input creates the largest swing.",
        sheets: "// In Excel: Select grid with formula in top-left corner -> Data -> What-If Analysis -> Data Table (Row Input, Col Input)",
        python: "import pandas as pd\ngrid = pd.DataFrame([[model(r, g) for g in g_vals] for r in wacc_vals], index=wacc_vals, columns=g_vals)",
        sql: "SELECT w.wacc, g.term_g,\n  ROUND(SUM(f.fcf / POWER(1 + w.wacc, f.yr)) + (:fcf5*(1+g.term_g)/(w.wacc-g.term_g))/POWER(1+w.wacc, 5), 1) AS ev\nFROM wacc_vals w CROSS JOIN g_vals g CROSS JOIN fcf_proj f WHERE w.wacc > g.term_g GROUP BY w.wacc, g.term_g;",
        audit: "Check if my 'Bear Case' is actually just a mild slowdown—a true Bear stress should reflect historical recession severity for this specific industry."
      }
    },
    {
      id: "monte-carlo-fat-tails", num: "72", chapter: "ch-14", level: "Expert", chartId: "term_56_monte_carlo",
      title: "Monte Carlo Simulation & Fat-Tail Risk",
      tldr: "Simulating thousands of randomized paths reveals the range of outcomes (10th / 50th / 90th percentiles)—but watch out for Gaussian 'thin-tail' blind spots.",
      inDepth: "Instead of assuming one smooth average return every year, a **Monte Carlo Simulation** runs 1,000 to 10,000 random multi-year paths drawn from return and volatility distributions (or historical block-bootstrapped sequences), revealing both your median outcome and your **10th-percentile downside survival odds**.\n\nThe expert caveat: standard normal (bell-curve) distributions drastically **underestimate real-world crashes ('fat tails')** and multi-year inflation/correlation regimes. Using **historical block bootstrapping** (sampling real multi-year chunks of history) or Student-t fat-tailed shocks gives far more honest stress tests.",
      whatToLookFor: "Read the expanding fan cone: the bold 50th-percentile median sits in the middle, while the lower 10th-percentile edge tests whether your plan survives bad luck.",
      bestRule: "Report **10th, 50th, and 90th percentiles** plus **Probability of Ruin / Shortfall**—and test at least one **fat-tail / block-bootstrap** stress run.",
      coreMath: "Geometric Brownian Step: V_{t+1} = V_t * exp((μ - 0.5*σ^2)*Δt + σ*sqrt(Δt)*Z) - Draw_t\nSurvival Rate = Count(Ending_Bal > 0) / Total_Simulations",
      pitfall: "Seeing '92% success rate' in a Gaussian Monte Carlo and assuming only an 8% chance of trouble—when real-world fat tails, fees, and behavioral panic widen the true failure band.",
      prompts: {
        plain: "Design a 5,000-path Monte Carlo simulation spec for my portfolio/business model below using fat-tailed shocks (or historical block bootstrap) instead of pure normal draws. Output 10th, 25th, 50th, 75th, and 90th percentile outcomes plus shortfall probability. Educational simulation only.",
        sheets: "=PrevVal * EXP((MeanRet - 0.5*Vol^2) + Vol*NORM.S.INV(RAND())) - AnnualDraw  // 1-step lognormal path",
        python: "import numpy as np\nrng = np.random.default_rng(42)\n# Student-t (df=5) captures heavier crash tails; lognormal exp() prevents negative balances\nshocks = rng.standard_t(df=5, size=(5000, years)) * (vol / np.sqrt(5/3))\npaths = start_bal * np.cumprod(np.exp((mean_ret - 0.5 * vol**2) + shocks), axis=1)\np10, p50, p90 = np.percentile(paths[:, -1], [10, 50, 90])",
        sql: "-- Summarize pre-simulated Monte Carlo runs into percentile fan cone\nSELECT yr, PERCENTILE_CONT(0.10) WITHIN GROUP (ORDER BY bal) AS p10,\n  PERCENTILE_CONT(0.50) WITHIN GROUP (ORDER BY bal) AS p50,\n  PERCENTILE_CONT(0.90) WITHIN GROUP (ORDER BY bal) AS p90 FROM mc_paths GROUP BY yr;",
        audit: "Check if the simulation forgot annual fees, taxes on withdrawals, inflation drift, or correlation spikes during crash years—any omitted drag shifts the 10th percentile sharply lower."
      }
    },

    // ================= CHAPTER 15: QUANT RISK & ACCOUNTING RED FLAGS =================
    {
      id: "sharpe-sortino", num: "73", chapter: "ch-15", level: "Expert", chartId: "term_57_sharpe",
      title: "Sharpe, Sortino & Risk-Adjusted Return",
      tldr: "High return earned with stomach-churning risk isn't automatically better—Sharpe measures excess return per unit of total volatility; Sortino penalizes only *downside* drops.",
      inDepth: "Comparing a 12% return to a 9% return without looking at risk is half the story. The **Sharpe Ratio** (`(Portfolio Return - Risk-Free Rate) / Total Volatility`) measures how much extra return above safe Treasury bills you earned per unit of bumpy variance.\n\nBecause Sharpe treats upside price surges as 'risk' just like crashes, the **Sortino Ratio** (`(Portfolio Return - Target Return) / Downside Deviation`) improves on it by penalizing **only negative downside volatility**. Remember to annualize monthly ratios by multiplying by `sqrt(12)` (or daily by `sqrt(252)`).",
      whatToLookFor: "Compare Asset A (higher raw return but huge wild swings -> lower Sharpe) against Portfolio B (steady risk-adjusted slope -> higher Sharpe & Sortino).",
      bestRule: "Always inspect **Sharpe, Sortino, AND Max Drawdown together**—short-volatility strategies (like selling naked options) can show fake 2.0+ Sharpe ratios for years right before blowing up overnight.",
      coreMath: "Annualized Sharpe = ((R_p - R_f) / σ_p) * sqrt(Periods_Per_Year)\nSortino = (R_p - R_target) / σ_downside   (only returns < R_target enter σ_downside)",
      pitfall: "Computing Sharpe Ratio with `R_f = 0%` instead of subtracting the risk-free rate (using whatever the current short-term T-bill yield is)—or comparing a monthly Sharpe against an annualized Sharpe without the `sqrt(12)` scaling factor.",
      prompts: {
        plain: "Compute Annualized Return (CAGR), Volatility, Risk-Free Excess Return, Annualized Sharpe Ratio, Sortino Ratio, and Max Drawdown for the return series below, and explain whether higher raw return actually compensated for extra downside risk. Educational analysis only.",
        sheets: "=(AVERAGE(MoRets) - Rf_Mo) / STDEV.S(MoRets) * SQRT(12)  // Annualized Sharpe\n=(AVERAGE(MoRets) - Rf_Mo) / SQRT(AVERAGE(IF(MoRets<Rf_Mo,(MoRets-Rf_Mo)^2,0))) * SQRT(12)  // Sortino",
        python: "excess = r - rf_period\nsharpe = (excess.mean() / excess.std(ddof=1)) * np.sqrt(12)\ndownside = np.sqrt(np.mean(np.minimum(0, excess) ** 2))\nsortino = (excess.mean() / downside) * np.sqrt(12)",
        sql: "SELECT strategy,\n  ROUND(((AVG(mo_ret) - :rf_mo) / NULLIF(STDDEV_SAMP(mo_ret), 0)) * SQRT(12), 2) AS ann_sharpe\nFROM strat_returns GROUP BY strategy;",
        audit: "Check if the return series is smoothed (illiquid private assets appraised quarterly hide true volatility and artificially inflate Sharpe) or suffers from short-vol negative skewness (frequent small gains, rare catastrophic losses)."
      }
    },
    {
      id: "kelly-criterion-sizing", num: "74", chapter: "ch-15", level: "Expert", chartId: "term_58_kelly",
      title: "Kelly Criterion & Fractional Position Sizing",
      tldr: "Betting too big turns even a winning edge into negative expected log growth—Full Kelly maximizes long-run growth; Half-Kelly keeps ~75% of the growth rate with ~25% of the variance; Quarter-Kelly keeps ~44% of the growth rate with ~6% of the variance.",
      inDepth: "In repeated uncertain bets with a genuine positive edge, the **Kelly Criterion** (`f* = (b*p - q) / b`, where `p` = win probability, `q = 1 - p`, and `b` = net win-to-loss payoff ratio) gives the exact fraction of capital maximizing long-term geometric growth.\n\nHere's the crucial insight: **betting 2x Kelly drops your long-term compound growth rate all the way to ZERO** (and above 2x Kelly gives negative expected log growth, so wealth tends toward ruin over time even on a winning edge!). Because real-world win probabilities are always estimated with error, seasoned quant practitioners almost never run Full Kelly—they use **Half-Kelly** (`0.5 * f*`) or **Quarter-Kelly** (`0.25 * f*`): Half-Kelly keeps ~75% of the growth rate with ~25% of the variance; Quarter-Kelly keeps ~44% of the growth rate with ~6% of the variance.",
      whatToLookFor: "Look at the inverted-U compound growth curve: growth peaks at 1.0x Kelly, stays high and smooth at 0.5x Half-Kelly, and plunges below zero past 2.0x over-betting.",
      bestRule: "If you ever size concentrated risks, **never exceed Half-Kelly** (and use hard portfolio caps like 2-5% max single-bet loss) because overestimating your edge is far more dangerous than under-sizing.",
      coreMath: "Binary Kelly Fraction f* = (b * p - (1 - p)) / b\nContinuous Proxy (Gaussian): f* ≈ (μ - r_f) / σ^2   |   Half-Kelly = 0.5 * f*",
      pitfall: "Applying Full Kelly independently to 5 correlated bets—when all 5 move together in a crisis, combined exposure effectively becomes 3x-5x over-betting!",
      prompts: {
        plain: "Compute Full Kelly, Half-Kelly, and Quarter-Kelly position fractions for my estimated win probability and win/loss payoff ratio below, AND run a sensitivity check showing what happens to compound growth if my true win probability is 10 percentage points lower than I think. Educational math only.",
        sheets: "=MAX(0, (PayoffB * WinProb - (1 - WinProb)) / PayoffB)  // Full Kelly\n=0.5 * FullKelly  // Half-Kelly (much lower drawdown volatility)",
        python: "full_k = max(0.0, (b * p - (1 - p)) / b)\nhalf_k, quarter_k = 0.5 * full_k, 0.25 * full_k\n# Geometric growth rate g(f) = p*ln(1 + b*f) + (1-p)*ln(1 - f)",
        sql: "SELECT f_frac, ROUND((:p*LN(1 + :b*f_frac) + (1-:p)*LN(1 - f_frac))*100, 3) AS geom_growth_pct\nFROM bet_sizes WHERE f_frac < 1.0;",
        audit: "Test for estimation error and hidden correlation: what happens if the worst-case loss is 2x larger than assumed (gap risk / illiquidity) or if multiple positions draw down simultaneously?"
      }
    },
    {
      id: "earnings-quality", num: "75", chapter: "ch-15", level: "Expert", chartId: "term_59_earnings_qual",
      title: "Earnings Quality (Net Income vs. Operating Cash Flow)",
      tldr: "When GAAP Net Income climbs smoothly every quarter while Operating Cash Flow lags or turns negative, aggressive accounting may be hiding trouble.",
      inDepth: "Earnings can be legally massaged via revenue-recognition timing, stretching depreciation lives, capitalizing operating expenses, or loosening customer credit—**cash in the bank is much harder to fake**.\n\nTrack two forensic checks every year: (1) **Cash Conversion (`Operating Cash Flow / Net Income`)**—healthy businesses typically convert `>= 0.9x - 1.1x` over multi-year cycles; sustained ratios `< 0.8x` demand immediate investigation. (2) **Accruals Ratio (`(Net Income - OCF) / Average Total Assets`)**—high positive accruals historically correlate with future earnings disappointments (Sloan Accrual Anomaly).",
      whatToLookFor: "Spot the widening red divergence gap where GAAP Net Income climbs upward while Operating Cash Flow bends downward.",
      bestRule: "Check **3-year cumulative Operating Cash Flow vs. 3-year cumulative Net Income** AND compare **Accounts Receivable growth vs. Revenue growth** (AR growing much faster than Revenue flags aggressive channel stuffing).",
      coreMath: "Cash Conversion Ratio = Operating Cash Flow / Net Income\nBalance-Sheet Accruals Ratio = (Net Income - OCF) / Avg_Total_Assets",
      pitfall: "Getting mesmerized by '20 consecutive quarters of beating EPS estimates by $0.01' while Operating Cash Flow silently deteriorates behind the scenes.",
      prompts: {
        plain: "Perform an Earnings Quality forensic screen on the 3-year statements below: compute OCF / Net Income, FCF / Net Income, Accruals Ratio, Accounts Receivable growth vs. Revenue growth, and Inventory growth vs. COGS growth. Flag every divergence. Educational analysis only.",
        sheets: "=OCF / NetIncome  // Cash Conversion (watch if < 0.8x persistently)\n=(NetIncome - OCF) / AvgTotalAssets  // Accruals Ratio (watch if > +0.05 to +0.10)",
        python: "cash_conv = ocf / net_inc\naccruals_ratio = (net_inc - ocf) / avg_assets\nar_vs_rev_gap = ar_yoy_growth - rev_yoy_growth",
        sql: "SELECT fy, net_inc, ocf, ROUND(ocf/NULLIF(net_inc,0), 2) AS cash_conv,\n  ROUND((net_inc - ocf)/NULLIF(avg_assets,0), 3) AS accruals_ratio FROM forensic_metrics;",
        audit: "Read the 10-K accounting policy footnotes for sudden changes in depreciation useful lives, revenue recognition timing, capitalized software development costs, or unexplained auditor turnover."
      }
    },
    {
      id: "debt-covenants-dilution", num: "76", chapter: "ch-15", level: "Expert", chartId: "term_60_dilution",
      title: "Debt Covenants, Maturity Walls & Share Dilution",
      tldr: "Even a great business can wipe out common shareholders if a refinancing maturity wall hits during tight credit—or if constant share issuance dilutes your slice.",
      inDepth: "Two silent capital-structure killers destroy long-term equity value even when products are popular:\n\n1. **Debt Maturity Walls & Covenants:** Check *when* debt comes due (the debt maturity table in the 10-K) and **Interest Coverage (`EBIT / Interest Expense`)**. A company rolling $2B of 3% debt into 8% rates can see equity cash flows evaporate overnight—or breach a bank **Net Debt / EBITDA covenant**, handing control to lenders.\n2. **Share Dilution:** If a company grows total Net Income 8%/year while issuing 6%/year in new shares (Stock-Based Compensation or secondary offerings), **per-share** value barely moves. Always track **Fully Diluted Share Count** trend!",
      whatToLookFor: "Compare the looming Year-3 Debt Maturity Wall ($380M) bar against available Cash + FCF ($140M), and watch per-share value shrink as total share count expands.",
      bestRule: "Always evaluate growth strictly on a **Per-Diluted-Share** basis (`FCF per Diluted Share`) and read the **Debt Maturity Schedule** before buying leveraged equities.",
      coreMath: "Interest Coverage = EBIT / Interest Expense (watch closely if < 3.0x)\nAnnual Dilution Rate = (Ending_Diluted_Shares / Beginning_Diluted_Shares)^(1/N) - 1",
      pitfall: "Celebrating 'Share Buybacks' when the company spent $500M buying back stock solely to offset $600M of employee stock-based compensation—so share count STILL went up!",
      prompts: {
        plain: "Audit the capital-structure risk in these filings: compute Interest Coverage (EBIT / Interest), Net Debt / EBITDA, 3-year Diluted Share Count CAGR (net of buybacks), and map the Debt Maturity Schedule over the next 5 years against Cash + Annual FCF. Educational analysis only.",
        sheets: "=EBIT / InterestExpense  // Interest Coverage Ratio\n=(EndShares / StartShares)^(1/Years) - 1  // Annual Net Share Dilution %\n=FCF / DilutedShares  // FCF per Diluted Share",
        python: "int_cov = ebit / max(interest_exp, 1e-9)\ndilution_cagr = (end_shares / start_shares) ** (1 / yrs) - 1\nfcf_per_share = fcf / end_shares",
        sql: "SELECT fy, diluted_shares, ROUND(ebit/NULLIF(int_exp,0), 1) AS int_cov,\n  ROUND((total_debt - cash)/NULLIF(ebitda,0), 2) AS net_debt_ebitda,\n  ROUND(fcf / NULLIF(diluted_shares,0), 2) AS fcf_per_share FROM cap_risk ORDER BY fy;",
        audit: "Check the 10-K debt footnote for: variable-rate debt %, convertible notes that dilute above strike price, maintenance covenants (max Net Debt/EBITDA), and whether buybacks actually shrink share count or merely mask SBC."
      }
    }
  ];

  if (window.FINANCE_DATA && Array.isArray(window.FINANCE_DATA.terms)) {
    window.FINANCE_DATA.terms = window.FINANCE_DATA.terms.concat(TERMS_ACTS_4_5);

    // Series-wide "Pairs Well With" curated synergy map (all 76 Finance terms)
    const PAIRS_WITH = {
      // Act I — Cash Flow, Safety Nets & Debt
      "net-income-vs-cash-flow": ["zero-based-budgeting", "fixed-cost-ratio", "emergency-fund-runway"],
      "zero-based-budgeting": ["net-income-vs-cash-flow", "sinking-funds", "fixed-cost-ratio"],
      "fixed-cost-ratio": ["net-income-vs-cash-flow", "mortgages-home-financing", "car-loans-refinancing"],
      "sinking-funds": ["zero-based-budgeting", "emergency-fund-runway", "high-yield-liquidity"],
      "emergency-fund-runway": ["high-yield-liquidity", "sinking-funds", "insurance-catastrophic-risk"],
      "high-yield-liquidity": ["emergency-fund-runway", "inflation-real-return", "tax-forms-filing-hygiene"],
      "net-worth-statement": ["net-income-vs-cash-flow", "debt-avalanche-snowball", "coast-lean-full-targets"],
      "inflation-real-return": ["compound-growth-rule-72", "high-yield-liquidity", "safe-withdrawal-4pct"],
      "apr-vs-apy": ["debt-avalanche-snowball", "credit-card-rewards-discipline", "amortization-extra-principal"],
      "debt-avalanche-snowball": ["apr-vs-apy", "student-loans-bills-priority", "credit-utilization-score"],
      "credit-utilization-score": ["credit-card-rewards-discipline", "debt-avalanche-snowball", "mortgages-home-financing"],
      "amortization-extra-principal": ["mortgages-home-financing", "car-loans-refinancing", "apr-vs-apy"],
      "credit-card-rewards-discipline": ["credit-utilization-score", "apr-vs-apy", "zero-based-budgeting"],
      "car-loans-refinancing": ["amortization-extra-principal", "fixed-cost-ratio", "opportunity-cost-sunk-cost"],
      "student-loans-bills-priority": ["debt-avalanche-snowball", "emergency-fund-runway", "deductions-credits-w4-1099"],
      // Act II — Compounding, Investing, Trading, Crypto & Behavior
      "compound-growth-rule-72": ["inflation-real-return", "index-funds-expense-ratios", "fee-drag-aum"],
      "dca-vs-lump-sum": ["compound-growth-rule-72", "bull-bear-markets", "cognitive-biases"],
      "index-funds-expense-ratios": ["fee-drag-aum", "systematic-rebalancing", "401k-workplace-plans"],
      "total-return-vs-dividend": ["index-funds-expense-ratios", "capital-gains-short-long", "tax-location"],
      "bull-bear-markets": ["market-cycles-recessions", "volatility-max-drawdown", "investment-policy-statement"],
      "market-cycles-recessions": ["bull-bear-markets", "emergency-fund-runway", "bond-duration-rate-risk"],
      "equities-bonds-correlation": ["asset-allocation-glide", "bond-duration-rate-risk", "systematic-rebalancing"],
      "bond-duration-rate-risk": ["equities-bonds-correlation", "high-yield-liquidity", "inflation-real-return"],
      "asset-allocation-glide": ["equities-bonds-correlation", "systematic-rebalancing", "sequence-of-returns-risk"],
      "systematic-rebalancing": ["asset-allocation-glide", "index-funds-expense-ratios", "investment-policy-statement"],
      "brokerages-buying-selling": ["order-types-bid-ask", "index-funds-expense-ratios", "roth-ira-traditional-ira"],
      "order-types-bid-ask": ["brokerages-buying-selling", "options-margin-warnings", "crypto-mechanics-custody"],
      "crypto-mechanics-custody": ["crypto-security-taxes", "volatility-max-drawdown", "order-types-bid-ask"],
      "crypto-security-taxes": ["crypto-mechanics-custody", "capital-gains-short-long", "tax-forms-filing-hygiene"],
      "options-margin-warnings": ["volatility-max-drawdown", "kelly-criterion-sizing", "order-types-bid-ask"],
      "investment-policy-statement": ["bull-bear-markets", "cognitive-biases", "systematic-rebalancing"],
      "volatility-max-drawdown": ["bull-bear-markets", "sharpe-sortino", "options-margin-warnings"],
      "sequence-of-returns-risk": ["safe-withdrawal-4pct", "asset-allocation-glide", "emergency-fund-runway"],
      "cognitive-biases": ["investment-policy-statement", "dca-vs-lump-sum", "opportunity-cost-sunk-cost"],
      // Act III — Taxes, Retirement, Mortgages & Major Decisions
      "marginal-vs-effective-tax": ["deductions-credits-w4-1099", "pretax-vs-roth", "capital-gains-short-long"],
      "deductions-credits-w4-1099": ["marginal-vs-effective-tax", "tax-forms-filing-hygiene", "quarterly-taxes-ledger"],
      "tax-forms-filing-hygiene": ["deductions-credits-w4-1099", "capital-gains-short-long", "beneficiaries-account-hygiene"],
      "capital-gains-short-long": ["tax-loss-harvesting", "tax-location", "tax-forms-filing-hygiene"],
      "tax-loss-harvesting": ["capital-gains-short-long", "tax-location", "index-funds-expense-ratios"],
      "tax-location": ["capital-gains-short-long", "roth-ira-traditional-ira", "total-return-vs-dividend"],
      "401k-workplace-plans": ["employer-match-hsa", "pretax-vs-roth", "beneficiaries-account-hygiene"],
      "roth-ira-traditional-ira": ["pretax-vs-roth", "index-funds-expense-ratios", "beneficiaries-account-hygiene"],
      "pretax-vs-roth": ["marginal-vs-effective-tax", "401k-workplace-plans", "roth-ira-traditional-ira"],
      "employer-match-hsa": ["401k-workplace-plans", "insurance-catastrophic-risk", "deductions-credits-w4-1099"],
      "safe-withdrawal-4pct": ["sequence-of-returns-risk", "coast-lean-full-targets", "inflation-real-return"],
      "coast-lean-full-targets": ["safe-withdrawal-4pct", "compound-growth-rule-72", "net-worth-statement"],
      "beneficiaries-account-hygiene": ["401k-workplace-plans", "roth-ira-traditional-ira", "insurance-catastrophic-risk"],
      "mortgages-home-financing": ["amortization-extra-principal", "rent-vs-buy-tco", "fixed-cost-ratio"],
      "rent-vs-buy-tco": ["mortgages-home-financing", "opportunity-cost-sunk-cost", "fixed-cost-ratio"],
      "opportunity-cost-sunk-cost": ["rent-vs-buy-tco", "car-loans-refinancing", "cognitive-biases"],
      "insurance-catastrophic-risk": ["emergency-fund-runway", "beneficiaries-account-hygiene", "employer-match-hsa"],
      "fee-drag-aum": ["index-funds-expense-ratios", "compound-growth-rule-72", "401k-workplace-plans"],
      // Act IV — Small Business & Financial Statements
      "income-statement-pl": ["balance-sheet-equation", "cash-flow-statement", "margins-gross-op-net"],
      "balance-sheet-equation": ["income-statement-pl", "working-capital-ccc", "enterprise-value"],
      "cash-flow-statement": ["income-statement-pl", "ebitda-vs-fcf", "earnings-quality"],
      "working-capital-ccc": ["cash-flow-statement", "ar-aging-invoicing", "burn-rate-runway"],
      "margins-gross-op-net": ["breakeven-contribution", "value-based-pricing", "unit-economics-cac-ltv"],
      "breakeven-contribution": ["margins-gross-op-net", "value-based-pricing", "burn-rate-runway"],
      "burn-rate-runway": ["working-capital-ccc", "breakeven-contribution", "quarterly-taxes-ledger"],
      "unit-economics-cac-ltv": ["cohort-retention-churn", "margins-gross-op-net", "burn-rate-runway"],
      "value-based-pricing": ["margins-gross-op-net", "breakeven-contribution", "unit-economics-cac-ltv"],
      "quarterly-taxes-ledger": ["deductions-credits-w4-1099", "cash-flow-statement", "ar-aging-invoicing"],
      "ar-aging-invoicing": ["working-capital-ccc", "cash-flow-statement", "earnings-quality"],
      "cohort-retention-churn": ["unit-economics-cac-ltv", "margins-gross-op-net", "burn-rate-runway"],
      // Act V — Valuation, Quant & Red Flags
      "enterprise-value": ["ebitda-vs-fcf", "pe-forward-peg", "debt-covenants-dilution"],
      "pe-forward-peg": ["enterprise-value", "ebitda-vs-fcf", "roic-moats"],
      "ebitda-vs-fcf": ["earnings-quality", "cash-flow-statement", "dcf-terminal-value"],
      "roic-moats": ["wacc-discount-rate", "ebitda-vs-fcf", "pe-forward-peg"],
      "dcf-terminal-value": ["wacc-discount-rate", "sensitivity-scenario-tables", "ebitda-vs-fcf"],
      "wacc-discount-rate": ["dcf-terminal-value", "roic-moats", "sensitivity-scenario-tables"],
      "sensitivity-scenario-tables": ["dcf-terminal-value", "monte-carlo-fat-tails", "wacc-discount-rate"],
      "monte-carlo-fat-tails": ["sensitivity-scenario-tables", "sequence-of-returns-risk", "sharpe-sortino"],
      "sharpe-sortino": ["volatility-max-drawdown", "kelly-criterion-sizing", "monte-carlo-fat-tails"],
      "kelly-criterion-sizing": ["sharpe-sortino", "options-margin-warnings", "volatility-max-drawdown"],
      "earnings-quality": ["ebitda-vs-fcf", "cash-flow-statement", "debt-covenants-dilution"],
      "debt-covenants-dilution": ["earnings-quality", "enterprise-value", "balance-sheet-equation"]
    };

    const validIds = new Set(window.FINANCE_DATA.terms.map((t) => t.id));
    window.FINANCE_DATA.terms.forEach((t) => {
      t.pairsWith = (PAIRS_WITH[t.id] || []).filter((pid) => validIds.has(pid));
    });
  }
})();
