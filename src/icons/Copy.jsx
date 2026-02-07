import Image from 'next/image'
import React from 'react'
import copy from '../images/copy.png'
const Copy = (props) => {
     const { fill, className } = props
     return (
          <Image src={copy} width={20} height={20} alt='SERC' loading='lazy' className='w-6 md:w-10 h-6 md:h-10' />
     )
}

export default Copy