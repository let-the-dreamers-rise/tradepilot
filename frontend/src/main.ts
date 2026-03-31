import './style.css'

type Stage = {
  name: string
  eyebrow: string
  headline: string
  summary: string
  output: string
  metrics: Array<{ label: string; value: string }>
  rules: string[]
  messages: Array<{ speaker: string; role: 'borrower' | 'agent' | 'system'; text: string }>
}

type Scenario = {
  name: string
  lane: 'safe' | 'review' | 'stop'
  brief: string
  packet: string[]
  thresholds: Array<{ label: string; value: string }>
  actions: string[]
  savings: string
}

type WorkspaceCase = {
  id: string
  borrower: string
  lane: Scenario['lane']
  amount: string
  source: string
  due: string
  payout: string
  summary: string
  checklist: Array<{ label: string; status: 'done' | 'live' | 'pending' | 'blocked' }>
  automations: string[]
  integrations: string[]
  timeline: Array<{ time: string; text: string }>
}

const stages: Stage[] = [
  {
    name: 'Collect',
    eyebrow: 'Stage 01',
    headline: 'Raw trade docs arrive in the tools teams already use.',
    summary:
      'Borrowers drop invoices, bills of lading, and PO files into WhatsApp, Telegram, email, or an ERP attachment inbox. TradePilot normalizes every file into a single receivable record.',
    output: 'Pool-ready receivable dossier with extracted fields, missing-item requests, and a clean audit trail.',
    metrics: [
      { label: 'Channels', value: '4' },
      { label: 'Doc types', value: '9' },
      { label: 'Median intake', value: '4 min' },
    ],
    rules: [
      'Pull docs from chat, email, or batch upload',
      'Extract invoice amount, buyer, due date, and shipment proof',
      'Chase missing files automatically until the record is complete',
    ],
    messages: [
      { speaker: 'Borrower', role: 'borrower', text: 'Uploading invoice INV-274, PO, and signed delivery note.' },
      { speaker: 'TradePilot', role: 'agent', text: 'Invoice parsed. Buyer is BlueHarbor Exports. Missing bank statement for the last 30 days.' },
      { speaker: 'System', role: 'system', text: 'Receivable draft created. Extraction confidence: 96.4%.' },
    ],
  },
  {
    name: 'Score',
    eyebrow: 'Stage 02',
    headline: 'Threshold rules decide whether the invoice deserves instant autonomy.',
    summary:
      'The OpenClaw agent checks buyer history, duplicate financing signals, tenor limits, and extraction confidence. Low-risk invoices move straight through without waiting for an ops analyst.',
    output: 'Autonomy score, advance rate, and routing decision stored against the receivable.',
    metrics: [
      { label: 'Auto lane', value: '< 28' },
      { label: 'Confidence', value: '> 92%' },
      { label: 'Tenor cap', value: '60 days' },
    ],
    rules: [
      'Auto-finance only pre-vetted buyers and approved document templates',
      'Escalate only exceptions, not obvious low-risk invoices',
      'Reject duplicates, blacklist hits, or confidence below policy',
    ],
    messages: [
      { speaker: 'TradePilot', role: 'agent', text: 'Buyer repayment history is clean across 11 prior invoices.' },
      { speaker: 'TradePilot', role: 'agent', text: 'Autonomy score is 18. Advance rate set to 83% under policy v2.4.' },
      { speaker: 'System', role: 'system', text: 'Status changed from Intake to Auto-finance lane.' },
    ],
  },
  {
    name: 'Issue',
    eyebrow: 'Stage 03',
    headline: 'Receivables become BNB Chain-ready pools with no manual packaging.',
    summary:
      'Once the threshold engine clears an invoice, TradePilot prepares the issuance payload, assembles the receivable metadata, and triggers the pool creation workflow on BNB Chain.',
    output: 'Stablecoin-funded receivable pool plus accounting and treasury exports.',
    metrics: [
      { label: 'Funding asset', value: 'USDT' },
      { label: 'Payload fields', value: '34' },
      { label: 'Issue time', value: '< 2 min' },
    ],
    rules: [
      'Generate a normalized on-chain payload directly from the receivable dossier',
      'Push payout instructions to treasury and accounting exports at the same time',
      'Keep every issued pool tied to its source documents and rule decision',
    ],
    messages: [
      { speaker: 'System', role: 'system', text: 'Receivable pool TP-INV-274 compiled for BNB Chain.' },
      { speaker: 'TradePilot', role: 'agent', text: 'Funding instructions sent to treasury wallet and ops ledger.' },
      { speaker: 'Borrower', role: 'borrower', text: 'Advance received. Due date reminder window confirmed.' },
    ],
  },
  {
    name: 'Service',
    eyebrow: 'Stage 04',
    headline: 'Servicing keeps running after issuance, not after another manual handoff.',
    summary:
      "TradePilot monitors due dates, sends borrower nudges, matches incoming settlements, updates investor reporting, and pushes exceptions into the team's usual tools only when needed.",
    output: 'Automated reminders, reconciliation events, investor updates, and delinquency triggers.',
    metrics: [
      { label: 'Reminder cadence', value: 'T-7 / T-3 / T+1' },
      { label: 'Reconciliation', value: 'Auto-match' },
      { label: 'Investor update', value: 'Live' },
    ],
    rules: [
      'Trigger reminder sequences without waiting for ops calendars',
      'Auto-match inbound stablecoin or bank settlements to open invoices',
      'Only page humans on failed collections or policy breaches',
    ],
    messages: [
      { speaker: 'TradePilot', role: 'agent', text: 'Payment reminder sent to buyer. Next step scheduled for T-3.' },
      { speaker: 'System', role: 'system', text: 'Settlement matched to invoice TP-INV-274. Pool updated.' },
      { speaker: 'TradePilot', role: 'agent', text: 'Investor digest posted with realized yield and repayment status.' },
    ],
  },
]

