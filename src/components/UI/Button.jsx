import Link from 'next/link'
import React from 'react'

const Button = (props) => {
     const { text, type, href, className, name, onClick, disabled } = props
     if (type === 'line' && name !== 'link') {
          return (
               <button disabled={disabled} name={name} className={`py-2 md:py-4 px-4 md:px-6 bg-transparent font-medium border-blue text-blue border-2 text-[1.5rem] md:text-[1.7rem] ${className}`}>{text}</button>
          )
     }
     if (type === 'line' && name === 'link') {
          return (
               <Link name={name} href={href} className={`py-2 md:py-4 px-4 md:px-6 bg-transparent font-medium border-blue text-blue border-2 text-[1.5rem] md:text-[1.7rem] ${className}`}>{text}</Link>
          )
     }
     if (type === 'button') {
          return (
               <button disabled={disabled} onClick={onClick} name='button' className={`py-2 md:py-4 px-4 md:px-6 bg-blue border-2 text-[1.5rem] md:text-[1.7rem] ${className}`}>{text}</button>
          )
     } else {
          return (
               <Link name='Link' href={href} className={`py-2 md:py-4 px-4 md:px-6 border-2 bg-blue text-[1.5rem] md:text-[1.7rem] ${className}`}>{text}</Link>
          )
     }

}

export default Button