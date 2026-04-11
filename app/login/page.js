

// "use client"

// import { useSession, signIn } from "next-auth/react"
// import { useRouter } from "next/navigation"
// import { useEffect } from "react"

// export default function Login() {
//   const { data: session } = useSession()
//   const router = useRouter()

//   useEffect(() => {
//     if (session) {
//       router.push("/dashboard")
//     }
//   }, [session])

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white gap-4">

//       <h1 className="text-3xl font-bold mb-4">
//         Login to Get Started
//       </h1>

//      <button
//   onClick={() => signIn("google")}
//   className="flex items-center justify-center gap-3 w-64 bg-white text-black border border-gray-300 rounded-lg shadow-md px-6 py-2 hover:bg-gray-200"
// >
//   <img
//     src="https://www.svgrepo.com/show/475656/google-color.svg"
//     alt="google"
//     className="w-5 h-5"
//   />
//   Continue with Google
// </button>


// <button
//   onClick={() => signIn("github")}
//   className="flex items-center justify-center gap-3 w-64 bg-white text-black border border-gray-300 rounded-lg shadow-md px-6 py-2 hover:bg-gray-200"
// >
//   <img
//     src="https://www.svgrepo.com/show/512317/github-142.svg"
//     alt="github"
//     className="w-5 h-5"
//   />
//   Continue with GitHub
// </button>


// <button
//   onClick={() => signIn("linkedin")}
//   className="flex items-center justify-center gap-3 w-64 bg-white text-black border border-gray-300 rounded-lg shadow-md px-6 py-2 hover:bg-gray-200"
// >
//   <img
//     src="https://www.svgrepo.com/show/448234/linkedin.svg"
//     alt="linkedin"
//     className="w-5 h-5"
//   />
//   Continue with LinkedIn
// </button>

//     </div>
//   )
// }
 

"use client"
import { useSession, signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function Login() {
  const { data: session } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (session) {
      router.push("/dashboard")
    }
  }, [session])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white gap-4">
      <h1 className="text-3xl font-bold mb-6">Login to Get Started</h1>

      <button
        onClick={() => signIn("google")}
        className="flex items-center justify-center gap-3 w-72 bg-white text-black border border-gray-300 rounded-lg shadow-md px-6 py-3 hover:bg-gray-100 transition"
      >
        <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="google" className="w-5 h-5" />
        Continue with Google
      </button>

      <button
        onClick={() => signIn("github")}
        className="flex items-center justify-center gap-3 w-72 bg-white text-black border border-gray-300 rounded-lg shadow-md px-6 py-3 hover:bg-gray-100 transition"
      >
        <img src="https://www.svgrepo.com/show/512317/github-142.svg" alt="github" className="w-5 h-5" />
        Continue with GitHub
      </button>

    </div>
  )
}