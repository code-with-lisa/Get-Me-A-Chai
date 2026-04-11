

"use client"
import React, { useEffect, useState } from 'react'
import Script from 'next/script'
import { fetchuser, fetchpayments, initiate } from '@/actions/useractions'
import { useSearchParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify'

const PaymentPage = ({ username }) => {
    const [paymentform, setPaymentform] = useState({ name: "", message: "", amount: "" })
    const [currentUser, setcurrentUser] = useState({})
    const [payments, setPayments] = useState([])
    const searchParams = useSearchParams()
    const router = useRouter()

    useEffect(() => {
        getData()
    }, [])

    useEffect(() => {
        if (searchParams.get("paymentdone") == "true") {
            toast.success('🍵 Thanks for your donation!')
            router.replace(`/${username}`)
        }
    }, [searchParams])

    const handleChange = (e) => {
        setPaymentform({ ...paymentform, [e.target.name]: e.target.value })
    }

    const getData = async () => {
        try {
            let u = await fetchuser(username)
            setcurrentUser(u)
            let dbpayments = await fetchpayments(username)
            setPayments(dbpayments)
        } catch (err) {
            console.error("Error:", err)
        }
    }

    const pay = async (amount) => {
        if (!currentUser.razorpayid) {
            toast.error("This creator has not set up payments yet.")
            return
        }
        try {
            let a = await initiate(amount, username, paymentform)
            let orderId = a.id
            var options = {
                key: currentUser.razorpayid,
                amount: amount,
                currency: "INR",
                name: "Get Me A Chai",
                description: "Support the creator",
                order_id: orderId,
                callback_url: `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
                prefill: {
                    name: paymentform.name,
                    email: "",
                    contact: ""
                },
                theme: { color: "#3399cc" }
            }
            var rzp1 = new Razorpay(options)
            rzp1.open()
        } catch (err) {
            toast.error("Payment failed. Please try again.")
            console.error(err)
        }
    }

    return (
        <>
            <Script src="https://checkout.razorpay.com/v1/checkout.js" />

            {/* Cover Image */}
            <div className='cover w-full relative'>
                <img
                    className='object-cover w-full h-48 md:h-[350px]'
                    src={currentUser.coverpic || "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200"}
                    alt="cover"
                />
                {/* Profile Picture */}
                <div className='absolute -bottom-16 left-1/2 -translate-x-1/2 border-white overflow-hidden border-4 rounded-full size-32'>
                    <img
                        className='rounded-full object-cover size-32'
                        width={128}
                        height={128}
                        src={currentUser.profilepic || "https://i.pravatar.cc/128"}
                        alt="profile"
                    />
                </div>
            </div>

            {/* User Info */}
            <div className="info flex justify-center items-center mt-20 mb-6 flex-col gap-2">
                <div className='font-bold text-xl'>@{username}</div>
                <div className='text-slate-400 text-sm'>
                    Lets help {username} get a chai!
                </div>
                <div className='text-slate-400 text-sm'>
                    {payments.length} Payments · ₹{payments.reduce((a, b) => a + b.amount, 0)} raised
                </div>
            </div>

            {/* Payment Section */}
            <div className="flex gap-6 w-[90%] mx-auto mb-20 flex-col md:flex-row">

                {/* Top Supporters */}
                <div className="supporters w-full md:w-1/2 bg-slate-900 rounded-lg text-white p-6">
                    <h2 className='text-2xl font-bold mb-5'>Top 10 Supporters</h2>
                    <ul className='text-base'>
                        {payments.length === 0 &&
                            <li className='text-slate-400'>No payments yet. Be the first to support!</li>
                        }
                        {payments.map((p, i) => (
                            <li key={i} className='my-4 flex gap-3 items-center'>
                                <img width={36} src="/avatar.gif" alt="avatar" className='rounded-full' />
                                <span>
                                    <span className='font-semibold'>{p.name}</span> donated{' '}
                                    <span className='font-bold text-green-400'>₹{p.amount}</span>{' '}
                                    with message{' '}
                                    <span className='italic text-slate-300'>&quot;{p.message}&quot;</span>
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Make Payment */}
                <div className="makePayment w-full md:w-1/2 bg-slate-900 rounded-lg text-white p-6">
                    <h2 className='text-2xl font-bold mb-5'>Make a Payment</h2>
                    <div className='flex gap-3 flex-col'>
                        <input
                            onChange={handleChange}
                            value={paymentform.name}
                            name='name'
                            type="text"
                            className='w-full p-3 rounded-lg bg-slate-800 placeholder-slate-400'
                            placeholder='Enter Name'
                        />
                        <input
                            onChange={handleChange}
                            value={paymentform.message}
                            name='message'
                            type="text"
                            className='w-full p-3 rounded-lg bg-slate-800 placeholder-slate-400'
                            placeholder='Enter Message'
                        />
                        <input
                            onChange={handleChange}
                            value={paymentform.amount}
                            name="amount"
                            type="number"
                            min="1"
                            className='w-full p-3 rounded-lg bg-slate-800 placeholder-slate-400'
                            placeholder='Enter Amount (₹)'
                        />
                        <button
                            onClick={() => pay(Number.parseInt(paymentform.amount) * 100)}
                            className="text-white bg-gradient-to-br from-purple-900 to-blue-900 hover:bg-gradient-to-bl font-medium rounded-lg text-sm px-5 py-3 text-center disabled:opacity-40 disabled:cursor-not-allowed"
                            disabled={
                                paymentform.name?.length < 3 ||
                                paymentform.message?.length < 4 ||
                                !paymentform.amount
                            }
                        >
                            Pay ₹{paymentform.amount || "0"}
                        </button>
                    </div>

                    {/* Quick Amount Buttons */}
                    <div className='flex gap-3 mt-5'>
                        <button
                            className='bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-sm'
                            onClick={() => setPaymentform({ ...paymentform, amount: "10" })}
                        >
                            Pay ₹10
                        </button>
                        <button
                            className='bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-sm'
                            onClick={() => setPaymentform({ ...paymentform, amount: "20" })}
                        >
                            Pay ₹20
                        </button>
                        <button
                            className='bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-sm'
                            onClick={() => setPaymentform({ ...paymentform, amount: "30" })}
                        >
                            Pay ₹30
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PaymentPage