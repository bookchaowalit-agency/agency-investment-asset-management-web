# Investment & Asset Management — Capital allocation ledger

## Visual authority

เว็บนี้เป็น public showcase แบบ static สำหรับ Investment & Asset Management และใช้ visual world เฉพาะของ vertical นี้: deep green / brass / ledger paper

## First viewport

หน้าแรกเริ่มด้วย promise ที่อธิบายการตัดสินใจที่ช่วยได้ ต่อด้วย thesis, working artifact, buyer/offer/status signal และ CTA ไปยัง scope ที่มีจริง

## Signature artifact

Future capability preview — no investment solicitation or asset management.

Artifact ใช้ geometry ที่อธิบายภาษาของ vertical นี้และทำหน้าที่เป็น evidence loom: buyer → problem → offer → readiness

## Boundaries

สถานะ commercial คือ locked / P3; URL นี้เป็น showcase เท่านั้น ไม่ใช่หลักฐานว่ามีลูกค้า agency, ไม่รับข้อมูลลูกค้า, ไม่ใช่คำแนะนำ regulated และไม่เปลี่ยนงาน freelance/client เดิมให้เป็น agency traction

## Quality floor

ใช้ design floor 1.0.0 ตาม [ADR-0007](https://github.com/bookchaowalit/architecture-docs/blob/main/docs/architecture/decisions/ADR-0007-central-design-floor-and-tokens.md) (WCAG 2.2 AA): Noto Sans Thai/Noto Serif Thai, ข้อความไทยไม่ใช้ letter-spacing ติดลบ, line-height ของ body ไทย ≥ 1.6 และ heading ≥ 1.3, visible focus, skip link, target ≥ 24px, ไม่มี horizontal scroll ที่ 320/375/390/768/1440 และ reduced-motion ตรวจด้วย `design-floor.json` + `check.mjs` ส่วนแถวที่ต้องตรวจด้วยคนต้อง sign off ใน ux-review

Content policy ยังอยู่ที่นี่ ไม่ได้อยู่ใน floor: ห้ามเติม client claims, testimonials, pricing, credentials, lead form หรือ backend โดยไม่มี approval และ evidence

## Tokens

Vendored `app/design-floor/tokens.css` (header `css-vars` 1.0.0, แก้ไม่ได้) ค่าของ visual world นี้อยู่ใน `app/app-theme.css`:

| Token | ค่า | หมายเหตุ |
|---|---|---|
| `--color-bg` | `#f0ecd7` | พื้นหลัง (`--bg`) |
| `--color-surface` | `#dfe2c8` | panel (`--panel`) |
| `--color-fg` | `#17362d` | ตัวอักษรหลัก (`--ink`) 11.04:1 บนพื้นหลัง |
| `--color-fg-muted` | `#566659` | ตัวอักษรรอง (`--muted`) 5.14:1 บนพื้นหลัง, 4.61:1 บน panel |
| `--color-accent` | `#b38326` | สีเน้น (`--accent`) |
| `--color-accent-fg` | `#14342a` | ตัวอักษรบนพื้นสีเน้น 3.98:1 (ยังไม่มีหน้าไหนใช้) |
| `--color-border` | `#b1b59b` | เส้น (`--line`) |
| `--color-focus` | `#17362d` | focus ring ใช้ `--ink` ตาม ux-floor.css, 11.04:1 บนพื้นหลัง (เกณฑ์ ≥ 3:1) |
| `--font-sans` / `--font-serif` | Noto Sans Thai / Noto Serif Thai ผ่าน `next/font/local` | |
| `--font-mono` | SFMono / Consolas / Liberation Mono / monospace ของระบบ แล้วต่อด้วย Noto Sans Thai | ตัวไทยในป้าย mono ใช้ Noto เมื่อ monospace ของระบบไม่มีตัวไทย ซึ่งเป็นกรณีปกติ |

Dark mode: ไม่มี (visual world นี้มีธีมเดียว) Waivers: ไม่มี

## Page structure

หน้าแรกเป็น statement ของ capital ledger: หัวจดหมายมีเลข statement, account head แล้วตามด้วยบล็อกบัญชีที่คั่นด้วยเส้นคู่

- letterhead: แบรนด์ซ้าย "STATEMENT / 09" กลาง เมนูขวา ใต้เป็นเส้นคู่
- account head: promise (h1), thesis, CTA และสถานะทางซ้าย; artifact capital ledger เป็นกล่องสรุปทางขวา
- L-01: buyer / offer / สถานะ / โจทย์ เป็นบรรทัด statement (ป้ายซ้าย ค่าขวา); ข้อความยาวชิดซ้าย
- L-02 (#offer): offerDetail เป็นคำบรรยาย, scope เป็น line item มีเส้นจุดนำไปหาเลข 2.1–2.4, asset และ fit เป็นบรรทัดต่อ
- SCHEDULE A (#flow): flow diagram อยู่ในกรอบตาราง
- CLOSING (#readiness): เหมือนยอดปิดบัญชี ข้อความซ้าย กล่อง readiness สีเขียวเข้มขวา; footer ปิดด้วย "END OF STATEMENT"
