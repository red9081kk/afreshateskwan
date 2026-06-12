import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

// Setup directories
const DATA_DIR = path.join(process.cwd(), "data");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Default initial data references
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");
const SHOWROOM_FILE = path.join(DATA_DIR, "showroom.json");
const BOUTIQUE_FILE = path.join(DATA_DIR, "boutique.json");

// Define seed data matches
const INITIAL_PRODUCTS = [
  {
    id: "prod-1",
    name: "مرتبة رويال الطبية الفاخرة",
    nameEn: "Royal Luxury Orthopedic Mattress",
    category: "مراتب",
    categoryEn: "Mattresses",
    description: "مرتبة طبية فائقة الجودة مصممة لدعم العمود الفقري وتوفير راحة مثالية بفضل تقنية النوابض المغلفة والقطن المغربي العضوي الممتاز.",
    descriptionEn: "Premium orthopedic mattress engineered for optimal spinal alignment, featuring pocket springs and organic Moroccan cotton casing.",
    price: 3400,
    features: [
      "نوابض مغلفة منفصلة لمنع نقل الحركة",
      "قماش قطني ناعم مضاد للحساسية والبكتيريا",
      "ارتفاع 30 سم لتجربة نوم فندقية خمس نجوم",
      "ضمان ممتد لمدة 10 سنوات"
    ],
    dimensions: "160x200 سم (متوفر بمقاسات أخرى)",
    customizable: true,
    iconName: "Bed"
  },
  {
    id: "prod-2",
    name: "مرتبة أسكاون سبريم لراحة الظهر",
    nameEn: "Askaoun Supreme Comfort Mattress",
    category: "مراتب",
    categoryEn: "Mattresses",
    description: "مرتبة نوم متوازنة الصلابة تجمع بين الميموري فوم الإيطالي واللاتكس الطبيعي، توفر تهوية ممتازة وراحة عميقة طوال الليل.",
    descriptionEn: "Highly resilient mattress combining Italian memory foam and natural latex, providing superior breathability and deeply restoring sleep.",
    price: 2800,
    features: [
      "طبقة ميموري فوم ذكية تتكيف مع حرارة وشكل الجسم",
      "لاتكس طبيعي لمرونة فائقة وتوزيع متساوي للوزن",
      "فتحات تهوية جانبية مستمرة",
      "قماش خارجي من ألياف الخيزران الطبيعية"
    ],
    dimensions: "180x200 سم (متوفر بمقاسات أخرى)",
    customizable: true,
    iconName: "Layers"
  },
  {
    id: "prod-3",
    name: "طقم وسائد الريش الفندقي الفاخر",
    nameEn: "Premium Hotel Feather Pillows Set",
    category: "وسائد ومستلزمات",
    categoryEn: "Pillows & Accessories",
    description: "طقم من وسادتين محشوتين بريش النعام الطبيعي الناعم والمايكرو فايبر الفاخر لتوفير توازن مذهل لراحة العنق والرأس.",
    descriptionEn: "Set of two pillows filled with luxurious down feathers and premium microfiber for unmatched neck support and sleeping comfort.",
    price: 450,
    features: [
      "حشوة طبيعية 100% معقمة ومغسولة عدة مرات",
      "غطاء داخلي وخارجي من القطن المصري ذو الـ 300 غرزة",
      "مقاومة للانضغاط ومصممة لتدوم طويلاً",
      "ارتفاع قابل للتعديل"
    ],
    dimensions: "50x70 سم",
    customizable: false,
    iconName: "Moon"
  },
  {
    id: "prod-4",
    name: "طقم صالون مغربي تقليدي كامل (الفراش والمساند)",
    nameEn: "Complete Traditional Moroccan Salon Set",
    category: "أفرشة صالونات",
    categoryEn: "Salon Bedding",
    description: "فراش صالون مغربي فاخر (بوجيج / طلميط) بتطريز مخملي دمشقي فاخر، يشمل الفراش العريض والوسائد المستطيلة والمساند الجانبية الدائرية.",
    descriptionEn: "Exquisite Moroccan Salon mattress (Tlamet) featuring velvet damask embroidery, complete with rectangular pillows and cylindrical headrests.",
    price: 1800,
    features: [
      "قماش مغربي ملكي مطرز بالخيوط الذهبية والحرير",
      "إسفنج ذو كثافة عالية (كثافة 33-35 ممتازة للجلسات الطويلة)",
      "غطاء قابل للنزع والغسيل بسهولة وسحابات غير مرئية",
      "تشمل 4 وسائد مريحة ومسند يد دائرية"
    ],
    dimensions: "مترين (تفصيل حسب رغبتكم بالسنتمتر)",
    customizable: true,
    iconName: "Sparkles"
  },
  {
    id: "prod-5",
    name: "فراش أورثوبيديك ميموري إضافي",
    nameEn: "Orthopedic Memory Foam Topper",
    category: "وسائد ومستلزمات",
    categoryEn: "Pillows & Accessories",
    description: "طبقة فراش علوية (توبر) بسماكة 7 سم لتعديل صلابة مرتبتك القديمة وتجربتها بأسلوب مريح وصحي تماماً دون الحاجة لشراء سرير جديد.",
    descriptionEn: "A premium 7cm memory foam mattress topper designed to rejuvenate your existing bed with conforming luxury orthopedic support.",
    price: 950,
    features: [
      "سماكة 7 سم ميموري فوم علاجي متكامل",
      "أربطة مرنة زاوية للتثبيت في المراتب السفلية",
      "غطاء ناعم شبكي بارد قابل للغسل",
      "يسهل لفه وحفظه أو نقله"
    ],
    dimensions: "160x200 سم",
    customizable: true,
    iconName: "Shield"
  }
];

