// Single source of truth for GI Open House 2027 (pure ESM, no DOM access — imported by both browser & Cloudflare Worker).

export const EVENT = {
  name: { th: "GI Open House 2027", en: "GI Open House 2027" },
  brand: { th: "Global Health Innovation", en: "Global Health Innovation" },
  tagline: {
    th: "วิชาเอกวิทยาศาสตร์นวัตกรรมทางการแพทย์ โรงเรียนสาธิต มศว ประสานมิตร (ฝ่ายมัธยม)",
    en: "The Global Health Innovation Major at Srinakharinwirot University Prasarnmit Demonstration School (Secondary).",
  },
  startsAt: "2027-01-24",
  dateText: { th: "วันอาทิตย์ที่ 24 มกราคม 2570", en: "Sunday, January 24, 2027" },
  shortDate: { th: "อา. 24 ม.ค. 2570", en: "Sun, 24 Jan 2027" },
  theme: { th: "SPSM Open House 2027 · Blue Ocean", en: "SPSM Open House 2027 · Blue Ocean" },
  schoolRegistrationWindow: { th: "8 ธ.ค. 2569 – 15 ม.ค. 2570", en: "Dec 8, 2026 – Jan 15, 2027" },
  schoolPortalUrl: "https://home.e-spsm.online/",
  timeText: { th: "เข้าชมแบบกลุ่มตามรอบ", en: "Guided Group Entry" },
  venue: {
    th: "โรงเรียนสาธิตมหาวิทยาลัยศรีนครินทรวิโรฒ ประสานมิตร (ฝ่ายมัธยม)",
    en: "Srinakharinwirot University Prasarnmit Demonstration School (Secondary)",
  },
  shortVenue: {
    th: "สาธิต มศว ประสานมิตร (ฝ่ายมัธยม)",
    en: "SWU Prasarnmit Secondary",
  },
  address: {
    th: "176 ซอยสุขุมวิท 23 แขวงคลองเตยเหนือ เขตวัฒนา กรุงเทพฯ 10110",
    en: "176 Sukhumvit Soi 23, Khlong Toei Nuea, Watthana, Bangkok 10110",
  },
  mapsUrl: "https://maps.google.com/?q=Satit+Prasarnmit+Secondary",
  campusMapUrl: "https://home.e-spsm.online/mapspsm/",
  contactEmail: "", // add a real address to show a "Contact" link in the footer
  instagram: "https://instagram.com/gi.spsm",
  instagramHandle: "@gi.spsm",
  openChat: "https://line.me/ti/g2/edaQGV1F5IABz1YZGYKNENVBe7TgZ9sK7WjNMQ?utm_source=invitation&utm_medium=link_copy&utm_campaign=default",
  openChatName: "เอกจี๋ จี ไอ (GI)",
  facebook: "https://www.facebook.com/p/%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A8%E0%B8%B2%E0%B8%AA%E0%B8%95%E0%B8%A3%E0%B9%8C%E0%B8%99%E0%B8%A7%E0%B8%B1%E0%B8%95%E0%B8%81%E0%B8%A3%E0%B8%A3%E0%B8%A1%E0%B8%97%E0%B8%B2%E0%B8%87%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%81%E0%B8%9E%E0%B8%97%E0%B8%A2%E0%B9%8C-GI-61565403494305/",
  facebookName: "วิทยาศาสตร์นวัตกรรมทางการแพทย์ - GI",
};

