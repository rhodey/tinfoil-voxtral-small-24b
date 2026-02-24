import fs from 'node:fs'
import { TinfoilAI } from 'tinfoil'

const client = new TinfoilAI({ apiKey: process.env.tinfoil_key })

function onError(err) {
  console.log('error', err)
  process.exit(1)
}

async function main() {
  const two = process.argv.slice(2)[0] == '2'
  const wav = two ? 'audio2.mp3' : 'audio.mp3'
  console.log(wav)
  const base64 = fs.readFileSync(wav).toString('base64')
  const history = [{
    role: 'user',
    content: [
      { type: 'text', text: 'How many words are in this audio?' },
      { type: 'input_audio', input_audio: { data: base64, format: 'mp3' }},
    ]
  }]
  let text = await client.chat.completions.create({
    model: 'voxtral-small-24b',
    messages: history
  })
  text = text.choices[0].message.content
  console.log('reply >>', text)
}

main().catch(onError)