const INITIAL_SHOWROOM_IMAGES = [
  {
    id: "show-1",
    image: "images/askaoun_showroom_main_1781243063805.jpg",
    titleAr: "صالة العرض الفاخرة بمراكش - الأحباس",
    titleEn: "Luxury Showroom Al-Habous Marrakesh",
    descAr: "صالة مجهزة بأجود عينات الإسفنج الطبي لراحة العمود الفقري ونقاط الضغط.",
    descEn: "Advanced showroom displaying ergonomic sleep options tuned to your spinal health."
  },
  {
    id: "show-2",
    image: "images/askaoun_showroom_workshop_1781243079212.jpg",
    titleAr: "خياطة وتطريز أشرطة الفراش يدوياً",
    titleEn: "Hand-Stitched Silk Pattern Quilting",
    descAr: "تفصيل وخياطة يدوية دقيقة للمقابض والأقمشة بأعلى درجات المراقبة والجودة.",
    descEn: "Traditional quilting and silk-tapestry stitching by professional local artisans."
  },
  {
    id: "show-3",
    image: "images/askaoun_showroom_detail_1781243092205.jpg",
    titleAr: "سرير مجهز بأغطية مطرزة دمشقية",
    titleEn: "Deluxe Moroccan Damask Velvet Set",
    descAr: "تنسيق متكامل للأفرشة مع الصالون المغربي الفاخر لإعطاء طابع أصيل مبهر.",
    descEn: "Ornate traditional velvet styles and colors fitting Marrakesh architectural beauty."
  }
];

