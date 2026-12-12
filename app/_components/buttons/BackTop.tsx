"use client"

import React, { useEffect, useState } from 'react';
import './BackTop.css';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

function BackTop() {
    const [isVisible, setIsVisible] = useState(false);
    const path = usePathname()
    const isResumePage = path == "/resume"
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > window.innerHeight) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };
    const onWhatsAppCLick = () => {
        const whatsappMessage = `Hey, How are you?`;
        const whatsappURL = `https://api.whatsapp.com/send?phone=+923491797803&text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappURL, '_blank');
      }
  
    return (
        <div className='fixed bottom-5 right-5 z-50 flex flex-col items-center gap-3'>
            {/* WhatsApp Button */}
            <div 
                onClick={onWhatsAppCLick}
                className='h-16 w-16 cursor-pointer overflow-hidden rounded-full border-3 border-nb-ink bg-nb-paper shadow-nb-sm transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-nb active:translate-x-1 active:translate-y-1 active:shadow-none'
            >
                <Image
                    src='/Animation - 1722963379264.gif'
                    height={48}
                    width={48}
                    className='h-full w-full object-cover'
                    alt='whatsapp'
                />
            </div>

            {/* Back to Top Button */}
            {isVisible && (
                <button 
                    className="nb-icon-btn h-12 w-12 bg-nb-primary text-white"
                    onClick={scrollToTop}
                >
                    <svg className="h-5 w-5" viewBox="0 0 384 512" fill="currentColor">
                        <path
                            d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"
                        ></path>
                    </svg>
                </button>
            )}
        </div>
    );
}

export default BackTop;
