"use client"

import { useState, useCallback } from "react"
import Image from "next/image"
import { CategoryCard } from "@/components/category-card"
import { categories } from "@/lib/categories"

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(() =>
    Math.floor(Math.random() * categories.length)
  )
  const [isAnimating, setIsAnimating] = useState(false)

  const handleNext = useCallback(() => {
    if (isAnimating) return
    
    setIsAnimating(true)
    
    setTimeout(() => {
      let newIndex: number
      do {
        newIndex = Math.floor(Math.random() * categories.length)
      } while (newIndex === currentIndex && categories.length > 1)
      
      setCurrentIndex(newIndex)
      setIsAnimating(false)
    }, 150)
  }, [currentIndex, isAnimating])

  const monkeyPositions = [
    { className: "bottom-0 left-0 w-32 sm:w-44 -rotate-12", delay: "0s" },
    { className: "bottom-0 right-0 w-32 sm:w-44 rotate-12 scale-x-[-1]", delay: "0.2s" },
    { className: "top-4 left-4 w-20 sm:w-28 -rotate-6", delay: "0.4s" },
    { className: "top-4 right-4 w-20 sm:w-28 rotate-6 scale-x-[-1]", delay: "0.6s" },
  ]

  const questionMarks = [
    { top: "8%", left: "15%", color: "text-green-400", size: "text-5xl", rotate: "-rotate-12" },
    { top: "12%", left: "8%", color: "text-yellow-400", size: "text-4xl", rotate: "rotate-6" },
    { top: "5%", left: "22%", color: "text-pink-400", size: "text-3xl", rotate: "-rotate-6" },
    { top: "10%", right: "18%", color: "text-green-400", size: "text-4xl", rotate: "rotate-12" },
    { top: "6%", right: "10%", color: "text-yellow-400", size: "text-5xl", rotate: "-rotate-3" },
  ]

  return (
    <main className="min-h-svh flex flex-col items-center justify-center p-4 bg-background relative overflow-hidden">
      {/* Tan/beige ground wave at bottom */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-secondary"
        style={{
          borderTopLeftRadius: "50% 100%",
          borderTopRightRadius: "50% 100%",
        }}
        aria-hidden="true"
      />

      {/* Floating question marks */}
      {questionMarks.map((qm, i) => (
        <span
          key={i}
          className={`absolute ${qm.color} ${qm.size} ${qm.rotate} font-black opacity-90 animate-bounce pointer-events-none select-none`}
          style={{
            top: qm.top,
            left: qm.left,
            right: qm.right,
            animationDelay: `${i * 0.15}s`,
            animationDuration: "2s",
          }}
          aria-hidden="true"
        >
          ?
        </span>
      ))}

      {/* Cartoon monkeys */}
      {monkeyPositions.map((pos, i) => (
        <div
          key={i}
          className={`absolute ${pos.className} pointer-events-none select-none animate-bounce`}
          style={{
            animationDelay: pos.delay,
            animationDuration: "1.5s",
          }}
          aria-hidden="true"
        >
          <Image
            src="/monkey.jpg"
            alt=""
            width={200}
            height={200}
            className="w-full h-auto drop-shadow-lg"
          />
        </div>
      ))}
      
      <div className="w-full max-w-lg flex flex-col items-center gap-6 sm:gap-8 relative z-10 pb-16">
        {/* Multi-colored title like the board game */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-center text-balance drop-shadow-lg leading-tight">
          <span className="text-orange-400">SEND</span>{" "}
          <span className="text-amber-200">ABEN</span>{" "}
          <span className="text-primary">VIDERE!</span>
        </h1>
        
        <CategoryCard 
          category={categories[currentIndex]} 
          isAnimating={isAnimating}
        />
        
        <button
          onClick={handleNext}
          disabled={isAnimating}
          className="w-full max-w-xs py-5 px-8 text-2xl sm:text-3xl font-bold rounded-full bg-primary text-primary-foreground shadow-lg hover:scale-105 active:scale-95 transition-transform duration-150 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          Næste
        </button>
      </div>
    </main>
  )
}