const INITIAL_BOUTIQUE_IMAGES = [
  {
    id: "gallery-1",
    image: "images/askaoun_showroom_main_1781243063805.jpg",
    titleAr: "واجهة متجر أفرشة أسكاون بمراكش",
    titleEn: "Boutique Front - Afreshat Eskwan",
    descAr: "صالة عرض متكاملة للأفرشة الفاخرة والصالونات التقليدية بالأحباس",
    descEn: "Complete luxury mattress and boutique salon showroom at Al-Habous"
  },
  {
    id: "gallery-2",
    image: "images/askaoun_showroom_workshop_1781243079212.jpg",
    titleAr: "خياطة الأشرطة والمحاذاة اليدوية",
    titleEn: "Handcrafted Stitching & Finishing",
    descAr: "خياطون مغاربة محترفون يفصلون النسيج والصوف الطبيعي يدوياً وبدقة بالغة",
    descEn: "Professional Moroccan tailors styling and stitching luxury organic wool by hand"
  },
  {
    id: "gallery-3",
    image: "images/askaoun_showroom_detail_1781243092205.jpg",
    titleAr: "ترتيب الصالون المغربي الفاخر بلمسة دمشقية",
    titleEn: "Authentic Damascus Room Set",
    descAr: "صالونات مريحة تدعم الظهر ومزينة بتطريزات السيرما الذهبية الفارهة",
    descEn: "Ergonomic salons supporting back postures styled with gold embroidery"
  },
  {
    id: "gallery-4",
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80",
    titleAr: "الوسائد الطبية فندقية الصنع ومضادة للحساسية",
    titleEn: "Hypoallergenic Orthopedic Pillows",
    descAr: "وسائد ريش ناعمة تلتف بلطف حول الرقبة لتخفيف تشنج العضلات والكتف",
    descEn: "Soft down-feather pillows supporting the cervical spine with cooling aeration"
  },
  {
    id: "gallery-5",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
    titleAr: "مراتب فندقية عالية الجودة",
    titleEn: "High-End Premium Bedding",
    descAr: "نوابض مغلفة ونظام تهوية دقيق لتجربة نوم لا مثيل لها",
    descEn: "Pocket springs and breathable materials for an unmatched deep sleeping cycle"
  },
  {
    id: "gallery-6",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=80",
    titleAr: "دقة التصنيع واختبار الكثافة والضغط",
    titleEn: "Density Testing & Inspection",
    descAr: "نختبر متانة المراتب والصلابة الطبية لضمان أقصى حماية واستدامة",
    descEn: "Strict testing of orthopedic support structures to guarantee lasting durability"
  },
  {
    id: "gallery-7",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80",
    titleAr: "تنسيق أقمشة الصالونات المغربية",
    titleEn: "Deluxe Moroccan Textiles",
    descAr: "مجموعة غنية من أقمشة البهجة والشانيل والحرير الفاخر لتزيين بيتك",
    descEn: "Rich assortment of luxurious Moroccan brocades, chenille, and fine silk"
  },
  {
    id: "gallery-8",
    image: "https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=600&q=80",
    titleAr: "أطقم سرائر وبياضات ناعمة",
    titleEn: "Embroidery Gold Detailing",
    descAr: "نقوش تقليدية فاخرة تضفي الدفء والأصالة المغربية على فراش نومك",
    descEn: "Golden threads bringing authentic warm Moroccan elegance directly to your room"
  },
  {
    id: "gallery-9",
    image: "https://images.unsplash.com/photo-1631049307244-70fc0de47ee7?auto=format&fit=crop&w=600&q=80",
    titleAr: "طبقات الميموري فوم المبردة",
    titleEn: "Cooling Memory Foam Layering",
    descAr: "رغوة ذكية باردة تتكيف مع درجات الحرارة المحيطة وتمنع حرارة الصيف",
    descEn: "Conforming memory foam preventing body heat entrapment for cool night comfort"
  },
  {
    id: "gallery-10",
    image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=600&q=80",
    titleAr: "صوف قطني مغربي بيئي وعضوي",
    titleEn: "100% Organic Cotton Elements",
    descAr: "ألياف من مزارع مغربية نقية وخالية تماماً من المكونات البترولية والمصنعة",
    descEn: "Cotton fibers directly from organic fields, absolutely biological and safe"
  },
  {
    id: "gallery-11",
    image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=600&q=80",
    titleAr: "صالة الاستقبال والمعاينة الفيزيائية",
    titleEn: "Client Lounge & Physical Inspection",
    descAr: "نستقبلكم بكل حب لتقوموا باختيار المكونات وحشوات الإسفنج بأنفسكم بمراكش",
    descEn: "We warmly welcome you to customize density values and select textiles in person"
  },
  {
    id: "gallery-12",
    image: "https://images.unsplash.com/photo-1520013817300-1f4c1db205e8?auto=format&fit=crop&w=600&q=80",
    titleAr: "تفصيل وتطريز الحواف بدقة بالغة",
    titleEn: "Premium Machine Seaming Area",
    descAr: "حواف متينة ومخيطة بغرز مضاعفة لمقاومة التمزيق والاستهلاك لسنوات طوال",
    descEn: "Double locked borders designed to stand intensive usage for up to 15 years"
  },
  {
    id: "gallery-13",
    image: "https://images.unsplash.com/photo-1554009975-d74653b849f1?auto=format&fit=crop&w=600&q=80",
    titleAr: "خطوط الخياطة الملونة وخيارات التصميم",
    titleEn: "Moroccan Classic Quilting Threads",
    descAr: "خيارات نسيجية ملوّنة تتناغم مع كلاسيكية صالونات المنازل المغربية والعربية",
    descEn: "Colorful tapestry and thread alternatives coordinating with Arabic home designs"
  },
  {
    id: "gallery-14",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6954?auto=format&fit=crop&w=600&q=80",
    titleAr: "مرحلة المعالجة الصحية للأقمشة والتعقيم بالحرارة",
    titleEn: "Dust-mite Heat Treatment Stage",
    descAr: "تعقيم كامل تحت درجات حرارة مرتفعة لإزالة الأتربة وضمان بيئة لمرضى الحساسية",
    descEn: "High-temperature treatment eradicating allergens and ensuring standard sleep"
  },
  {
    id: "gallery-15",
    image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80",
    titleAr: "مراتب أورثوبيديك صلبة ومتطورة لآلام الديسك",
    titleEn: "Hard Double-foam Ortho Mattresses",
    descAr: "بمواصفات تماثل الأسرة الطبية بالمستشفيات لدعم أسفل الظهر ومقاومة الانحناء",
    descEn: "Hospital grade firm support providing back relief and preventing spinal curve"
  },
  {
    id: "gallery-16",
    image: "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=600&q=80",
    titleAr: "تفصيل الوسائد المسندة والملحقات",
    titleEn: "Stitching Bolsters and Tailored Accents",
    descAr: "نصنع وسائد مخصصة للأرجل، مساند الظهر، وتوفر الراحة الصحية الكاملة",
    descEn: "Crafting customized cushions for legs, backs, to offer full orthopedic comfort"
  }
];

