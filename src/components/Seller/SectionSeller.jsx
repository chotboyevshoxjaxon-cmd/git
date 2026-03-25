import React, { useState } from "react";

const faqData = [
  {
    question: "Ro‘yxatdan o‘tish uchun qanday hujjatlar kerak?",
    answer: `Hujjatlar toʻplami saytda roʻyxatdan oʻtishning tanlangan turiga bogʻliq.

Yakka tartibdagi tadbirkorlar uchun kerak boʻladi:
• YTTni roʻyxatdan oʻtkazganlik toʻgʻrisidagi guvohnoma
• Pasport

MChJ va boshqa yuridik shaxslar uchun:
• Yuridik shaxsni roʻyxatdan oʻtkazish toʻgʻrisidagi bildirishnoma yoki guvohnoma
• Direktorni tayinlash toʻgʻrisidagi buyruq yoki qaror
• Pasport

Oʻz-oʻzini band qilgan shaxslar uchun:
• Oʻz-oʻzini band qiluvchi sifatida roʻyxatdan oʻtganlik toʻgʻrisidagi guvohnoma
• Pasport`,
  },
  {
    question: "Uzum Marketda komissiya qancha?",
    answer: `Komissiya tovar toifasiga va uning oʻlchamlariga bogʻliq.`,
  },
  {
    question: "Tovarlarni omborga topshirish kerakmi?",
    answer: `Bu ish sxemasiga bog‘liq.

FBO (Fulfillment by Operator) — marketpleys omboridan savdo  
FBS (Fulfillment by Seller) — sotuvchining omboridan savdo qilish.`,
  },
  {
    question: "Uzum Marketni qanday qilib komissioner sifatida kiritish mumkin?",
    answer: `Elektron soliq xizmatlari saytiga o‘ting.

• 'Yakka tartibdagi tadbirkorlar va o‘zini o‘zi band qilgan shaxslar uchun' bo‘limini tanlang  
• EDS orqali kabinetga kiring  
• 'YTT uchun komissionerlar roʻyxatini yaratish' xizmatini tanlang  
• Quyidagi ma’lumotlarni kiriting:

STIR/JShShIR XT: 309376127  
Kompaniya nomi: "Uzum Market" XT MChJ  
Shartnoma raqami: 0323714n  
MFO: 00974  
Hisob raqami: 20208000005504983001  
Shartnoma muddati: 31.12.2025  

Pastdagi qo‘shish tugmasini bosing.`,
  },
  {
    question:
      "Komissioner belgisi yo‘qligi sababli kartochkalar bloklanishini nima qilish kerak?",
    answer: `Soliq to‘lovchi kabinetida Uzum Market komissioner sifatida to‘g‘ri qo‘shilganligini tekshiring va biznesni qo‘llab-quvvatlash bilan bog‘laning.`,
  },
  {
    question: "Shartnoma sanasini qayerda ko‘rish mumkin?",
    answer: `Shaxsiy kabinetingiz → Shaxsiy ma’lumotlar bo‘limi → Shartnoma raqami yonida ko‘rish mumkin.`,
  },
  {
    question: "Uzum Market ombori qayerda joylashgan?",
    answer: `Ombor manzillari:

• Xonobod – Toshkent sh., Sergeli tumani, Qoʻyliq massivi, Xonobod ko‘chasi 2/1  
• Sergeli – Toshkent sh., Nilufar ko‘chasi, 77/7  
• Aeroport – Toshkent, 1-Oltinuku ko‘chasi, 24-ombor`,
  },
  {
    question: "18+ tovarlarni sotish mumkinmi?",
    answer: `Uzum Marketda 18+ kategoriya tovarlarini sotish taqiqlangan.`,
  },
];

const SectionSeller = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto mt-20 px-4">
      {faqData.map((item, index) => (
        <div key={index} className="border-b border-gray-300 py-6">
          
          <button
            onClick={() => toggleItem(index)}
            className="w-full flex justify-between items-center text-left"
          >
            <span className="text-2xl font-semibold text-gray-900">
              {item.question}
            </span>

            <span
              className={`text-2xl transition-transform duration-300 ${
                openIndex === index ? "rotate-180" : ""
              }`}
            >
              ⌄
            </span>
          </button>

          <div
            className={`transition-all duration-300 overflow-hidden ${
              openIndex === index
                ? "max-h-250 mt-4 opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <p className="text-gray-600 text-lg whitespace-pre-line">
              {item.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SectionSeller;
