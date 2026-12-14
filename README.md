# College-Town Home Sales Dashboard

[Visit the live website](https://sharmel1.github.io/Absolute-steller/)

This dashboard explores completed home sales near university campuses, helping visitors compare prices, market timing, property taxes, and proximity to campus. It combines written answers, charts, and interactive controls with explanations of the data and its limitations.

## What is on the website

- **Q1-Q3:** City median prices, differences between mean and median prices, and how price outliers affect city rankings.
- **Q4-Q6:** Changes in campus-area median prices from 2024 to 2025, median days on market, and property tax burdens.
- **Q7-Q10:** Interactive questions about bedroom counts, price ranges, monthly sales, and distances to campus.
- **Insights:** A data-quality reflection comparing property tax results before and after cleaning, plus a personal reflection on using a coding agent.
- **Explore:** Filter by campus area or city, year, bedrooms, price, living area, and basement status. Compare campus areas, sort filtered results, select a location on the map or with its fallback selector, share filter settings by URL, and switch between light and dark themes.

The city overview and Q1-Q6 remain independent of Explore filters. The website includes a methodology section explaining the rules for each analysis.

## Data and methods

The website reads the [College-town home sales CSV](data/college_town_home_sales.csv), version 1.0: 35,442 completed sales across 18 cities and towns near 11 campuses. The same dataset is provided in Excel, SQLite, DuckDB, and Parquet formats under `data/`; in SQLite and DuckDB the table is named `home_sales`. The data was collected in March 2026 from public property listings and reflects the collection source, not independent verification against county records. See the [data description sheet](docs/data_description_sheet.md) for definitions, missing values, and data-quality warnings.

- Most price-based analyses use sale prices from $10,000 through $5,000,000, inclusive. Q2 uses all prices; Q3 compares all prices with the valid-price range. Q5 uses all sales with both required dates regardless of price, and Q9 counts sales with a valid sale date regardless of price.
- Days on market is `contract_date` minus `list_date`, using rows with both dates. Missing dates are not treated as zero.
- Q6 divides total annual property taxes by total sale prices for the same qualifying rows. Prices must be within the inclusive valid range, and taxes must be positive and strictly less than 10% of the corresponding sale price.
- Explore treats missing basement values as Unknown. When its living-area filter is active, missing and zero living areas are excluded. Map markers represent median sale coordinates, not university locations; campus distances are straight-line miles.
- Repeated street addresses are retained because they can represent distinct sales; `listing_id` identifies a sale. The data description also cautions about implausible values and unreliable `home_type` labels.

## Tools and project history

The site uses HTML, CSS, and JavaScript and is published with GitHub Pages. It uses Leaflet and OpenStreetMap for the interactive map, with a campus selector fallback when map resources are unavailable. Inter is self-hosted with its [open font license](assets/fonts/OFL-Inter.txt).

Coding agent and model: **GitHub Copilot, Copilot Fusion · Standard**. The [agent log](AGENT_LOG.md) documents implementation, verification, limitations, and the three design rounds.

## Citation

College-town home sales dataset, version 1.0 (2026). University of Illinois-Deloitte Foundation Center for Business Emerging Technologies. Data collected March 2026.
