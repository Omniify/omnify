import React from 'react'

export const Control = () => {
  return (
    <div className='h-100 w-full bg-gray-100 rounded-3xl'>

         <h1 className='font-bold text-2xl text-center pt-5'>How Omnify Works</h1>
         <p className='text-center text-sm py-0 '>Get started in just three simple steps.</p>

        <div className='flex justify-between'>
         <div className='h-42 w-45 bg-white mt-20 ml-20 py-4 px-4 rounded-2xl'>
             <h1 className='pt-2 text-primary font-bold bg-green-200 h-10 w-10 text-center rounded-full'>01</h1>
             <h2 className='pt-3 font-bold text-xm'>Connect</h2>
             <p className='pt-3 text-xs'>Link your favorite apps and services.</p>
         </div>

         <div className='h-42 w-45 bg-white mt-20 ml-10 py-4 px-4 rounded-2xl'>
             <h1 className='pt-2 text-primary font-bold bg-green-200 h-10 w-10 text-center rounded-full'>02</h1>
             <h2 className='pt-3 font-bold text-xm'>Organize</h2>
             <p className='pt-3 text-xs'>Bring your tools, messages, and workflows together.</p>
         </div>

         <div className='h-42 w-45 bg-white mt-20 ml-10 mr-20 py-4 px-4 rounded-2xl'>
             <h1 className='pt-2 text-primary font-bold bg-green-200 h-10 w-10 text-center rounded-full'>03</h1>
             <h2 className='pt-3 font-bold text-xm'>Control</h2>
             <p className='pt-3 text-xs'>Manage your connected workspace from one place.</p>
         </div>
        </div>
    </div>
  )
}