// Seed databases if empty or not existing
if (!fs.existsSync(PRODUCTS_FILE)) {
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(INITIAL_PRODUCTS, null, 2));
}
if (!fs.existsSync(SHOWROOM_FILE)) {
  fs.writeFileSync(SHOWROOM_FILE, JSON.stringify(INITIAL_SHOWROOM_IMAGES, null, 2));
}
if (!fs.existsSync(BOUTIQUE_FILE)) {
  fs.writeFileSync(BOUTIQUE_FILE, JSON.stringify(INITIAL_BOUTIQUE_IMAGES, null, 2));
}

// Helpers to read/write database files
const readDB = (filePath: string) => {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
  } catch (error) {
    return [];
  }
};

const writeDB = (filePath: string, data: any) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

// Middleware
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Serve uploaded assets static path
app.use("/uploads", express.static(UPLOADS_DIR));

// APIs
// GET Products
app.get("/api/products", (req, res) => {
  res.json(readDB(PRODUCTS_FILE));
});

// POST Add or Update Product
app.post("/api/products", (req, res) => {
  const product = req.body;
  const products = readDB(PRODUCTS_FILE);
  const existingIndex = products.findIndex((p: any) => p.id === product.id);
  
  if (existingIndex > -1) {
    products[existingIndex] = { ...products[existingIndex], ...product };
  } else {
    products.push(product);
  }
  
  writeDB(PRODUCTS_FILE, products);
  res.json({ success: true, product });
});

// DELETE Product
app.delete("/api/products/:id", (req, res) => {
  const { id } = req.params;
  const products = readDB(PRODUCTS_FILE);
  const filtered = products.filter((p: any) => p.id !== id);
  writeDB(PRODUCTS_FILE, filtered);
  res.json({ success: true });
});

// GET Showroom Gallery
app.get("/api/showroom", (req, res) => {
  res.json(readDB(SHOWROOM_FILE));
});

// POST Add Showroom Image
app.post("/api/showroom", (req, res) => {
  const imageItem = req.body;
  const showroom = readDB(SHOWROOM_FILE);
  showroom.push(imageItem);
  writeDB(SHOWROOM_FILE, showroom);
  res.json({ success: true, imageItem });
});

// DELETE Showroom Image
app.delete("/api/showroom/:id", (req, res) => {
  const { id } = req.params;
  const showroom = readDB(SHOWROOM_FILE);
  const filtered = showroom.filter((s: any) => s.id !== id);
  writeDB(SHOWROOM_FILE, filtered);
  res.json({ success: true });
});

// GET Boutique Gallery
app.get("/api/boutique", (req, res) => {
  res.json(readDB(BOUTIQUE_FILE));
});

// POST Add Boutique Image
app.post("/api/boutique", (req, res) => {
  const imageItem = req.body;
  const boutique = readDB(BOUTIQUE_FILE);
  boutique.push(imageItem);
  writeDB(BOUTIQUE_FILE, boutique);
  res.json({ success: true, imageItem });
});

// DELETE Boutique Image
app.delete("/api/boutique/:id", (req, res) => {
  const { id } = req.params;
  const boutique = readDB(BOUTIQUE_FILE);
  const filtered = boutique.filter((b: any) => b.id !== id);
  writeDB(BOUTIQUE_FILE, filtered);
  res.json({ success: true });
});

// POST Image Upload base64 decoding to file on-disk
app.post("/api/upload", (req, res) => {
  const { image } = req.body;
  if (!image || !image.startsWith("data:")) {
    return res.status(400).json({ error: "Invalid image format" });
  }

  try {
    // Parse base64
    const matches = image.match(/^data:image\/([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return res.status(400).json({ error: "Invalid base64 string" });
    }

    const type = matches[1];
    const buffer = Buffer.from(matches[2], "base64");
    
    const extension = type === "jpeg" ? "jpg" : type;
    const filename = `uploaded_${Date.now()}_${Math.floor(Math.random() * 1000)}.${extension}`;
    const filePath = path.join(UPLOADS_DIR, filename);

    fs.writeFileSync(filePath, buffer);
    const url = `/uploads/${filename}`;
    
    res.json({ success: true, url });
  } catch (error: any) {
    console.error("Upload error:", error);
    res.status(500).json({ error: "Failed to upload image" });
  }
});

// RESET database state to default arrays
app.post("/api/reset", (req, res) => {
  writeDB(PRODUCTS_FILE, INITIAL_PRODUCTS);
  writeDB(SHOWROOM_FILE, INITIAL_SHOWROOM_IMAGES);
  writeDB(BOUTIQUE_FILE, INITIAL_BOUTIQUE_IMAGES);
  res.json({ success: true });
});

// Vite middleware flow for full SPA integration in dev/prod modes
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
