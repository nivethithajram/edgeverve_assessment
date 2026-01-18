# Access Controls UI (MyAngularApp)

Simple Angular UI demonstrating:
- A top horizontal main navigation (logo left, category dropdown + search center, bell & login right).
- A left vertical blue side navigation (six action buttons).

Page layout:
- Grid 1 — Controls Grid (form)
  - Role (dropdown)
  - Access control type (search)
  - Case category (multi-select, shows one row initially)
  - Case sub category (multi-select, shows one row initially)
  - Clear and Search buttons (Search triggers results update)

- Grid 2 — Results Grid (table)
  - Table name: "Access Control"
  - Columns: Case category | Case sub category | Field name | Access type | Masking preview | Actions
  - The table is populated/updated when the Search button is clicked.

Run
1. Install deps:
   ```bash
   npm install
   ```
2. Start dev server:
   ```bash
   ng serve
   ```
3. Open http://localhost:4200/

Notes
- The controls grid sits next to the side nav; the results table appears under the controls grid.
- Multi-select controls are visually collapsed to one row initially but allow multiple selections.
- Search behavior: selected case/category values and form inputs are added to the results table when Search