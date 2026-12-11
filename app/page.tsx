import Link from 'next/link';
import { pseoService } from '@/lib/pseo';
import { BrandMark, HeroArt } from '@/components/identity';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { serviceFlow } from '@/lib/service-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';


export default function HomePage() {
  const readiness = readinessCopy(site.status);
  // Widened so the same page compiles for every vertical, whatever its status literal.
  const locked = (site.status as AgencyStatus) === 'locked';
  const servicePath = `/services/${pseoService.slug}`;
  const ref = String(site.number).padStart(2, '0');

  // Capital ledger: the page reads as a statement. A letterhead, then statement lines (label left, value right)
  // between ruled double lines, the scope as line items, the flow as a schedule and readiness as the closing balance.
  return (
    <div className={`site-shell ledger-shell archetype-${site.design.archetype}`} data-site={site.slug}>
      <header className="site-header ledger-letterhead">
        <a className="brand" href="#top">
          <BrandMark />
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <p className="ledger-docref" aria-hidden="true">STATEMENT / {ref}</p>
        <nav aria-label="เมนูหลัก"><a href="#offer">ขอบเขต</a><a href="#readiness">ความพร้อม</a><Link href={servicePath}>บริการ</Link></nav>
      </header>

      <main id="main-content" className="site-main ledger">
        <section id="top" className="hero ledger-account">
          <div className="hero-copy">
            <p className="ledger-kicker" aria-hidden="true">บัญชี / ACCOUNT {ref}</p>
            <h1><LangText text={site.promise} /></h1>
            <p className="hero-thesis"><LangText text={site.design.thesis} /></p>
            <div className="hero-actions">
              <a className="primary-link" href="#offer">{site.cta}<span className="link-mark" aria-hidden="true" /></a>
              {locked ? <span className="status-badge">ยังไม่เปิดรับงาน</span> : null}
            </div>
            {/* No portfolio link here: the readiness note below holds the page's one link to it (pSEO plan). */}
            {locked ? <p className="locked-note">{site.fit}</p> : null}
            <Link className="pseo-home-link" href={servicePath}>ดู service page <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="hero-art ledger-summary">
            <HeroArt />
            <p className="artifact-caption" lang="en">{site.design.artifactCaption}</p>
          </div>
        </section>

        <section className="ledger-block" aria-labelledby="ledger-summary-title">
          <div className="ledger-block-head"><span aria-hidden="true">L-01</span><h2 id="ledger-summary-title">โจทย์ที่ต้องทำให้เห็นชัด</h2></div>
          <dl className="ledger-lines">
            <div><dt>สำหรับใคร</dt><dd>{site.buyer}</dd></div>
            <div><dt>เริ่มจาก</dt><dd><LangText text={site.offer} /></dd></div>
            <div><dt>สถานะ</dt><dd>{readiness.label}</dd></div>
            <div className="ledger-memo ledger-long"><dt>โจทย์</dt><dd>{site.problem}</dd></div>
          </dl>
        </section>

        <section id="offer" className="ledger-block" aria-labelledby="offer-title">
          <div className="ledger-block-head"><span aria-hidden="true">L-02</span><h2 id="offer-title"><LangText text={site.offer} /></h2></div>
          <p className="ledger-narrative">{site.offerDetail}</p>
          <dl className="ledger-lines">
            <div className="ledger-items">
              <dt>ขอบเขตตั้งต้น</dt>
              <dd><ol>{site.scope.map((item, index) => <li key={item}><strong><LangText text={item} /></strong><span aria-hidden="true">2.{index + 1}</span></li>)}</ol></dd>
            </div>
            <div><dt>สิ่งที่ต้อง build</dt><dd><LangText text={site.asset} /></dd></div>
            <div className="ledger-long"><dt>fit ตอนนี้</dt><dd>{site.fit}</dd></div>
          </dl>
        </section>

        <section id="flow" className="ledger-block flow-section" aria-labelledby="flow-title">
          <div className="ledger-block-head"><span aria-hidden="true">SCHEDULE A</span><h2 id="flow-title">ขั้นตอนทำงาน</h2></div>
          <div className="ledger-schedule">
            <FlowDiagram spec={serviceFlow} ariaLabel={`${site.offer}: ${pseoService.workflow.join(' → ')}`} />
          </div>
        </section>

        <section id="readiness" className="ledger-block ledger-closing" aria-labelledby="readiness-title">
          <div className="ledger-block-head"><span aria-hidden="true">CLOSING</span><h2 id="readiness-title">สถานะที่พูดได้ตรง ๆ</h2></div>
          <div className="ledger-closing-body">
            <p>หน้านี้เป็นตัวอย่างแนวคิดบริการ ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า</p>
            <div className="readiness-note"><strong>{readiness.label}</strong><p>{readiness.note}</p>{/* No inquiry call to action until the readiness gate opens intake (AGENTS.md); point to the portfolio instead. */}<a className="readiness-link" href={portfolioHref}>ดูทั้ง 14 กลุ่มงาน <span aria-hidden="true">↗</span></a></div>
          </div>
        </section>

        <footer className="site-footer ledger-footer"><span>SE / {site.name}</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><span className="ledger-end" aria-hidden="true">— END OF STATEMENT —</span><SiteLinks /></footer>
      </main>
    </div>
  );
}