const integrations = [
  {
    label: 'Inbound workflows',
    copy: 'WhatsApp, Telegram, email inboxes, ERP attachments, and supplier portals all feed the same receivable graph instead of separate ops queues.',
  },
  {
    label: 'Risk and compliance',
    copy: 'KYB, sanctions, duplicate financing checks, buyer history, and OCR confidence all plug into one threshold engine.',
  },
  {
    label: 'Finance layer',
    copy: 'BNB Chain pool creation, treasury wallets, stablecoin settlement, and accounting exports run from the same issuance event.',
  },
  {
    label: 'Post-close operations',
    copy: 'Collections reminders, reconciliation, investor digests, and exception alerts flow into the systems teams already live in.',
  },
]

const skillPreview = String.raw`skills/tradepilot_autopilot/SKILL.md
---
name: tradepilot_autopilot
description: Automate intake, threshold scoring,
issuance prep, and servicing for receivable RWAs.
---

Use this skill when a user is dealing with invoices,
freight documents, purchase orders, or collections.`

const hookPreview = String.raw`hooks/tradepilot_receivable_intake/HOOK.md
metadata.openclaw.events = ["message:preprocessed"]

handler.ts
if inbound message looks like an invoice packet:
  append JSON record to runtime/receivable-intake/events.jsonl
  notify the session that a new receivable candidate was queued`

const browserPreview = String.raw`config/openclaw.example.json
{
  "browser": {
    "enabled": true,
    "defaultProfile": "openclaw"
  }
}

openclaw browser --browser-profile openclaw start`

const scenarios: Scenario[] = [
  {
    name: 'Low-risk export invoice',
    lane: 'safe',
    brief:
      'Approved buyer, clean repayment history, complete shipment proof, and extraction confidence above policy. The agent should finance this without wasting analyst time.',
    packet: ['Invoice PDF', 'Purchase order', 'Bill of lading', 'Proof of delivery', 'Buyer history'],
    thresholds: [
      { label: 'Risk score', value: '18 / 100' },
      { label: 'OCR confidence', value: '96.4%' },
      { label: 'Advance rate', value: '83%' },
    ],
    actions: [
      'Queued receivable from WhatsApp packet',
      'Scored below auto-finance threshold',
      'Generated BNB Chain issuance payload',
      'Pushed treasury and investor servicing actions',
    ],
    savings: '9 manual touches removed',
  },
  {
    name: 'Borderline logistics receivable',
    lane: 'review',
    brief:
      'The buyer is new and the invoice size is above the usual cap. TradePilot still collects everything automatically, but only escalates the exception instead of the whole process.',
    packet: ['Invoice PDF', 'Freight manifest', 'Delivery proof', 'Borrower bank statement'],
    thresholds: [
      { label: 'Risk score', value: '34 / 100' },
      { label: 'OCR confidence', value: '91.1%' },
      { label: 'Advance rate', value: 'Needs review' },
    ],
    actions: [
      'Built a normalized receivable dossier',
      'Flagged new buyer and amount-cap exception',
      'Requested one additional buyer confirmation',
      'Prepared review packet instead of a full manual restart',
    ],
    savings: '7 manual touches removed',
  },
  {
    name: 'Duplicate financing attempt',
    lane: 'stop',
    brief:
      'The same invoice appears in two channels. The point is not to automate blindly; the point is to catch the bad case instantly and stop it before downstream work begins.',
    packet: ['Invoice PDF', 'Re-sent PO', 'Mismatched delivery note'],
    thresholds: [
      { label: 'Risk score', value: '61 / 100' },
      { label: 'Duplicate check', value: 'Hit found' },
      { label: 'Decision', value: 'Auto-reject' },
    ],
    actions: [
      'Detected duplicate invoice fingerprint',
      'Blocked issuance payload generation',
      'Created rejection record with policy reason',
      'Routed only the exception summary to ops',
    ],
    savings: 'Stopped bad work before 1st analyst touch',
  },
]