export const ABOUT = {
  title: {
    th: "วิชาเอกวิทยาศาสตร์นวัตกรรมทางการแพทย์ (GI)",
    en: "Global Health Innovation Major",
  },
  body: {
    th: "วิชาเอกระดับมัธยมศึกษาตอนปลาย โรงเรียนสาธิต มศว ประสานมิตร (ฝ่ายมัธยม) ที่บูรณาการวิทยาศาสตร์การแพทย์ นวัตกรรมสุขภาพ และการเรียนรู้แบบสหวิทยาการ โดยรายละเอียดโครงงานและบูธนิทรรศการจะประกาศเพิ่มเติมใกล้ถึงวันงาน",
    en: "An upper-secondary major at Satit Prasarnmit Secondary (SWU) bringing together medical science, health innovation, and interdisciplinary inquiry. Detailed Open House student showcases will be announced closer to the event date.",
  },
  highlights: [
    {
      num: "1",
      title: {
        th: "วิทยาศาสตร์การแพทย์และชีววิทยา",
        en: "Medical & Life Sciences",
      },
      text: {
        th: "ปูพื้นฐานทางชีววิทยา สุขภาพของมนุษย์ และกระบวนการทางวิทยาศาสตร์ในระดับมัธยมปลาย",
        en: "Foundations in biology, human health, and scientific method tailored for upper-secondary learners.",
      },
    },
    {
      num: "2",
      title: {
        th: "นวัตกรรมและการออกแบบเพื่อสุขภาพ",
        en: "Health Innovation & Design",
      },
      text: {
        th: "สำรวจแนวคิดเทคโนโลยีและนวัตกรรมสุขภาพที่ใช้งานได้จริงผ่านการแก้ปัญหาเชิงสร้างสรรค์",
        en: "Exploring practical health ideas and technology through creative problem-solving.",
      },
    },
    {
      num: "3",
      title: {
        th: "มุมมองสุขภาพและสาธารณสุขโลก",
        en: "Global & Community Health",
      },
      text: {
        th: "เรียนรู้ระบบบริการสุขภาพ คุณภาพชีวิต และประเด็นความท้าทายด้านสาธารณสุขในปัจจุบัน",
        en: "Examining healthcare systems, well-being, and contemporary public health challenges.",
      },
    },
    {
      num: "4",
      title: {
        th: "นิทรรศการและแนะแนวโดยรุ่นพี่",
        en: "Student Exhibition & Advising",
      },
      text: {
        th: "เข้าชมนิทรรศการร่วมกับกลุ่มนำชม พร้อมพูดคุยสอบถามรุ่นพี่และอาจารย์ประจำวิชาเอกโดยตรง",
        en: "Visit the exhibition in guided groups and talk directly with GI students and teachers about the major.",
      },
    },
  ],
  stats: [
    { value: "~50", label: { th: "นักเรียนประมาณ 50 คน/รุ่น", en: "Students per Year" } },
    { value: "4", label: { th: "รุ่นที่เปิดรับแล้ว (รุ่น 1–4)", en: "Cohorts to Date (Gen 1–4)" } },
    { value: "M.4–M.6", label: { th: "ระดับมัธยมศึกษาตอนปลาย", en: "Upper Secondary Major" } },
  ],
};

export const SCHEDULE = [
  {
    time: "01 · Check-In",
    title: {
      th: "แสดงรหัสผ่าน 6 หลักและรวมกลุ่มเข้าชม",
      en: "Verify your 6-character pass code and join your assigned entry group.",
    },
    place: { th: "จุดลงทะเบียน GI · ห้องกำลังกำหนด", en: "GI Check-In Desk · Room TBA" },
  },
  {
    time: "02 · Major Intro",
    title: {
      th: "แนะนำภาพรวมวิชาเอก Global Health Innovation",
      en: "Brief orientation on the Global Health Innovation Major before entering the exhibition.",
    },
    place: { th: "โซนนิทรรศการ · ห้องกำลังกำหนด", en: "Exhibition Zone · TBA" },
  },
  {
    time: "03 · Guided Tour",
    title: {
      th: "เดินชมนิทรรศการและผลงานนักเรียน GI เป็นกลุ่ม",
      en: "Walk through GI student showcases and interactive stations together as a group.",
    },
    place: { th: "อาคารวิทยวิโรฒ · ชั้นกำลังกำหนด", en: "Witthayawirot Building · Floors TBA" },
  },
  {
    time: "04 · Q&A Desk",
    title: {
      th: "ถาม–ตอบเรื่องแผนการเรียน การรับสมัคร และชีวิตในวิชาเอก",
      en: "Ask GI students and teachers about coursework, M.4 admissions, and campus life.",
    },
    place: { th: "จุดแนะแนววิชาเอก GI · ห้องกำลังกำหนด", en: "GI Advising Area · TBA" },
  },
];

