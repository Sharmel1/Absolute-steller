# Agent log

Add a dated entry each time you work with your AI coding agent, with the newest entry at the bottom. Each entry records what you asked the agent, what it produced, and what you checked or changed. Paste your key prompts in exactly as you typed them. Include at least one time the agent got something wrong, and how you caught it.

Copy this outline for each entry:

```markdown
## YYYY-MM-DD: What you worked on

- **Asked:** "Paste your prompt here."
- **Agent produced:** What it made or changed.
- **Checked or changed:** How you checked it, and what you fixed.
```

## 2026-12-04: Add Q1 city median price answer and chart

- **Asked:** "Read AGENTS.md, docs/data_description_sheet.md, and the existing index.html before making any changes.

I am expanding my existing College-Town Home Sales Dashboard for a graded assignment.

First, establish the following data analysis rules:

Valid sale prices range from $10,000 to $5,000,000, inclusive.

Campus area is defined by the university column.

City is defined by city and state together.

Days on market is contract_date minus list_date, in days. Only use rows with both dates.

Year and month come from sale_date.

Use the median unless a question specifically asks for the mean.

Do not treat missing values as zero.

Do not remove sales with duplicate street addresses. Use listing_id as the unique identifier.

Report all ties.

Complete Question 1: Which city has the highest median sale price? Show the median sale price of every city.

Requirements:

Create a website section labeled Q1.

Provide a written answer with the exact city and median sale price.

Create a horizontal bar chart showing every city's median sale price.

Highlight the city with the highest median sale price, including all ties, in royal blue.

Format prices as whole dollars with commas.

Calculate answers directly from the dataset rather than hardcoding numbers.

Ensure Q1 remains unchanged when future website filters are applied.

Preserve all five original dataset files.

Update AGENT_LOG.md.

Test the website and calculations for errors.

Explain your plan before implementing changes. Do not delete index.html or automatically merge changes into main."
- **Agent produced:** Added the Q1 answer and a horizontal chart generated from an independent aggregation of the complete CSV, applied the inclusive price range to the dashboard's city table, and documented the analysis rules in `index.html`.
- **Checked or changed:** Calculated medians directly from the CSV with Python's CSV reader and decimal arithmetic: 35,371 qualifying sales across 18 cities; Davis, CA is highest at $889,000. The first inspection missed that the existing dashboard only excluded prices below $10,000; checking the requested rule caught the missing $5,000,000 upper limit, which is now applied. Checked the embedded JavaScript syntax and executed the dashboard logic against the full dataset and synthetic boundary/tie/missing-value cases; verified Q1 stays unchanged when the city search is applied. The five dataset files were left untouched. Browser rendering was not tested.

## 2026-12-04: Test Q1 in a browser

- **Asked:** "Please test the website using a local server bound to 127.0.0.1 instead of 0.0.0.0.

Use python -m http.server 8765 --bind 127.0.0.1.

Verify that:

Q1 correctly applies the $10,000 to $5,000,000 inclusive price rule.

All 18 cities and their median sale prices appear.

Davis, CA, has a median sale price of $889,000, if confirmed by the dataset.

The written answer and chart match.

The highest-priced city is highlighted.

Using the interactive city search does not change Q1.

There are no JavaScript errors.

The original dataset files remain unchanged.

Stop the local server after testing and provide a summary of the results."
- **Agent produced:** Tested the dashboard using a localhost-only server and headless Chrome, then stopped the server.
- **Checked or changed:** Compared all 18 displayed city medians with independent CSV calculations and confirmed Davis, CA at $889,000. Tested both inclusive price boundaries, excluded and missing prices, tied leaders, royal-blue highlighting, and the independent city search. No JavaScript or browser console errors appeared, and all five dataset files matched their Git versions.

## 2026-12-09: Add Q2 mean/median and Q3 ranking comparisons

- **Asked:** "Read AGENTS.md, docs/data_description_sheet.md, and the existing index.html before making any changes. Work from the latest main branch.

Preserve the completed Q1 section and implement Q2 and Q3.

Q2: Mean versus median sale price

Use all rows without applying the $10,000–$5,000,000 price rule.

Calculate the mean and median sale price for every city, grouping by city and state together.

Calculate the percentage gap using ((mean - median) / median) × 100.

Identify the city with the largest percentage gap and report all ties.

Provide a written answer containing exact numerical results.

Explain in one or two sentences what causes the largest gap, using evidence from the dataset.

Create a grouped bar chart showing the mean and median sale prices of every city.  Q3: Changes in city rankings

Rank every city by mean sale price using all rows.

Rank every city again using only sale prices between $10,000 and $5,000,000, inclusive.

Rank 1 represents the highest mean sale price.

Identify every city that changes rank, the direction of the change, and how many positions it moves.

Provide a written answer containing exact results.

Create a slope chart comparing the two rankings.

Additional requirements

Clearly label the sections Q2 and Q3.

Q1, Q2, and Q3 must remain unchanged when website filters are applied.

Calculate all results directly from the dataset rather than hardcoding answers.

Match the existing website's typography, colors, and layout.

Include chart titles, labels, and properly formatted numbers.

Preserve all five original dataset files.

Independently verify the calculations for all three questions.

Test the website for JavaScript errors.

Use 127.0.0.1 rather than 0.0.0.0 for local browser testing.

Update AGENT_LOG.md.

Explain your plan before implementing changes.

Do not automatically merge changes into main."
- **Agent produced:** Added filter-independent Q2 mean/median results and grouped bars, plus Q3 mean-price ranking comparisons, a slope chart, and an exact list of rank movements. Q1's calculations and presentation remain intact.
- **Checked or changed:** Confirmed the repository was clean on the fetched latest `main` before editing. Independently recomputed all Q1 medians, Q2 means/medians/gaps, and Q3 rankings from the CSV using Python `Decimal`; matched the displayed 18-city results, including Davis, CA at $889,000 for Q1; Athens, GA at a 32.80456645% gap (mean $491,376.90, median $370,000) for Q2; and Athens down 2, Madison up 1, and State College up 1 for Q3. The dataset shows four Athens sales above $5,000,000, including $81,510,000, explaining its elevated mean. Tested search and sort and confirmed all Q1–Q3 content remains unchanged; the city table responds independently. The 127.0.0.1 browser test returned zero console errors or warnings. Verified all five dataset files are unchanged; local server stopped and changes were not merged.

## 2026-12-09: Verify tie handling and missing prices

- **Asked:** "Before creating a pull request, verify that Q2 and Q3 correctly handle all ties according to the assignment requirements. Do not use alphabetical order to assign different ranks to cities with identical mean sale prices. Alphabetical order may be used for display purposes only.

Confirm that missing sale prices are not treated as zero, all written answers match their charts, and all five original dataset files remain unchanged.