const workspaceCases: WorkspaceCase[] = [
  {
    id: 'TP-INV-274',
    borrower: 'BlueHarbor Exports',
    lane: 'safe',
    amount: '$48,200',
    source: 'WhatsApp packet',
    due: '43 days',
    payout: '$40,006 queued',
    summary:
      'A complete export invoice packet arrived through WhatsApp. TradePilot normalized the dossier, cleared the policy checks, and pushed the receivable straight into the auto-finance lane.',
    checklist: [
      { label: 'Invoice and PO normalized', status: 'done' },
      { label: 'Bill of lading matched', status: 'done' },
      { label: 'Duplicate financing scan', status: 'done' },
      { label: 'BNB payload generation', status: 'live' },
      { label: 'Treasury payout instruction', status: 'pending' },
    ],
    automations: [
      'Requested the missing bank statement from chat automatically',
      'Applied policy v2.4 and set the advance rate at 83%',
      'Prepared the issuance payload and treasury export',
      'Scheduled T-7, T-3, and T+1 servicing reminders',
    ],
    integrations: ['WhatsApp intake', 'OCR + KYB stack', 'BNB Chain issuance', 'Treasury wallet export', 'Investor digest feed'],
    timeline: [
      { time: '09:11', text: 'Borrower uploaded 3 trade documents in chat.' },
      { time: '09:14', text: 'TradePilot extracted fields with 96.4% confidence.' },
      { time: '09:17', text: 'Auto-finance lane unlocked under threshold policy.' },
      { time: '09:20', text: 'Issuance payload and payout package queued.' },
    ],
  },
  {
    id: 'TP-FRT-883',
    borrower: 'Northline Logistics',
    lane: 'review',
    amount: '$94,600',
    source: 'ERP attachment inbox',
    due: '58 days',
    payout: 'Awaiting review release',
    summary:
      'This receivable is structurally clean, but the buyer is new and the invoice size sits above the usual automatic cap. TradePilot still completes intake and packaging before handing ops a narrow exception packet.',
    checklist: [
      { label: 'Freight manifest linked', status: 'done' },
      { label: 'Borrower statement extracted', status: 'done' },
      { label: 'Buyer trust score established', status: 'live' },
      { label: 'Additional buyer confirmation', status: 'pending' },
      { label: 'Exception brief for ops', status: 'done' },
    ],
    automations: [
      'Built a normalized receivable dossier from ERP and email attachments',
      'Flagged the amount-cap exception instead of restarting the workflow',
      'Generated a one-page review brief with the missing buyer proof callout',
      'Held treasury actions until the exception clears',
    ],
    integrations: ['ERP attachment inbox', 'Risk policy engine', 'Collections calendar', 'Ops review queue'],
    timeline: [
      { time: '11:03', text: 'Freight invoice batch synced from the attachment inbox.' },
      { time: '11:09', text: 'New buyer triggered a mid-band risk score of 34.' },
      { time: '11:11', text: 'Additional buyer confirmation requested automatically.' },
      { time: '11:15', text: 'Review packet sent to the ops queue instead of full manual re-entry.' },
    ],
  },
  {
    id: 'TP-INV-913',
    borrower: 'Crescent Commodities',
    lane: 'stop',
    amount: '$37,900',
    source: 'Telegram resend',
    due: '31 days',
    payout: 'Blocked',
    summary:
      'The same invoice appeared twice from different channels with mismatched delivery data. TradePilot killed the flow before anyone wasted underwriting, treasury, or investor ops time on a bad packet.',
    checklist: [
      { label: 'Invoice fingerprint computed', status: 'done' },
      { label: 'Duplicate financing match', status: 'blocked' },
      { label: 'Policy rejection reason logged', status: 'done' },
      { label: 'Issuance payload generation', status: 'blocked' },
      { label: 'Exception alert sent to ops', status: 'done' },
    ],
    automations: [
      'Detected the duplicate invoice fingerprint across two channels',
      'Stopped the payload builder before treasury and investor steps fired',
      'Wrote a rejection record with the exact policy reason',
      'Sent only the exception summary to operators',
    ],
    integrations: ['Telegram intake', 'Duplicate financing registry', 'Policy log', 'Ops exception feed'],
    timeline: [
      { time: '14:24', text: 'Telegram upload matched an earlier invoice fingerprint.' },
      { time: '14:25', text: 'Mismatched delivery note lowered confidence below policy.' },
      { time: '14:26', text: 'Auto-reject lane triggered. Issuance halted.' },
      { time: '14:27', text: 'Ops received a concise exception summary and evidence bundle.' },
    ],
  },
]