export const SESSIONS = [
  {
    id: "morning",
    label: { th: "รอบเข้าชมกลุ่มเช้า (เวลากำลังกำหนด)", en: "Morning Group Entry (Time TBA)" },
    shortLabel: { th: "กลุ่มรอบเช้า", en: "Morning Group" },
    time: "TBA",
    capacity: 150,
  },
  {
    id: "afternoon",
    label: { th: "รอบเข้าชมกลุ่มบ่าย (เวลากำลังกำหนด)", en: "Afternoon Group Entry (Time TBA)" },
    shortLabel: { th: "กลุ่มรอบบ่าย", en: "Afternoon Group" },
    time: "TBA",
    capacity: 150,
  },
];

export const CATEGORIES = [
  { id: "gi", label: { th: "ศูนย์วิทยาศาสตร์และสาย GI", en: "GI & Science Hub" }, color: "#dc2626" },
  { id: "academic", label: { th: "อาคารเรียนและศิลปะ", en: "Academic & Arts" }, color: "#7c3aed" },
  { id: "campus", label: { th: "ต้อนรับและกีฬา", en: "Reception & Facilities" }, color: "#16a34a" },
];

// Coordinates sit on a 100 x 60 architectural percentage grid adapted from home.e-spsm.online/mapspsm/.
export const MAP = {
  rooms: [
    {
      x: 25,
      y: 19,
      w: 41,
      h: 20,
      kind: "field",
      label: { th: "สนามกีฬาและลานน้ำพุกลาง", en: "Central Sports Field & Fountain Plaza" },
    },
  ],
  entrance: { x: 52, y: 58, label: { th: "ทางเข้าหลัก · ซอยสุขุมวิท 23", en: "Main Gate · Sukhumvit Soi 23" } },
  booths: [
    {
      id: "WW",
      x: 24,
      y: 3,
      w: 38,
      h: 13,
      cat: "gi",
      color: "#dc2626",
      shortName: { th: "อาคารวิทยวิโรฒ", en: "Witthayawirot" },
      name: { th: "อาคารวิทยวิโรฒ (Witthayawirot Building)", en: "Witthayawirot Building" },
      desc: {
        th: "อาคารเรียนหลัก 9 ชั้นของฝ่ายมัธยม เป็นที่ตั้งของสาขาวิทยาศาสตร์และห้องปฏิบัติการวิทยาศาสตร์ (ชั้น 6 และ 8) รวมถึงฝ่ายวิชาการและแนะแนว (ชั้น 2) โดยห้องจัดนิทรรศการและจุดเช็คอินของสาย GI จะประกาศยืนยันอีกครั้ง",
        en: "Primary 9-story academic tower housing Science & Science Labs (Fl. 6 & Fl. 8) and Academic Affairs / Guidance (Fl. 2). Exact GI Open House exhibition rooms and check-in desk will be confirmed soon.",
      },
      floors: {
        th: [
          "ชั้น G / M: ประชาสัมพันธ์ อุปกรณ์การเรียน และสำนักอำนวยการ",
          "ชั้น 2: ฝ่ายวิชาการ งานแนะแนว ไอซีที และห้องสมุด",
          "ชั้น 6: สาขาวิทยาศาสตร์และห้องปฏิบัติการวิทยาศาสตร์",
          "ชั้น 8: ห้องปฏิบัติการวิจัยและห้องปฏิบัติการวิทยาศาสตร์",
          "ชั้น 9: คอมพิวเตอร์ เครื่องตัดเลเซอร์ และห้องเรียน",
        ],
        en: [
          "Fl. G / M: Student Supplies, Print Center & Director Offices",
          "Fl. 2: Academic Affairs, Guidance, ICT & Library",
          "Fl. 6: Science Department & Science Laboratories",
          "Fl. 8: Research Suites & Science Laboratories",
          "Fl. 9: Computer Science, Laser Cutter & Classrooms",
        ],
      },
      tags: { th: ["ห้อง 1209–1912", "นิทรรศการ GI (รอยืนยัน)"], en: ["Rooms 1209–1912", "GI Venue TBA"] },
    },
    {
      id: "B5",
      x: 3,
      y: 4,
      w: 18,
      h: 16,
      cat: "academic",
      color: "#7c3aed",
      shortName: { th: "อาคาร 5", en: "Building 5" },
      name: { th: "อาคาร 5 (Building 5)", en: "Building 5" },
      desc: {
        th: "อาคารเรียนด้านทิศตะวันตกของสนามกลาง ประกอบด้วยห้องพยาบาล ชั้นเรียน และห้องพักอาจารย์",
        en: "Western academic wing overlooking the sports field with infirmary, homerooms, and language classrooms.",
      },
      floors: {
        th: [
          "ชั้น 1: ห้องพยาบาล และห้องเรียนระดับปฐมวัย",
          "ชั้น 2–4: ห้องเรียน และห้องพักอาจารย์",
          "ชั้น 5: สาขาวิชาภาษาตะวันออก",
        ],
        en: [
          "Fl. 1: Campus Infirmary & Pre-school",
          "Fl. 2–4: General Classrooms & Faculty Offices",
          "Fl. 5: Eastern Languages Department",
        ],
      },
      tags: { th: ["ห้อง 522–557", "อาคารเรียน"], en: ["Rooms 522–557", "Academic Wing"] },
    },
    {
      id: "B6",
      x: 3,
      y: 23,
      w: 18,
      h: 12,
      cat: "academic",
      color: "#db2777",
      shortName: { th: "อาคาร 6", en: "Building 6" },
      name: { th: "อาคาร 6 (Building 6)", en: "Building 6" },
      desc: {
        th: "อาคารปฏิบัติการศิลปะและห้องเรียนประจำกลุ่มสาระศิลปศึกษา",
        en: "Studio art classrooms and creative workshop spaces on the west side of campus.",
      },
      floors: {
        th: ["ชั้น 1–3: ห้องปฏิบัติการศิลปะและห้องเรียน (61X–63X)"],
        en: ["Fl. 1–3: Art Studios & Classrooms (61X–63X)"],
      },
      tags: { th: ["ห้อง 61X–63X", "ศิลปะ"], en: ["Rooms 61X–63X", "Art Labs"] },
    },
    {
      id: "B2",
      x: 3,
      y: 38,
      w: 18,
      h: 14,
      cat: "academic",
      color: "#2563eb",
      shortName: { th: "อาคาร 2", en: "Building 2" },
      name: { th: "อาคาร 2 (Building 2)", en: "Building 2" },
      desc: {
        th: "อาคารปฏิบัติการงานพื้นฐานอาชีพ การโรงแรม เกษตร และทัศนศิลป์",
        en: "Home economics, hospitality, visual arts, and VADD studio classrooms.",
      },
      floors: {
        th: [
          "ชั้น 1: ปฏิบัติการอาหาร การโรงแรม และเกษตร",
          "ชั้น 2: ห้องเรียนและห้องพักอาจารย์",
          "ชั้น 3: สาขาทัศนศิลป์และ VADD",
        ],
        en: [
          "Fl. 1: Culinary, Hospitality & Applied Trades Workshops",
          "Fl. 2: Classrooms & Faculty Offices",
          "Fl. 3: Visual Arts & VADD Studios",
        ],
      },
      tags: { th: ["ห้อง 21X–23X", "ปฏิบัติการศิลป์"], en: ["Rooms 21X–23X", "Visual Arts"] },
    },
    {
      id: "SP",
      x: 66,
      y: 3,
      w: 31,
      h: 13,
      cat: "campus",
      color: "#52525b",
      shortName: { th: "ศูนย์กีฬาและสุขภาพ", en: "Sports & Health Center" },
      name: { th: "ศูนย์ส่งเสริมพัฒนากีฬาและสุขภาพ", en: "Sports & Health Promotion Center" },
      desc: {
        th: "ศูนย์กีฬาและสุขภาพครบวงจรทางทิศตะวันออกเฉียงเหนือของโรงเรียน",
        en: "Indoor aquatic, fitness, and athletic training complex at the northeast corner of campus.",
      },
      floors: {
        th: [
          "ชั้น 1: สระว่ายน้ำ",
          "ชั้น 2: ศูนย์ฟิตเนส",
          "ชั้น 3: ห้องเรียน",
        ],
        en: [
          "Fl. 1: Swimming Pool",
          "Fl. 2: Fitness Center",
          "Fl. 3: Physical Education Classrooms",
        ],
      },
      tags: { th: ["ห้อง 731", "กีฬาและสุขภาพ"], en: ["Zone 731", "Athletics"] },
    },
    {
      id: "B9",
      x: 70,
      y: 19,
      w: 27,
      h: 16,
      cat: "academic",
      color: "#d97706",
      shortName: { th: "อาคาร 9 และ 10", en: "Buildings 9 & 10" },
      name: { th: "อาคาร 9 และ อาคาร 10", en: "Buildings 9 & 10" },
      desc: {
        th: "อาคารเรียน 2 ชั้นทางด้านตะวันออกของสนามกีฬา",
        en: "Two-story twin classroom wings lining the east side of the central sports field.",
      },
      floors: {
        th: [
          "อาคาร 9 (911–923): ห้องเรียน 2 ชั้น",
          "อาคาร 10 (1011–1023): ห้องเรียน 2 ชั้น",
        ],
        en: [
          "Building 9 (911–923): 2-Story Classrooms",
          "Building 10 (1011–1023): 2-Story Classrooms",
        ],
      },
      tags: { th: ["ห้อง 911–1023", "อาคารเรียน"], en: ["Rooms 911–1023", "East Wing"] },
    },
    {
      id: "SK",
      x: 25,
      y: 42,
      w: 25,
      h: 11,
      cat: "academic",
      color: "#ca8a04",
      shortName: { th: "อาคารศูนย์ศักยวิโรฒ", en: "Sakkayawirot" },
      name: { th: "อาคารศูนย์ศักยวิโรฒ (Sakkayawirot Building)", en: "Sakkayawirot Building" },
      desc: {
        th: "ศูนย์สาธิตการศึกษาพิเศษและห้องเรียนเฉพาะทางใกล้ลานน้ำพุกลาง",
        en: "Special Education Demonstration Center and classrooms facing the courtyard plaza.",
      },
      floors: {
        th: ["ห้อง 811–814: ศูนย์สาธิตการศึกษาพิเศษและห้องเรียน"],
        en: ["Rooms 811–814: Special Education Demonstration Center"],
      },
      tags: { th: ["ห้อง 811–814", "ศูนย์ศักยวิโรฒ"], en: ["Rooms 811–814", "Center"] },
    },
    {
      id: "CH",
      x: 54,
      y: 42,
      w: 43,
      h: 11,
      cat: "campus",
      color: "#16a34a",
      shortName: { th: "อาคารเฉลิมพระเกียรติฯ", en: "Chalermphrakiat" },
      name: { th: "อาคารเฉลิมพระเกียรติฯ (Chalermphrakiat Building)", en: "Chalermphrakiat Building" },
      desc: {
        th: "อาคารอเนกประสงค์ด้านหน้าโรงเรียน ประกอบด้วยโรงอาหาร จุดต้อนรับ ดนตรี นาฏศิลป์ โรงยิม และหลักสูตรนานาชาติ",
        en: "Front multi-purpose building housing the school canteen, reception, performing arts, gymnasium, and International Program.",
      },
      floors: {
        th: [
          "ชั้น 1 / M: โรงอาหาร โถงต้อนรับ และสมาคมผู้ปกครองและครู (PTA)",
          "ชั้น 2–3: ดนตรี นาฏศิลป์ และโรงยิมเนเซียม",
          "ชั้น 4–9: สำนักงานและห้องเรียนหลักสูตรนานาชาติ (SPIP)",
        ],
        en: [
          "Fl. 1 / M: Canteen, Reception & PTA Lounge",
          "Fl. 2–3: Performing Arts, Music & Gymnasium",
          "Fl. 4–9: International Program (SPIP) Classrooms",
        ],
      },
      tags: { th: ["ห้อง 32XX–39XX", "โถงต้อนรับและโรงอาหาร"], en: ["Rooms 32XX–39XX", "Reception & Canteen"] },
    },
  ],
};

