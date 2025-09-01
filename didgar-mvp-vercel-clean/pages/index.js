import Link from 'next/link'

export default function Home() {
  return (
    <main style={{fontFamily: 'system-ui, sans-serif', padding: 40}}>
      <h1>دیدگر — Clean MVP</h1>
      <p>نسخهٔ کم‌حجم و پایدار برای دیپلوی سریع روی Vercel.</p>
      <ul>
        <li><Link href="/translate">ترجمهٔ تصویری (Upload + Manual OCR)</Link></li>
        <li><Link href="/live-speech">گفتار زنده (Browser ASR demo)</Link></li>
      </ul>
      <p>برای ترجمهٔ واقعی، در داشبورد Vercel متغیر محیطی <code>DEEPL_API_KEY</code> را اضافه کنید.</p>
    </main>
  )
}