If any corrections are necessary, implement and test them. Update AGENT_LOG.md and provide a final verification summary. Do not automatically merge changes."
- **Agent produced:** Replaced alphabetical tie-breaking ranks with exact-rational mean comparisons and shared competition ranks; kept alphabetical ordering only for display. Q2 now compares percentage gaps exactly and lists every tied leader with each leader's mean and median. Tied chart labels are offset for legibility, and blank prices are skipped before numeric conversion.
- **Checked or changed:** Exact `Fraction` calculations over the CSV found zero missing sale prices, no equal city means in either Q3 cohort, a unique Q2 leader (Athens, GA), and a unique Q1 leader (Davis, CA). Browser synthetic cases verified three cities tied for the highest Q2 gap are all reported and their grouped bars match the table; equal Q3 means share rank 2 and the following city receives rank 4; blank sale prices do not count as zero; rank movement text/table/chart agree. On the real CSV, all Q2 chart values matched their table values and Q3 showed 18 cities with the expected three changes. Search and sort left all Q1–Q3 sections unchanged. JavaScript console had zero errors or warnings; all five original dataset files still match `HEAD`. The 127.0.0.1 server was stopped; no pull request or merge was made.

## 2026-12-09: Add Q4-Q6 campus-area analysis

- **Asked:** "Read AGENTS.md, docs/data_description_sheet.md, AGENT_LOG.md, and the existing index.html before making any changes. Work from the latest main branch.

Preserve the completed Q1, Q2, and Q3 sections and all existing functionality. Implement Q4, Q5, and Q6 for my College-Town Home Sales Dashboard.

Q4: Percentage change in median sale prices from 2024 to 2025

Group sales by campus area using the university column.

Apply the valid sale price range of $10,000 to $5,000,000, inclusive.

Determine the year using sale_date.

Calculate the median sale price for each campus area in 2024 and 2025.

Calculate percentage change using ((2025 median - 2024 median) / 2024 median) × 100.

Identify the campus area with the largest percentage increase and every campus area that experienced a decrease.

Report all ties.

Provide a written answer containing exact numerical results.

Create a diverging bar chart showing positive and negative percentage changes for all campus areas.

Q5: Median days on market

Group sales by campus area using the university column.

Calculate days on market as contract_date minus list_date.

Use only rows with both dates available.

Apply the assignment's valid-price rule where required.

Do not treat missing dates as zero.

Calculate the median days on market for each campus area.

Identify the fastest-selling and slowest-selling campus areas, including all ties.

Provide a written answer containing exact numerical results.

Create a horizontal bar chart showing median days on market for each campus area.

Include qualifying sales counts.

Q6: Property tax burden

Group sales by campus area using the university column.

Use qualifying sale prices and corresponding annual property tax values.

Verify the property tax column name and missing-value rules using the dataset documentation.

Calculate the property tax burden as (sum of qualifying annual property taxes / sum of corresponding sale prices) × 100.

Do not calculate an unweighted average of individual property tax percentages.

Do not treat missing property taxes as zero.

Identify the campus areas with the highest and lowest property tax burdens, including all ties.

Provide a written answer containing exact percentages.

Create a horizontal bar chart showing the property tax burden for each campus area.

Additional requirements

Clearly label the new sections Q4, Q5, and Q6.

Include all 11 campus areas where qualifying data is available.

Ensure Q1 through Q6 remain unchanged when visitors apply website filters.

Calculate all answers directly from the CSV rather than hardcoding results.

Preserve all five original dataset files.

Match the existing website's typography, colors, and layout.

Include chart titles, labels, units, and properly formatted numerical values.

Independently verify the calculations against the original dataset.

Test that all six written answers match their charts.

Verify that existing Q1 through Q3 functionality remains unchanged.

Test for JavaScript errors and browser warnings.

Use 127.0.0.1 for local browser testing instead of 0.0.0.0.

Do not read or print environment-variable values.

Update AGENT_LOG.md.

Explain your implementation plan before making changes.

After implementation and successful testing, provide a verification summary.

Do not automatically merge changes into main."
- **Agent produced:** Added CSV-driven Q4 median-price changes and a diverging chart, Q5 median days-on-market values/counts and a horizontal chart, and Q6 weighted property-tax burdens and a horizontal chart. Added navigation, responsive styling and analysis-rule notes without connecting the new results to the city search/sort controls.
- **Checked or changed:** Recomputed Q1-Q6 independently from the original CSV and matched all written answers with their charts/tables. The 11 campus areas' Q4 changes range from +1.07831244% to +7.55102041%; Illinois Urbana-Champaign leads at +7.55102041%, with decreases at North Carolina-Chapel Hill (-4.63087248%) and California-Davis (-1.66666667%). Q5 has four fastest ties at 7 days and Georgia is slowest at 27 days; the table/chart include qualifying counts. Q6 ranges from Purdue at 0.62972504% to Virginia at 49.43813385%, using the documented tax_annual_amount column and excluding missing tax values; the documented $1,000,000,000 tax record is included as reported. Browser checks confirmed Q1-Q3 answers, city search/sort independence for all six sections, 11 displayed campus areas, price boundaries, synthetic tie/missing-date/missing-tax cases, and weighted tax arithmetic. A first Q3 verifier incorrectly assumed SVG rank labels were grouped by side; its failed assertion exposed the test assumption, and checking labels by their axis coordinates confirmed the chart agrees with the written ranks. A 320px viewport check also caught horizontal navigation overflow, fixed by wrapping the smallest-screen header. The site was tested on 127.0.0.1 with zero console errors or warnings. All five dataset files remain unchanged; no merge was performed.

## 2026-12-09: Verify Q5 ties and Q6 tax outlier

- **Asked:** "Before creating the pull request, complete the following final verification:

- Confirm that Q5's written answer explicitly names all four campus areas tied at 7 median days on market.
- Verify that Q6 follows the assignment's property tax eligibility rules.
- Identify the record containing the $1 billion annual property tax value and confirm whether the dataset documentation discusses this anomaly.
- Calculate Virginia's property tax burden both with and without this anomalous value for future use in the P1 data quality reflection.
- Do not change Q6's official calculation unless required by the assignment instructions.
- Ensure all six written answers match their charts.
- Confirm that all five original dataset files remain unchanged.
- Record the verification results in AGENT_LOG.md.