export const FAQ = [
  {
    q: {
      th: "วิชาเอกวิทยาศาสตร์นวัตกรรมทางการแพทย์ (GI) คืออะไร?",
      en: "What is the Global Health Innovation (GI) major?",
    },
    a: {
      th: "GI คือวิชาเอกระดับมัธยมศึกษาตอนปลาย (ม.4–ม.6) ของโรงเรียนสาธิตมหาวิทยาลัยศรีนครินทรวิโรฒ ประสานมิตร (ฝ่ายมัธยม) กรุงเทพฯ ที่บูรณาการวิทยาศาสตร์การแพทย์ นวัตกรรมสุขภาพ และการเรียนรู้แบบสหวิทยาการ มีนักเรียนประมาณ 50 คนต่อรุ่น",
      en: "Global Health Innovation (GI) is an upper-secondary (M.4–M.6) major at Srinakharinwirot University Prasarnmit Demonstration School (Secondary) in Bangkok. It brings together medical science, health innovation, and interdisciplinary inquiry, with about 50 students per year.",
    },
  },
  {
    q: {
      th: "การเข้าชมงานแบบกลุ่มคืออะไร และลงทะเบียนอย่างไร?",
      en: "How does Guided Group Entry work, and how many visitors can join one pass?",
    },
    a: {
      th: "งาน GI Open House 2027 เปิดให้เข้าชมฟรีแบบเป็นกลุ่มตามรอบ (รอบเช้าหรือรอบบ่าย) โดยสามารถลงทะเบียนล่วงหน้า 1–5 คนต่อ 1 กลุ่ม เพื่อรับรหัสผ่าน 6 หลักสำหรับแสดงที่จุดเช็คอิน",
      en: "Admission is free. Visitors tour the GI exhibition together in guided groups across either the Morning or Afternoon group window. You can register 1 to 5 visitors on a single reservation to receive one shared 6-character pass code.",
    },
  },
  {
    q: {
      th: "งานจัดวันใด เปิดลงทะเบียนเมื่อใด และห้องจัดกิจกรรมจะประกาศเมื่อใด?",
      en: "When is the Open House, when is registration open, and when will room numbers be confirmed?",
    },
    a: {
      th: "งาน SPSM Open House 2027 (Blue Ocean) จัดขึ้นในวันอาทิตย์ที่ 24 มกราคม 2570 สำหรับนักเรียนชั้น ป.6–ม.3 และผู้สนใจ โดยเปิดลงทะเบียนเข้าร่วมงานและสมัครแข่งขันของโรงเรียนระหว่างวันที่ 8 ธ.ค. 2569 – 15 ม.ค. 2570 (ทาง home.e-spsm.online) ส่วนเวลาเข้าชมแต่ละรอบและหมายเลขห้องจัดแสดงของวิชาเอก GI ในอาคารวิทยวิโรฒจะประกาศเพิ่มเติมทาง Instagram @gi.spsm",
      en: "SPSM Open House 2027 (Blue Ocean) takes place on Sunday, January 24, 2027 for P.6–M.3 students and interested visitors. Official school event and competition registration runs from December 8, 2026 to January 15, 2027 (via home.e-spsm.online). Exact GI entry round times and Witthayawirot Building room numbers will be confirmed soon on Instagram @gi.spsm.",
    },
  },
  {
    q: {
      th: "ต้องนำอะไรมาแสดงในวันงาน?",
      en: "What should our group bring on the day of the event?",
    },
    a: {
      th: "เพียงบันทึกภาพบัตรผ่าน PNG หรือจดรหัส 6 หลักมาแสดงที่จุดเช็คอิน GI เพื่อยืนยันสิทธิ์และเดินชมพร้อมกลุ่มนำชม",
      en: "Simply save your Pass PNG or bring your 6-character pass code to the GI Check-In Desk to join your guided group.",
    },
  },
  {
    q: {
      th: "การเดินทางมายังโรงเรียนสาธิต มศว ประสานมิตร (ฝ่ายมัธยม)",
      en: "How do we travel to SWU Prasarnmit Secondary Campus?",
    },
    a: {
      th: "โรงเรียนตั้งอยู่ที่ 176 ซอยสุขุมวิท 23 เดินทางสะดวกด้วย BTS อโศก (ทางออก 3), MRT สุขุมวิท / เพชรบุรี, Airport Rail Link มักกะสัน หรือเรือคลองแสนแสบท่าประสานมิตร",
      en: "Campus address: 176 Sukhumvit Soi 23, Watthana, Bangkok. Reachable via BTS Asok (Exit 3), MRT Sukhumvit or Phetchaburi, Airport Rail Link Makkasan, or the Khlong Saen Saep boat at Prasanmit Pier.",
    },
  },
];

