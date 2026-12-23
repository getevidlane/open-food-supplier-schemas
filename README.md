# Evidlane Open Food Supplier Schemas (2027 Edition)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25549229.svg)](https://doi.org/10.5281/zenodo.25549229)

Open JSON Schemas and a zero-dependency static CSV header validator for **Approved Supplier List (ASL)** registers and **FDA FSMA 204 Key Data Elements (KDEs)**.

- **Software DOI (Zenodo):** `10.5281/zenodo.25549229` ([Cite via Zenodo](https://doi.org/10.5281/zenodo.25549229))
- **2027 Compliance Software Benchmark Report (Zenodo):** `10.5281/zenodo.25548844` ([Read on Zenodo](https://doi.org/10.5281/zenodo.25548844))
- **Food & Packaging Sector Compliance Matrix (Figshare):** `10.6084/m9.figshare.35471443` ([View on Figshare](https://doi.org/10.6084/m9.figshare.35471443))
- **Food Safety Compliance QA Corpus (Hugging Face):** `10.57967/hf/12720` ([View on Hugging Face](https://doi.org/10.57967/hf/12720))
- **Food Safety & Supplier Compliance Benchmark (Kaggle):** `10.34740/kaggle/dsv/24814326` ([View on Kaggle](https://doi.org/10.34740/kaggle/dsv/24814326))
- **2027 SQF & FSMA 204 Pocket Guide Archive (Internet Archive):** [View Archive](https://archive.org/details/evidlane-2027-sqf-fsma204-supplier-verification-guide)

Designed as a lightweight technical standard aligned with:
- **SQF Code Edition 9** ([Clause 2.3.4 Guide](https://getevidlane.com/blog/sqf-edition-9-supplier-approval-guide))
- **BRCGS Food Safety Issue 9** ([Section 3.5 Guide](https://getevidlane.com/blog/brcgs-issue-9-section-3-5-supplier-management))
- **FDA FSMA 204** ([FSMA Supplier Verification Standards](https://getevidlane.com/standards/fsma-supplier-verification))

---

## What Is Included (Open Standard)
- `schemas/asl-csv-schema.json` — JSON Schema defining audit-grade Approved Supplier Register fields (physical manufacturing site, risk tier, approval status, certificate expiry, emergency recall contact).
- `schemas/fsma-204-kde-schema.json` — JSON Schema for Receiving & Shipping Key Data Elements (Traceability Lot Code, TLC Source, quantity/unit, reference document).
- `scripts/validate_asl_headers.mjs` — Zero-dependency Node.js CLI to validate whether an exported ASL `.csv` file contains the baseline audit columns.
- `examples/sample_asl.csv` — 5-row anonymized example dataset.

## Quick Start

```bash
node scripts/validate_asl_headers.mjs examples/sample_asl.csv
```

---

## Related Interactive Tools & Commercial Boundary
This repository provides **open data schemas and static header validation only**.

- **Browser-Based CSV Audit + Gap Report (Free):** `https://getevidlane.com/audit-my-supplier-spreadsheet`
- **Free SQF & FSMA Calculators:**
  - [SQF Mass Balance Calculator](https://getevidlane.com/tools/sqf-mass-balance-calculator)
  - [FSMA 204 Applicability Checker](https://getevidlane.com/tools/fsma-204-applicability-checker)
  - [Approved Supplier List Template](https://getevidlane.com/tools/approved-supplier-list-template)
- **4-Tab Master ASL Excel Workbook (250+ Live Formulas) + 5 Editable Word SOPs ($49):** `https://getevidlane.com/templates/audit-kit`
- **Automated Zero-Login Supplier Document Collection & Expiry Chasing (SaaS):** `https://getevidlane.com/pricing` ([How It Works](https://getevidlane.com/how-it-works) · [Security](https://getevidlane.com/security))

## License
- Schemas and `scripts/validate_asl_headers.mjs` are licensed under the **MIT License** (see `LICENSE`).
- Evidlane's commercial Excel/Word Audit Kit and SaaS platform are proprietary and not covered by this license.
