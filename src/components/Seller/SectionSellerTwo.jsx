import React from 'react'

const SectionSellerTwo = () => {
    return (
        <section className="flex items-center justify-center gap-10 px-16 py-10">
            {/* Chap tomonda rasm */}
            <div className="w-1/2">
                <img
                    src="https://seller.uzum.uz/_nuxt/second.B3RCPCpy.png"
                    alt="Uzum Academy"
                    className="rounded-2xl w-full h-[500px] object-cover"
                />
            </div>
            <div className="w-1/2">
                <h2 className="text-5xl font-bold mb-6 leading-tight">
                    Nimadan boshlash va biznesni qanday qilib samaraliroq qilish kerak
                </h2>
                <p className="text-lg text-gray-700 mb-10">
                    Uzum Academy yordam beradi! Top sotuvchilardan tajribali ma’ruzachilar va
                    Uzum ekspertlari, real holatlar, biznes jamiyat va juda koʻp foydali
                    bilimlar — biznesingiz rivojlanishiga yordam beradigan hamma narsa.
                </p>
                <button className="bg-black text-white text-lg font-medium px-8 py-4 rounded-lg hover:bg-gray-800 transition-all">
                    Batafsil ma’lumot olish
                </button>
            </div>
        </section>
        

    )
}

export default SectionSellerTwo