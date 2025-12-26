import Image from 'next/image'
import React from 'react'
import { Button } from '../ui'

function ProductCard() {
  return (
    <div className='bg-white round-xl flex flex-col md:flex-row max-w-3xl w-full'>
        <div className="relative w-full h-70 md:h-130 md:w-1/2">
            <Image objectFit='cover' objectPosition='top' src={'/desktop.jpg'} alt='' fill/>
        </div>
        <div className="space-y-5 w-full md:w-1/2 p-10">
            <p className='uppercase  font-bold tracking-[7px] text-sm text-[grey]'>perfume</p>
            <h1 className='font-extrabold text-2xl md:text-4xl text-wrap '>Gabrielle Essence Eau De Parfum</h1>
            <p className='text-gray-400 font-bold'>A floral, solar and voluptuous interpretation composed by Olivier Polge, Perfumer-Creator for the House of CHANEL.</p>
            <div className="flex flex-col md:flex-row space-x-10 md:items-center">
                <span className='text-[green] text-4xl font-extrabold'>$149.99</span>
                <span className='line-through text-gray-400 font-bold text-md '>$169.99</span>
            </div>

            <Button title='Add to Cart'/>
        </div>
    </div>
  )
}

export default ProductCard