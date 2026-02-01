"use client"

interface CategoryCardProps {
  category: string
  isAnimating: boolean
}

export function CategoryCard({ category, isAnimating }: CategoryCardProps) {
  return (
    <div
      className={`
        w-full aspect-[4/3] flex items-center justify-center p-6 sm:p-10
        bg-card rounded-3xl shadow-2xl border-4 border-amber-600/50
        transition-all duration-150
        ${isAnimating ? "scale-95 opacity-0" : "scale-100 opacity-100"}
      `}
    >
      <p className="text-3xl sm:text-4xl md:text-5xl font-black text-amber-900 text-center text-balance leading-tight drop-shadow-sm">
        {category}
      </p>
    </div>
  )
}
