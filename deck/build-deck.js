const fs = require('node:fs')
const path = require('node:path')
const PptxGenJS = require('pptxgenjs')
const {
  warnIfSlideHasOverlaps,
  warnIfSlideElementsOutOfBounds,
} = require('./pptxgenjs_helpers/layout')

const WIDTH = 13.333
const HEIGHT = 7.5

const colors = {
  bg: '071018',
  panel: '0C1824',
  panelSoft: '10202E',
  ink: 'EEDBBC',
  muted: 'A8B4C1',
  line: '33414E',
  accent: 'DBA85B',
  success: '73D1B0',
  review: 'D8A15A',
  danger: 'FF8C78',
}

const pptx = new PptxGenJS()
pptx.layout = 'LAYOUT_WIDE'
pptx.author = 'OpenAI Codex'
pptx.company = 'TradePilot'
pptx.subject = 'RWA Demo Day 2026 submission'
pptx.title = 'TradePilot'
pptx.lang = 'en-US'
pptx.theme = {
  headFontFace: 'Aptos Display',
  bodyFontFace: 'Aptos',
  lang: 'en-US',
}

const addBackground = (slide) => {
  slide.background = { color: colors.bg }
}

const addHeader = (slide, kicker, title, subtitle) => {
  slide.addText(kicker, {
    x: 0.82,
    y: 0.68,
    w: 4.8,
    h: 0.28,
    color: colors.muted,
    fontFace: 'Aptos',
    fontSize: 10,
    bold: false,
    charSpace: 2.2,
    margin: 0,
  })
  slide.addText(title, {
    x: 0.82,
    y: 1.02,
    w: 8.8,
    h: 0.78,
    color: colors.ink,
    fontFace: 'Aptos Display',
    fontSize: 28,
    bold: false,
    margin: 0,
  })
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.82,
      y: 1.94,
      w: 8.5,
      h: 0.54,
      color: colors.muted,
      fontFace: 'Aptos',
      fontSize: 11,
      margin: 0,
    })
  }
}

const addPanel = (slide, x, y, w, h, title, body, fill = colors.panel) => {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    line: { color: colors.line, transparency: 25, pt: 1 },
    fill: { color: fill },
  })
  slide.addText(title, {
    x: x + 0.18,
    y: y + 0.18,
    w: w - 0.36,
    h: 0.22,
    color: colors.muted,
    fontFace: 'Aptos',
    fontSize: 9,
    charSpace: 1.5,
    margin: 0,
  })
  slide.addText(body, {
    x: x + 0.18,
    y: y + 0.46,
    w: w - 0.36,
    h: h - 0.62,
    color: colors.ink,
    fontFace: 'Aptos',
    fontSize: 12,
    margin: 0,
    valign: 'top',
  })
}

const addBullets = (slide, items, x, y, w, lineHeight = 0.42) => {
  items.forEach((item, index) => {
    const yy = y + index * lineHeight
    slide.addShape(pptx.ShapeType.ellipse, {
      x,
      y: yy + 0.11,
      w: 0.08,
      h: 0.08,
      line: { color: colors.accent, transparency: 100 },
      fill: { color: colors.accent },
    })
    slide.addText(item, {
      x: x + 0.14,
      y: yy,
      w,
      h: 0.24,
      color: colors.ink,
      fontFace: 'Aptos',
      fontSize: 11,
      margin: 0,
    })
  })
}

const addFooter = (slide, label = 'TradePilot | RWA Demo Day 2026') => {
  slide.addText(label, {
    x: 0.82,
    y: 7.02,
    w: 4.8,
    h: 0.18,
    color: colors.muted,
    fontFace: 'Aptos',
    fontSize: 8,
    margin: 0,
  })
}

const finalize = (slide) => {
  warnIfSlideHasOverlaps(slide, pptx)
  warnIfSlideElementsOutOfBounds(slide, pptx)
}

