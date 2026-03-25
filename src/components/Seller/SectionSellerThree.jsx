import React from 'react'

const SectionSellerThree = () => {
    return (
        <section className="bg-[#f3f4f6] min-h-screen flex items-center">
            <div className="container mx-auto px-6 lg:px-20">
                <div className="grid lg:grid-cols-2 gap-10 items-center">

                    {/* LEFT SIDE */}
                    <div className="space-y-8">
                        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                            Istalgan joydan <br /> ishlang
                        </h1>

                        <p className="text-lg text-gray-600 max-w-lg">
                            Biznesingizni masofadan boshqaring — sotuvchilar uchun
                            qulay veb-sayt yoki mobil ilova orqali
                        </p>

                        <button className="px-8 py-4 text-white font-semibold rounded-2xl bg-linear-to-r from-purple-600 to-indigo-600 shadow-lg hover:scale-105 transition duration-300">
                            Sotuvchi bo‘lish
                        </button>
                    </div>

                   
                    <div className="relative flex justify-center">

                        {/* Dashboard image (background) */}
                        <img
                            src="https://seller.uzum.uz/_nuxt/laptop.CFRYQ9RJ.jpg"
                            alt="Dashboard"
                            className="w-125 rounded-2xl shadow-2xl"
                        />

                        
                        <img
                            src="https://seller.uzum.uz/_nuxt/iphone-uz.BUK7saXJ.png"
                            alt="Phone"
                            className="absolute -left-10 bottom-0 w-62.5 drop-shadow-2xl"
                        />
                    </div>

                </div>
            </div>

        </section>

    )
}

export default SectionSellerThree