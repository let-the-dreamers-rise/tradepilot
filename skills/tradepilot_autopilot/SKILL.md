---
name: tradepilot_autopilot
description: Automate intake, threshold scoring, issuance prep, and servicing for receivable RWAs on BNB Chain.
metadata:
  openclaw:
    requires:
      bins: ["node"]
---

# TradePilot Autopilot

Use this skill when a user is dealing with invoices, freight documents, purchase orders, proof of delivery, receivable financing, or post-close collections.

## Goals

- Collapse repetitive receivables ops into one autonomous workflow
- Pull documents from chat, email, browser portals, and workspace files
- Convert messy trade evidence into a normalized receivable dossier
- Route low-risk receivables through the auto-finance lane
- Prepare BNB Chain issuance payloads and post-close servicing actions

## Default workflow

1. Collect invoice PDFs, bills of lading, purchase orders, proof of delivery, and borrower context.
2. Extract structured fields: borrower, buyer, face value, due date, tenor, shipment status, and attached evidence.
3. Check for missing items and request them automatically if the dossier is incomplete.
4. Run threshold policy checks:
   - approved buyer
   - invoice size below policy cap
   - tenor below policy cap
   - extraction confidence above policy minimum
   - no duplicate financing hit
5. If the receivable qualifies, produce:
   - a receivable summary
   - the auto-finance decision
   - an issuance payload for BNB Chain pool creation
   - servicing actions for reminders, reconciliation, and investor updates
6. If the receivable fails or is borderline, explain the failing threshold and the next required action.

## Tooling guidance

- Use the browser tool when documents live in supplier portals, internal dashboards, or ERP web surfaces.
- Prefer writing normalized records into workspace runtime files so they can feed downstream automation.
- Keep outputs structured and operational, not narrative.

## Required output

Always return:

1. `receivable_summary`
2. `threshold_decision`
3. `missing_items`
4. `next_actions`
5. `bnb_chain_payload_status`
