export type PseoService = Readonly<{
  kind: 'service';
  slug: string;
  name: string;
  title: string;
  description: string;
  intent: string;
  buyer: string;
  context: string;
  workflow: readonly string[];
  deliverables: readonly string[];
  evidence: readonly string[];
  readiness: string;
  agencySlug: string;
  agencyName: string;
  agencyThaiName: string;
  agencyStatus: 'incubating' | 'target' | 'locked';
  agencyStage: string;
}>;

export const pseoService: PseoService = {
  "kind": "service",
  "slug": "investment-operating-model",
  "name": "วางระบบตัดสินใจลงทุนของคุณเอง",
  "title": "ระบบบันทึกการตัดสินใจลงทุน สำหรับเจ้าของเงินทุน",
  "description": "วางวิธีตรวจข้อมูลก่อนลงทุน วิธีบันทึกการตัดสินใจ และรอบติดตามผล เราไม่รับหรือจัดการเงินของคุณ",
  "intent": "อยากให้ย้อนดูได้ว่าลงทุนเพราะอะไร เสี่ยงตรงไหน และใครเป็นคนตัดสิน",
  "buyer": "เจ้าของเงินทุน family office และพันธมิตรสถาบัน",
  "context": "เป็นแผนบริการวางระบบงาน ยังไม่เปิดรับงาน ไม่ชักชวนลงทุน และไม่จัดการเงินของผู้อื่น",
  "workflow": [
    "ตั้งคำถามการลงทุน และกำหนดว่าใครมีอำนาจตัดสิน",
    "จดเหตุผล ความเสี่ยง หลักฐาน และสมมติฐานที่ต้องติดตาม",
    "กำหนดรอบทบทวนพอร์ต และเรื่องไหนต้องแจ้งใคร",
    "ส่งบันทึกการตัดสินใจให้เจ้าของเงินตรวจ"
  ],
  "deliverables": [
    "ขอบเขตว่าเรื่องไหนใครตัดสิน",
    "ทะเบียนเหตุผล ความเสี่ยง และหลักฐาน",
    "ปฏิทินทบทวนพอร์ต",
    "แบบฟอร์มกำกับดูแลและทบทวน"
  ],
  "evidence": [
    "ไม่อ้างผลตอบแทน ขนาดเงินที่ดูแล หรือผลงานย้อนหลัง และไม่ชักชวนลงทุน",
    "ไม่รับข้อมูลบัญชีหรือพอร์ตส่วนตัวผ่านเว็บนี้",
    "งานที่กฎหมายกำกับต้องให้ผู้มีใบอนุญาตทำ"
  ],
  "readiness": "จะเปิดรับงานเมื่อมีผู้นำด้านการลงทุน ผู้ตรวจด้านกฎหมายและการกำกับดูแล ขอบเขตเรื่องเงินทุนที่ชัดเจน และการอนุญาตจากพันธมิตร",
  "agencySlug": "investment-asset-management",
  "agencyName": "Investment & Asset Management",
  "agencyThaiName": "การลงทุนและจัดการสินทรัพย์",
  "agencyStatus": "locked",
  "agencyStage": "P3"
};
