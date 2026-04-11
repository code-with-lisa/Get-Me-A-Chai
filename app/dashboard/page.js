"use client"
import React, { useEffect, useState } from 'react'
import { useSession } from "next-auth/react"
import { useRouter } from 'next/navigation'
import { fetchuser, updateProfile } from '@/actions/useractions'
import { toast } from 'react-toastify'

const Dashboard = () => {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [form, setform] = useState({
        name: "", email: "", username: "",
        profilepic: "", coverpic: "",
        razorpayid: "", razorpaysecret: ""
    })

    useEffect(() => {
        if (status === "loading") return;
        if (!session) {
            router.push('/login')
        } else {
            console.log("Session data:", session)  // ← check this in browser console
            console.log("Username:", session.user.username)
            console.log("Name:", session.user.name)
            console.log("Email:", session.user.email)
            getData()
        }
    }, [session, status])

    const getData = async () => {
        try {
            // Try email as fallback if username missing
            const identifier = session.user.username || session.user.name
            console.log("Fetching user with:", identifier)
            let u = await fetchuser(identifier)
            console.log("Fetched user data:", u)
            if (u) setform(u)
            else console.log("No user found in DB!")
        } catch (err) {
            console.error("Failed to fetch user:", err)
        }
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const formData = new FormData(e.target)
        let result = await updateProfile(formData, session.user.username || session.user.name)
        if (result?.error) {
            toast.error(result.error)
        } else {
            toast.success('Profile Updated!')
        }
    }

    if (status === "loading") {
        return <div className="flex justify-center items-center min-h-screen text-white text-xl">Loading...</div>
    }

    return (
        <div className='container mx-auto py-5 px-6'>
            <h1 className='text-center my-5 text-3xl font-bold'>Welcome to your Dashboard</h1>
            <p className='text-center text-slate-400 mb-6'>
                Logged in as: <span className='text-green-400'>{session?.user?.email}</span>
            </p>
            <p className='text-center text-slate-400 mb-6'>
                Your page: <a className='text-blue-400 underline' href={`/${session?.user?.username || session?.user?.name}`}>
                    localhost:3000/{session?.user?.username || session?.user?.name}
                </a>
            </p>

            <form className="max-w-2xl mx-auto" onSubmit={handleSubmit}>
                <div className='my-2'>
                    <label className="block mb-2 text-sm font-medium text-white">Name</label>
                    <input value={form.name || ""} onChange={handleChange} type="text" name='name' className="block w-full p-2 text-white border border-gray-600 rounded-lg bg-gray-800 text-sm" />
                </div>
                <div className='my-2'>
                    <label className="block mb-2 text-sm font-medium text-white">Email</label>
                    <input value={form.email || ""} onChange={handleChange} type="email" name='email' className="block w-full p-2 text-white border border-gray-600 rounded-lg bg-gray-800 text-sm" />
                </div>
                <div className='my-2'>
                    <label className="block mb-2 text-sm font-medium text-white">Username</label>
                    <input value={form.username || ""} onChange={handleChange} type="text" name='username' className="block w-full p-2 text-white border border-gray-600 rounded-lg bg-gray-800 text-sm" />
                </div>
                <div className='my-2'>
                    <label className="block mb-2 text-sm font-medium text-white">Profile Picture URL</label>
                    <input value={form.profilepic || ""} onChange={handleChange} type="text" name='profilepic' className="block w-full p-2 text-white border border-gray-600 rounded-lg bg-gray-800 text-sm" />
                </div>
                <div className='my-2'>
                    <label className="block mb-2 text-sm font-medium text-white">Cover Picture URL</label>
                    <input value={form.coverpic || ""} onChange={handleChange} type="text" name='coverpic' className="block w-full p-2 text-white border border-gray-600 rounded-lg bg-gray-800 text-sm" />
                </div>
                <div className='my-2'>
                    <label className="block mb-2 text-sm font-medium text-white">Razorpay Key ID</label>
                    <input value={form.razorpayid || ""} onChange={handleChange} type="text" name='razorpayid' className="block w-full p-2 text-white border border-gray-600 rounded-lg bg-gray-800 text-sm" />
                </div>
                <div className='my-2'>
                    <label className="block mb-2 text-sm font-medium text-white">Razorpay Secret</label>
                    <input value={form.razorpaysecret || ""} onChange={handleChange} type="password" name='razorpaysecret' className="block w-full p-2 text-white border border-gray-600 rounded-lg bg-gray-800 text-sm" />
                </div>
                <div className="my-6 flex gap-3">
                    <button type="submit" className="w-full p-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600 font-medium text-sm">
                        Save Changes
                    </button>
                    <a href={`/${session?.user?.username || session?.user?.name}`} className="w-full p-2 text-center text-white bg-purple-600 rounded-lg hover:bg-purple-700 font-medium text-sm">
                        View Your Page
                    </a>
                </div>
            </form>
        </div>
    )
}

export default Dashboard

