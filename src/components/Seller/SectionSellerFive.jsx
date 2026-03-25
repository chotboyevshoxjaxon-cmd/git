import React from 'react'

const SectionSellerFive = () => {
  return (
    <div className="flex flex-col items-center">

      <h2 className="text-4xl font-bold text-center text-black mt-20 max-w-3xl">
        Men Uzumda sotmoqchiman. Nimadan boshlash kerak?
      </h2>

    <div className='flex gap-18'>
          {/* 1 */}
      <div className="bg-gray-200 max-w-[500px] w-full rounded-2xl mt-12 p-10 flex gap-6">
        <div className="bg-white w-14 h-14 rounded-xl flex items-center justify-center text-2xl font-bold text-purple-600 shrink-0">
          1
        </div>

        <p className="text-lg text-gray-800">
          <span className="font-bold block mb-2">
            Biznesingizni ro‘yxatdan o‘tkazing
          </span>
          MChJ, YTT oching yoki ro‘yxatdan o‘tgan biznesingiz bo‘lmasa,
          <span className="text-purple-600 font-medium"> o‘z-o‘zini band </span>
          qiluvchi sifatida ro‘yxatdan o‘ting.
        </p>
      </div>

      {/* 2 */}
      <div className="bg-gray-200 max-w-[500px] w-full rounded-2xl mt-6 p-10 flex gap-6">
        <div className="bg-white w-14 h-14 rounded-xl flex items-center justify-center text-2xl font-bold text-purple-600 shrink-0">
          2
        </div>

        <p className="text-lg text-gray-800">
          <span className="font-bold block mb-2">
            Hisob raqami oching
          </span>
          Hozirda mavjud bo‘lganini ishlating yoki davlatdagi istalgan bankda yangisini oching
        </p>
      </div>
    </div>

      {/* 3 */}
      <div className="bg-gray-200 max-w-[1000px] w-full rounded-2xl mt-6 p-10 flex gap-6">
        <div className="bg-white w-14 h-14 rounded-xl flex items-center justify-center text-2xl font-bold text-purple-600 shrink-0">
          3
        </div>

        <p className="text-lg text-gray-800">
          <span className="font-bold block mb-2">
            Ro‘yxatdan o‘ting
          </span>
          Akkaunt oching, shaklni to‘ldiring va Uzum Marketda daromad qilishni boshlang
        </p>
      </div>

      <button className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors mt-10">
        Ro‘yxatdan o‘tish
      </button>

    </div>
  )
}

export default SectionSellerFive
