"use client"

import Link from 'next/link'
import React from 'react'
import { logoutUser } from '../../_lib/auth';
import { useRouter } from 'next/navigation';
import { LogOut } from '@/app/_components/ui/icons';
import { BrandMark } from '../neo/BrandMark';

function DashboardHeader() {
   
    const router = useRouter()
    const logoutCurrentUser = async () => {
        await logoutUser();
        router.push("/")
    }
    return (
        <nav className="sticky top-0 z-20 flex w-full items-center justify-between border-b-3 border-nb-ink bg-nb-bg px-4 py-3 font-body text-nb-ink sm:px-8">
            <Link href={"/dashboard"} aria-label="Dashboard home">
                <BrandMark animate="hover" className="h-[62px] w-[62px]" />
            </Link>
          
            <div
                onClick={logoutCurrentUser}
                className="nb-btn nb-btn-light cursor-pointer gap-x-2 py-2 font-display text-sm uppercase tracking-wide sm:text-base" >
                <LogOut className="h-4 w-4" /> Logout
            </div>
        </nav>
    )
}

export default DashboardHeader