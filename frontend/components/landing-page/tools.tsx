import { MessageCircle } from 'lucide-react'
import React from 'react'


export const Tools = () => {
  return (
    <div className='h-180 w-full flex'>
        <div className='h-170 w-140 mt-10 pt-15 pl-10'>
             <p className='uppercase text-primary text-xm font-bold'>Everythings connected</p>
            <h1 className='pt-7 font-bold text-5xl'>
             <span>More than just apps.</span>
             <br></br>
             <span className=' text-primary'>It's your workflow.</span>
            </h1>
                 <p className='text-sm pt-12 w-90'>Omnity keeps your Messages, e-mails, Files, Calendar and Tools in perfect synchronized - so you can focus on what really matters.</p>
            <div className='pt-10'>
                <MessageCircle></MessageCircle><h2 className='pt-5'>Messages & Chats</h2>
                 <h2 className='pt-5'>Calender & Meetings</h2>
                 <h2 className='pt-5'>Emails & Files</h2>
                 <h2 className='pt-5'>Apps & Integration</h2>
            </div>
             <button className='pt-15 text-primary font-bold text-sm'>Learn more -</button>
        </div>
        <div className='h-150 w-150 bg-yellow-100 '>
          <img src={'/images/tools-img.jpeg'}></img>
        </div>
    </div>
  )
}