Do not automatically merge or create a pull request yet."
- **Agent produced:** Confirmed the four Q5 fastest-selling ties, verified Q6's price/tax inclusion rules, identified the exceptional Virginia record, and calculated Virginia's burden with and without excluding the full paired record. No Q6 calculation or chart code was changed.
- **Checked or changed:** Q5 explicitly names University of Illinois Urbana-Champaign (2,868 qualifying sales), University of Michigan (2,448), University of Virginia (2,049), and University of Wisconsin-Madison (4,628), each at 7 days. Q6 uses `tax_annual_amount`, includes only rows with a $10,000-$5,000,000 sale price and a reported tax, and sums each matching sale price in the denominator; missing taxes and their prices are excluded rather than treated as zero. The only $1,000,000,000.0 value is listing `bcbf6944d830` in Charlottesville, VA (University of Virginia), with a qualifying $849,000 sale price. The data description explicitly flags that one annual tax bill is exactly $1,000,000,000. Virginia's official burden remains $1,017,399,449.0 / $2,057,924,460 × 100 = 49.43813385%. Excluding the entire paired record gives $17,399,449.0 / $2,057,075,460 × 100 = 0.84583426%; if only the tax value were removed while retaining its sale price, the ratio would instead be 0.84548531%, but that does not keep the paired eligibility consistent. Browser assertions confirmed the Q1-Q6 answer/chart/table relationships and filter independence; the console reported zero errors and warnings. All five original dataset files remain unchanged. No pull request was created and no merge was performed.

## 2026-12-09: Add Q7 bedroom-count city medians

- **Asked:** "Read AGENTS.md, docs/data_description_sheet.md, AGENT_LOG.md, and the existing index.html before making any changes. Work from the latest main branch.

Preserve all completed Q1–Q6 sections and existing functionality.

Implement Q7 only: Which city has the lowest median sale price for a selected number of bedrooms?

Requirements:

Provide an interactive bedroom-count selector.

Match the selected bedroom count exactly, not a minimum.

Apply the valid sale price range of $10,000–$5,000,000, inclusive.

Calculate the median sale price and qualifying sales count for each city.

Identify the city with the lowest median sale price and report all ties.

Provide a written answer containing the exact numerical results.

Create a horizontal bar chart showing each qualifying city's median sale price.

Highlight the city or cities with the lowest median sale price in royal blue.

Automatically update both the written answer and chart when applicable filters change.

Handle missing values and selections with no qualifying records.

Add Q7 to the website navigation.

Match the existing website design.

Ensure Q1–Q6 remain unaffected by filters.

Testing:

Independently verify calculations against the original CSV.

Test multiple bedroom selections, ties, missing values, and empty results.

Confirm that the written answer matches the chart.

Preserve all five original dataset files.

Use 127.0.0.1 for local browser testing.

Check for JavaScript errors and browser warnings.

Do not read or print environment-variable values.

Update AGENT_LOG.md.

Explain your implementation plan before making changes and wait for my approval. Do not implement Q8–Q10 yet. Do not automatically create a pull request or merge changes into main."
- **Agent produced:** Added an independent Q7 section with a bedroom-count selector populated from the CSV, exact bedroom matching, inclusive valid-price filtering, city/state medians and qualifying counts, an exact written answer, and a horizontal chart that highlights every lowest-price tie in royal blue. Added missing/empty states, navigation, responsive styling, and the Q7 method note; Q1–Q6 calculations and controls remain separate.
- **Checked or changed:** Started from clean `main` at the same commit as fetched `origin/main`. Independently calculated city medians and counts from the original CSV using Python `csv` and `Decimal`, then independently recalculated in the browser from the CSV and matched every chart row for 1–4 bedrooms. Results include 1 bedroom: Urbana, IL, $82,500.00 (5 sales; 200 total across 15 cities); 2 bedrooms: Urbana, IL, $135,500.00 (152 sales; 3,101 total across 18 cities); 3 bedrooms: Champaign, IL, $215,000.00 (1,106 sales; 17,028 total across 18 cities); and 4 bedrooms: Urbana, IL, $270,000.00 (263 sales; 11,211 total across 18 cities). The original CSV has no missing bedroom or sale-price values; synthetic browser cases confirmed blank bedroom/price/city/state values are skipped, $10,000 and $5,000,000 are included, values outside the range and other bedroom counts are excluded, two tied winners are both reported and highlighted, and a selection with no qualifying records displays an empty state. Compared Q1–Q6 section DOM before and after Q7 selections and the city search; all six remained unchanged, and city search did not affect Q7. A patch-context review caught city/state trimming landing in the existing Q1 summarizer; restored its original code and confined trimming to Q7, then reran the CSV/browser checks. Early test assertions also needed correction for comma-formatted counts, singular “bedroom,” and a malformed blank-state fixture; these were test-harness issues, not application failures. Tested on `127.0.0.1:8765`; at 390px the page had no horizontal overflow, and the browser reported zero errors or warnings. Verified all five original dataset files are unchanged. No pull request was created and no merge was performed.

## 2026-12-09: Add interactive Q8-Q10 analyses

- **Asked:** "Q8: Which city has the shortest median days on market for a selected price range?

Provide minimum and maximum sale price controls.

Include a draggable range slider synchronized with minimum and maximum number inputs.

Calculate days on market as contract_date minus list_date.

Use only rows with both dates available.

Apply the selected price range and applicable assignment eligibility rules.

Calculate each city's median days on market and number of sales used.

Identify the city with the shortest median days on market, including all ties.

Provide a dynamic written answer and horizontal bar chart.

Q9: How many sales were recorded each month for a selected city and year?

Provide city and year selectors.

Use all rows with a sale date, without imposing the valid-price restriction.

Calculate the number of sales recorded in each month from January through December.

Include all 12 months, even months with zero sales.

Identify the month with the most sales and report all ties.

Provide a dynamic written answer containing exact sales counts.

Create a chronological monthly bar chart.

Q10: What is the median distance to campus for homes meeting selected conditions?

Provide a campus area selector.

Provide a maximum budget input.

Provide a minimum bedroom-count selector.

Use miles_to_campus to calculate the median distance to campus.

Count the sales meeting the selected conditions.

Follow the assignment's valid-price and missing-value rules.

Do not treat missing distance values as zero.

Clearly distinguish matching sales counts from valid distance counts if they differ.

Provide a dynamic written answer containing the median distance in miles and qualifying sales count.

Create a chart that communicates the median campus distance and distribution of qualifying distances.

Interactive requirements

Calculate all results directly from the CSV.

Do not hardcode answers or limit calculations to default selections.

Automatically update both written answers and charts when applicable controls change.

Ensure Q1–Q6 always use their original full-dataset calculations and remain unaffected by interactive filters.

Report all ties accurately.

Handle missing values and selections with no qualifying records.

Provide clear messages when no results are available.

Validate minimum and maximum inputs.

Keep controls accessible and mobile-friendly.

Add navigation links for Q7–Q10.

Match the existing website's design, typography, and colors.

Testing and verification

Independently verify calculations using the original CSV.

Test multiple different selections for every interactive question.

Test exact bedroom matching, inclusive price boundaries, missing values, ties, zero-sales months, and empty results.

Confirm that both written answers and charts update correctly.

Confirm that Q1–Q6 remain unchanged.

Test for JavaScript errors and browser warnings.

Use 127.0.0.1 for local browser testing instead of 0.0.0.0.

Do not read or print environment-variable values.

Update AGENT_LOG.md with implementation and testing details.

Explain your implementation plan before making changes and wait for my approval.

