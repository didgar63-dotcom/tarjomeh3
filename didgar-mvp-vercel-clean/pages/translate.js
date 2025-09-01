import { useRef, useState } from 'react'

export default function TranslatePage() {
  const fileRef = useRef()
  const imgRef = useRef()
  const [status, setStatus] = useState('')
  const [ocrText, setOcrText] = useState('')
  const [translated, setTranslated] = useState('')
  const [lang, setLang] = useState('en')

  function handleFile(e) {
    const f = e.target.files[0]
    if (!f) return
    const url = URL.createObjectURL(f)
    imgRef.current.src = url
    setStatus('عکس بارگذاری شد — لطفا متن را در کادر زیر وارد یا ویرایش کنید (این نسخهٔ سبک برای اطمینان از دیپلوی است).')
    setOcrText(f.name + ' — لطفا متن را اینجا تایپ کنید.')
  }

  async function translateText() {
    if (!ocrText) return
    setStatus('در حال ترجمه...')
    try {
      const res = await fetch('/api/translate-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: ocrText, target: lang })
      })
      const data = await res.json()
      setTranslated(data.translated || data.result || '')
      setStatus('ترجمه انجام شد.')
    } catch (err) {
      console.error(err)
      setStatus('خطا در ترجمه: ' + err.message)
    }
  }

  return (
    <main>
      <h1>ترجمهٔ تصویری — سبک برای دیپلوی امن</h1>
      <p>عکس آپلود کن، متن را تایپ/ویرایش کن و Translate بزن.</p>

      <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} />
      <div style={{display:'flex', gap:20, marginTop:20}}>
        <div style={{flex:1}}>
          <img ref={imgRef} alt="uploaded" style={{maxWidth:'100%', border:'1px solid #eee'}} />
        </div>
        <div style={{width:360}}>
          <div><strong>OCR Text (edit):</strong></div>
          <textarea value={ocrText} onChange={e=>setOcrText(e.target.value)} style={{width:'100%',height:180}} />
          <div style={{marginTop:8}}>
            <label>Target: </label>
            <select value={lang} onChange={e=>setLang(e.target.value)}>
              <option value="en">English</option>
              <option value="fa">Persian (فارسی)</option>
              <option value="ar">Arabic</option>
            </select>
            <button onClick={translateText} style={{marginLeft:8}}>Translate</button>
          </div>
          <div style={{marginTop:12}}>
            <div><strong>Translated:</strong></div>
            <textarea value={translated} readOnly style={{width:'100%',height:160}} />
          </div>
        </div>
      </div>
      <p style={{color:'#666'}}>{status}</p>
    </main>
  )
}
