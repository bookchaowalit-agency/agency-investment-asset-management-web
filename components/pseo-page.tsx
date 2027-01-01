import Link from 'next/link';
import { KeepWords } from '@/components/keep-words';
import SiteLinks from '@/components/site-links';
import { site } from '@/lib/site';
import { pseoService, type PseoService } from '@/lib/pseo';
import { readinessCopy } from '@/lib/readiness';
import { canonicalUrl } from '@/lib/site-config';

function structuredData(service: PseoService) {
  const canonical = canonicalUrl('/services/' + service.slug);
  const servicesUrl = canonicalUrl('/services');
  return JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.context,
      serviceType: service.name,
      inLanguage: 'th',
      ...(canonical ? { url: canonical } : {}),
      provider: { '@type': 'Organization', name: 'Solo Empire Group' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'บริการ', ...(servicesUrl ? { item: servicesUrl } : {}) },
        { '@type': 'ListItem', position: 2, name: service.title, ...(canonical ? { item: canonical } : {}) },
      ],
    },
  ]).replace(/</g, '\\u003c');
}

export function PseoHeader() {
  return <header className="pseo-header"><Link className="pseo-brand" href="/"><span className="pseo-brand-mark" aria-hidden="true">{String(site.number).padStart(2, '0')}</span><span><strong>{site.name}</strong><small>{site.thaiName}</small></span></Link><nav className="pseo-nav" aria-label="เมนูบริการ"><Link href="/">หน้าแรก</Link><Link href={`/services/${pseoService.slug}`}>บริการ</Link></nav></header>;
}

export function PseoLandingPage({ service = pseoService }: { service?: PseoService }) {
  const readiness = readinessCopy(service.agencyStatus);
  const structuredDataJson = structuredData(service);
  return <div className="pseo-shell"><PseoHeader /><main id="main-content" className="pseo-main">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredDataJson }} />
    <div className="pseo-breadcrumb"><Link href="/services">บริการ</Link><span>/</span><strong>{service.name}</strong></div>
    <section className="pseo-hero" aria-labelledby="pseo-title"><div><h1 id="pseo-title"><KeepWords text={service.title} /></h1><p className="pseo-lede">{service.context}</p><div className="pseo-actions"><Link className="pseo-button" href="/">กลับหน้าแรก</Link><Link className="pseo-text-link" href="#readiness">จะเปิดรับงานเมื่อไร ↓</Link></div></div><aside className="pseo-aside"><p className="pseo-eyebrow">เหมาะเมื่อคุณ</p><strong>{service.intent}</strong><dl><div><dt>เหมาะกับใคร</dt><dd>{service.buyer}</dd></div><div><dt>สถานะ</dt><dd>{readiness.label}</dd></div></dl></aside></section>
    <section className="pseo-section" aria-labelledby="workflow-title"><div className="pseo-section-heading"><div><h2 id="workflow-title">เริ่มอย่างไร</h2></div><p>แผนคือเริ่มจากงานเล็กเรื่องเดียวที่ตรวจรับได้ แล้วค่อยตัดสินใจว่าจะทำต่อไหม</p></div><ol className="pseo-steps">{service.workflow.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><p>{step}</p></li>)}</ol></section>
    <section className="pseo-section pseo-grid" aria-label="สิ่งที่จะได้และสิ่งที่เรายังไม่อ้าง"><article className="pseo-card pseo-card-dark"><h2>สิ่งที่จะได้</h2><ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></article><article className="pseo-card"><h2>สิ่งที่เรายังไม่อ้าง</h2><ul>{service.evidence.map((item) => <li key={item}>{item}</li>)}</ul></article></section>
    <section id="readiness" className="pseo-section pseo-readiness" aria-labelledby="readiness-title"><div><h2 id="readiness-title">ก่อนเปิดรับงาน</h2></div><p>{service.readiness}</p></section>
    <footer className="pseo-footer"><span>{site.name}</span><span>{readiness.label} · ยังไม่รับงานและไม่เก็บข้อมูลผ่านเว็บนี้</span><SiteLinks /></footer>
  </main></div>;
}