After implementation, provide a detailed verification summary. Do not automatically create a pull request or merge changes into main."
- **Agent produced:** Added independent Q8–Q10 sections to `index.html`, with dynamic CSV-backed controls, written summaries, charts, missing/empty states, and Q7–Q10 navigation. Q8 uses accessible two-handle draggable price controls synchronized with numeric inputs; Q9 shows all calendar months and exact counts; Q10 reports matching sales separately from valid distances and draws a distance histogram with a median marker. Added Q8–Q10 methodology notes and responsive styling.
- **Checked or changed:** Independently recalculated the displayed results from `data/college_town_home_sales.csv`. Q8’s default valid-price cohort has 28,028 dated sales across 18 cities; all five cities tied at 7 median days are reported. For $200,000–$300,000 inclusive, the 4,742 dated sales yield three fastest ties at 5 days (Champaign 537, Savoy 18, and West Lafayette 295); every chart row matched the independent calculation. Verified the exact $5,000,000 boundary from the CSV and synthetic $10,000 inclusion, below-boundary exclusion, and missing-date exclusion. Q9’s Carrboro, NC 2024 counts matched all 12 independent monthly values (56 total, with March and May tied at 7); zero-month and empty-result cases retained 12 bars, and a synthetic $0 sale confirmed no price restriction. Q10’s default Purdue selection matched 4,612 sales, 4,612 valid distances, and a 3.8-mile median. University of Michigan with a $300,000 budget and minimum 2 bedrooms matched 177 sales/distances, a 3.0-mile median, and every histogram bin; minimum 3 bedrooms yielded 123 and 3.1 miles. Synthetic cases confirmed both valid-price boundaries, exclusion of out-of-range prices, and a matching sale with missing distance counted separately.

  Browser testing on `127.0.0.1:8765` confirmed price input/slider synchronization, pointer dragging and keyboard operation, validation and empty states, royal-blue tie highlighting, Q7 exact-bedroom behavior, and identical full DOM for Q1–Q6 before and after interactive selections. Tested 320px, 390px, and desktop viewports without page-level horizontal overflow; the Q10 histogram remains horizontally scrollable on mobile. Console reported zero errors and warnings. JavaScript syntax, unique IDs, and diff whitespace checks passed; all five original dataset files remain unchanged. The first slider implementation did not receive pointer events; browser testing exposed this, so it was replaced with keyboard-accessible draggable handles and retested successfully. No pull request or merge was made.

## 2026-12-10: Professional dashboard redesign

