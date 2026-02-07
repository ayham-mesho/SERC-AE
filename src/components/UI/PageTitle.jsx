import React from 'react'
import Title from './Title'
const PageTitle = (props) => {
   const { title, description } = props
   return (
      <div className="w-full px-4 my-12 md:my-24">
         <Title title={title} className='justify-center mb-12' />
         <div className="text-black  mx-auto font-medium text-center text-[1.7rem] leading-[2] w-full md:w-10/12" id='booking' dangerouslySetInnerHTML={{ __html: description }} />

      </div>
   )
}

export default PageTitle