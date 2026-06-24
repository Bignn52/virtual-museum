export interface Artifact {
  id: number;
  code?: string;
  name: string;
  nameEn?: string;
  period: string;
  periodEn?: string;
  material: string;
  materialEn?: string;
  size: string;
  description: string;
  descriptionEn?: string;
  image: string;
  model: string;
  models?: string[];
  category: string;
  categoryEn?: string;
  location: string;
  locationEn?: string;
}

export const artifacts: Artifact[] = [
  {
    id: 1,
    name: "ภาชนะดินเผา", nameEn: "Earthenware Vessel",
    period: "ก่อนประวัติศาสตร์", periodEn: "Prehistoric",
    material: "ดินเผา", materialEn: "Earthenware",
    size: "ปาก 16.5 ซม. สูง 15 ซม.",
    description: "ทรงหม้อก้อนกลม ประทับลายเชือกทาบ", descriptionEn: "Round pot with cord-marked pattern.",
    image: "/images/artifacts/1.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/1.glb",
    category: "เครื่องปั้นดินเผา", categoryEn: "Pottery",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 2,
    name: "ภาชนะดินเผา", nameEn: "Earthenware Vessel",
    period: "ก่อนประวัติศาสตร์", periodEn: "Prehistoric",
    material: "ดินเผา", materialEn: "Earthenware",
    size: "ปาก 8.8 ซม. สูง 9.7 ซม.",
    description: "ทรงหม้อก้อนกลม ประทับลายเชือกทาบ", descriptionEn: "Round pot with cord-marked pattern.",
    image: "/images/artifacts/2.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/2.glb",
    category: "เครื่องปั้นดินเผา", categoryEn: "Pottery",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 3,
    name: "ภาชนะดินเผา", nameEn: "Earthenware Vessel",
    period: "ก่อนประวัติศาสตร์", periodEn: "Prehistoric",
    material: "ดินเผา", materialEn: "Earthenware",
    size: "ปาก 16.5 ซม. สูง 12.8 ซม.",
    description: "ทรงคล้ายชาม ก้นกลม ประทับลายเชือกทาบ", descriptionEn: "Bowl-like vessel, round bottom, cord-marked.",
    image: "/images/artifacts/3.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/3.glb",
    category: "เครื่องปั้นดินเผา", categoryEn: "Pottery",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 4,
    name: "พระพุทธรูปโลหะ", nameEn: "Metal Buddha Statue",
    period: "รัตนโกสินทร์", periodEn: "Rattanakosin",
    material: "โลหะ", materialEn: "Metal",
    size: "หน้าตัก 9.5 ซม. สูง 20.5 ซม.",
    description: "พระพุทธรูปปางมารวิชัย นั่งบนฐานบัว", descriptionEn: "Buddha in Subduing Mara posture on lotus base.",
    image: "/images/artifacts/4.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/4.glb",
    category: "พระพุทธรูป", categoryEn: "Buddha Statue",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 5,
    name: "พระพุทธรูปโลหะ", nameEn: "Metal Buddha Statue",
    period: "รัตนโกสินทร์", periodEn: "Rattanakosin",
    material: "โลหะ", materialEn: "Metal",
    size: "หน้าตัก 5.8 ซม. สูง 17.4 ซม.",
    description: "พระพุทธรูปปางมารวิชัย นั่งบนฐานบัว", descriptionEn: "Buddha in Subduing Mara posture on lotus base.",
    image: "/images/artifacts/5.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/5.glb",
    category: "พระพุทธรูป", categoryEn: "Buddha Statue",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 6,
    name: "ไหดินเผาเคลือบ", nameEn: "Glazed Earthenware Jar",
    period: "รัตนโกสินทร์", periodEn: "Rattanakosin",
    material: "ดินเผาเคลือบ", materialEn: "Glazed Earthenware",
    size: "ปาก 10.5 ซม. สูง 15.5 ซม.",
    description: "ไหปากเตี้ย เคลือบสีเขียวมะกอก", descriptionEn: "Short-necked jar, olive green glaze.",
    image: "/images/artifacts/6.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/6.glb",
    category: "ภาชนะ", categoryEn: "Container",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 7,
    name: "ภาชนะดินเผา", nameEn: "Earthenware Vessel",
    period: "ก่อนประวัติศาสตร์", periodEn: "Prehistoric",
    material: "ดินเผา", materialEn: "Earthenware",
    size: "ปาก 8.6 ซม. สูง 8.3 ซม.",
    description: "ทรงคล้ายชาม ก้นกลม ประทับลายเชือกทาบ", descriptionEn: "Bowl-like vessel, round bottom, cord-marked.",
    image: "/images/artifacts/7.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/7.glb",
    category: "เครื่องปั้นดินเผา", categoryEn: "Pottery",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 8,
    name: "ภาชนะดินเผา", nameEn: "Earthenware Vessel",
    period: "ก่อนประวัติศาสตร์", periodEn: "Prehistoric",
    material: "ดินเผา", materialEn: "Earthenware",
    size: "ปาก 11.5 ซม. สูง 12 ซม.",
    description: "ทรงหม้อก้นกลม ประทับลายเชือกทาบ", descriptionEn: "Round pot with cord-marked pattern.",
    image: "/images/artifacts/8.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/8.glb",
    category: "เครื่องปั้นดินเผา", categoryEn: "Pottery",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 9,
    name: "ภาชนะดินเผา", nameEn: "Earthenware Vessel",
    period: "ก่อนประวัติศาสตร์", periodEn: "Prehistoric",
    material: "ดินเผา", materialEn: "Earthenware",
    size: "ปาก 13.5 ซม. สูง 7.3 ซม.",
    description: "ทรงชาม ก้นกลม ประทับลายเชือกทาบ", descriptionEn: "Bowl, round bottom, cord-marked pattern.",
    image: "/images/artifacts/9.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/9.glb",
    category: "เครื่องปั้นดินเผา", categoryEn: "Pottery",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 10,
    name: "ภาชนะดินเผา", nameEn: "Earthenware Vessel",
    period: "ก่อนประวัติศาสตร์", periodEn: "Prehistoric",
    material: "ดินเผา", materialEn: "Earthenware",
    size: "ปาก 9.2 ซม. สูง 7.7 ซม.",
    description: "ทรงหม้อก้นกลม ประทับลายเชือกทาบ", descriptionEn: "Round pot with cord-marked pattern.",
    image: "/images/artifacts/10.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/10.glb",
    category: "เครื่องปั้นดินเผา", categoryEn: "Pottery",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 11,
    name: "ศิลาจารึกพระมหาพรหมเทโวโพธิสัตว์", nameEn: "Phra Maha Brahma Thewo Bodhisattva Inscription",
    period: "ศิลปะล้านช้าง พ.ศ.2175", periodEn: "Lan Xang Art, 1632 AD",
    material: "หินทราย", materialEn: "Sandstone",
    size: "สูง 50 ซม. กว้าง 62 ซม. หนา 15 ซม.",
    description: "ศิลาจารึกทรงใบเสมา จารึกด้วยอักษรธรรมอีสาน ภาษาไทย", descriptionEn: "Sema-shaped inscription with Isan Dhamma script.",
    image: "/images/artifacts/11.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/11.glb",
    category: "ศิลาจารึก", categoryEn: "Inscription",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 12,
    name: "ไหดินเผาเคลือบ", nameEn: "Glazed Earthenware Jar",
    period: "รัตนโกสินทร์", periodEn: "Rattanakosin",
    material: "ดินเผาเคลือบ", materialEn: "Glazed Earthenware",
    size: "ปากกว้าง 8 ซม. สูง 21 ซม.",
    description: "ไหลำตัวป่องมีส้น เคลือบสีน้ำตาล", descriptionEn: "Bulbous jar with heel, brown glaze.",
    image: "/images/artifacts/12.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/12.glb",
    category: "ภาชนะ", categoryEn: "Container",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 13,
    name: "ไหดินเผา", nameEn: "Earthenware Jar",
    period: "รัตนโกสินทร์", periodEn: "Rattanakosin",
    material: "ดินเผา", materialEn: "Earthenware",
    size: "ปากกว้าง 18.7 ซม. สูง 27.2 ซม.",
    description: "ไหปากบาน เคลือบสีน้ำตาล", descriptionEn: "Flared mouth jar, brown glaze.",
    image: "/images/artifacts/13.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/13.glb",
    category: "ภาชนะ", categoryEn: "Container",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 14,
    name: "ไหสองหูเคลือบสีน้ำตาล", nameEn: "Brown Glazed Two-eared Jar",
    period: "รัตนโกสินทร์", periodEn: "Rattanakosin",
    material: "ดินเผาเคลือบ", materialEn: "Glazed Earthenware",
    size: "ปากกว้าง 10.3 ซม. สูง 21.1 ซม.",
    description: "ไหสองหู ปากบาน เคลือบสีน้ำตาล", descriptionEn: "Two-eared jar, flared mouth, brown glaze.",
    image: "/images/artifacts/14.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/14.glb",
    category: "ภาชนะ", categoryEn: "Container",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 15,
    name: "คนโท", nameEn: "Pitcher",
    period: "รัตนโกสินทร์", periodEn: "Rattanakosin",
    material: "ดินเผาเคลือบ", materialEn: "Glazed Earthenware",
    size: "ปากกว้าง 5.3 ซม. สูง 16.5 ซม.",
    description: "คนโทเคลือบสีน้ำตาล", descriptionEn: "Brown glazed pitcher.",
    image: "/images/artifacts/15.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/15.glb",
    category: "ภาชนะ", categoryEn: "Container",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 16,
    name: "-", nameEn: "-",
    period: "-", periodEn: "-",
    material: "-", materialEn: "-",
    size: "-",
    description: "-", descriptionEn: "-",
    image: "/images/artifacts/16.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/16.glb",
    category: "โบราณวัตถุ", categoryEn: "Artifact",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 17,
    name: "ไหดินเผาเคลือบ", nameEn: "Glazed Earthenware Jar",
    period: "รัตนโกสินทร์", periodEn: "Rattanakosin",
    material: "ดินเผาเคลือบ", materialEn: "Glazed Earthenware",
    size: "ปากกว้าง 10 ซม. สูง 16.8 ซม.",
    description: "ไห ไหล่ตกแต่งด้วยวงแหวนซ้อน", descriptionEn: "Jar with overlapping rings decoration on the shoulder.",
    image: "/images/artifacts/17.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/17.glb",
    category: "ภาชนะ", categoryEn: "Container",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 18,
    name: "ชามดินเผาเคลือบ", nameEn: "Glazed Earthenware Bowl",
    period: "รัตนโกสินทร์", periodEn: "Rattanakosin",
    material: "ดินเผาเคลือบ", materialEn: "Glazed Earthenware",
    size: "ปากกว้าง 13.2 ซม. สูง 5.4 ซม.",
    description: "ชามเขียนลายสีดำใต้เคลือบ ตรงกลางเป็นลายดอกไม้ 4 กลีบ", descriptionEn: "Underglaze black floral pattern bowl.",
    image: "/images/artifacts/18.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/18.glb",
    category: "ภาชนะ", categoryEn: "Container",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 19,
    code: "กศช.053",
    name: "กล้องยาสูบดินเผา", nameEn: "Earthenware Tobacco Pipe",
    period: "รัตนโกสินทร์", periodEn: "Rattanakosin",
    material: "ดินเผา", materialEn: "Earthenware",
    size: "ปากกว้าง 3.7 ซม. ยาว 7.5 ซม.",
    description: "กล้องยาสูบเบ้ากลม ส่วนก้านทำเป็นลายเส้น ปลายหงอนมีการเจาะรู", descriptionEn: "Tobacco pipe with line patterns and a hole at the tip.",
    image: "/images/artifacts/19.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/19.glb",
    category: "เครื่องใช้", categoryEn: "Utensil",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 20,
    code: "กศช.054",
    name: "กล้องยาสูบดินเผา", nameEn: "Earthenware Tobacco Pipe",
    period: "รัตนโกสินทร์", periodEn: "Rattanakosin",
    material: "ดินเผา", materialEn: "Earthenware",
    size: "ปากกว้าง 3 ซม. ยาว 7.2 ซม.",
    description: "กล้องยาสูบเบ้ากลม ลำตัวมีลาย ส่วนก้านทำเป็นลายเส้น", descriptionEn: "Tobacco pipe with round bowl and lined stem.",
    image: "/images/artifacts/20.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/20.glb",
    category: "เครื่องใช้", categoryEn: "Utensil",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 21,
    code: "กศช.054",
    name: "ชามดินเผาเคลือบ", nameEn: "Glazed Earthenware Bowl",
    period: "รัตนโกสินทร์", periodEn: "Rattanakosin",
    material: "ดินเผาเคลือบ", materialEn: "Glazed Earthenware",
    size: "ปากกว้าง 13.2 ซม. สูง 5.4 ซม.",
    description: "ชามเขียนลายสีดำใต้เคลือบ ตรงกลางลายดอกไม้ 4 กลีบ", descriptionEn: "Underglaze black floral pattern bowl.",
    image: "/images/artifacts/21.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/21.glb",
    category: "ภาชนะ", categoryEn: "Container",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 22,
    name: "ชามดินเผา", nameEn: "Earthenware Bowl",
    period: "ก่อนประวัติศาสตร์", periodEn: "Prehistoric",
    material: "ดินเผา", materialEn: "Earthenware",
    size: "ปากกว้าง 9.3 ซม. สูง 3.9 ซม.",
    description: "ชามขนาดเล็ก มีเชิง", descriptionEn: "Small bowl with foot.",
    image: "/images/artifacts/22.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/22.glb",
    category: "เครื่องปั้นดินเผา", categoryEn: "Pottery",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 23,
    name: "ชามดินเผาเคลือบ", nameEn: "Glazed Earthenware Bowl",
    period: "รัตนโกสินทร์", periodEn: "Rattanakosin",
    material: "ดินเผาเคลือบ", materialEn: "Glazed Earthenware",
    size: "ปากกว้าง 8 ซม. สูง 9 ซม.",
    description: "ชามลายคราม ลายพรรณพฤกษา", descriptionEn: "Blue and white bowl with floral pattern.",
    image: "/images/artifacts/23.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/23.glb",
    category: "ภาชนะ", categoryEn: "Container",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 24,
    name: "ชาม", nameEn: "Bowl",
    period: "สุโขทัย", periodEn: "Sukhothai",
    material: "ดินเผาเคลือบ", materialEn: "Glazed Earthenware",
    size: "ปากกว้าง 8 ซม. สูง 9 ซม.",
    description: "ชามทรงสูง ด้านนอกตกแต่งลายกลีบบัว", descriptionEn: "Tall bowl decorated with lotus petal patterns.",
    image: "/images/artifacts/24.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/24.glb",
    category: "ภาชนะ", categoryEn: "Container",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 25,
    name: "ตลับดินเผาเคลือบ", nameEn: "Glazed Earthenware Casket",
    period: "รัตนโกสินทร์", periodEn: "Rattanakosin",
    material: "ดินเผาเคลือบ", materialEn: "Glazed Earthenware",
    size: "ปากกว้าง 6.1 ซม. สูง 3.5 ซม.",
    description: "ตลับไม่มีฝา ลายกลีบมะเฟือง เคลือบสีเขียว", descriptionEn: "Green glazed casket without lid, starfruit petal pattern.",
    image: "/images/artifacts/25.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/25.glb",
    category: "ภาชนะ", categoryEn: "Container",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 26,
    name: "ตลับพร้อมฝา", nameEn: "Casket with Lid",
    period: "รัตนโกสินทร์", periodEn: "Rattanakosin",
    material: "ดินเผาเคลือบ", materialEn: "Glazed Earthenware",
    size: "ปากกว้าง 4.9 ซม. สูง 4.4 ซม.",
    description: "ตลับทรงกลม พร้อมฝา เขียนลาย สภาพฝาแตก", descriptionEn: "Round casket with painted lid (lid is broken).",
    image: "/images/artifacts/26.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/26.glb",
    category: "ภาชนะ", categoryEn: "Container",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 27,
    name: "กุณฑี", nameEn: "Kundi (Water Pourer)",
    period: "ทวารวดี", periodEn: "Dvaravati",
    material: "ดินเผา", materialEn: "Earthenware",
    size: "ปากกว้าง 3.9 ซม. สูง 12 ซม.",
    description: "ภาชนะกุณฑีสมัยทวารวดี", descriptionEn: "Dvaravati period water pourer.",
    image: "/images/artifacts/27.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/27.glb",
    category: "โบราณวัตถุ", categoryEn: "Artifact",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 28,
    name: "ลูกปัดแก้วและลูกปัดหิน", nameEn: "Glass and Stone Beads",
    period: "2,300–1,800 ปี", periodEn: "2,300-1,800 Years Ago",
    material: "แก้วและหิน", materialEn: "Glass and Stone",
    size: "-",
    description: "ลูกปัดสีเหลือง สีแดง สีส้ม สีน้ำเงิน รูปทรงกลมและทรงกระบอก", descriptionEn: "Yellow, red, orange, blue beads in round and cylindrical shapes.",
    image: "/images/artifacts/28.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/28.glb",
    models: ["https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/28.glb", "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/28.1.glb"],
    category: "เครื่องประดับ", categoryEn: "Accessory",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 29,
    name: "พระพุทธรูปปางมารวิชัย", nameEn: "Buddha Subduing Mara",
    period: "ล้านช้าง", periodEn: "Lan Xang",
    material: "สำริด", materialEn: "Bronze",
    size: "สูงรวมฐาน 19 ซม. หน้าตัก 12 ซม.",
    description: "พระพุทธรูปสำริด ปางมารวิชัย ฐานลายก้านต่อดอก", descriptionEn: "Bronze Buddha in Subduing Mara posture with floral base.",
    image: "/images/artifacts/29.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/29.glb",
    category: "พระพุทธรูป", categoryEn: "Buddha Statue",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  },
  {
    id: 30,
    name: "พระพุทธรูปสำริด", nameEn: "Bronze Buddha Statue",
    period: "รัตนโกสินทร์", periodEn: "Rattanakosin",
    material: "สำริด", materialEn: "Bronze",
    size: "หน้าตัก 19.4 ซม. สูง 45.5 ซม. ฐานกว้าง 28 ซม.",
    description: "พระพุทธรูปปางมารวิชัย นั่งบนฐานบัว รองรับด้วยฐานหกเหลี่ยม", descriptionEn: "Buddha in Subduing Mara posture on lotus and hexagonal base.",
    image: "/images/artifacts/30.jpg",
    model: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/30.glb",
    category: "พระพุทธรูป", categoryEn: "Buddha Statue",
    location: "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่", locationEn: "Wat Klang Sri Chiang Mai Museum"
  }
];
