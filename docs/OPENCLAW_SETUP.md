# Real OpenClaw Integration Setup

TradePilot now includes workspace-native OpenClaw integration artifacts.

## Workspace skill

- Skill path: [skills/tradepilot_autopilot/SKILL.md](C:\Users\ASHWIN GOYAL\OneDrive\Desktop\openclaw rwa\skills\tradepilot_autopilot\SKILL.md)
- Based on OpenClaw's workspace skills pattern from the official docs:
  [Creating Skills](https://docs.openclaw.ai/tools/creating-skills)

## Workspace hook

- Hook path: [hooks/tradepilot_receivable_intake/HOOK.md](C:\Users\ASHWIN GOYAL\OneDrive\Desktop\openclaw rwa\hooks\tradepilot_receivable_intake\HOOK.md)
- Handler path: [hooks/tradepilot_receivable_intake/handler.ts](C:\Users\ASHWIN GOYAL\OneDrive\Desktop\openclaw rwa\hooks\tradepilot_receivable_intake\handler.ts)
- Based on OpenClaw's workspace hooks pattern from the official docs:
  [Hooks](https://docs.openclaw.ai/automation/hooks)

## Browser automation surface

TradePilot assumes the OpenClaw-managed browser profile can be used for supplier portals, ERP dashboards, and ops verification steps.

- Official docs: [Browser](https://docs.openclaw.ai/tools/browser)
- Example config: [config/openclaw.example.json](C:\Users\ASHWIN GOYAL\OneDrive\Desktop\openclaw rwa\config\openclaw.example.json)

## Suggested commands

```bash
openclaw skills list
openclaw hooks list
openclaw hooks enable tradepilot-receivable-intake
openclaw browser --browser-profile openclaw start
openclaw browser --browser-profile openclaw status
```

## Expected runtime output

When the hook sees a likely invoice packet, it writes a record to:

- `runtime/receivable-intake/events.jsonl`

This gives the skill a durable intake queue that can drive threshold scoring and BNB Chain issuance preparation.
