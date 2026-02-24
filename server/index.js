const path = require('path')
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') })

const express = require('express')
const cors = require('cors')
const OpenAI = require('openai').default

const app = express()
const port = process.env.PORT || 3001

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const SYSTEM_PROMPT = `You suggest a single next todo item based on the user's current list. 
Reply with only that one short todo line: no quotes, no numbering, no bullet. 
Keep it concise and actionable.`

app.post('/api/suggest', async (req, res) => {
  try {
    const { todos } = req.body || {}
    const list = Array.isArray(todos) ? todos.map((t) => (t && t.text) || t).filter(Boolean) : []

    const userMessage = list.length
      ? `Current todos:\n${list.map((t) => `- ${t}`).join('\n')}\n\nSuggest the next logical todo.`
      : "The user has no todos yet. Suggest a helpful first todo to get started."

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userMessage },
      ],
      max_tokens: 100,
    })

    const suggestion = completion.choices[0]?.message?.content?.trim() || ''
    res.json({ suggestion })
  } catch (err) {
    console.error('Suggest error:', err)
    const status = err.status ?? err.statusCode ?? 500
    let message = err.message || 'Failed to get suggestion'
    if (status === 429) {
      message = "You've reached your OpenAI usage limit. Check your plan and billing at platform.openai.com."
    }
    res.status(typeof status === 'number' ? status : 500).json({ error: message })
  }
})

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
})
