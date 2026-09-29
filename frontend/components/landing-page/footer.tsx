import React from 'react'

const Footer = () => {
  return (
    <div className='h-200 w-full'>
        <div className='h-120 w-full bg-green-50 rounded-3xl pt-10 pl-10'>
             <h3 className='uppercase font-bold text-primary text-xm'>Get started today</h3>
            <h1 className='font-bold text-5xl pt-7'>
             <span>Everything connected.</span>
                 <br></br>
             <span className='text-primary'>Nothing left behind.</span>
            </h1>
            <p className='pt-15 pb-15 w-90'>
             Join thousands of people who are already using Omnity to work smarter, stay organised and get more done.
            </p>
            <div className='bg-primary text-white h-12 w-60 p-3 rounded-full font-bold text-xm flex hover:bg-green-600 transition-all ease-in-out duration-400'>
            <button>Create your free account --</button>
            </div>
        </div>
        <div>

        </div>
    </div>
  )
}

export default Footer  