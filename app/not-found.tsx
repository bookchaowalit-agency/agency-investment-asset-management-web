import Link from 'next/link';
import { site } from '@/lib/site';

export default function NotFound() {
  return <div className={`site-shell ledger-shell archetype-${site.design.archetype}`}><main id="main-content" className="site-main"><section className="story-section"><h1>ไม่พบหน้านี้</h1><div><p>ลิงก์อาจพิมพ์ผิด หรือหน้านี้ไม่มีแล้ว</p><Link className="primary-link" href="/">กลับหน้าแรก</Link></div></section></main></div>;
}
