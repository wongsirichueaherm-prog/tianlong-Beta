export type ProductCategory = 'ทั้งหมด' | 'คอมพิวเตอร์' | 'อุปกรณ์เสริม' | 'ดิจิทัล';

export interface ProductVariant {
  label: string;
  priceDelta?: number;
}

export interface Product {
  id: number;
  name: string;
  chineseName: string;
  category: Exclude<ProductCategory, 'ทั้งหมด'>;
  price: number;
  tag: string;
  stock: number;
  desc: string;
  spec: string[];
  variants?: ProductVariant[];
  visualKey:
    | 'air'
    | 'pro'
    | 'desk'
    | 'pad'
    | 'mini'
    | 'tower'
    | 'sound'
    | 'move'
    | 'keyboard'
    | 'monitor'
    | 'hub'
    | 'cam'
    | 'office'
    | 'consult'
    | 'cloud'
    | 'academy'
    | 'shield'
    | 'deck';
}

export interface CartItem {
  id: number;
  qty: number;
  variantLabel?: string;
  priceDelta?: number;
}

export interface UserAccount {
  id: number;
  name: string;
  email: string;
  role: 'member' | 'admin';
}

export interface OrderItem {
  product_id: number;
  product_name: string;
  price: number;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  created_at: string;
  total: number;
  status: string;
  payment_status: string;
  payment_method: 'bank_transfer' | 'cod';
  shipping_name: string;
  shipping_phone: string;
  shipping_address: string;
  items: OrderItem[];
}

export interface NoticeItem {
  id: string;
  title: string;
  message: string;
  created_at: string;
  read: boolean;
}

