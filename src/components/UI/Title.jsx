import React from 'react'

const Title = (props) => {
     const { className, title, spanClass } = props
     return (
          <h3 className={`flex ltr:pl-8 px-4 md:px-0 rtl:text-[2rem] ltr:text-[2.5rem] rtl:md:text-[2.5rem] ltr:md:text-[3.5rem] rtl:lg:text-[4rem] ltr:lg:text-[5rem] text-blue playfair z-0 relative overflow-hidden  ${className}`}>
               {title}
               <span className={`absolute rtl:top-6 ltr:top-5 ltr:md:top-0 -translate-y-8 text-[#ECECEC] -z-10 flex ltr:pl-8 px-4 md:px-0 rtl:text-[2rem] ltr:text-[2.5rem] rtl:md:text-[2.5rem] ltr:md:text-[3.5rem] rtl:lg:text-[4rem] ltr:lg:text-[5rem] ${spanClass}`}>{title} </span>
          </h3>
     )
}

export default Title