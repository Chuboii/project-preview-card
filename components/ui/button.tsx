import Image from 'next/image';
import React from 'react'

interface ButtonProps {
    title?: string; 
    styles?: string;
}

function Button({title, styles}: ButtonProps) {
  return (
    <button className='bg-green-800 hover:bg-green-900 flex items-center justify-center p-3 w-full rounded-md space-x-5 text-white font-bold mt-10'>
        <Image src={'/icon-cart.svg'} alt='cart icon' width={15} height={15} className='mr-3'/>
        {title}</button>
  )
}

export default Button