export const NEWS = [
  {
    id: "openhouse-2027-registration",
    featured: true,
    category: "openhouse",
    date: { en: "Sun, 24 Jan 2027", th: "อา. 24 ม.ค. 2570" },
    title: {
      en: "Save the date: SPSM Open House 2027 “Blue Ocean” is on January 24, 2027",
      th: "ปักหมุดวันงาน SPSM Open House 2027 “Blue Ocean” วันอาทิตย์ที่ 24 มกราคม 2570",
    },
    summary: {
      en: "Join us at SWU Prasarnmit Secondary on Sunday, January 24, 2027 (for P.6–M.3 students and interested visitors). Official school event & competition registration runs Dec 8, 2026 – Jan 15, 2027. Reserve your free GI guided group pass (1–5 visitors) now — exact round times and Witthayawirot room numbers coming soon.",
      th: "พบกันวันอาทิตย์ที่ 24 มกราคม 2570 ณ โรงเรียนสาธิต มศว ประสานมิตร (ฝ่ายมัธยม) สำหรับนักเรียนชั้น ป.6–ม.3 และผู้สนใจ เปิดลงทะเบียนเข้าร่วมงานและสมัครแข่งขันของโรงเรียนวันที่ 8 ธ.ค. 2569 – 15 ม.ค. 2570 และสามารถจองบัตรผ่านเข้าชมนิทรรศการ GI แบบกลุ่มฟรี (1–5 ท่าน) ได้เลย โดยเวลาแต่ละรอบและห้องในอาคารวิทยวิโรฒจะประกาศเพิ่มเติมเร็ว ๆ นี้",
    },
    href: "/openhouse#register",
    cta: { en: "Reserve your pass →", th: "ลงทะเบียนรับบัตรผ่าน →" },
  },
  {
    id: "student-showcases-tba",
    featured: false,
    category: "openhouse",
    date: { en: "Jan 24, 2027", th: "24 ม.ค. 2570" },
    title: {
      en: "Student showcases & exhibition floor plan to be announced",
      th: "เตรียมประกาศรายชื่อโครงงานนักเรียนและผังห้องนิทรรศการ",
    },
    summary: {
      en: "Detailed student projects, interactive stations, and room numbers inside Witthayawirot Building will be published here closer to the Open House date.",
      th: "รายละเอียดผลงานนักเรียน สถานีกิจกรรม และหมายเลขห้องภายในอาคารวิทยวิโรฒจะประกาศเพิ่มเติมที่หน้านี้เมื่อใกล้ถึงวันจัดงาน",
    },
    href: "/about#showcases",
    cta: { en: "Explore showcases →", th: "ดูผลงานนักเรียน →" },
  },
  {
    id: "community-channels",
    featured: false,
    category: "community",
    date: { en: "Ongoing", th: "เปิดรับต่อเนื่อง" },
    title: {
      en: "Join the GI LINE OpenChat & follow @gi.spsm for live updates",
      th: "เข้าร่วม LINE OpenChat และติดตาม @gi.spsm เพื่อรับข่าวสารล่าสุด",
    },
    summary: {
      en: "Have questions about M.4 admissions, coursework, or Open House schedules? Connect with GI students and teachers via LINE OpenChat (เอกจี๋ จี ไอ (GI)), Facebook, or Instagram.",
      th: "มีคำถามเรื่องการรับสมัคร ม.4 แผนการเรียน หรือตารางงาน Open House สามารถพูดคุยกับรุ่นพี่และอาจารย์ได้ทาง LINE OpenChat (เอกจี๋ จี ไอ (GI)), Facebook และ Instagram",
    },
    href: "/faq",
    cta: { en: "Read the FAQ →", th: "อ่านคำถามที่พบบ่อย →" },
  },
  {
    id: "four-cohorts",
    featured: false,
    category: "major",
    date: { en: "Gen 1–4", th: "รุ่น 1–4" },
    title: {
      en: "Four cohorts of Global Health Innovation at SWU Prasarnmit",
      th: "4 รุ่นแห่งการเรียนรู้วิชาเอก Global Health Innovation",
    },
    summary: {
      en: "With around 50 students per year across M.4–M.6, GI continues to bring together medical science, health innovation, and interdisciplinary inquiry.",
      th: "ด้วยนักเรียนประมาณ 50 คนต่อรุ่นในระดับ ม.4–M.6 วิชาเอก GI ยังคงบูรณาการวิทยาศาสตร์การแพทย์ นวัตกรรมสุขภาพ และการเรียนรู้แบบสหวิทยาการอย่างต่อเนื่อง",
    },
    href: "/about",
    cta: { en: "About the major →", th: "เกี่ยวกับวิชาเอก →" },
  },
];
