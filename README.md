# College-Town Home Sales Dashboard

[Visit the live website](https://sharmel1.github.io/Absolute-steller/)

This dashboard explores completed home sales near university campuses, helping visitors compare prices, market timing, property taxes, and proximity to campus. It combines written answers, charts, and interactive controls with explanations of the data and its limitations.

## What is on the website

- **Q1-Q3:** City median prices, differences between mean and median prices, and how price outliers affect city rankings.
- **Q4-Q6:** Changes in campus-area median prices from 2024 to 2025, median days on market, and property tax burdens.
- **Q7-Q10:** Interactive questions about bedroom counts, price ranges, monthly sales, and distances to campus.
- **Insights:** A data-quality reflection comparing property tax results before and after cleaning, plus a personal reflection on using a coding agent.
- **Explore:** Filter by campus area or city, year, exact bedroom count, valid price, living area, distance to campus, year built, basement, garage, and fireplace. Review matching-sale counts and metric-specific medians, compare any two cities or campuses, and sort results grouped by city or campus. Select from the local coordinate plot, its accessible campus list, or the optional Leaflet street map; share settings by URL and switch between light and dark themes.

The city overview and Q1-Q6 remain independent of Explore filters. The website includes a methodology section explaining the rules for each analysis.

## Data and methods

The website reads the [College-town home sales CSV](data/college_town_home_sales.csv), version 1.0: 35,442 completed sales across 18 cities and towns near 11 campuses. The same dataset is provided in Excel, SQLite, DuckDB, and Parquet formats under `data/`; in SQLite and DuckDB the table is named `home_sales`. The data was collected in March 2026 from public property listings and reflects the collection source, not independent verification against county records. See the [data description sheet](docs/data_description_sheet.md) for definitions, missing values, and data-quality warnings.

- Most price-based analyses use sale prices from $10,000 through $5,000,000, inclusive. Q2 uses all prices; Q3 compares all prices with the valid-price range. Q5 uses all sales with both required dates regardless of price, and Q9 counts sales with a valid sale date regardless of price.
- Days on market is `contract_date` minus `list_date`, using rows with both dates. Missing dates are not treated as zero.
- Q6 divides total annual property taxes by total sale prices for the same qualifying rows. Prices must be within the inclusive valid range, and taxes must be positive and strictly less than 10% of the corresponding sale price.
- Explore uses the valid-price range for every result. Its median sale price per square foot is the median of individual qualifying sale-price/positive-living-area ratios, not a ratio of medians. Metric-specific counts identify records with valid values; invalid or missing dates, areas, and distances are excluded from their respective metrics.
- Explore's living-area, distance-to-campus, and year-built ranges include both endpoints. Inactive range filters retain records with missing values; an active range excludes missing or invalid values. Basement, garage, and fireplace values are classified as Any, Yes, No, or Unknown; missing feature values are never treated as No.
- City groups use city and state together; campus groups use the dataset's assigned university. Comparison applies the other active filters to both selections while ignoring the shared location filter.
- The local campus coordinate plot uses median latitude and longitude from recorded sale coordinates; it is not a street or boundary map and does not show university locations. Coordinates are not independently verified. The optional Leaflet map uses pinned external Leaflet resources and OpenStreetMap tiles with attribution; it is loaded only on request, and the campus selector remains available as a fallback.
- Repeated street addresses are retained because they can represent distinct sales; `listing_id` identifies a sale. The data description also cautions about implausible values and unreliable `home_type` labels.

## Tools and project history

The site uses HTML, CSS, and JavaScript and is published with GitHub Pages. It uses Leaflet and OpenStreetMap for the interactive map, with a campus selector fallback when map resources are unavailable. Inter is self-hosted with its [open font license](assets/fonts/OFL-Inter.txt).

Coding agent and model: **GitHub Copilot, Copilot Fusion · Standard**. The [agent log](AGENT_LOG.md) documents implementation, verification, limitations, and the dashboard's design rounds.

## Citation

College-town home sales dataset, version 1.0 (2026). University of Illinois-Deloitte Foundation Center for Business Emerging Technologies. Data collected March 2026.