// Slide 1
{
  const slide = pptx.addSlide()
  addBackground(slide)
  slide.addText('RWA Demo Day 2026 Submission', {
    x: 0.82,
    y: 0.76,
    w: 3.8,
    h: 0.2,
    color: colors.muted,
    fontFace: 'Aptos',
    fontSize: 10,
    charSpace: 2.2,
    margin: 0,
  })
  slide.addText('TradePilot', {
    x: 0.82,
    y: 1.2,
    w: 5.2,
    h: 0.76,
    color: colors.ink,
    fontFace: 'Aptos Display',
    fontSize: 30,
    margin: 0,
  })
  slide.addText('Autonomous receivables ops for BNB Chain RWAs', {
    x: 0.82,
    y: 2.1,
    w: 5.4,
    h: 0.34,
    color: colors.muted,
    fontFace: 'Aptos',
    fontSize: 13,
    margin: 0,
  })
  slide.addText(
    'Turns raw trade documents into BNB Chain-ready receivable pools, auto-finances low-risk invoices under configurable thresholds, and runs servicing automatically.',
    {
      x: 0.82,
      y: 2.54,
      w: 5.2,
      h: 0.92,
      color: colors.ink,
      fontFace: 'Aptos',
      fontSize: 15,
      margin: 0,
      valign: 'mid',
    },
  )
  addPanel(slide, 7.1, 1.08, 2.28, 1.52, 'INPUT', 'Invoices, bills of lading, PO docs,\nproof of delivery, chat uploads')
  addPanel(slide, 9.66, 2.3, 2.28, 1.52, 'ENGINE', 'OpenClaw skill + hook + browser\nthreshold scoring + issue prep')
  addPanel(slide, 7.54, 4.14, 3.92, 1.64, 'OUTCOME', 'Less manual ops, faster issuance, cleaner collections,\nand a product judges can see solving a real workflow problem.')
  addFooter(slide)
  finalize(slide)
}

// Slide 2
{
  const slide = pptx.addSlide()
  addBackground(slide)
  addHeader(
    slide,
    'THE PROBLEM',
    'Receivable RWAs are less blocked by tokenization than by repetitive middle-office work.',
    'The ugly workflow still lives in spreadsheets, shared inboxes, ERP exports, and chat threads.',
  )
  addPanel(slide, 0.82, 2.64, 2.36, 1.32, 'DOC INTAKE', 'Teams manually collect invoices, bills of lading, PO docs, and proof of delivery from multiple channels.')
  addPanel(slide, 3.42, 2.64, 2.36, 1.32, 'VALIDATION', 'Ops analysts replay the same extraction and checklist logic for obvious low-risk invoices.')
  addPanel(slide, 6.02, 2.64, 2.36, 1.32, 'ISSUANCE PREP', 'Someone still packages asset metadata, treasury instructions, and investor notices by hand.')
  addPanel(slide, 8.62, 2.64, 2.36, 1.32, 'SERVICING', 'Repayment reminders, delinquency follow-up, and reconciliation become manual work again after issuance.')
  addPanel(slide, 3.24, 4.28, 6.76, 1.48, 'WHY JUDGES SHOULD CARE', 'If a trade ops team repeats the same steps every week, the agent should be doing it instead of another analyst. The pain is operational drag, not lack of token wrappers.')
  addFooter(slide)
  finalize(slide)
}

// Slide 3
{
  const slide = pptx.addSlide()
  addBackground(slide)
  addHeader(
    slide,
    'THE PRODUCT',
    'TradePilot compresses the receivables lifecycle into one autonomous loop.',
    'Built as an OpenClaw-native ops layer for pre-vetted receivables.',
  )
  const steps = [
    ['Collect', 'Pull documents from chat, email, ERP, and portals'],
    ['Score', 'Run threshold policies on completeness, confidence, buyer history, and duplicate risk'],
    ['Issue', 'Prepare BNB Chain pool payloads plus treasury and accounting actions'],
    ['Service', 'Trigger reminders, match settlements, and publish investor updates'],
  ]
  steps.forEach(([title, body], index) => {
    const x = 0.82 + index * 3.08
    slide.addShape(pptx.ShapeType.roundRect, {
      x,
      y: 2.58,
      w: 2.52,
      h: 2.08,
      rectRadius: 0.08,
      line: { color: colors.line, transparency: 25, pt: 1 },
      fill: { color: index % 2 === 0 ? colors.panel : colors.panelSoft },
    })
    slide.addText(`0${index + 1}`, {
      x: x + 0.18,
      y: 2.76,
      w: 0.48,
      h: 0.18,
      color: colors.accent,
      fontFace: 'Aptos',
      fontSize: 9,
      bold: true,
      margin: 0,
    })
    slide.addText(title, {
      x: x + 0.18,
      y: 3.02,
      w: 2.0,
      h: 0.32,
      color: colors.ink,
      fontFace: 'Aptos Display',
      fontSize: 17,
      margin: 0,
    })
    slide.addText(body, {
      x: x + 0.18,
      y: 3.42,
      w: 2.06,
      h: 0.72,
      color: colors.muted,
      fontFace: 'Aptos',
      fontSize: 11,
      margin: 0,
    })
  })
  addFooter(slide)
  finalize(slide)
}

