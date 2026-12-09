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
