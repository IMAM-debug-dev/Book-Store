import React from 'react'
import sidebar from "../assets/sidebar.png"
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen } from 'lucide-react'

const Home = () => {
  return (
    <div className='h-186 w-full bg-zinc-400 flex'>

      {/* First Div */}
      <div className='h-full w-[50%] bg-gradient-to-br from-[#F8F7EF] via-[#E8F2EC] to-[#F8E9E0] flex flex-col justify-center px-12 lg:px-16'>

        <div className='flex items-center gap-2 mb-6'>
          <BookOpen size={22} className='text-[#C49A45]' />
          <span className='text-sm font-semibold tracking-[3px] uppercase text-[#52745E]'>
            Welcome to BookHaven
          </span>
        </div>

        <h1 className='text-4xl lg:text-6xl font-serif font-bold leading-[1.2] text-[#1F3A2E]'>
          Read Books.
          <br />
          Build Your
          <span className='text-[#C49A45]'> Empire.</span>
          <br />
          Discover Your
          <span className='italic text-[#648B72]'> Next Story.</span>
        </h1>

        <p className='mt-7 max-w-lg text-base lg:text-lg leading-8 text-[#64746A]'>
          Explore a world of knowledge, inspiration and imagination.
          Discover meaningful books that inspire you to learn,
          grow and create a better future.
        </p>

        <div className='mt-9 flex items-center gap-5'>

          <Link
            to='/all-books'
            className='group flex items-center gap-3 px-7 py-4 rounded-full bg-[#1F3A2E] text-white font-semibold shadow-md hover:bg-[#C49A45] hover:shadow-xl hover:scale-105 transition-all duration-300'
          >
            Discover Books
            <ArrowRight
              size={20}
              className='group-hover:translate-x-1 transition-transform duration-300'
            />
          </Link>

          <span className='text-sm font-medium text-[#718075]'>
            Read. Learn. Grow.
          </span>

        </div>

        <div className='mt-12 w-32 h-1 rounded-full bg-gradient-to-r from-[#B8E6D0] via-[#B8DDF5] to-[#F8D2B5]'></div>

      </div>

      {/* Second Div - Unchanged */}
      {/* Second Div */}
<div className="h-full w-[50%] bg-gradient-to-br from-[#E8F2EC] via-[#E9E8F5] to-[#F8E9E0] flex items-center justify-center overflow-hidden">

  <img
    src={sidebar}
    alt="Learning and growing through books"
    className="w-full h-full object-contain hover:scale-105 transition-transform duration-700"
  />

</div>
    </div>
  )
}

export default Home