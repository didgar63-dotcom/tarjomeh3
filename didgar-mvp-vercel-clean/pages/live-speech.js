import { useEffect, useState } from 'react'

export default function LiveSpeech() {
  const [listening, setListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [translated, setTranslated] = useState('')
  const [target, setTarget] = useState('en')
  const [status, setStatus] = useState('')

  function startRecognition() {
    const SpeechRecognition = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null
    if (!SpeechRecognition) {
      alert('مرورگر شما از Web Speech API پشتیبانی نمی‌کند. از Chrome یا Edge استفاده کنید.')
      return
    }
    const rec = new SpeechRecognition()
    rec.lang = 'fa-IR'
    rec.interimResults = true
    rec.continuous = true
    rec.onresult = (e) => {
      let text = ''
      for (let i=0;i<e.results.length;i++){
        text += e.results[i][0].transcript
      }
      setTranscript(text)
    }
    rec.onerror = (ev) => {
      console.error(ev)
      setStatus('خطا: ' + ev.error)
    }
    rec.onend = () => {
      setListening(false)
      setStatus('تشخیص صدا متوقف شد.')
    }
    rec.start()
    window._didgar_rec = rec
    setListening(true)
    setStatus('در حال گوش دادن...')
  }

  function stopRecognition() {
    if (typeof window !== 'undefined' && window._didgar_rec) {
      window._didgar_rec.stop()
      setListening(false)
    }
  }

  async function translateNow() {
    if (!transcript) return
    setStatus('در حال ارسال برای ترجمه...')
    try {
      const res = await fetch('/api/translate-text', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({text: transcript, target})
      })
      const data = await res.json()
      setTranslated(data.translated || transcript)
      setStatus('ترجمه آماده.')
    } catch (err) {
      console.error(err)
      setStatus('خطا: ' + err.message)
    }
  }

  function speakTranslated() {
    if (!translated) return
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const ut = new SpeechSynthesisUtterance(translated)
      ut.lang = target === 'fa' ? 'fa-IR' : (target === 'ar' ? 'ar-SA' : 'en-US')
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(ut)
    } else {
      alert('مرروگر شما از Speech Synthesis پشتیبانی نمی‌کند.')
    }
  }

  return (
    <main>
      <h1>گفتار زنده — Demo (Client-side)</h1>
      <p>برای رونویسی از Web Speech API استفاده می‌شود (فقط در مرورگر).</p>

      <div style={{display:'flex',gap:20}}>
        <div style={{flex:1}}>
          <div><strong>Transcript:</strong></div>
          <textarea value={transcript} readOnly style={{width:'100%',height:200}} />
          <div style={{marginTop:8}}>
            {!listening ? <button onClick={startRecognition}>Start</button> : <button onClick={stopRecognition}>Stop</button>}
            <button onClick={translateNow} style={{marginLeft:8}}>Translate</button>
            <button onClick={speakTranslated} style={{marginLeft:8}}>Play TTS</button>
          </div>
        </div>
        <div style={{width:320}}>
          <div><label>Target language:</label></div>
          <select value={target} onChange={e=>setTarget(e.target.value)}>
            <option value="en">English</option>
            <option value="fa">Persian</option>
            <option value="ar">Arabic</option>
          </select>
          <div style={{marginTop:12}}>
            <div><strong>Translated:</strong></div>
            <textarea value={translated} readOnly style={{width:'100%',height:200}} />
          </div>
        </div>
      </div>

      <p style={{color:'#666'}}>{status}</p>
    </main>
  )
}
