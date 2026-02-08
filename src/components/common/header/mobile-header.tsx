import { ChevronDown, Globe, HandCoins, Mail, Menu, Search, ShoppingCart, Users } from 'lucide-react'

import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function MobileHeader() {
    return (
        <div className='flex items-center justify-end gap-4 text-primary font-fedra-sans-normal'>
            <Link href="/language" className='flex items-center gap-1'><Image src="https://static.sadhguru.org/d/46272/1747037020-mom_btn_mobile.png" alt="" width={100} height={100} className='object-cover bg-transparent text-primary' /></Link>
            <Link href="" className='flex items-center gap-1'><Search size={20} /></Link>
            <Link href="" className='flex items-center gap-1'><Menu size={20} /></Link>
        </div>
    )
}