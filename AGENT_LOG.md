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
