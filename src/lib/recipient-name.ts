const FIRST_NAMES: { en: string; ar: string }[] = [
  { en: "Ahmed", ar: "احمد" },
  { en: "Mohamed", ar: "محمد" },
  { en: "Mahmoud", ar: "محمود" },
  { en: "Mostafa", ar: "مصطفى" },
  { en: "Youssef", ar: "يوسف" },
  { en: "Khaled", ar: "خالد" },
  { en: "Tarek", ar: "طارق" },
  { en: "Hassan", ar: "حسن" },
  { en: "Hussein", ar: "حسين" },
  { en: "Ibrahim", ar: "ابراهيم" },
  { en: "Amr", ar: "عمرو" },
  { en: "Karim", ar: "كريم" },
  { en: "Sherif", ar: "شريف" },
  { en: "Sayed", ar: "سيد" },
  { en: "Ramadan", ar: "رمضان" },
  { en: "Eman", ar: "ايمان" },
  { en: "Mona", ar: "منى" },
  { en: "Sara", ar: "سارة" },
  { en: "Nour", ar: "نور" },
  { en: "Heba", ar: "هبة" },
  { en: "Fatma", ar: "فاطمة" },
  { en: "Aya", ar: "اية" },
  { en: "Salma", ar: "سلمى" },
  { en: "Doaa", ar: "دعاء" },
  { en: "Reham", ar: "ريهام" },
  { en: "Asmaa", ar: "اسماء" },
  { en: "Walid", ar: "وليد" },
  { en: "Ashraf", ar: "اشرف" },
  { en: "Nader", ar: "نادر" },
  { en: "Samir", ar: "سمير" },
];

const LETTERS: { en: string; ar: string }[] = [
  { en: "A", ar: "ا" },
  { en: "B", ar: "ب" },
  { en: "T", ar: "ت" },
  { en: "G", ar: "ج" },
  { en: "H", ar: "ح" },
  { en: "K", ar: "خ" },
  { en: "D", ar: "د" },
  { en: "R", ar: "ر" },
  { en: "Z", ar: "ز" },
  { en: "S", ar: "س" },
  { en: "Sh", ar: "ش" },
  { en: "F", ar: "ف" },
  { en: "Q", ar: "ق" },
  { en: "K", ar: "ك" },
  { en: "L", ar: "ل" },
  { en: "M", ar: "م" },
  { en: "N", ar: "ن" },
  { en: "W", ar: "و" },
  { en: "Y", ar: "ي" },
  { en: "E", ar: "ع" },
];

function hash(value: string) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export type RecipientName = { en: string; ar: string };

export function getRecipientName(phone: string): RecipientName {
  const key = (phone || "").replace(/\D/g, "") || "0";
  const h1 = hash(key);
  const h2 = hash(`${key}#salt`);

  const first = FIRST_NAMES[h1 % FIRST_NAMES.length]!;
  const l1 = LETTERS[Math.floor(h1 / 97) % LETTERS.length]!;
  const l2 = LETTERS[h2 % LETTERS.length]!;
  const l3 = LETTERS[Math.floor(h2 / 89) % LETTERS.length]!;
  const len1 = 3 + (Math.floor(h1 / 13) % 3);
  const len2 = 3 + (Math.floor(h2 / 7) % 3);

  const star = (n: number) => "*".repeat(n);

  return {
    en: `${first.en} ${l1.en}${star(len1)} ${l2.en}${star(len2)}`,
    ar: `${first.ar} ${l1.ar}*** ${l2.ar}*** ${l3.ar}***`,
  };
}
