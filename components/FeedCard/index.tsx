import Image from 'next/image'
import React from 'react'
import { BiMessageRounded, BiUpload } from 'react-icons/bi'
import { FaRetweet } from 'react-icons/fa6'
import { FaRegHeart } from "react-icons/fa";


const FeedCard: React.FC = () => {
  return (
    <div className='border-t border-gray-400 dark:border-gray-600 p-3 hover:bg-gray-100 dark:hover:bg-[#171717] transition-all cursor-pointer'>
        <div className='grid grid-cols-12 gap-x-2'>
            <div className='col-span-1'>
                <Image src="https://cdn-icons-png.flaticon.com/512/6858/6858504.png" alt="user-image" width={50} height={50}/>
            </div>
            <div className='col-span-11'>
                <h1>hello</h1>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consequatur quia laborum quaerat porro placeat nobis molestiae, labore cumque doloribus quae obcaecati velit odio sapiente iure delectus cupiditate. Quo, est quas!</p>
                <div className='flex justify-between py-4 w-[90%] text-lg text-gray-500 transition-all'>
                  <div className='hover:text-blue-500'>
                    <BiMessageRounded/>
                  </div>
                  <div className='hover:text-green-500'>
                    <FaRetweet/>
                  </div>
                  <div className='hover:text-red-500'>
                    <FaRegHeart/>
                  </div>
                  <div className='hover:text-blue-400'>
                    <BiUpload/>
                  </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default FeedCard