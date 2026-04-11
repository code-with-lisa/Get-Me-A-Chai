// "use client"
// import React, { useState } from 'react'
// import { useSession, signIn, signOut } from "next-auth/react"
// import Link from 'next/link'

// const Navbar = () => {
//   const { data: session } = useSession()
//   const [showdropdown, setShowdropdown] = useState(false)


//   return (
//     <nav className='bg-gray-900 shadow-xl shadow-white text-white flex justify-between items-center px-4 md:h-16'>

//       <Link className="logo font-bold text-lg flex justify-center items-center" href={"/"}>
//         <img className='invertImg' src="tea.gif" width={44} alt="" />
//         <span className='text-xl md:text-base my-3 md:my-0'>Get Me a Chai!</span>
//       </Link>

//       {/* <ul className='flex justify-between gap-4'>
//         <li>Home</li>
//         <li>About</li>
//         <li>Projects</li>
//         <li>Sign Up</li>
//         <li>Login</li>
//       </ul> */}

//       <div className='relative flex justify-center items-center  md:block gap-4'>
//         {session && <>
//           <button onClick={() => setShowdropdown(!showdropdown)} onBlur={() => {
//             setTimeout(() => {
//               setShowdropdown(false)
//             }, 100);
//           }} id="dropdownDefaultButton" data-dropdown-toggle="dropdown" className="text-white mx-2 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-2 py-2.5 text-center inline-flex items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800" type="button">Account<svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
//               <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
//             </svg>
//           </button>

//           <div id="dropdown" className={`z-10 ${showdropdown ? "" : "hidden"} absolute left-[15px] top-12 bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700`}>
//             <ul className="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
//               <li>
//                 <Link href="/dashboard" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Dashboard</Link>
//               </li>
//               <li>
//                 <Link href={`/${session.user.username}`} className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Your Page</Link>
//                 {/* <Link href={`/${session.user.username || session.user.name}`} className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Your Page</Link> */}
//               </li>
//               <li>
//                 <Link onClick={() => signOut()} href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Sign out</Link>
//               </li>
//             </ul>
//           </div></>
//         }

//         {session && <button className='text-white w-fit bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 ' onClick={() => { signOut() }}>Logout</button>}
//         {!session && <Link href={"/login"}>
//           <button className='text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 '>Login</button></Link>}
//       </div>
//     </nav>
//   )
// }

// export default Navbar

"use client"
import React, { useState, useRef } from 'react'
import { useSession, signOut } from "next-auth/react"
import Link from 'next/link'

const Navbar = () => {
  const { data: session } = useSession()
  const [showdropdown, setShowdropdown] = useState(false)
  const dropdownRef = useRef(null)

  const username = session?.user?.username || session?.user?.name

  return (
    <nav className='bg-gray-900 shadow-xl shadow-white text-white flex justify-between items-center px-4 md:h-16'>

      <Link className="logo font-bold text-lg flex justify-center items-center" href={"/"}>
        <img className='invertImg' src="/tea.gif" width={44} alt="" />
        <span className='text-xl md:text-base my-3 md:my-0'>Get Me a Chai!</span>
      </Link>

      <div className='relative flex justify-center items-center gap-2'>

        {session && <>
          {/* Account Dropdown Button */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowdropdown(!showdropdown)}
              className="text-white mx-2 bg-blue-700 hover:bg-blue-800 font-medium rounded-lg text-sm px-3 py-2.5 text-center inline-flex items-center"
              type="button"
            >
              Account
              <svg className="w-2.5 h-2.5 ms-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {showdropdown && (
              <div className="absolute right-0 top-12 z-50 bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44 dark:bg-gray-700">
                <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                  <li>
                    <Link
                      href="/dashboard"
                      onClick={() => setShowdropdown(false)}
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                    >
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/${username}`}
                      onClick={() => setShowdropdown(false)}
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                    >
                      Your Page
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        setShowdropdown(false)
                        signOut({ callbackUrl: "/" })
                      }}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                    >
                      Sign out
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Logout Button */}
          <button
            className='text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl font-medium rounded-lg text-sm px-5 py-2.5 text-center'
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            Logout
          </button>
        </>}

        {!session && (
          <Link href="/login">
            <button className='text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl font-medium rounded-lg text-sm px-5 py-2.5 text-center'>
              Login
            </button>
          </Link>
        )}
      </div>

      {/* Close dropdown when clicking outside */}
      {showdropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowdropdown(false)}
        />
      )}
    </nav>
  )
}

export default Navbar