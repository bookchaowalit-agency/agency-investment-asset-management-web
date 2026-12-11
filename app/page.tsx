import Link from 'next/link';
import { pseoService } from '@/lib/pseo';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { serviceFlow } from '@/lib/service-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';

function Artifact() {
  const labels = site.scope.slice(0, 4);

  switch (site.design.motif as string) {
    case 'editorial':
      return <div className="artifact artifact-editorial" aria-hidden="true"><span>NO. {String(site.number).padStart(2, '0')} / role scorecard</span><strong>Role scorecard</strong><ol className="editorial-rows"><li>ผลลัพธ์ที่ role ต้องส่ง</li><li>หลักฐานที่ใช้ตัดสินแต่ละข้อ</li><li>ผู้ตัดสินใจและจุดส่งต่อ</li></ol><i /><em>fit / proof / handoff</em></div>;
    case 'terminal':
      return <div className="artifact artifact-terminal" aria-hidden="true"><div className="terminal-top">READINESS_CONSOLE</div>{labels.map((label, index) => <div className="terminal-row" key={label}><span>{String(index + 1).padStart(2, '0')}</span><strong>{label}</strong><i /></div>)}<small>status: inspectable</small></div>;
    case 'blueprint':
      return <div className="artifact artifact-blueprint" aria-hidden="true"><span className="blueprint-axis blueprint-axis-x" /><span className="blueprint-axis blueprint-axis-y" /><span className="blueprint-node node-a" /><span className="blueprint-node node-b" /><span className="blueprint-node node-c" /><span className="blueprint-label label-a">ฐานเดิม</span><span className="blueprint-label label-b">ต้นแบบ</span><span className="blueprint-label label-c">ตรวจรับ</span><strong>ONE WORKFLOW</strong><small>baseline → prototype → acceptance</small></div>;
    case 'boardpaper':
      return <div className="artifact artifact-boardpaper" aria-hidden="true"><div className="boardpaper-head"><strong>CONTROL REGISTER</strong><span>REV / 01</span></div>{labels.map((label, index) => <div className="boardpaper-row" key={label}><span>0{index + 1}</span><strong>{label}</strong><i>owner / evidence</i></div>)}</div>;
    case 'dealroom':
      return <div className="artifact artifact-dealroom" aria-hidden="true"><div className="dealroom-ticker"><strong>FACT</strong><span>ASSUMPTION</span><em>GAP</em></div><div className="dealroom-bars"><i><b>ข้อเท็จจริง</b></i><i><b>สมมติฐาน</b></i><i><b>ช่องว่าง</b></i></div><small>DILIGENCE / TRACEABLE</small></div>;
    case 'fieldmanual':
      return <div className="artifact artifact-fieldmanual" aria-hidden="true"><div className="fieldmanual-stamp">FIELD<br />CHECK</div><div className="fieldmanual-route"><i /><i /><i /><i /></div><strong>ASSET / RISK / ACCEPTANCE</strong><small>HANDOFF MAP — REV A</small></div>;
    case 'labnote':
      return <div className="artifact artifact-labnote" aria-hidden="true"><span className="lab-orbit orbit-one" /><span className="lab-orbit orbit-two" /><span className="lab-node lab-node-a" /><span className="lab-node lab-node-b" /><span className="lab-node lab-node-c" /><strong>TECH → IP → MARKET</strong><small>unknowns remain visible</small></div>;
    case 'chambers':
      return <div className="artifact artifact-chambers" aria-hidden="true"><div className="chambers-seal">ก</div><div className="chambers-rule" /><strong>สิทธิ / หน้าที่ / ผู้รับผิดชอบ</strong><em>RIGHT / DUTY / OWNER</em><small>CAPABILITY FOLIO / FUTURE</small></div>;
    case 'capitalledger':
      return <div className="artifact artifact-capitalledger" aria-hidden="true"><div className="ledger-head"><strong>CAPITAL LEDGER</strong><span>THESIS</span></div>{labels.slice(0, 3).map((label, index) => <div className="ledger-row" key={label}><span>0{index + 1}</span><strong>{label}</strong><i /></div>)}<small>risk / governance / operations</small></div>;
    case 'clinical':
      return <div className="artifact artifact-clinical" aria-hidden="true"><div className="clinical-pulse"><i /><i /><i /><i /><i /></div><strong>SAFETY FIRST / EVIDENCE NEXT</strong><small>qualified review boundary</small></div>;
    case 'architectural':
      return <div className="artifact artifact-architectural" aria-hidden="true"><div className="plan-room room-one">DATA</div><div className="plan-room room-two">ASSET</div><div className="plan-room room-three">OPS</div><div className="plan-door" /><strong>PROPERTY OPERATING PLAN</strong></div>;
    case 'solarfield':
      return <div className="artifact artifact-solarfield" aria-hidden="true"><div className="solar-sun" /><span className="solar-orbit solar-orbit-one" /><span className="solar-orbit solar-orbit-two" /><strong>PROJECT / PERMIT / GRID</strong><small>OPERATING RISK VISIBLE</small></div>;
    case 'missionbrief':
      return <div className="artifact artifact-missionbrief" aria-hidden="true"><div className="mission-stamp">MISSION<br />ASSURANCE</div><div className="mission-grid"><i /><i /><i /><i /><i /><i /></div><strong>AUTHORIZATION BOUNDARY</strong></div>;
    case 'riskmatrix':
      return <div className="artifact artifact-riskmatrix" aria-hidden="true"><div className="risk-cells">{Array.from({ length: 9 }, (_, index) => <i key={index} />)}</div><strong>EXPOSURE / CAPITAL / TRANSFER</strong><small>DATA BEFORE STRUCTURE</small></div>;
    default:
      return null;
  }
}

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
          <span className="brand-mark" aria-hidden="true">{ref}</span>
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
            <Artifact />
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