const workflowNav = stages
  .map(
    (stage, index) => `
      <button class="stage-tab${index === 0 ? ' is-active' : ''}" type="button" data-stage="${index}">
        <span>${stage.eyebrow}</span>
        <strong>${stage.name}</strong>
      </button>
    `,
  )
  .join('')

const integrationMarkup = integrations
  .map(
    (item) => `
      <article class="integration-row">
        <h3>${item.label}</h3>
        <p>${item.copy}</p>
      </article>
    `,
  )
  .join('')

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="page-shell">
    <header class="topbar">
      <a class="brand" href="#hero">
        <span class="brand-mark">TP</span>
        <span>
          <strong>TradePilot</strong>
          <small>Autonomous receivables ops for BNB Chain RWAs</small>
        </span>
      </a>
      <nav class="topnav">
        <a href="#demo">Demo</a>
        <a href="#automation">Automation</a>
        <a href="#workspace">Workspace</a>
        <a href="#thresholds">Thresholds</a>
        <a href="#integrations">Integrations</a>
        <a href="#openclaw">OpenClaw</a>
        <a href="#architecture">Architecture</a>
      </nav>
    </header>

    <main>
      <section class="hero-section" id="hero">
        <div class="hero-copy" data-reveal>
          <p class="eyebrow">OpenClaw-powered RWA ops autopilot</p>
          <h1>Turn raw trade documents into BNB Chain-ready receivable pools, then let servicing run itself.</h1>
          <p class="hero-body">
            TradePilot automates the ugly middle-office work of invoice RWAs: collection, extraction, scoring, issuance prep,
            reminders, reconciliation, and investor updates. Humans touch exceptions. The obvious cases ship themselves.
          </p>
          <div class="hero-actions">
            <a class="button button-primary" href="#automation">See the automation loop</a>
            <a class="button button-secondary" href="#integrations">Fits your existing workflow</a>
          </div>
          <ul class="hero-facts">
            <li>WhatsApp, Telegram, email, and ERP attachments in</li>
            <li>Threshold-based auto-financing for low-risk invoices</li>
            <li>BNB Chain issuance plus automated post-close servicing</li>
          </ul>
        </div>

        <div class="hero-visual" data-reveal>
          <div class="visual-halo"></div>
          <div class="visual-grid"></div>
          <div class="manifest-card panel">
            <div class="panel-kicker">Receivable dossier</div>
            <h2>INV-274 / BlueHarbor Exports</h2>
            <dl>
              <div><dt>Face value</dt><dd>$48,200</dd></div>
              <div><dt>Buyer</dt><dd>Verified tier A</dd></div>
              <div><dt>Tenor</dt><dd>43 days</dd></div>
            </dl>
            <div class="manifest-tags">
              <span>Invoice PDF</span>
              <span>Bill of lading</span>
              <span>Delivery proof</span>
            </div>
          </div>

          <div class="chat-panel panel">
            <div class="panel-kicker">OpenClaw agent feed</div>
            <div class="chat-bubble borrower">Borrower dropped 3 trade docs in WhatsApp.</div>
            <div class="chat-bubble agent">Extraction confidence 96.4%. Missing bank statement requested.</div>
            <div class="chat-bubble system">Autonomy score 18. Auto-finance lane unlocked.</div>
          </div>

          <div class="pool-panel panel">
            <div class="panel-kicker">Issuance outcome</div>
            <div class="metric-cluster">
              <div><span>Pool</span><strong>TP-INV-274</strong></div>
              <div><span>Advance rate</span><strong>83%</strong></div>
              <div><span>Settlement rail</span><strong>USDT</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section class="statement" data-reveal>
        <p>If an ops analyst repeats it every week in spreadsheets, email, and chat, the agent should be doing it instead.</p>
      </section>

      <section class="simulator-section" id="demo">
        <div class="section-head" data-reveal>
          <p class="eyebrow">Autonomy demo</p>
          <h2>Run a receivable through TradePilot and see where the manual work disappears.</h2>
        </div>

        <div class="simulator-shell" data-reveal>
          <div class="scenario-tabs">
            ${scenarios
              .map(
                (scenario, index) => `
                  <button class="scenario-tab${index === 0 ? ' is-active' : ''}" type="button" data-scenario="${index}">
                    <span>Case ${index + 1}</span>
                    <strong>${scenario.name}</strong>
                  </button>
                `,
              )
              .join('')}
          </div>

          <div class="simulator-grid">
            <article class="simulator-card panel-static">
              <div class="simulator-head">
                <p class="eyebrow">Packet summary</p>
                <span class="lane-badge lane-safe" id="scenario-lane">Auto-finance</span>
              </div>
              <h3 id="scenario-name">${scenarios[0].name}</h3>
              <p id="scenario-brief">${scenarios[0].brief}</p>
              <ul class="packet-list" id="scenario-packet">
                ${scenarios[0].packet.map((item) => `<li>${item}</li>`).join('')}
              </ul>
            </article>

            <article class="simulator-card panel-static">
              <p class="eyebrow">Threshold outputs</p>
              <div class="simulator-metrics" id="scenario-thresholds">
                ${scenarios[0].thresholds
                  .map(
                    (item) => `
                      <div class="metric-box">
                        <span>${item.label}</span>
                        <strong>${item.value}</strong>
                      </div>
                    `,
                  )
                  .join('')}
              </div>
            </article>

            <article class="simulator-card panel-static">
              <p class="eyebrow">Automations fired</p>
              <ul class="action-list" id="scenario-actions">
                ${scenarios[0].actions.map((action) => `<li>${action}</li>`).join('')}
              </ul>
              <div class="savings-box" id="scenario-savings">${scenarios[0].savings}</div>
            </article>
          </div>
        </div>
      </section>

      <section class="automation-section" id="automation">
        <div class="section-head" data-reveal>
          <p class="eyebrow">What gets automated</p>
          <h2>The receivables lifecycle, compressed into one autonomous pipeline.</h2>
        </div>

        <div class="workflow-shell" data-reveal>
          <div class="stage-rail">
            ${workflowNav}
          </div>

          <div class="workflow-grid">
            <article class="workflow-copy panel-static">
              <p class="eyebrow" id="stage-eyebrow">${stages[0].eyebrow}</p>
              <h3 id="stage-headline">${stages[0].headline}</h3>
              <p id="stage-summary">${stages[0].summary}</p>
              <div class="workflow-output">
                <span>Output</span>
                <strong id="stage-output">${stages[0].output}</strong>
              </div>
              <ul class="rule-list" id="stage-rules">
                ${stages[0].rules.map((rule) => `<li>${rule}</li>`).join('')}
              </ul>
            </article>

            <article class="workflow-chat panel-static">
              <div class="panel-kicker">Live automation transcript</div>
              <div class="message-stack" id="stage-messages">
                ${stages[0].messages
                  .map((message) => `<div class="message message-${message.role}"><span>${message.speaker}</span><p>${message.text}</p></div>`)
                  .join('')}
              </div>
            </article>

            <article class="workflow-metrics panel-static">
              <div class="panel-kicker">Current stage metrics</div>
              <div class="metrics-grid" id="stage-metrics">
                ${stages[0].metrics
                  .map(
                    (metric) => `
                      <div class="metric-box">
                        <span>${metric.label}</span>
                        <strong>${metric.value}</strong>
                      </div>
                    `,
                  )
                  .join('')}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="workspace-section" id="workspace">
        <div class="section-head" data-reveal>
          <p class="eyebrow">Operator workspace</p>
          <h2>A daily operating surface for teams who are tired of stitching receivables workflows together by hand.</h2>
        </div>

        <div class="ops-shell panel-static" data-reveal>
          <aside class="ops-queue">
            <div class="ops-section-head">
              <p class="eyebrow">Live queue</p>
              <span>3 active cases</span>
            </div>
            <div class="queue-list">
              ${workspaceCases
                .map(
                  (item, index) => `
                    <button class="queue-item${index === 0 ? ' is-active' : ''}" type="button" data-case="${index}">
                      <span>${item.id}</span>
                      <strong>${item.borrower}</strong>
                      <small>${item.amount} · ${item.source}</small>
                    </button>
                  `,
                )
                .join('')}
            </div>
          </aside>

          <div class="ops-main">
            <div class="ops-dossier">
              <div class="simulator-head">
                <div>
                  <p class="eyebrow">Receivable dossier</p>
                  <h3 id="workspace-name">${workspaceCases[0].borrower}</h3>
                </div>
                <span class="lane-badge lane-safe" id="workspace-lane">Auto-finance</span>
              </div>

              <p class="ops-summary" id="workspace-summary">${workspaceCases[0].summary}</p>

              <div class="ops-metrics" id="workspace-fields">
                <div class="metric-box">
                  <span>Amount</span>
                  <strong>${workspaceCases[0].amount}</strong>
                </div>
                <div class="metric-box">
                  <span>Source</span>
                  <strong>${workspaceCases[0].source}</strong>
                </div>
                <div class="metric-box">
                  <span>Due</span>
                  <strong>${workspaceCases[0].due}</strong>
                </div>
                <div class="metric-box">
                  <span>Payout</span>
                  <strong>${workspaceCases[0].payout}</strong>
                </div>
              </div>
            </div>

            <div class="ops-checklist">
              <div class="ops-section-head">
                <p class="eyebrow">Automation checklist</p>
                <span>Only exceptions wait</span>
              </div>
              <ul class="checklist" id="workspace-checklist">
                ${workspaceCases[0].checklist
                  .map(
                    (item) => `
                      <li>
                        <span>${item.label}</span>
                        <strong class="status-pill status-${item.status}">${item.status}</strong>
                      </li>
                    `,
                  )
                  .join('')}
              </ul>
            </div>
          </div>

          <aside class="ops-rail">
            <div class="rail-card">
              <div class="ops-section-head">
                <p class="eyebrow">Automations fired</p>
                <span>Hands-off work</span>
              </div>
              <ul class="action-list" id="workspace-automations">
                ${workspaceCases[0].automations.map((item) => `<li>${item}</li>`).join('')}
              </ul>
            </div>

            <div class="rail-card">
              <div class="ops-section-head">
                <p class="eyebrow">Connected systems</p>
                <span>Existing workflow fit</span>
              </div>
              <ul class="packet-list" id="workspace-integrations">
                ${workspaceCases[0].integrations.map((item) => `<li>${item}</li>`).join('')}
              </ul>
            </div>

            <div class="rail-card">
              <div class="ops-section-head">
                <p class="eyebrow">Recent timeline</p>
                <span>Latest machine actions</span>
              </div>
              <div class="timeline-list" id="workspace-timeline">
                ${workspaceCases[0].timeline
                  .map(
                    (item) => `
                      <div class="timeline-item">
                        <span>${item.time}</span>
                        <p>${item.text}</p>
                      </div>
                    `,
                  )
                  .join('')}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section class="threshold-section" id="thresholds">
        <div class="section-head" data-reveal>
          <p class="eyebrow">Threshold engine</p>
          <h2>Full automation where risk is obvious. Exception handling only when the rules get fuzzy.</h2>
        </div>

        <div class="threshold-band panel-static" data-reveal>
          <div class="band-track">
            <div class="band band-safe">
              <span>Auto-finance lane</span>
              <strong>Risk below 28</strong>
              <p>Pre-vetted buyer, complete docs, no duplicate hit, high OCR confidence.</p>
            </div>
            <div class="band band-review">
              <span>Review lane</span>
              <strong>Risk 28-45</strong>
              <p>Missing non-critical data, large invoice size, or a new buyer with clean history.</p>
            </div>
            <div class="band band-stop">
              <span>Auto-reject lane</span>
              <strong>Risk above 45</strong>
              <p>Duplicate invoice, sanctions hit, confidence failure, or policy breach.</p>
            </div>
          </div>
          <div class="threshold-copy">
            <p class="eyebrow">The pitch to judges</p>
            <p>
              We are not promising "AI decides everything." We are promising that low-risk receivables should not wait for humans to
              manually replay the same checklist all day.
            </p>
          </div>
        </div>
      </section>

      <section class="integration-section" id="integrations">
        <div class="section-head" data-reveal>
          <p class="eyebrow">Fits the stack you already have</p>
          <h2>TradePilot plugs into current trade operations instead of forcing teams to rip them out.</h2>
        </div>

        <div class="integration-layout" data-reveal>
          <div class="integration-story panel-static">
            <p class="eyebrow">Existing workflow fit</p>
            <h3>Keep the channels. Replace the manual stitching.</h3>
            <p>
              The point is not to make operators learn a new operating system. The point is to let OpenClaw sit across existing channels,
              absorb the repetitive work, and hand back structured outputs only where teams already make decisions.
            </p>
          </div>
          <div class="integration-list">
            ${integrationMarkup}
          </div>
        </div>
      </section>

      <section class="openclaw-section" id="openclaw">
        <div class="section-head" data-reveal>
          <p class="eyebrow">Real OpenClaw integration</p>
          <h2>The product now ships with real workspace skills, hooks, and browser config patterns instead of a fake AI label.</h2>
        </div>

        <div class="proof-grid" data-reveal>
          <article class="proof-card panel-static">
            <p class="eyebrow">Workspace skill</p>
            <h3>TradePilot Autopilot</h3>
            <p>
              A real workspace skill that tells OpenClaw when to collect trade docs, run threshold scoring, and prepare issuance
              payloads.
            </p>
            <pre class="code-block"><code>${skillPreview}</code></pre>
          </article>

          <article class="proof-card panel-static">
            <p class="eyebrow">Workspace hook</p>
            <h3>Receivable intake queue</h3>
            <p>
              A real <code>message:preprocessed</code> hook captures likely invoice packets from existing channels and appends them into
              a local runtime queue for automation.
            </p>
            <pre class="code-block"><code>${hookPreview}</code></pre>
          </article>

          <article class="proof-card panel-static">
            <p class="eyebrow">Managed browser profile</p>
            <h3>Portal and ERP automation</h3>
            <p>
              TradePilot is designed to use the OpenClaw-managed browser profile for supplier portals, ERP dashboards, and
              reconciliation surfaces when documents do not arrive cleanly.
            </p>
            <pre class="code-block"><code>${browserPreview}</code></pre>
          </article>
        </div>
      </section>

      <section class="architecture-section" id="architecture">
        <div class="section-head" data-reveal>
          <p class="eyebrow">Architecture</p>
          <h2>One agent layer connecting chat ops, risk policy, and BNB Chain issuance.</h2>
        </div>

        <div class="architecture-grid panel-static" data-reveal>
          <div class="arch-node">
            <span>Inputs</span>
            <strong>WhatsApp, Telegram, Email, ERP</strong>
          </div>
          <div class="arch-node arch-core">
            <span>OpenClaw automation layer</span>
            <strong>Extraction, rules, reminders, reconciliation</strong>
          </div>
          <div class="arch-node">
            <span>Decision logic</span>
            <strong>Threshold engine + risk policies</strong>
          </div>
          <div class="arch-node">
            <span>BNB Chain</span>
            <strong>Receivable pool issuance + settlement rails</strong>
          </div>
          <div class="arch-node">
            <span>Outputs</span>
            <strong>Investor updates, treasury, accounting, collections</strong>
          </div>
        </div>
      </section>

      <section class="final-section" data-reveal>
        <p class="eyebrow">Submission story</p>
        <h2>TradePilot automates the middle office of RWAs, not just the tokenization surface.</h2>
        <p>
          That is why it deserves to exist. The market already has tokenization narratives. The missing layer is operational autonomy.
        </p>
      </section>
    </main>
  </div>
