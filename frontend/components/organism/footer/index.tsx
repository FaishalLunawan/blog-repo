import { FooterDataOne, FooterDataTwo } from '@/data/footerData'
import Link from 'next/link'
import React from 'react'
import NewsLetter from '@/components/molecules/newsletter/NewsLetter'
import useMode from '@/utils/themeMode'
import { Favicon } from '@/components/organism/header'

/**
 * Our Footer is a reusable UI component that used to represent bottom section of any website.
 *
 * @property website details, email, phone number, some necessary link and a newsletter component.
 *
 * @returns React component that can be easily integrated into any web application.
 */

const Footer = () => {
   // const { lightMode } = useMode()

   return (
      <footer className="bg-base-200 px-5 md:px-0">
         <div className="container mx-auto">
               <div className="flex flex-col gap-4 md:gap-0 md:flex-row items-center justify-between py-8 bg-base-200 border-t border-base-content/10">
               <div className="flex items-center gap-2.5">
                  <Link href="/">
                     <Favicon className={`text-base-content`} />
                  </Link>
                  <div>
                     <h4 className="text-xl text-base-content font-sans">
                        Faishal<strong>Lunawan</strong>
                     </h4>
                     <p className="mt-0.5 text-base-content/70 text-base">
                        © JS Template 2023. All Rights Reserved.
                     </p>
                  </div>
               </div>
               <div className="flex items-center gap-4 text-base-content/70">
                  <Link
                     href="/"
                     className="text-base border-r border-base-content/10 pr-4 hover:text-primary transition hover:duration-300"
                  >
                     Terms of Use
                  </Link>
                  <Link
                     href="/"
                     className="text-base border-r border-base-content/10 pr-4  hover:text-primary transition hover:duration-300"
                  >
                     Privacy Policy
                  </Link>
                  <Link
                     href="/"
                     className="text-base hover:text-primary transition hover:duration-300"
                  >
                     Cookie Policy
                  </Link>
               </div>
            </div>
         </div>
      </footer>
   )
}

export default Footer
