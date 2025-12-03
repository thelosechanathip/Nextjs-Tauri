"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).__TAURI__) {
      (window as any).__TAURI__.invoke("start_backend")
        .then(console.log)
        .catch(console.error);
    }
  }, [])

  return (
    <>
      <div className="flex justify-center items-center min-h-screen gap-5">
        <h1>Hello World</h1>
        <button className="bg-red-500 text-white p-2 rounded-lg cursor-pointer" onClick={() => router.push('/test')}>Goto Test</button>
      </div>
    </>
  )
}
