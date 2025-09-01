export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const { text, target } = req.body || {}
  if (!text) return res.status(400).json({ error: 'no text provided' })

  try {
    if (process.env.DEEPL_API_KEY) {
      const params = new URLSearchParams()
      params.append('auth_key', process.env.DEEPL_API_KEY)
      params.append('text', text)
      params.append('target_lang', (target || 'EN').toUpperCase())
      const r = await fetch('https://api-free.deepl.com/v2/translate', {
        method: 'POST',
        body: params
      })
      const j = await r.json()
      const translated = (j.translations && j.translations[0] && j.translations[0].text) || text
      return res.json({ translated })
    } else {
      // No provider configured: echo back
      return res.json({ translated: text })
    }
  } catch (err) {
    console.error('translate-text error', err)
    return res.status(500).json({ error: err.message, translated: text })
  }
}
