import fs from 'node:fs'
import { TinfoilAI } from 'tinfoil'

const client = new TinfoilAI({ apiKey: process.env.tinfoil_key })

function onError(err) {
  console.log('error', err)
  process.exit(1)
}

async function main() {
  const mp3 = 'audio3.mp3'
  const model = process.argv.slice(2)[0] ?? 'voxtral-small-24b'
  console.log(mp3, model)
  let text = await client.audio.transcriptions.create({
    model, prompt: 'transcribe the audio',
    file: fs.createReadStream(mp3)
  })
  text = text.text.trim()
  console.log('>>', text)
}

main().catch(onError)