// Slide 4
{
  const slide = pptx.addSlide()
  addBackground(slide)
  addHeader(
    slide,
    'THRESHOLD ENGINE',
    'Automation should handle the obvious cases and escalate only the exceptions.',
    'This is how TradePilot feels autonomous without sounding reckless.',
  )
  addPanel(slide, 0.82, 2.5, 3.74, 2.2, 'AUTO-FINANCE LANE', 'Risk below threshold\nOCR confidence above policy minimum\nApproved buyer\nNo duplicate financing hit', '11241C')
  addPanel(slide, 4.8, 2.5, 3.74, 2.2, 'REVIEW LANE', 'Borderline invoices still get normalized automatically,\nbut only the exception packet is routed to ops.', '1B1610')
  addPanel(slide, 8.78, 2.5, 3.74, 2.2, 'AUTO-REJECT LANE', 'Duplicate, sanctions issue, policy breach,\nor failed document confidence stops the flow early.', '1C1312')
  slide.addShape(pptx.ShapeType.rect, { x: 1.08, y: 5.18, w: 3.2, h: 0.18, line: { color: colors.success, transparency: 100 }, fill: { color: colors.success } })
  slide.addShape(pptx.ShapeType.rect, { x: 5.06, y: 5.18, w: 3.2, h: 0.18, line: { color: colors.review, transparency: 100 }, fill: { color: colors.review } })
  slide.addShape(pptx.ShapeType.rect, { x: 9.04, y: 5.18, w: 3.2, h: 0.18, line: { color: colors.danger, transparency: 100 }, fill: { color: colors.danger } })
  addFooter(slide)
  finalize(slide)
}

// Slide 5
{
  const slide = pptx.addSlide()
  addBackground(slide)
  addHeader(
    slide,
    'WORKFLOW FIT',
    'TradePilot does not ask teams to replace their existing stack.',
    'It removes the manual stitching work between the tools they already use.',
  )
  addBullets(slide, [
    'Inbound: WhatsApp, Telegram, email inboxes, ERP attachment exports',
    'Verification: OCR, KYB, sanctions, duplicate financing checks, buyer history',
    'Finance: BNB Chain pool issuance, stablecoin treasury actions, accounting exports',
    'Post-close: reminders, reconciliation, investor updates, exception routing',
  ], 1.08, 2.52, 5.6)
  addPanel(slide, 7.06, 2.72, 5.32, 3.0, 'OPERATOR EXPERIENCE', 'Keep the channels.\nReplace the repetitive work.\n\nTradePilot should feel like a force multiplier for the existing team, not another system that forces them to migrate before it creates value.')
  addFooter(slide)
  finalize(slide)
}

// Slide 6
{
  const slide = pptx.addSlide()
  addBackground(slide)
  addHeader(
    slide,
    'REAL OPENCLAW INTEGRATION',
    'The repo includes actual workspace-native OpenClaw pieces, not just a conceptual mention.',
    'Skill + hook + browser profile make the automation story credible.',
  )
  addPanel(slide, 0.82, 2.68, 3.88, 2.34, 'WORKSPACE SKILL', 'skills/tradepilot_autopilot/SKILL.md\n\nDefines the receivables workflow:\ncollect docs -> score -> prepare BNB payload -> service.')
  addPanel(slide, 4.96, 2.68, 3.88, 2.34, 'WORKSPACE HOOK', 'hooks/tradepilot_receivable_intake\n\nListens on message:preprocessed and appends invoice candidates into a local intake queue.')
  addPanel(slide, 9.1, 2.68, 3.4, 2.34, 'BROWSER SURFACE', 'config/openclaw.example.json\n\nUses the OpenClaw-managed browser profile for supplier portals, ERP dashboards, and reconciliation work.')
  addFooter(slide)
  finalize(slide)
}

// Slide 7
{
  const slide = pptx.addSlide()
  addBackground(slide)
  addHeader(
    slide,
    'ARCHITECTURE',
    'One agent layer connects existing channels, decision logic, and BNB Chain issuance.',
    '',
  )
  const nodes = [
    ['Inputs', 'WhatsApp\nTelegram\nEmail\nERP'],
    ['OpenClaw', 'Skill + hook\nbrowser automation\nruntime queue'],
    ['Policies', 'Threshold scoring\nbuyer rules\nduplicate checks'],
    ['BNB Chain', 'Receivable pool\nstablecoin rail\naudit trail'],
    ['Outputs', 'Treasury\ninvestor updates\ncollections'],
  ]
  nodes.forEach(([title, body], index) => {
    const x = 0.82 + index * 2.45
    slide.addShape(pptx.ShapeType.roundRect, {
      x,
      y: 2.68,
      w: 2.0,
      h: 2.32,
      rectRadius: 0.08,
      line: { color: colors.line, transparency: 25, pt: 1 },
      fill: { color: index === 1 ? '152534' : colors.panel },
    })
    slide.addText(title, {
      x: x + 0.14,
      y: 2.9,
      w: 1.7,
      h: 0.24,
      color: colors.accent,
      fontFace: 'Aptos',
      fontSize: 10,
      margin: 0,
    })
    slide.addText(body, {
      x: x + 0.14,
      y: 3.24,
      w: 1.68,
      h: 1.3,
      color: colors.ink,
      fontFace: 'Aptos',
      fontSize: 13,
      margin: 0,
      valign: 'mid',
      align: 'center',
    })
  })
  addFooter(slide)
  finalize(slide)
}

