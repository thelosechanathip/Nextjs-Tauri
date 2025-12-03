"use client"

import { useRouter } from "next/navigation"

export default function Test() {
    const router = useRouter()

    return (
        <div className="flex justify-center items-center min-h-screen gap-5">
            <h1>Test Page</h1>
            <button className="bg-red-500 text-white p-2 rounded-lg cursor-pointer" onClick={() => router.push('/')}>Goto Home</button>
        </div>
    )
}