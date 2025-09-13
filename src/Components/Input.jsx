import React from 'react'

const Input = () => {
  return (
    <div>
        <form className="flex h-12 w-full max-w-md items-center gap-2 overflow-hidden rounded-full border border-gray-500/30 bg-white">
            <input type="email" placeholder="Enter your email" className="h-full bg-transparent w-full pl-6 text-sm placeholder-gray-500 outline-none" required />
            <button type="submit" className="mr-1 h-10 w-56 rounded-full bg-indigo-500 text-sm text-white transition active:scale-95">Join us</button>
        </form>
    </div>
  )
}

export default Input