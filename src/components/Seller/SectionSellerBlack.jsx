import React from 'react'
import { Link } from 'react-router-dom'

const SectionSellerBlack = () => {
    return (
        <div className='bg-[#1F2026] p-30 mt-20 gap-1'>
            <div>  <h2 className='text-4xl font-bold text-center text-white mt-20 max-w-3xl text-center'>Uzum — faqatgina marketpleys emas</h2>
                <p className='text-white left-3.5 mt-5 text-center '>Qulay hayot va samarali biznes uchun xizmatlarning butun ekotizimini yaratmoqdamiz</p>
            </div>

            <div className='flex justify-center '>
                <div className=' bg-[#36373C] w-[600px] h-[250px] rounded-lg p-6 mt-5 ml-20 flex'>
                    <div className='text-white '>
                        <h3 className='text-xl mt-5'>Mudatli tolov</h3>
                        <img className='w-[100px] h-[100px]' src="https://seller.uzum.uz/_nuxt/nasiya.N0ph2TWp.png" alt="" />
                        <Link to='/'><p className='text-white'>Uzum nasiya <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right-icon lucide-chevron-right"><path d="m9 18 6-6-6-6" /></svg> </p></Link>
                        <p className='text-gray-400 '>Har qanday xaridlar uchun qulay va adolatli nasiya
                        </p>

                    </div>
                    <div className='text-white'>  <img className='w-[100px] h-[100px]' src="https://seller.uzum.uz/_nuxt/nasiya-business.BtOXt0Q_.png" alt="" />
                        <Link to='/'><p className='text-white'>Uzum nasiya Biznes <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right-icon lucide-chevron-right"><path d="m9 18 6-6-6-6" /></svg> </p></Link>
                        <p className='text-gray-400 '>Biznesingizda nasiya to'lov usuli sifatida</p></div>
                </div>

                <div className='bg-[#36373C] w-[600px] h-[250px] rounded-lg p-6 mt-5 ml-20 flex'>  <div className='text-white '>
                    <h3 className='text-white text-xl '>Bank</h3>
                    <img className='w-[100px] h-[100px]' src="https://seller.uzum.uz/_nuxt/bank.CH1KUh3k.png" alt="" />
                    <Link to='/'><p className='text-white'>Uzum Bank <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right-icon lucide-chevron-right"><path d="m9 18 6-6-6-6" /></svg> </p></Link>
                    <p className='text-gray-400'>Biznesingizda nasiya to'lov usuli sifatida</p>
                </div>
                    <div className='text-white'>
                        <img className='w-[100px] h-[100px] ' src="https://seller.uzum.uz/_nuxt/bank-partners.DH8LkGUa.png" alt="" />
                        <Link to='/'><p className='text-white'>Uzum Bank Partners <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right-icon lucide-chevron-right"><path d="m9 18 6-6-6-6" /></svg> </p></Link>
                        <p className='text-gray-400 '>Biznes uchun to'lovlarni boshqarish
                        </p>
                    </div></div>


            </div>

            <div className='flex'>
                <div className='bg-[#36373C] w-[438px] h-[250px] rounded-lg p-6 mt-5 ml-20 flex'>
                <div className='text-white'>
                    <h3 className='text-white text-xl'> Biznes</h3>
                    <img className='w-[100px] h-[100px] ' src="https://seller.uzum.uz/_nuxt/business.Dm3toxbu.png" alt="" />
                    <Link to='/'><p className='text-white'>Uzum Business <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right-icon lucide-chevron-right"><path d="m9 18 6-6-6-6" /></svg> </p></Link>
                    <p className='text-gray-400 '>Biznesni boshqarish xizmati</p>
                </div>



            </div>

            <div>
                <div className='bg-[#36373C] w-[438px] h-[250px] rounded-lg p-6 mt-5 ml-20 '>
                    <h3 className='text-white text-xl'>Yetkazib berish</h3>
                    <img className='w-[100px] h-[100px]' src="https://seller.uzum.uz/_nuxt/tezkor.BMwDmjnf.png" alt="" />
                    <Link to='/'><p className='text-white'>Uzum Tezkor <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right-icon lucide-chevron-right"><path d="m9 18 6-6-6-6" /></svg> </p></Link>
                    <p className='text-white'>Kafe, restoran va do'konlardan ovqatlarni tez yetkazib berish</p>
                </div>
            </div>

            <div>
            </div>

            </div>
        </div>
    )
}

export default SectionSellerBlack