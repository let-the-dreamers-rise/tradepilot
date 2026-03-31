import { appendFile, mkdir } from 'node:fs/promises'
import path from 'node:path'

const receivableTerms = [
  'invoice',
  'purchase order',
  'bill of lading',
  'proof of delivery',
  'po ',
  'receivable',
  'shipment',
]

const isReceivableCandidate = (body: string) =>
  receivableTerms.some((term) => body.toLowerCase().includes(term))

const handler = async (event: any) => {
  if (event.type !== 'message' || event.action !== 'preprocessed') {
    return
  }

  const content =
    event.context?.bodyForAgent ??
    event.context?.content ??
    event.context?.body ??
    ''

  const hasMedia = Boolean(event.context?.mediaPath)

  if (!content && !hasMedia) {
    return
  }

  if (!isReceivableCandidate(content) && !hasMedia) {
    return
  }

  const workspaceDir = event.context?.workspaceDir || process.cwd()
  const queueDir = path.join(workspaceDir, 'runtime', 'receivable-intake')
  const queueFile = path.join(queueDir, 'events.jsonl')

  await mkdir(queueDir, { recursive: true })

  const record = {
    capturedAt: new Date().toISOString(),
    sessionKey: event.sessionKey,
    channelId: event.context?.channelId ?? 'unknown',
    from: event.context?.from ?? null,
    conversationId: event.context?.conversationId ?? null,
    messageId: event.context?.messageId ?? null,
    content,
    mediaPath: event.context?.mediaPath ?? null,
    matchedTerms: receivableTerms.filter((term) =>
      content.toLowerCase().includes(term),
    ),
  }

  await appendFile(queueFile, `${JSON.stringify(record)}\n`, 'utf8')

  event.messages.push(
    'TradePilot captured a receivable intake candidate and queued it for threshold scoring.',
  )
}

export default handler
