"use client"

import dynamic from "next/dynamic"

// React Router DOM-ды клиент жағында ғана импорттау үшін dynamic import қолданамыз
const App = dynamic(() => import("../src/App"), { ssr: false })

export default function Home() {
  return <App />
}