// Slide 8
{
  const slide = pptx.addSlide()
  addBackground(slide)
  addHeader(
    slide,
    'TOKEN / REVENUE DESIGN',
    'Keep the token model conservative: asset-backed pools first, speculation later.',
    'Prize condition also aligns with deployment on BNB Chain.',
  )
  addPanel(slide, 0.82, 2.72, 4.5, 2.34, 'NO GOVERNANCE TOKEN AT LAUNCH', 'TradePilot starts with receivable pool issuance and stablecoin funding rails.\n\nValue comes from real cash-flow automation, not token theatre.')
  addPanel(slide, 5.6, 2.72, 3.0, 2.34, 'POOL ECONOMICS', 'Investor capital -> approved receivable\nAdvance rate -> borrower payout\nServicing + spread -> protocol revenue')
  addPanel(slide, 8.88, 2.72, 3.64, 2.34, 'REVENUE MODEL', 'Origination fee\nServicing fee\nException handling premium\nWorkflow automation software fee for enterprise lanes')
  addFooter(slide)
  finalize(slide)
}

// Slide 9
{
  const slide = pptx.addSlide()
  addBackground(slide)
  addHeader(
    slide,
    'ROADMAP',
    'Win the wedge first: low-risk receivables for pre-vetted counterparties.',
    '',
  )
  const roadmap = [
    ['Q2 2026', 'Frontend demo + OpenClaw workspace integration + BNB payload generation'],
    ['Q3 2026', 'Pilot with one receivable lane: export / freight invoices under threshold rules'],
    ['Q4 2026', 'Add treasury actions, reconciliation, and investor update automation'],
    ['Q1 2027', 'Expand to exception intelligence, portfolio analytics, and more enterprise integrations'],
  ]
  roadmap.forEach(([when, what], index) => {
    const y = 2.38 + index * 1.02
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 1.08,
      y,
      w: 2.0,
      h: 0.72,
      rectRadius: 0.06,
      line: { color: colors.line, transparency: 35, pt: 1 },
      fill: { color: colors.panelSoft },
    })
    slide.addText(when, {
      x: 1.24,
      y: y + 0.21,
      w: 1.68,
      h: 0.2,
      color: colors.accent,
      fontFace: 'Aptos Display',
      fontSize: 15,
      margin: 0,
      align: 'center',
    })
    slide.addText(what, {
      x: 3.42,
      y: y + 0.1,
      w: 8.36,
      h: 0.54,
      color: colors.ink,
      fontFace: 'Aptos',
      fontSize: 13,
      margin: 0,
      valign: 'mid',
    })
  })
  addFooter(slide)
  finalize(slide)
}

// Slide 10
{
  const slide = pptx.addSlide()
  addBackground(slide)
  addHeader(
    slide,
    'TEAM + ASK',
    'Founder-led build with a clear ask: help turn receivables automation into a real BNB Chain RWA lane.',
    '',
  )
  addPanel(slide, 0.82, 2.42, 3.84, 2.42, 'CURRENT TEAM', 'Ashwin Goyal\nFounder / Product / AI systems\n\nBuilt the prototype, workflow, and OpenClaw integration layer.')
  addPanel(slide, 4.94, 2.42, 3.62, 2.42, 'ASK', 'Pilot design partner\nBNB Chain RWA deployment support\nCompliance / trade-finance advisor\nEarly investor and operator feedback')
  addPanel(slide, 8.84, 2.42, 3.68, 2.42, 'WHY THIS CAN WIN', 'Clear manual pain\nStrong automation wedge\nReal OpenClaw integration\nBNB-native deployment narrative\nSimple RWA asset story')
  addFooter(slide, 'TradePilot | Founder-led submission for RWA Demo Day 2026')
  finalize(slide)
}

const outDir = path.join(__dirname, '..', 'deliverables')
fs.mkdirSync(outDir, { recursive: true })

const outPath = path.join(outDir, 'TradePilot_RWA_Demo_Day_2026.pptx')

async function main() {
  await pptx.writeFile({ fileName: outPath })
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
