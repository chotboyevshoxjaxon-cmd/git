import React from 'react'

const HeroSeller = () => {
    return (
        <div className='flex bg-[#1F2026] text-white  p-6' >
            <div className='flex flex-wrap gap-6 ml-20 mt-10'>
                <div>  <h2 className='text-2xl font-bold w-2/4'>Продавайте по всему Узбекистану на Uzum Market!</h2>
                    <p className='w-4/12'>
                        С нами уже тысячи продавцов. Присоединяйтесь — и получайте доступ к миллионам покупателей по всей странеp
                    </p>
                    </div> 
                <div className='flex gap-4  '>
                    <p className='w-1/6 '><span className='text-xl font-bold'>10 млн</span> покупателей  
                        зарегистрировано в Uzum Market </p> <br />
                    <p className='w-1/6'><span className='text-xl font-bold'>х23</span> рост продаж  на маркетплейсе за последний год</p> <br />
                    <p className='w-1/6'><span className='text-xl font-bold'>14 дней</span> среднее время получения первой выручки с момента <br /> регистрации</p>

                </div>
                 <button className='flex bg-gray-200 text-black px-5 py-2 rounded-md'>Стать продавцом</button>
            </div>
            <div className=''><img className='items-end rounded-md w-[500] h-[650]' src="./image copy.png" alt="" /></div>
        </div >
    )
}

export default HeroSeller