export const INITIAL_PRODUCTS: Product[] = [
  // หมวด: คอมพิวเตอร์ (6 ชนิดหลากหลาย)
  {
    id: 1,
    name: 'โน้ตบุ๊ก TianBook Air',
    chineseName: '天龙轻羽本',
    category: 'คอมพิวเตอร์',
    price: 22900,
    tag: 'แนะนำ',
    stock: 12,
    desc: 'โน้ตบุ๊กดีไซน์บางเบา ใช้งานลื่นไหล เหมาะสำหรับการเรียน งานเอกสาร และการใช้งานประจำวัน',
    spec: ['หน้าจอ 14 นิ้ว คมชัดถนอมสายตา', 'หน่วยความจำ 16 GB', 'น้ำหนักเบาเพียง 1.2 กิโลกรัม'],
    variants: [
      { label: 'สีดำหมึก · SSD 512 GB', priceDelta: 0 },
      { label: 'สีทองคำโบราณ · SSD 1 TB', priceDelta: 3500 },
    ],
    visualKey: 'air',
  },
  {
    id: 2,
    name: 'TianBook Pro',
    chineseName: '天龙玄墨本',
    category: 'คอมพิวเตอร์',
    price: 35900,
    tag: 'ประสิทธิภาพสูง',
    stock: 8,
    desc: 'คอมพิวเตอร์พกพาขุมพลังสูง สำหรับงานออกแบบ ตัดต่อ และการทำงานหลายหน้าต่างพร้อมกัน',
    spec: ['หน้าจอ 15.6 นิ้ว สีแม่นยำ', 'ระบบระบายความร้อนคู่เงียบสนิท', 'พอร์ตเชื่อมต่อครบครัน'],
    variants: [
      { label: 'RAM 16 GB · SSD 1 TB', priceDelta: 0 },
      { label: 'RAM 32 GB · SSD 2 TB', priceDelta: 6000 },
    ],
    visualKey: 'pro',
  },
  {
    id: 7,
    name: 'คอมพิวเตอร์ตั้งโต๊ะ TianDesk Studio',
    chineseName: '天龙御案机',
    category: 'คอมพิวเตอร์',
    price: 28500,
    tag: 'รุ่นตั้งโต๊ะ',
    stock: 6,
    desc: 'ชุดคอมพิวเตอร์ตั้งโต๊ะ All-in-One ดีไซน์เรียบหรู ประหยัดพื้นที่ เหมาะกับโต๊ะทำงานที่บ้านและสำนักงาน',
    spec: ['หน้าจอ 24 นิ้ว Full HD ขอบบาง', 'หน่วยความจำ 16 GB · SSD 1 TB', 'แถมเมาส์และคีย์บอร์ดไร้สาย'],
    variants: [
      { label: 'สีงาช้าง · หน้าจอ 24 นิ้ว', priceDelta: 0 },
      { label: 'สีดำหมึก · หน้าจอ 27 นิ้ว 2K', priceDelta: 4500 },
    ],
    visualKey: 'desk',
  },
  {
    id: 8,
    name: 'แท็บเล็ต TianPad Ink',
    chineseName: '天龙墨韵板',
    category: 'คอมพิวเตอร์',
    price: 14900,
    tag: 'พกพาสะดวก',
    stock: 14,
    desc: 'แท็บเล็ตหน้าจอถนอมสายตา รองรับการจดบันทึก วาดภาพ และอ่านเอกสารได้คล่องตัวตลอดวัน',
    spec: ['หน้าจอ 11 นิ้ว 120Hz ลื่นไหล', 'รองรับปากกาสไตลัสแรงกดแม่นยำ', 'แบตเตอรี่ใช้งานได้นาน 12 ชั่วโมง'],
    variants: [
      { label: 'เฉพาะตัวเครื่อง 128 GB', priceDelta: 0 },
      { label: 'ชุดพร้อมปากกาสไตลัส 256 GB', priceDelta: 2900 },
    ],
    visualKey: 'pad',
  },
  {
    id: 13,
    name: 'มินิพีซี TianMini Box',
    chineseName: '天龙袖珍盒',
    category: 'คอมพิวเตอร์',
    price: 11900,
    tag: 'ประหยัดพื้นที่',
    stock: 11,
    desc: 'คอมพิวเตอร์ขนาดกะทัดรัดเท่าฝ่ามือ ทำงานเงียบ ประหยัดไฟ ต่อจอมอนิเตอร์หรือทีวีได้ทันที',
    spec: ['ตัวเครื่องอะลูมิเนียมขนาดเล็ก', 'รองรับการต่อจอภาพสูงสุด 2 จอ', 'เชื่อมต่อ Wi-Fi 6 และ LAN ความเร็วสูง'],
    variants: [
      { label: 'RAM 16 GB · SSD 512 GB', priceDelta: 0 },
      { label: 'RAM 32 GB · SSD 1 TB', priceDelta: 3000 },
    ],
    visualKey: 'mini',
  },
  {
    id: 14,
    name: 'เวิร์กสเตชัน TianWork Tower',
    chineseName: '天龙重器塔',
    category: 'คอมพิวเตอร์',
    price: 48900,
    tag: 'งานเฉพาะทาง',
    stock: 4,
    desc: 'คอมพิวเตอร์ตั้งโต๊ะสมรรถนะสูงสำหรับงาน 3 มิติ งานวิจัย ประมวลผล AI และตัดต่อวิดีโอความละเอียดสูง',
    spec: ['หน่วยประมวลผลระดับเวิร์กสเตชัน', 'การ์ดจอแยกสำหรับงานเรนเดอร์', 'รองรับการอัปเกรดหน่วยความจำได้ในอนาคต'],
    variants: [
      { label: 'รุ่นมาตรฐาน 32 GB · SSD 1 TB', priceDelta: 0 },
      { label: 'รุ่นสตูดิโอ 64 GB · SSD 2 TB', priceDelta: 9500 },
    ],
    visualKey: 'tower',
  },

  // หมวด: อุปกรณ์เสริม (6 ชนิดหลากหลาย)
  {
    id: 3,
    name: 'หูฟังไร้สาย TL Sound',
    chineseName: '天龙清音耳语',
    category: 'อุปกรณ์เสริม',
    price: 1890,
    tag: 'ยอดนิยม',
    stock: 20,
    desc: 'หูฟังไร้สายเสียงใสคมชัด สำหรับฟังเพลง ประชุมออนไลน์ และความบันเทิงในทุกวัน',
    spec: ['เชื่อมต่อ Bluetooth เสถียร', 'ไมโครโฟนสนทนาชัดเจนในตัว', 'กล่องชาร์จพกพาสะดวก'],
    variants: [
      { label: 'สีดำหมึก (Ink Black)', priceDelta: 0 },
      { label: 'สีงาช้าง (Ivory Cream)', priceDelta: 0 },
    ],
    visualKey: 'sound',
  },
  {
    id: 4,
    name: 'เมาส์ไร้สาย TL Move',
    chineseName: '天龙御风鼠',
    category: 'อุปกรณ์เสริม',
    price: 590,
    tag: 'คุ้มค่า',
    stock: 25,
    desc: 'เมาส์ไร้สายรูปทรงจับถนัดมือ คลิกเงียบ ใช้งานสะดวก เข้ากับโต๊ะทำงานทุกสไตล์',
    spec: ['เชื่อมต่อไร้สายไม่ต้องใช้สาย', 'ออกแบบตามหลักสรีรศาสตร์', 'รองรับทุกระบบปฏิบัติการ'],
    variants: [
      { label: 'สีดำหมึก · ปุ่มคลิกเงียบ', priceDelta: 0 },
      { label: 'สีทองบรอนซ์ · แท่นชาร์จ', priceDelta: 200 },
    ],
    visualKey: 'move',
  },
  {
    id: 9,
    name: 'คีย์บอร์ดกลไก TL Key',
    chineseName: '天龙玉键',
    category: 'อุปกรณ์เสริม',
    price: 2490,
    tag: 'สัมผัสดีเยี่ยม',
    stock: 16,
    desc: 'คีย์บอร์ดไร้สายปุ่มกดนุ่มเงียบ สลับเชื่อมต่อได้หลายอุปกรณ์ พร้อมโทนสีสุภาพสบายตา',
    spec: ['สลับเชื่อมต่อไร้สายได้ 3 อุปกรณ์', 'ปุ่มกดภาษาไทย-อังกฤษคมชัด', 'แบตเตอรี่ชาร์จซ้ำผ่าน USB-C'],
    variants: [
      { label: 'ขนาด 75% กะทัดรัด (84 ปุ่ม)', priceDelta: 0 },
      { label: 'ขนาดมาตรฐาน Full-size (104 ปุ่ม)', priceDelta: 400 },
    ],
    visualKey: 'keyboard',
  },
  {
    id: 10,
    name: 'จอมอนิเตอร์ TL View 27"',
    chineseName: '天龙明镜屏',
    category: 'อุปกรณ์เสริม',
    price: 7900,
    tag: 'ภาพคมชัด',
    stock: 10,
    desc: 'จอมอนิเตอร์ขนาด 27 นิ้ว ความละเอียด 2K ช่วยให้ทำงานเอกสารและดูข้อมูลหลายหน้าต่างได้สบายตา',
    spec: ['หน้าจอ IPS 27 นิ้ว ความละเอียด 2K', 'เชื่อมต่อและชาร์จไฟผ่าน USB-C เส้นเดียว', 'ปรับระดับความสูงและก้มเงยได้'],
    variants: [
      { label: 'ความละเอียด 2K QHD · 75Hz', priceDelta: 0 },
      { label: 'ความละเอียด 4K UHD · USB-C 90W', priceDelta: 4000 },
    ],
    visualKey: 'monitor',
  },
  {
    id: 15,
    name: 'ฮับเชื่อมต่อ TL Hub 8-in-1',
    chineseName: '天龙八宝桥',
    category: 'อุปกรณ์เสริม',
    price: 1290,
    tag: 'พกพาง่าย',
    stock: 30,
    desc: 'อะแดปเตอร์ USB-C อเนกประสงค์ รวมพอร์ต HDMI 4K, USB 3.0, ช่องอ่านการ์ด และชาร์จไวในตัวเดียว',
    spec: ['ต่อจอนอก HDMI ความละเอียด 4K', 'รองรับการชาร์จไฟผ่านพอร์ต PD 100W', 'บอดี้โลหะระบายความร้อนดีเยี่ยม'],
    visualKey: 'hub',
  },
  {
    id: 16,
    name: 'เว็บแคมประชุม TL Cam 4K',
    chineseName: '天龙明眸镜',
    category: 'อุปกรณ์เสริม',
    price: 2190,
    tag: 'ประชุมออนไลน์',
    stock: 18,
    desc: 'กล้องเว็บแคมความคมชัดสูง ปรับแสงอัตโนมัติในห้องแสงน้อย พร้อมฝาปิดเลนส์เพื่อความเป็นส่วนตัว',
    spec: ['เซ็นเซอร์ความละเอียดคมชัด 4K', 'ไมโครโฟนคู่ตัดเสียงรบกวนรอบข้าง', 'มีฝาเลื่อนปิดหน้าเลนส์ในตัว'],
    visualKey: 'cam',
  },

  // หมวด: ดิจิทัล (6 ชนิดหลากหลาย)
  {
    id: 5,
    name: 'ชุดซอฟต์แวร์ Tian Office',
    chineseName: '天龙文房套件',
    category: 'ดิจิทัล',
    price: 1290,
    tag: 'ดิจิทัล',
    stock: 99,
    desc: 'ชุดเครื่องมือดิจิทัลสำหรับจัดการเอกสาร ตารางงาน และการนำเสนออย่างเป็นระเบียบ',
    spec: ['โปรแกรมจัดการเอกสาร', 'โปรแกรมตารางคำนวณข้อมูล', 'เครื่องมือจัดทำสไลด์นำเสนอ'],
    variants: [
      { label: 'สำหรับใช้งานส่วนบุคคล (1 เครื่อง)', priceDelta: 0 },
      { label: 'สำหรับครอบครัว/ทีม (5 เครื่อง)', priceDelta: 900 },
    ],
    visualKey: 'office',
  },
  {
    id: 6,
    name: 'บริการให้คำปรึกษา IT',
    chineseName: '天龙问策堂',
    category: 'ดิจิทัล',
    price: 800,
    tag: 'บริการ',
    stock: 15,
    desc: 'บริการให้คำแนะนำแบบเข้าใจง่าย ช่วยเลือกอุปกรณ์ให้คุ้มงบและวางแผนใช้งานเทคโนโลยี',
    spec: ['ปรึกษาการเลือกซื้ออุปกรณ์', 'แนะนำวิธีตั้งค่าและการใช้งาน', 'นัดหมายเวลาล่วงหน้าได้'],
    variants: [
      { label: 'ปรึกษาออนไลน์ 60 นาที', priceDelta: 0 },
      { label: 'วางระบบองค์กรขนาดเล็ก (ครึ่งวัน)', priceDelta: 1700 },
    ],
    visualKey: 'consult',
  },
  {
    id: 11,
    name: 'พื้นที่เก็บข้อมูล TianCloud 2TB',
    chineseName: '天龙云阁',
    category: 'ดิจิทัล',
    price: 990,
    tag: 'รายปี',
    stock: 99,
    desc: 'บริการพื้นที่จัดเก็บและสำรองไฟล์ออนไลน์ 2 TB เข้าถึงเอกสารและภาพถ่ายได้จากทุกอุปกรณ์',
    spec: ['พื้นที่จัดเก็บข้อมูลขนาด 2 TB (1 ปี)', 'เข้ารหัสความปลอดภัยตลอดการรับส่ง', 'ซิงค์ไฟล์อัตโนมัติทั้งมือถือและคอมพิวเตอร์'],
    variants: [
      { label: 'แพ็กเกจ 2 TB (รายปี)', priceDelta: 0 },
      { label: 'แพ็กเกจ 5 TB (รายปี)', priceDelta: 800 },
    ],
    visualKey: 'cloud',
  },
  {
    id: 12,
    name: 'คอร์สออนไลน์ทักษะดิจิทัล & AI',
    chineseName: '天龙书院',
    category: 'ดิจิทัล',
    price: 1590,
    tag: 'คอร์สเรียน',
    stock: 50,
    desc: 'คอร์สเรียนออนไลน์ปูพื้นฐานการใช้เทคโนโลยีและเครื่องมือ AI สำหรับการทำงานและธุรกิจยุคใหม่',
    spec: ['บทเรียนวิดีโอภาษาไทยเข้าใจง่าย 12 บท', 'ดูทบทวนซ้ำได้ไม่จำกัดตลอดชีพ', 'พร้อมคู่มือ PDF และใบประกาศนียบัตร'],
    visualKey: 'academy',
  },
  {
    id: 17,
    name: 'ระบบป้องกันภัยไซเบอร์ TianGuard',
    chineseName: '天龙护法盾',
    category: 'ดิจิทัล',
    price: 790,
    tag: 'ความปลอดภัย',
    stock: 99,
    desc: 'ซอฟต์แวร์ดูแลความปลอดภัย ป้องกันไวรัส ลิงก์หลอกลวง และช่วยเก็บรหัสผ่านสำคัญอย่างปลอดภัย',
    spec: ['สแกนและป้องกันภัยคุกคามแบบเรียลไทม์', 'แจ้งเตือนเว็บไซต์และลิงก์อันตราย', 'รองรับทั้งคอมพิวเตอร์และสมาร์ตโฟน'],
    variants: [
      { label: 'ปกป้อง 1 อุปกรณ์ (1 ปี)', priceDelta: 0 },
      { label: 'ปกป้อง 3 อุปกรณ์ (1 ปี)', priceDelta: 500 },
    ],
    visualKey: 'shield',
  },
  {
    id: 18,
    name: 'ชุดเทมเพลตนำเสนองาน TianDeck',
    chineseName: '天龙策卷',
    category: 'ดิจิทัล',
    price: 550,
    tag: 'พร้อมใช้งาน',
    stock: 99,
    desc: 'ชุดเทมเพลตสไลด์นำเสนอและเอกสารธุรกิจกว่า 120 หน้า ออกแบบเรียบหรู ปรับแก้สีและข้อความได้ทันที',
    spec: ['เทมเพลต 120+ สไลด์พร้อมกราฟและตาราง', 'รองรับ PowerPoint, Keynote และ Google Slides', 'ดาวน์โหลดไฟล์ใช้งานได้ทันทีหลังสั่งซื้อ'],
    visualKey: 'deck',
  },
];

export const formatTHB = (amount: number): string =>
  new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    maximumFractionDigits: 0,
  }).format(amount);
