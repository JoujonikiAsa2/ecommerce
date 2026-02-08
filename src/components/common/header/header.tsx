import { ChevronDown, FileSearchCorner, Globe, HandCoins, Mail, Search, ShoppingCart, Tally1, Users } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function Header() {
    const navlinks = [
        { title: "Sadhguru", href: "https://isha.sadhguru.org/sg/en" },
        { title: "Wisdom", href: "https://isha.sadhguru.org/en/wisdom" },
        { title: "Yoga & Meditation", href: "https://isha.sadhguru.org/en/yoga-meditation" },
        { title: "Events", href: "https://isha.sadhguru.org/en/events" },
        { title: "Centers", href: "https://isha.sadhguru.org/en/center" },
        { title: "Health", href: "https://isha.sadhguru.org/en/health" },
        { title: "Conscious Planet", href: "https://consciousplanet.org/en" },
    ]
    return (
        <div className='bg-primary py-[10px] text-secondary lg:block hidden'>
            <div className='div-container flex justify-between items-center gap-4'>
                <div>
                    <Link href="" ><Image src={'https://static.sadhguru.org/d/46272/1686731673-isha-logo-main-menu.svg'} alt="" width={60} height={60} className='object-cover' /></Link>
                </div>
                <div className='flex items-center font-fedra-sans-normal '>
                    {
                        navlinks.map((link, index) => (
                            <Link key={index} href={link.href} className={`flex items-center gap-3 px-2 py-1 text-base ${index !== navlinks.length - 1 ? 'border-r border-secondary/60' : ''}`}>{link.title}</Link>
                        ))
                    }
                </div>
                <div className='flex items-center gap-6'>
                    <Link href="" className='flex items-center gap-2 py-2 border-r pr-6 space-y-0'><FileSearchCorner size={20} /> <div className='text-base font-fedra-sans-book font-thin text-secondary/70 leading-none'><p >Program</p> <p>Finder</p></div></Link>
                    <Search size={20} />
                </div>
            </div>
        </div>
    )
}
