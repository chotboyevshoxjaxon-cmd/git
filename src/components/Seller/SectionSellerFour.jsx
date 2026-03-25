import React from "react";

const SectionSellerFour = () => {
  return (
    <div className="bg-[#EDEFF2] py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-[#7F4DFF]">
          Hamkorlar
        </h2>

        <h3 className="text-3xl font-bold text-center mt-4 mb-16">
          Biz haqimizda sotuvchilar nima deyishadi
        </h3>

        <div className="grid md:grid-cols-2 gap-10">

        
          <div className="bg-white rounded-[28px] p-12 shadow-sm">
            <div className="flex items-center gap-6 mb-10">
              <img
                src="https://seller.uzum.uz/_nuxt/avatar_andrey.DtNA_lgO.jpg"
                alt="Andrey Malaxov"
                className="w-24 h-24 rounded-full object-cover"
              />
              <div>
                <h4 className="text-2xl font-semibold">
                  Andrey Malaxov
                </h4>
                <p className="text-gray-500 text-lg mt-1">
                  Selfie brendining tijorat direktori
                </p>
              </div>
            </div>
            <hr className="mb-10 border-gray-200" />
            <p className="text-gray-800 leading-9 text-xl">
              Biz muntazam ravishda marketpleys aksiyalarida qatnashamiz,
              natijada darhol sotuvlar o‘sishini ko‘ramiz. Mijozlarning
              so‘rovlari va sharhlariga tezkor javob berish uchun Uzum
              Sellers ilovasidan ham faol foydalanamiz.
            </p>
          </div>

          
          <div className="bg-white rounded-[28px] p-12 shadow-sm">
            <div className="flex items-center gap-6 mb-10">
              <img
                src="https://seller.uzum.uz/_nuxt/avatar_artur.DuWOyTH5.jpg"
                alt="Artur Kim"
                className="w-24 h-24 rounded-full object-cover"
              />
              <div>
                <h4 className="text-2xl font-semibold">
                  Artur Kim
                </h4>
                <p className="text-gray-500 text-lg mt-1">
                  Uzum Marketda Texnomart do‘konlar tarmog‘i menejeri
                </p>
              </div>
            </div>
            <hr className="mb-10 border-gray-200" />
            <p className="text-gray-800 leading-9 text-xl">
              Biz Uzum Sellers ilovasidan faol foydalanamiz: uning intuitiv
              interfeysi tufayli tovar jo‘natishni rejalashtirish va savdo
              statistikasini o‘rganish qulay.
            </p>
          </div>

         
          <div className="bg-white rounded-[28px] p-12 shadow-sm">
            <div className="flex items-center gap-6 mb-10">
              <img
                src="https://seller.uzum.uz/_nuxt/avatar_ozod.CKdzBumu.jpg"
                alt="Ozod Hasanov"
                className="w-24 h-24 rounded-full object-cover"
              />
              <div>
                <h4 className="text-2xl font-semibold">
                  Ozod Hasanov
                </h4>
                <p className="text-gray-500 text-lg mt-1">
                  Uzum Marketdagi LP Kid’s do‘konining sherik egasi
                </p>
              </div>
            </div>
            <hr className="mb-10 border-gray-200" />
            <p className="text-gray-800 leading-9 text-xl">
              Tadbirkorlik yo‘limning boshida Uzum Academy’da tahsil oldim.
              Bu to‘g‘ri qaror edi.
            </p>
          </div>

      
          <div className="bg-white rounded-[28px] p-12 shadow-sm">
            <div className="flex items-center gap-6 mb-10">
              <img
                src="https://seller.uzum.uz/_nuxt/avatar_shah.BTzO2iYC.jpg"
                alt="Shaxzod Xo‘jaev"
                className="w-24 h-24 rounded-full object-cover"
              />
              <div>
                <h4 className="text-2xl font-semibold">
                  Shaxzod Xo‘jaev
                </h4>
                <p className="text-gray-500 text-lg mt-1">
                  Terra Pro tarmog‘ining elektron tijorat yo‘nalishi boshlig‘i
                </p>
              </div>
            </div>
            <hr className="mb-10 border-gray-200" />
            <p className="text-gray-800 leading-9 text-xl">
              Yangi mijozlarni jalb qilish uchun biz aksiya va savdolarda faol
              ishtirok etamiz.
            </p>
          </div>

          {/* CTA CARD */}
          <div className="bg-white rounded-[28px] p-12 shadow-sm md:col-span-2">
            <div className="flex items-center gap-6 mb-10">
              <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-3xl">
                👤
              </div>
              <div>
                <h4 className="text-2xl font-semibold">
                  Sizning hikoyangiz
                </h4>
                <p className="text-gray-500 text-lg mt-1">
                  Hozir boshlanadi
                </p>
              </div>
            </div>

            <hr className="mb-10 border-gray-200" />

            <p className="text-gray-800 leading-9 text-xl mb-8">
              Ertaga eng zo‘r bo‘lish uchun bugun Uzum Marketga qo‘shiling
            </p>

            <button className="w-full py-5 rounded-full text-white text-xl font-semibold bg-linear-to-r from-purple-600 to-purple-800 hover:opacity-90 transition">
              Sotuvchi bo‘lish
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SectionSellerFour;