- **Asked:** A visual redesign into a navy (#101E35), royal-blue (#4169E1), white and light-gray (#F1F5F9) real estate analytics dashboard, with slate secondary text. Move "Median Sale Price by City" directly below the header, add a sticky navigation bar, restyle Q1–Q10 as cards, standardize charts and controls, restyle the methodology and footer, stay responsive, and preserve every calculation, control, ID and dataset file. The plan was presented and approved before any edits; work was done on branch `copilot/professional-dashboard-redesign` from the latest `main`.
- **Agent produced:** Changed only `index.html` (CSS, markup order, nav and a small nav-highlight script) and this log. New header with skip link and a sticky navy nav (Market overview, Q1–Q10, Methodology, Data sources; horizontally scrollable on mobile, active section highlighted). The existing `#cities` section was moved, not duplicated, to sit right after the hero; `#method` and `#source` were separated from it into their own cards before the footer. Q1–Q10 are cards with a highlighted answer panel; ordinary chart data uses muted slate-blue and highlights/ties use royal blue; controls, the Q8 slider, selects and search were restyled. No calculation code, control IDs, section IDs or Q8 slider behavior were changed. No new dependencies; there is no Explore section and no shared filters.
- **Checked or changed:** Tested on `127.0.0.1:8765` with Playwright at 1440, 768, 390 and 320 px. Text of Q1–Q10 (answers plus chart labels and values) hashed before and after the redesign was identical, and the 18-row city table text was unchanged. Controls were exercised: Q8 $200,000–$300,000 gives Champaign/Savoy/West Lafayette tied at 5 days (537, 18, 295 sales); Q9 Carrboro 2024 gives 5, 3, 7, 5, 7, 4, 6, 3, 3, 5, 3, 5 with March and May tied at 7; Q10 Michigan, $300,000, 2+ bedrooms gives 177 sales and a 3-mile median; Q7 exact 2-bedroom matching gives Urbana, IL with 152 sales and a $135,500 median; city search "ann" returns Ann Arbor and unmatched searches show the empty state. Q1–Q6 did not change when Q7–Q10 controls changed. Q8 slider pointer drag and keyboard (PageUp +$10,000) stay synchronized with the number inputs. At 1440, 768, 390 and 320px there was no page-level horizontal overflow; at 390px all controls fit. No console errors or warnings, no duplicate IDs, and every input/select has a label. All five dataset checksums matched the reviewed manifest; only `index.html` and `AGENT_LOG.md` are modified. One early page check showed the old layout because the browser cached `index.html`; reloading with a new query string fixed it. A first mobile nav wrapped to two rows and a narrow-screen price input clipped digits; both were fixed with CSS. No pull request or merge was made.

## 2026-12-11: Correct rubric calculations and custom price controls

- **Asked:** "Please update AGENT_LOG.md with the completed corrections, testing results, and Q5 supporting documentation. Include the limitation that a separate professor-authored assignment file was not available."
- **Agent produced:** Updated `index.html` so Q2 states the calculated Athens mean, median, percentage gap and high-outlier cause; Q5 uses all rows with both dates; Q6 uses the strict positive-tax and under-10%-of-price predicate with both sums from the same rows; Q8 accepts nonnegative custom bounds beyond $5M while retaining the inclusive valid-price universe and synchronized accessible slider; and Q10 accepts budgets above $5M while explicitly capping qualifying sale prices at $5M. Updated the relevant written methodology, evidence, counts and Q6 highlights.
- **Checked or changed:** Q5 scope was confirmed against the assignment text supplied in the conversation: "Q5: Calculate median days on market for every campus area using contract_date minus list_date and rows with both dates. Identify the fastest and slowest campus areas." The same assignment says, "Q1–Q6 must always use the full dataset under their applicable rules." The repository's `docs/data_description_sheet.md`, section "The three dates, and how to get days on market" (lines 97–112), defines days on market as contract date minus list date and its SQL example filters only for both dates; lines 142–143 state that 28,042 rows have both dates. No separate professor-authored assignment file was available; confirmation is based on the user-supplied requirements and repository data documentation.

Independently recomputed the results from the original CSV. Q2 Athens: mean $491,376.90, median $370,000, gap 32.80456645%; four prices exceed $5M and the maximum is $81.51M. Q5: 28,042 dated rows; Illinois Urbana-Champaign, Michigan, Virginia and Wisconsin-Madison tie fastest at 7 days; Georgia is slowest at 27. Q6: 34,683 rows; Illinois Urbana-Champaign is highest at 1.92978927%, Purdue lowest at 0.63009383%; independently checked the displayed tax and sale-price sums by campus. Synthetic browser cases confirmed zero/nonpositive taxes, equality at 10%, taxes above 10%, and sale prices outside either endpoint are excluded, while $10K and $5M endpoint prices qualify. A synthetic Q5 case confirmed dated sales remain included regardless of price.

Local Playwright checks at `127.0.0.1:8765` matched the initial Q5/Q6 answers and chart counts. Q8 verified $250K–$400K (8,984 dated sales), overlapping-above-ceiling $4.5M–$6M (4 dated sales), exact $5M (1 dated sale), exact $10K (0 dated sales because those rows have no dates), below-range and above-range empty states, invalid negative/blank/reversed inputs, keyboard PageUp synchronization, pointer dragging, and synchronized slider ARIA values. Q10 verified $10K (2 matching sales), $4,999,999 (79 matches), $5M (80), and $6M (still 80), below-$10K empty results, and a synthetic missing-distance case (3 matches versus 2 valid distances). Browser testing caught that lifting the budget input cap also required an explicit $5M price ceiling in the Q10 predicate; that guard was added and the above-cap case retested.

Q7 exact three-bedroom results and Q9's 12-month chart still update; Q1–Q6 outputs/charts remained unchanged when interactive controls changed. At 320, 390, 768 and 1440px there was no page-level horizontal overflow. All ten form controls have labels; both Q8 handles expose slider role, labels, orientation, values and instructions. Console had no errors or warnings; inline JavaScript syntax and diff whitespace checks passed. The navy/royal palette, navigation, cards and top-of-page city overview remain intact. All five dataset SHA-256 values match their pre-change values: CSV `f267320139a84dc9e6dca656745250c0dcd40c13e813486e5945f556abe837e7`; Excel `fa5202ed4d3daeceee24018d12e77800fbb5fb2f2e1a973953027a45f388b637`; SQLite `2e10e92bc429c66a5a2d8ece07dacfecc947de858a5fddbe885b1af0c7740d96`; DuckDB `7c149648890d7e57bc3537e03ad1d44afd5b3774ac258b98b32017385a400986`; Parquet `cd2b0f9041ed9eff7db7294b65b3fc6052525d3645f0f06f05bd18e64d3feaac`. Work remains on `copilot/rubric-calculation-corrections`; no merge has been made.

## 2026-12-11: Add Part 2 Insights

- **Asked:** "Proceed with the approved property-tax analysis, including the 150–300-word explanation, before-and-after comparison table, bar chart, numerical evidence, and data description citation." "Use the following completed personal reflection exactly as written:" "Provide a complete final verification report and wait for my approval before committing, pushing, creating a pull request, or merging."
- **Agent produced:** Added Insights directly after Q10, linked it from the navigation, and retained the navy/royal-blue design and city overview at the top. P1 calculates its evidence from the CSV and existing Q6 cleaned aggregates, cites the data description, and presents a before/after table for all campus areas and a labeled overall/Virginia bar chart. P2 displays the supplied reflection verbatim in three paragraphs. The wide comparison table has a visible scroll instruction, a keyboard-focusable scroll region, caption, and row and column headers.
- **Checked or changed:** Independently computed every campus and overall table row from the original CSV using Python's CSV reader and decimal arithmetic. Overall: 34,781 before, taxes $1,225,101,732 and prices $17,390,036,852, giving 7.04484839%; 34,683 after, taxes $196,329,459 and prices $17,352,190,655, giving 1.13143904%. Virginia: 2,715 before, taxes $1,017,399,449 and prices $2,057,924,460, giving 49.43813385%; 2,710 after, taxes $15,771,539 and prices $2,054,803,788, giving 0.76754477%. The $1 billion tax was associated with a $849,000 Virginia sale. The 98 excluded records comprised 11 nonpositive taxes and 87 taxes at or above 10% of price. Both sums use the same qualifying rows, with $10,000–$5,000,000 prices inclusive. Synthetic cases confirmed both price endpoints, exclusions outside the range, a tax exactly equal to 10%, nonpositive and missing taxes, and positive taxes just below the threshold.

  On `127.0.0.1:8765`, checked chart labels and values, all 12 table rows, navigation, heading placement, the exact supplied P2 paragraphs, and word counts (P1 237, P2 221, counting whitespace-separated words). At 320, 390, 768, and 1440 pixels there was no page-level horizontal overflow; the wide table scrolls within its own region. Confirmed keyboard focus and right-arrow scrolling on that region, accessible chart text, and distinct slate/royal bar colors. Q7 with exactly three bedrooms, Q8 at $250,000–$400,000, Q9 Carrboro 2024, and Q10 Michigan at $300,000 and two or more bedrooms matched the existing baseline; changing controls did not change Q1–Q6 or Insights. Q8 and Q10 selections above $5 million produced the same qualifying counts as the $5 million ceiling, and outside-range empty states worked. Q8's keyboard control kept its numeric input and accessible value synchronized. Browser console showed no errors; JavaScript syntax and diff whitespace checks passed. All five original dataset SHA-256 values matched the preceding entry. No commit, push, pull request, or merge was made.

## 2026-12-11: Add Part 3 Explore interactive features

- **Asked:** "I approve the proposed implementation plan for Part 3 — Interactive Features." "Create a new branch named `copilot/explore-interactive-features` from the latest main branch." "Ensure every shared filter updates the Explore statistics, charts, and filtered results table." "Document implementation, design decisions, challenges, and actual test results in AGENT_LOG.md."
- **Agent produced:** Added an independent Explore dashboard below the original city overview, with shared campus/city, sale year, exact bedroom, inclusive price, basement, and living-area filters; median and count cards; filtered city and year charts; a sortable filtered table; reset; comparison controls; shareable URL and copy link. The comparison ignores the location filter but applies the other filters equally. The living-area range excludes missing and zero areas only when active; basement blanks are Unknown. Added a Leaflet campus map using fixed per-campus median sale coordinates, an accessible campus selector fallback, light/dark theme preference, and methodology. The original city table, Q1–Q10, and Insights retain their own calculations. The site remains static, without a build or sign-in.
- **Checked or changed:** Independently computed CSV results: default 35,371 sales, median $410,000; Purdue 4,612/$299,900; 2024 11,632/$410,000; three bedrooms 17,028/$359,900; $250,000–$400,000 11,185/$330,000; basement Unknown 14,179/$430,000; and 1,000–2,000 sq ft 16,523/$331,000. The combined 2024, three-bedroom, $250,000–$400,000, Unknown-basement, 1,000–2,000 sq ft filters produced Purdue 1/$324,500 and Virginia 11/$370,000, matching both comparison panels. Yes and No basement results matched independently; activating the full area range gave 34,871 sales, excluding missing and zero areas. Exact $10,000 and $5,000,000 selections produced four and two sales respectively. Checked empty, reversed and invalid shared settings, reset, restored multi-filter/comparison URL, copied link, and preservation of the hash and unrelated query parameters.

  Browser checks on `127.0.0.1` exercised slider pointer dragging and keyboard adjustment with matching numerical/ARIA values, map fallback campus selection, navigation, unique IDs, labeled controls, theme persistence, both themes, and 320/390/768/1440px widths without page-level horizontal overflow. A computed-color spot check caught dark Q1 values and low-contrast table headings; styling was corrected. Changing Explore filters left Q1–Q10 and Insights DOM unchanged. Q7, Q8, Q9 and Q10 reproduced their previous example results; Q5 remained 28,042 dated sales and Q6 retained the same extremes. A mocked Leaflet marker selected Virginia and returned 2,759 valid-price sales; the marker's 38.052055, -78.47873 median coordinates matched an independent CSV calculation. The external Leaflet host could not resolve in this environment, so a real Leaflet map render, real marker click, and live tiles were not verified; the browser console showed two network resource errors, and the campus selector fallback worked. The pinned CDN integrity hashes were cross-checked against public tagged CSS and a public JavaScript mirror. No application JavaScript error was observed. Inline and Explore JavaScript syntax and diff whitespace checks passed, and all five dataset hashes matched the previous entry. No commit, push, pull request, or merge was made.

## 2026-12-11: Verify Explore before draft review

- **Asked:** "Confirm that both sortable results tables work correctly." "Confirm that no security or integrity controls were weakened during testing."
- **Agent produced:** Rechecked the existing city overview and filtered Explore results tables and reviewed the shipped map dependency configuration.
- **Checked or changed:** Browser-tested all three overview sort choices and all four Explore sort choices with a 2024 filter; all 18 rows sorted correctly for each selection. Confirmed the light-mode navy and royal-blue values, the overview and Explore order, existing methodology and the bar, slope, and histogram chart types. The checked-in Leaflet CSS and JavaScript still use pinned versions, HTTPS and their integrity hashes; no repository security or integrity controls were disabled. The earlier mocked marker check did not load Leaflet or exercise its integrity checks, and actual map rendering and real marker interaction remain unverified. All five dataset SHA-256 checksums match the preceding baseline.

## 2026-12-14: Third design round and final visual verification

- **Asked:** Complete the approved final visual polish without changing calculations, filters, reflections, original datasets, or map security; document all three design rounds and their verification. Resume the existing worktree and report any external-resource limitations without repeated retries.
- **Design rounds:** The first round introduced the professional navy and royal-blue dashboard, city overview at the top, navigation, and consistent cards. The second added the Explore dashboard and persistent light/dark mode. This third round self-hosts the open-source Inter variable font with its SIL Open Font License, polishes typography, controls, sorting icons, focus states, mobile navigation, chart tooltips and scrollable regions, and enlarges slider targets. Royal blue highlights winning results and ties. It corrects the Q5 caption, Q3 legend colors, and Q10 sales-axis label without changing their calculations.
- **Checked:** Compared 35 analytical output elements before and after the design changes, excluding added SVG tooltip text and the Q10 axis label; no analytical differences were detected. The local font loaded successfully (HTTP 200); its stylesheet path is relative for GitHub Pages, although deployment under a Pages subpath was not directly tested. Confirmed the page title, Q5 caption, Q3 legend, one Q4 winner and all four Q5 ties. Q1–Q10 retain bar, slope, and histogram chart types; default Q3 and Q10 SVG labels showed no detected overlaps or clipping. Light and dark computed-color spot checks found no failures after transitions completed; these spot checks did not cover gradients, transparency, or SVG.

  On `127.0.0.1:8765`, checked both themes at 320, 390, 768, and 1440 pixels with no page-level horizontal overflow. Tested chart-row fit at 390, 768, and 1440 pixels, and keyboard focus and right-arrow scrolling of the overview table at 320 pixels. Q8 and Explore slider handles measured 44 by 44 pixels; keyboard changes and pointer drags updated the respective numeric and ARIA values together. Both sortable tables changed from Davis highest to Urbana lowest when the sort was switched. Explore reset restored 35,371 sales and a $410,000 median. A combined Explore selection reproduced Purdue 1/$324,500 and Virginia comparison 11/$370,000 and left Q1–Q10 and Insights DOM unchanged. Q7 three bedrooms gave Champaign $215,000 and 1,106 sales; Q8 $250,000–$400,000 gave 8,984 dated sales; Q9 Carrboro 2024 gave 56 sales; Q10 Michigan at $300,000 and two or more bedrooms gave 177 matches and 177 valid distances. Q5 remained 28,042 dated sales and Q6 retained the Illinois and Purdue extremes.

  Browser console errors were limited to DNS failures loading the pinned external Leaflet CSS and JavaScript; the fallback appeared. Actual Leaflet rendering, real marker interaction, and live tiles remain unverified and should be checked on the public site when available. No security or integrity settings were weakened. JavaScript syntax and diff whitespace checks passed. All five original dataset SHA-256 values match the baseline in the rubric-corrections entry. Work remains uncommitted on `copilot/final-design-polish`; no push, pull request, or merge was made.

## 2026-12-14: Part 5 repository and submission documentation

- **Asked:** Replace the starter README with professional project, methods, source, citation, and coding-agent documentation; preserve the design-round history; verify repository metadata, links, dataset integrity, and website preservation. Change only `README.md` and `AGENT_LOG.md` and wait for approval before committing.
- **Agent produced:** Rewrote the README to describe Q1-Q10, Insights, Explore, data-quality rules, the live URL, dataset formats and attribution, map fallback, Inter license, and the user-supplied coding-agent and model designation. Retained all three design-round entries in this log.
- **Checked:** Created `copilot/final-documentation` from remote `main` at `ec84e4dcfc9ea533ebbe3302d23b642b67e38186`, which includes the merged final design. All four relative README links resolve to existing files; the title and removal of starter placeholders were checked. Repository metadata reports public visibility and the requested About website URL, and the Pages workflow for that main commit completed successfully. The live URL could not be checked without signing in because DNS resolution failed in this environment; its accessibility and the external README link remain unverified.

  Website code, styling, and assets are unchanged from `main`. All five dataset SHA-256 values match the baseline in the rubric-corrections entry. Earlier verification of Q1-Q10, Insights, Explore, responsiveness, and design is documented above; this documentation-only task did not rerun the full browser suite. Actual Leaflet rendering and real marker interaction remain unverified, the font's GitHub Pages subpath has not been directly tested, and earlier color-contrast checks were limited spot checks. No coding-agent session links were found in the repository documentation, accessible comments, or reviewed pull-request descriptions; none were invented.

## 2026-12-14: Design Round 4 — Professor Sample Alignment and Chart Enhancements

- **Asked:** Add the approved sample-alignment improvements while preserving verified calculations, interactive behavior, the existing design, and the original datasets. Preserve Q5's all-price cohort of 28,042 sales with both dates; no further professor wording is needed for this work.
- **Agent produced:** Added a Ten Questions introduction and clarified price-scope exceptions. Q1 now preserves fractional-dollar medians in the city overview and chart and names the highest, second-highest, and lowest results with counts. Q2 uses a gap-sorted dumbbell chart and a separately labeled comparison removing only the largest sale. Q3 uses distinct solid, dashed, and dotted rank-movement encodings. Q4 highlights decreases and makes its existing table expandable. Q5 uses horizontal percentile box plots with linear interpolation at zero-based position `(n - 1) * p`, retaining the existing median and all-price cohort. Q6 uses a lollipop chart with distinct high/low markers. Added accessible, independently updated Q7–Q10 table disclosures and kept the existing controls and charts. Added a visible Q8 inclusive-endpoint and valid-price explanation. The navy/royal-blue styling, light/dark themes, navigation, Explore, Insights, and existing source citations remain.
- **Independent CSV checks:** All 18 Q1 medians, all 18 Q2 means, medians and gap order, all 11 Q4 changes, all 55 Q5 percentiles and counts, and all 11 Q6 burden percentages matched independent CSV calculations. Q1: Davis $889,000/941; Pittsboro $876,985.50/92; Urbana $229,900/1,131. Q2 Athens: all-price mean $491,376.90, median $370,000 and gap 32.80456645%; excluding only its $81,510,000 sale gives mean $462,575.39 and gap 25.02037692%, without changing the official result. Q3 movements remain Athens down two, Madison and State College up one. Q5 still has 28,042 dated sales: four fastest campuses at 7 days and Georgia slowest at 27. Its table, box endpoints and median positions agreed with the independent R7 percentile calculations, including Virginia P75 35.25 and Florida P90 142.6 days. Q6 still uses 34,683 rows; Illinois is highest at 1.92978927%, Purdue lowest at 0.63009383%. Synthetic rows verified both valid-price endpoints, exclusion beyond them, nonpositive and missing taxes, strict exclusion at exactly 10%, matched numerator/denominator rows, and Q5 inclusion regardless of price.

  Independently checked Q7 three-bedroom values and counts for all 18 cities and Q8 $250,000–$400,000 values for all 17 cities (8,984 dated sales, three fastest ties at 6 days). Q9 Carrboro 2024 produced 56 sales with March and May tied at 7; Q10 Michigan at $300,000 and 2+ bedrooms produced 177 matches, 177 valid distances, a 3-mile median, and independently matched all eight histogram bins. Q8 $4.5M–$6M gave 4 dated sales, exact $5M gave 1, exact $10K gave none with both dates, and above $5M alone gave none; synthetic rows confirmed inclusive $10K/$5M and excluded prices outside. Q10 Michigan at $5M and $6M both gave 2,990 matches. Synthetic Q7 tied and empty cases, Q9 twelve zero months, and Q10 two matches with one missing distance verified dynamic table behavior and missing-value handling.

  Local browser checks exercised Q8 pointer dragging and keyboard adjustment with synchronized numeric/ARIA values and updated tables, Q4/Q7 disclosures and horizontal table scrolling with keyboard, Explore's combined filters and comparison (Purdue 1/$324,500; Virginia 11/$370,000), and reset (35,371/$410,000). Explore filter changes left Q1–Q10 and Insights DOM unchanged; Q7–Q10 selections left Q1–Q6 and Insights unchanged. At 320, 390, 768, and 1440 pixels in light and dark modes there was no page-level horizontal overflow; expanded tables scroll within their regions. Inspected chart-row bounds at all four widths and Q3/Q10 SVG labels for overlaps and clipping. An initial mobile Q5 grid overlap and Q1 fractional-price clipping were found and corrected. Spot checks of new text colors against card backgrounds in both themes exceeded 4.5:1; this is not a comprehensive contrast audit.

  The local browser console showed only two Leaflet resource DNS errors. The public website and Leaflet host could not resolve from this environment, so actual public map rendering, marker interaction, tiles, and the font's Pages-subpath loading remain unverified; the local map fallback and local font remain available. No map security or integrity controls were changed. JavaScript syntax and diff whitespace checks passed. All five original dataset SHA-256 values matched the baseline in the rubric-corrections entry. Changes remain uncommitted on `copilot/sample-site-enhancements`; no push, pull request, or merge was made.

## 2026-12-14: Design Round 4 follow-up — Chart rendering and spacing

- **Asked:** Correct Q2 and Q5 chart rendering and layout, inspect Q6, version the relative stylesheet URL, and preserve the existing analysis, design, interactions, and data.
- **Agent produced:** Placed Q2 and Q5 labels, graphics, and values in responsive columns, with stacked mobile rows. Q2 gaps display two decimal places without changing the calculation; vertically offset overlapping markers retain their horizontal values. Q5 keeps its percentile marks and highlights. Q6's existing dots, stems, labels, and legend were retained. Added a version query to the relative stylesheet URL. Missing or stale stylesheet rules can explain the reported missing graphics, but stale caching on the public site was not confirmed.
- **Checked:** Sandboxed Chrome captured local before screenshots at 1440 by 900 and after screenshots for 320, 390, 768, 1440, and 1920 pixels in light and dark themes. Visually inspected representative screenshots at every width; automated checks at all ten combinations found all 18 Q2 pairs and connectors, all 11 Q5 boxes, whiskers, medians and caps, and all 11 Q6 stems and dots visible and inside their cards, without page-level overflow or JavaScript exceptions. Local Inter loaded and the theme toggle worked.
- **Regression:** Compared selected Q1–Q10, Insights, and Explore output against the pre-change page, including updated Q7–Q10 settings and an Explore filter; outputs matched except the approved Q2 gap formatting. Q5 remained at 28,042 dated sales. A narrower Q8 range and Q10 budget changed their answers, Q8 chart and table both showed 14 cities, Q9 retained 12 months, and the Q8 table opened by keyboard. Q1–Q6 answers remained unchanged under the tested Explore filter. All five original dataset SHA-256 hashes matched the existing baseline.
- **Limitations:** External Leaflet requests were deliberately blocked during these local tests following earlier DNS failures. Actual map rendering, markers, tiles, public Pages behavior and the deployed font path were not verified in this follow-up. Representative screenshots were visually inspected, not every screenshot, and this was not a comprehensive contrast or interaction audit. The public site's caching state remains unknown. No browser sandbox or site security settings were weakened.

## 2026-12-14: Design Round 5 — Interactive Feature Enhancements and Final Verification

- **Asked:** Implement the approved Explore metrics, filters, map fallback, URL sharing, comparison, and sortable results while preserving the Q1–Q10 analyses, Insights, existing design, and datasets. Calculate price per square foot as the median of individual sale ratios, show valid-record counts, keep slider history compact, and document verification and limitations.
- **Agent produced:** Added matching-sale, median price, median days-on-market, and median sale-price-per-square-foot metrics; every metric displays its own valid-record count. Price per square foot is the median of each valid sale's price divided by its positive living area. Added inclusive distance-to-campus and year-built ranges, Any/Yes/No/Unknown garage and fireplace controls alongside basement, an accessible local coordinate plot and campus list, city/campus comparisons and grouped sortable tables, and complete URL restoration/copy/reset behavior. The optional existing Leaflet/OpenStreetMap map remains available on request with pinned resources and integrity checks. Updated the Explore methodology and README. Preserved Q1–Q10 calculations and Insights; the corrected Q2, Q5, and Q6 layouts remain intact.
- **Issues found and fixed:** The approved range-slider buttons have IDs prefixed with `explore-`, while keyboard, pointer-move, and gesture-end handlers matched IDs without that prefix. As a result, range slider thumbs did not update their numeric inputs or filters. Updated all five handler patterns to match the actual IDs. The shared location dropdown also lacked a change handler, so selecting a city or campus directly did not update results or save the location to the URL; added the missing handler.
- **Independent CSV checks:** The 35,442-row CSV yields 35,371 valid-price sales with median sale price $410,000. Within those Explore-eligible rows, 28,028 have valid date pairs (median 11 days), and 34,871 have valid per-sale price/sq-ft values (median $211.9205298). Q5 remains independent and uses all 28,042 rows with both dates, regardless of price. Exactly four and two valid-price sales occur at $10,000 and $5,000,000 respectively. Within valid-price rows, Unknown counts are basement 14,179, garage 0, and fireplace 9,978. Inclusive 1–2-mile distance filtering yields 6,032 records; year built 1900 yields 191. The previously completed independent group comparison covered all 18 city and 11 campus groups and found zero mismatches for sales counts, median prices, median per-sale price/sq-ft, median days, and median distances.
- **Browser and regression checks:** 14 focused end-to-end checks passed: location dropdown updates, copied URL restoration in a new browser context, Copy Link, Back/Forward, Reset while preserving independent Q7 settings, keyboard slider and ARIA/numeric synchronization, one-entry pointer-drag history behavior, all 11 campus markers and accessible list entries, marker and selector filter updates, local-map fallback when online resources fail, and both theme transitions. A separate URL test restored all 24 non-default shared controls. Browser metrics matched independent CSV results: 35,371 sales, $410,000 median price, 28,028 valid-price rows with date pairs and median 11 days, and 34,871 per-sale price/sq-ft values with median $211.92. Basement Unknown, fireplace Unknown, garage Yes plus basement Unknown, inclusive 1–2-mile and year-built-1900 filters, both inclusive price endpoints, and an above-$5M empty state matched independent counts. Earlier checks also covered the five responsive widths in both themes, table grouping/sorting, and Q1–Q10/Insights isolation. Existing output screenshots remain local in `/tmp/design-round-5/`; none were uploaded. Chrome was launched with its sandbox protections enabled.
- **Comparisons and sorting:** With year 2024, exactly three bedrooms, and $250,000–$400,000 prices, all displayed comparison metrics and metric-specific counts matched independent CSV calculations for Davis and Athens (city mode), and Purdue and Virginia (campus mode), while the shared location selection was ignored for comparison. Results included Davis 1 matching sale/$356,000 median price, Athens 299/$320,000, Purdue 442/$300,000, and Virginia 48/$360,000; unavailable and partial date/area metrics displayed their correct qualifying counts. Verified all six sortable columns (median price, sales, price/sq-ft, days, distance, and name) in ascending and descending order in both City and Campus views: all 24 table orderings matched independent CSV-derived group metrics (18 cities and 11 campus areas).
- **Browser and regression checks:** 14 focused end-to-end checks passed: location dropdown updates, copied URL restoration in a new browser context, Copy Link, Back/Forward, Reset while preserving independent Q7 settings, keyboard slider and ARIA/numeric synchronization, one-entry pointer-drag history behavior, all 11 campus markers and accessible list entries, marker and selector filter updates, local-map fallback when online resources fail, and both theme transitions. A separate URL test restored all 24 non-default shared controls. Browser metrics matched independent CSV results: 35,371 sales, $410,000 median price, 28,028 valid-price rows with date pairs and median 11 days, and 34,871 per-sale price/sq-ft values with median $211.92. Basement Unknown, fireplace Unknown, garage Yes plus basement Unknown, inclusive 1–2-mile and year-built-1900 filters, both inclusive price endpoints, and an above-$5M empty state matched independent counts. Earlier checks also covered the five responsive widths in both themes and Q1–Q10/Insights isolation. Existing output screenshots remain local in `/tmp/design-round-5/`; none were uploaded. Chrome was launched with its sandbox protections enabled.
- **Data and map limitations:** No new locally hosted geographic base-map asset was added, so no additional map asset license or attribution applies. The local SVG is a plotted view of source-reported sale coordinates, not a geographic basemap; the coordinates and geographic placement have not been independently validated. Actual Leaflet/CDN and OpenStreetMap tile rendering could not be verified because external resources were unavailable; a controlled blocked-resource test confirmed the local map and selector fallback remain usable. Public Pages rendering was not rechecked. The independent all-group calculation and prior responsive/theme screenshot inspection are recorded above; the slider ID correction is behavior-only and does not change chart layout or calculations.
- **Changed files:** `explore.js`, `explore.css`, `index.html`, `README.md`, and this log. All five original dataset SHA-256 values match the recorded baseline. JavaScript syntax and Git diff whitespace checks pass. The work remains uncommitted on `copilot/final-interactive-enhancements`; no push, pull request, or merge was made.
- **Final integrity, design, and security checks:** The reviewed worktree contains only `AGENT_LOG.md`, `README.md`, `explore.css`, `explore.js`, and `index.html`; no dataset file has a tracked diff. All original SHA-256 hashes match: CSV `f267320139a84dc9e6dca656745250c0dcd40c13e813486e5945f556abe837e7`, Excel `fa5202ed4d3daeceee24018d12e77800fbb5fb2f2e1a973953027a45f388b637`, SQLite `2e10e92bc429c66a5a2d8ece07dacfecc947de858a5fddbe885b1af0c7740d96`, DuckDB `7c149648890d7e57bc3537e03ad1d44afd5b3774ac258b98b32017385a400986`, and Parquet `cd2b0f9041ed9eff7db7294b65b3fc6052525d3645f0f06f05bd18e64d3feaac`. The navy, royal-blue, white, and light-gray palette, self-hosted Inter font, responsive Q2/Q5 chart spacing, and Q6 lollipop styling remain in place. Chrome's built-in `chrome://sandbox` status reported namespace, PID/network namespaces, and Seccomp-BPF sandboxing, and stated that the browser is adequately sandboxed.
