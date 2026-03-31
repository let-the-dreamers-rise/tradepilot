# TradePilot Workflow Integrations

TradePilot is designed to fit into current receivables operations instead of replacing every system around them.

## Inbound Channels

- WhatsApp and Telegram for borrower document drop-off and reminder threads
- Shared email inboxes for invoice attachments and payment notices
- ERP or TMS exports for batch invoice ingestion
- Supplier portals or web uploads for structured document feeds

## Verification Layer

- OCR and document parsing for invoices, bills of lading, purchase orders, and proof of delivery
- KYB and sanctions providers for counterparty checks
- Internal buyer history and duplicate financing checks for threshold routing
- Configurable policies for invoice amount limits, tenor caps, and approved buyer lists

## BNB Chain Finance Layer

- Receivable pool creation payloads assembled from normalized document records
- Stablecoin treasury payout instructions created from approved advance rates
- Pool issuance events exported to accounting and investor reporting systems
- Audit trail preserved from source document to on-chain pool identifier

## Post-Close Operations

- Reminder cadences for due dates and overdue follow-up
- Reconciliation events matched against open receivables
- Investor digests posted on a recurring basis
- Exception alerts routed only when thresholds fail or collections break

## Integration Philosophy

- Keep current systems of record
- Remove the manual stitching work between them
- Use OpenClaw as the orchestration layer across chat, files, policies, and chain actions
