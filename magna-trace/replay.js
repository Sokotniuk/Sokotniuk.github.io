// MAGNA TRACE recorded demo. Every /api/v1 response below was captured from a real local run
// (FastAPI backend + synthetic Oracle demo DB + the LLM agent). Nothing is generated in the browser.
(function () {
  const base = document.currentScript.src.replace(/replay\.js.*$/, '')
  const data = fetch(base + 'recording.json').then((r) => r.json())
  const realFetch = window.fetch.bind(window)
  const wait = (ms) => new Promise((r) => setTimeout(r, ms))
  const json = (body, status = 200) => new Response(typeof body === 'string' ? body : JSON.stringify(body),
    { status, headers: { 'Content-Type': 'application/json' } })
  const notRecorded = (msg) => json({ request_id: 'demo', retrieved_at: new Date().toISOString(), status: 'error', case_id: null,
    error: { code: 'NOT_IN_RECORDING', message: msg, scope: 'demo' }, data: null }, 404)

  window.__TRACE_DEMO_QUESTIONS = [
    'Investigate station ST3003. What happened?',
    'Analyze error patterns across all stations',
    'Investigate station ST1003. Show part 1000000004.',
    'Where does the Weld Time deviation come from?',
    'What does fail code 1001 mean?',
    'The weld tips were dressed at the start of the shift. Nothing else changed that I know of.',
    'Give me a handover for the next shift.',
  ]

  window.fetch = async function (input, init = {}) {
    const url = typeof input === 'string' ? input : input.url
    const path = url.replace(location.origin, '')
    if (!path.startsWith('/api/v1')) return realFetch(input, init)
    const method = (init.method || 'GET').toUpperCase()
    const rec = (await data).records
    if (path === '/api/v1/auth/logout') return json({ status: 'ok' })
    if (path === '/api/v1/auth/login') { await wait(300); return json(rec.find((r) => r.url === '/api/v1/auth/me').body) }
    if (method === 'POST' && path === '/api/v1/chat') {
      const message = JSON.parse(init.body || '{}').message
      const hit = rec.find((r) => r.url === path && JSON.parse(r.req).message === message)
      await wait(1400)
      if (!hit) return notRecorded('This demo replays a recorded run, so only the recorded questions have answers. Pick the suggested question.')
      return json(hit.body)
    }
    if (method === 'POST' && path === '/api/v1/cases') {
      const station = JSON.parse(init.body || '{}').station_number
      const hit = rec.find((r) => r.url === path && JSON.parse(r.req).station_number === station)
      await wait(400)
      return hit ? json(hit.body) : notRecorded('This station was not part of the recording.')
    }
    const hit = rec.find((r) => r.method === method && r.url === path)
    await wait(120)
    return hit ? json(hit.body) : notRecorded('This request was not part of the recording.')
  }

  const bar = document.createElement('div')
  bar.setAttribute('role', 'note')
  bar.style.cssText = 'position:sticky;top:0;z-index:1000;background:#111827;color:#f9fafb;font:14px/1.45 system-ui,sans-serif;padding:8px 14px;text-align:center;border-bottom:3px solid #e30613'
  bar.innerHTML = '<b>Recorded demo.</b> Replies were recorded on 20 Dec 2026 from a real run: FastAPI backend, the LLM agent (gpt-oss-120b on Groq) and a synthetic Oracle database with invented data. They are replayed here, not generated live. ' +
    '<a style="color:#fca5a5" href="https://github.com/Sokotniuk/magna-trace" target="_blank" rel="noopener">Source code ↗</a>'
  document.addEventListener('DOMContentLoaded', () => document.body.prepend(bar))
})()