`

const eyebrow = document.querySelector<HTMLElement>('#stage-eyebrow')
const headline = document.querySelector<HTMLElement>('#stage-headline')
const summary = document.querySelector<HTMLElement>('#stage-summary')
const output = document.querySelector<HTMLElement>('#stage-output')
const rules = document.querySelector<HTMLElement>('#stage-rules')
const metrics = document.querySelector<HTMLElement>('#stage-metrics')
const messages = document.querySelector<HTMLElement>('#stage-messages')
const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.stage-tab'))
const scenarioName = document.querySelector<HTMLElement>('#scenario-name')
const scenarioBrief = document.querySelector<HTMLElement>('#scenario-brief')
const scenarioLane = document.querySelector<HTMLElement>('#scenario-lane')
const scenarioPacket = document.querySelector<HTMLElement>('#scenario-packet')
const scenarioThresholds = document.querySelector<HTMLElement>('#scenario-thresholds')
const scenarioActions = document.querySelector<HTMLElement>('#scenario-actions')
const scenarioSavings = document.querySelector<HTMLElement>('#scenario-savings')
const scenarioTabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.scenario-tab'))
const workspaceName = document.querySelector<HTMLElement>('#workspace-name')
const workspaceSummary = document.querySelector<HTMLElement>('#workspace-summary')
const workspaceLane = document.querySelector<HTMLElement>('#workspace-lane')
const workspaceFields = document.querySelector<HTMLElement>('#workspace-fields')
const workspaceChecklist = document.querySelector<HTMLElement>('#workspace-checklist')
const workspaceAutomations = document.querySelector<HTMLElement>('#workspace-automations')
const workspaceIntegrations = document.querySelector<HTMLElement>('#workspace-integrations')
const workspaceTimeline = document.querySelector<HTMLElement>('#workspace-timeline')
const queueItems = Array.from(document.querySelectorAll<HTMLButtonElement>('.queue-item'))

let activeStage = 0
let activeScenario = 0

const renderStage = (index: number) => {
  const stage = stages[index]
  activeStage = index

  eyebrow!.textContent = stage.eyebrow
  headline!.textContent = stage.headline
  summary!.textContent = stage.summary
  output!.textContent = stage.output
  rules!.innerHTML = stage.rules.map((rule) => `<li>${rule}</li>`).join('')
  metrics!.innerHTML = stage.metrics
    .map(
      (metric) => `
        <div class="metric-box">
          <span>${metric.label}</span>
          <strong>${metric.value}</strong>
        </div>
      `,
    )
    .join('')
  messages!.innerHTML = stage.messages
    .map(
      (message) => `
        <div class="message message-${message.role}">
          <span>${message.speaker}</span>
          <p>${message.text}</p>
        </div>
      `,
    )
    .join('')

  tabs.forEach((tab, tabIndex) => {
    tab.classList.toggle('is-active', tabIndex === index)
  })
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const next = Number(tab.dataset.stage)
    renderStage(next)
  })
})

const laneLabels: Record<Scenario['lane'], string> = {
  safe: 'Auto-finance',
  review: 'Review lane',
  stop: 'Auto-reject',
}

const renderWorkspace = (index: number) => {
  const item = workspaceCases[index]

  workspaceName!.textContent = item.borrower
  workspaceSummary!.textContent = item.summary
  workspaceLane!.textContent = laneLabels[item.lane]
  workspaceLane!.className = `lane-badge lane-${item.lane}`
  workspaceFields!.innerHTML = `
    <div class="metric-box">
      <span>Amount</span>
      <strong>${item.amount}</strong>
    </div>
    <div class="metric-box">
      <span>Source</span>
      <strong>${item.source}</strong>
    </div>
    <div class="metric-box">
      <span>Due</span>
      <strong>${item.due}</strong>
    </div>
    <div class="metric-box">
      <span>Payout</span>
      <strong>${item.payout}</strong>
    </div>
  `
  workspaceChecklist!.innerHTML = item.checklist
    .map(
      (check) => `
        <li>
          <span>${check.label}</span>
          <strong class="status-pill status-${check.status}">${check.status}</strong>
        </li>
      `,
    )
    .join('')
  workspaceAutomations!.innerHTML = item.automations.map((automation) => `<li>${automation}</li>`).join('')
  workspaceIntegrations!.innerHTML = item.integrations.map((integration) => `<li>${integration}</li>`).join('')
  workspaceTimeline!.innerHTML = item.timeline
    .map(
      (entry) => `
        <div class="timeline-item">
          <span>${entry.time}</span>
          <p>${entry.text}</p>
        </div>
      `,
    )
    .join('')

  queueItems.forEach((button, buttonIndex) => {
    button.classList.toggle('is-active', buttonIndex === index)
  })
}

const renderScenario = (index: number) => {
  const scenario = scenarios[index]
  activeScenario = index

  scenarioName!.textContent = scenario.name
  scenarioBrief!.textContent = scenario.brief
  scenarioPacket!.innerHTML = scenario.packet.map((item) => `<li>${item}</li>`).join('')
  scenarioThresholds!.innerHTML = scenario.thresholds
    .map(
      (item) => `
        <div class="metric-box">
          <span>${item.label}</span>
          <strong>${item.value}</strong>
        </div>
      `,
    )
    .join('')
  scenarioActions!.innerHTML = scenario.actions.map((action) => `<li>${action}</li>`).join('')
  scenarioSavings!.textContent = scenario.savings
  scenarioLane!.textContent = laneLabels[scenario.lane]
  scenarioLane!.className = `lane-badge lane-${scenario.lane}`

  scenarioTabs.forEach((tab, tabIndex) => {
    tab.classList.toggle('is-active', tabIndex === index)
  })

  renderWorkspace(index)
}

scenarioTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const next = Number(tab.dataset.scenario)
    renderScenario(next)
  })
})

queueItems.forEach((button) => {
  button.addEventListener('click', () => {
    const next = Number(button.dataset.case)
    renderScenario(next)
  })
})

setInterval(() => {
  renderStage((activeStage + 1) % stages.length)
}, 5200)

setInterval(() => {
  renderScenario((activeScenario + 1) % scenarios.length)
}, 6100)

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
      }
    })
  },
  { threshold: 0.18 },
)

document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((node) => observer.observe(node))
