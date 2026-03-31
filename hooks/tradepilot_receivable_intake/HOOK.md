---
name: tradepilot-receivable-intake
description: Queue inbound receivable evidence from existing channels before the agent starts threshold scoring.
metadata:
  openclaw:
    emoji: "📥"
    events: ["message:preprocessed"]
    requires:
      bins: ["node"]
---

# TradePilot Receivable Intake Hook

This workspace hook listens to inbound channel messages after preprocessing and captures likely receivable packets into a local queue.

It is designed for teams that already use WhatsApp, Telegram, and shared inboxes instead of a clean greenfield app.
