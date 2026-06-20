# Smart Cooking Planner

Smart Cooking Planner is a clean, modern, and accessible AI-inspired web application that helps users configure custom, budget-conscious daily meal plans based on their dietary needs, cooking constraints, and current pantry stock.

---

## Features

- **Daily Meal Scheduling**: Generates healthy, curated breakfast, lunch, and dinner plans scaled to any number of people.
- **Dietary Customization**: Tailored recipes fitting Vegetarian, Vegan, Non-Vegetarian, and Jain dietary restrictions (with strict verification rules, e.g., zero root vegetables for Jain options).
- **Time-Sensitive Filter**: Filters cooking times based on available limits (15-min quick bites, 30-min standard dishes, 60+ min gourmet meals).
- **Available Ingredients & Savings Checklist**: Users can input ingredients they already own. These are auto-checked in the grocery list, dynamically subtracting their prices to calculate immediate money savings.
- **Multi-Currency Support**: Instant localized budget conversion across USD ($), INR (₹), and EUR (€).
- **Interactive Financial Visualizer**: Custom-designed SVG radial progress bar illustrating budget consumption, color-coded health badges, and customized actionable advice for excess spends.
- **Ingredient Substitution Engine**: Automatically reviews the generated menu and lists matching substitutes (e.g. replacing Paneer with Firm Tofu for Vegan menus, or adding Asafoetida notes for Jain dishes).
- **Sleek Light/Dark Themes**: Fully responsive UI with animated loaders, interactive tags, and transition effects.

---

## Folder Structure

```text
Cook/
│
├── index.html     # Semantic, accessible HTML layout.
├── styles.css     # CSS custom variables, layout grids, animations, and dark theme support.
├── recipes.js     # Hardcoded recipe templates, substitutes database, and pricing models.
├── app.js         # Core controller handling form state, scoring logic, and UI bindings.
└── README.md      # Project overview, features, execution details, and design assumptions.
```

---

## How to Run the Project

Since this is a lightweight Single Page Application (SPA), it does not require complex build steps, backend setup, or NPM servers:

### Option 1: Direct File Launch
1. Open the folder `Cook/`.
2. Double-click `index.html` or open it with any web browser (Chrome, Firefox, Safari, Edge).

### Option 2: Local HTTP Server (Recommended for active dev testing)
If you prefer running via a local server to prevent any local CORS limits or to run inside tools:
```bash
# Using Python
python -m http.server 8000

# Using Node (npx)
npx http-server .
```
Navigate to `http://localhost:8000` in your browser.

---

## Assumptions Made

1. **Client-Side Generation Engine**: Rather than implementing API connections that require network keys (and add latency), the application scores and builds plans locally. It ranks recipes based on how many "available ingredients" match, maximizing ingredient usage.
2. **Base Cost Scaling**: Individual ingredient prices are estimated in USD per baseline portion (1 person) and scaled linearly by the number of people.
3. **Currency Conversion Rates**: Base rates are defined in `recipes.js` to showcase high-fidelity multi-currency options. 
   - 1 USD = 83 INR
   - 1 USD = 0.92 EUR
4. **Dietary Restrictions Matching**:
   - **Vegan**: Matches recipes marked with a `vegan` tag.
   - **Jain**: Matches recipes with a strict `jain` tag (contains no root vegetables, onions, or garlic).
   - **Vegetarian**: Matches recipes with `veg`, `vegan`, or `jain` tags.
   - **Non-Vegetarian**: Matches all recipes.
5. **Cooking Time Thresholds**: Selecting a cooking limit filters out any meals whose prep times exceed that limit (e.g., a 15-minute selection will only show recipes that can be completed in 15 minutes or less).
