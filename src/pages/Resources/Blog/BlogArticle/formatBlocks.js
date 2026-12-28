// The article text is stored as plain paragraphs. This turns runs of them into
// numbered lists, checklists, bullet lists and questions so they are easier to read.
// It only changes the layout: no words are added or removed.
const slug = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// A paragraph that starts in lower case is the rest of the one before it.
function joinBroken(blocks) {
  const out = []
  blocks.forEach(b => {
    const last = out[out.length - 1]
    if (b.type === 'p' && last?.type === 'p' && /^[a-z]/.test(b.text) && !/[.!?:]$/.test(last.text)) {
      last.text += ` ${b.text}`
    } else out.push({ ...b })
  })
  return out
}

function numbered(text) {
  const parts = text.split(/\s(?=\d{1,2}\.\s)/)
  const ok = parts.length > 1 && parts.every((part, i) => part.startsWith(`${i + 1}. `))
  return ok ? parts.map(part => part.replace(/^\d+\.\s+/, '')) : null
}

export function formatBlocks(raw) {
  const blocks = joinBroken(raw)
  const out = []
  let faq = false
  let i = 0
  const run = test => {
    const start = i
    while (i < blocks.length && blocks[i].type === 'p' && test(blocks[i].text)) i++
    return blocks.slice(start, i).map(b => b.text)
  }
  while (i < blocks.length) {
    const { type, text } = blocks[i]
    if (type === 'h2') {
      faq = /^(faq|frequently asked)/i.test(text)
      out.push({ type: 'h2', text: faq ? 'Common questions' : text, id: `${slug(text) || 'part'}-${i}` })
      i++
      continue
    }
    if (faq) {
      const match = text.match(/^([^?]{5,160}\?)\s+(\S.*)$/s)
      if (match) { out.push({ type: 'qa', question: match[1], answer: match[2] }); i++; continue }
    }
    if (/^☐/.test(text)) {
      out.push({ type: 'check', items: run(t => /^☐/.test(t)).join(' ').split('☐').map(t => t.trim()).filter(Boolean) })
      continue
    }
    if (/^1\.\s/.test(text)) {
      const start = i
      const items = numbered(run(t => /^\d{1,2}\.\s/.test(t)).join(' '))
      if (items) { out.push({ type: 'ol', items }); continue }
      i = start
    }
    out.push({ type: 'p', text })
    i++
    if (/:$/.test(text)) {
      const start = i
      const items = run(t => t.length <= 140 && !/[.:?]$/.test(t) && !/^(☐|\d{1,2}\.\s)/.test(t))
      if (items.length > 1) out.push({ type: 'ul', items })
      else i = start
    }
  }
  return out
}
