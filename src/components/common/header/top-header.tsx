"use client"
import { ChevronDown, Globe, HandCoins, Mail, ShoppingCart, Users } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import MobileHeader from './mobile-header';

export default function TopHeader() {
    return (
        <div className='bg-secondary font-fedra-sans-normal px-9 py-2'>
            <div className={`div-container justify-end items-center gap-4 px-2 text-xs font-semibold hidden lg:flex`}>
                <div className='flex justify-end items-center gap-6 px-2  text-primary/60'>
                    <Link href="/subscribe" className='flex items-center gap-2'><Mail size={16} /><span>Subscribe</span></Link>
                    <Link href="/volunteer" className='flex items-center gap-2'><Users size={20} /><span>Volunteer</span></Link>
                    <Link href="/donate" className='flex items-center gap-2'><HandCoins size={20} /><span>Donate</span></Link>
                    <Link href="/shop" className='flex items-center gap-2'><ShoppingCart size={20} /><span>Shop</span></Link>
                </div>
                <div>
                    <Link href="" ><Image src="https://static.sadhguru.org/d/46272/1745813539-mom_menu_desktop.jpg" alt="" width={48} height={44} className='object-cover' /></Link>
                </div>
                <div className='flex items-center gap-4 text-primary font-bold'>
                    <Link href="/language" className='flex items-center gap-1 text-primary/60'><Globe size={20} /><ChevronDown size={20} /></Link>
                    <Link href="" className='flex items-center gap-1'><span>Login</span>| <span>Sign Up</span></Link>
                </div>
            </div>
            <div className='lg:hidden flex items-center justify-between'>
                <div className='lg:hidden' >
                    <Link href="" ><Image src={'https://isha.sadhguru.org/assets/images/logo.png'} alt="" width={60} height={60} className='object-cover' /></Link>
                </div>
                <div className='lg:hidden'>
                    <MobileHeader />
                </div>
            </div>
        </div>
    )
}
