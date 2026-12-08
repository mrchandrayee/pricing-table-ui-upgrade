# Pricing Table UI Upgrade

A responsive, dependency-free recreation of the uploaded video titled **PRICING TABLE UI UPGRADE — BASIC VS PREMIUM**.

## Video-matched sections
- Black masthead with `PRICING TABLE UI UPGRADE`, `BASIC VS PREMIUM`, and `HTML | CSS | JS`.
- Basic Pricing white card with Basic ($9/mo), Pro ($29/mo), and Premium ($59/mo) plans, descriptions, and Choose Plan controls.
- Premium Pricing dark section with Monthly/Yearly toggle and `SAVE 20%` pill.
- Three premium plan cards: Basic ($9), Pro ($29), Premium ($59).
- Pro card highlighted as `MOST POPULAR` / `BEST VALUE` in purple.
- Feature lists, Get Started buttons, carousel indicator bars, and footer.

## Interactions
- Switch Monthly/Yearly billing. Yearly prices are annual totals calculated as 12 monthly payments with 20% off: Basic $86, Pro $278, Premium $566 (rounded to whole dollars).
- On narrow screens, swipe/scroll between plan cards or use the indicator bars.
- Get Started / Choose Plan shows a selection message. It is a UI demo only; no payment processor, checkout, authentication, or backend is connected.

## Run
No dependencies or build process required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Structure
```text
pricing-table-ui-upgrade/
├── index.html
├── css/styles.css
├── js/app.js
└── README.md
```

## Source fidelity
The title, Basic/Premium section labels, plan names, visible monthly prices, descriptions, feature labels, `SAVE 20%`, and highlighted Pro plan are taken from the video. The code panels are too small to transcribe reliably line-by-line; the included source is a complete runnable reconstruction of the shown design and controls, not a byte-for-byte extraction of the original code.
