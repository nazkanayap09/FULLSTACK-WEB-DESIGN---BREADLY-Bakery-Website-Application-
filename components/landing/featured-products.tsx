"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Star, ShoppingCart, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useCart, formatRupiah } from "@/lib/cart-context"

const products = [
  {
    id: 1,
    name: "Butter Croissant",
    price: 25000,
    rating: 4.9,
    image: "/images/croissant.jpg",
  },
  {
    id: 2,
    name: "Artisan Sourdough",
    price: 45000,
    rating: 4.8,
    image: "/images/sourdough.jpg",
  },
  {
    id: 3,
    name: "French Baguette",
    price: 32000,
    rating: 4.7,
    image: "/images/baguette.jpg",
  },
  {
    id: 4,
    name: "Cinnamon Roll",
    price: 28000,
    rating: 4.9,
    image: "/images/cinnamon-roll.jpg",
  },
  {
    id: 5,
    name: "Chocolate Danish",
    price: 30000,
    rating: 4.6,
    image: "/images/danish.jpg",
  },
  {
    id: 6,
    name: "Brioche Loaf",
    price: 55000,
    rating: 4.8,
    image: "/images/brioche.jpg",
  },
  {
    id: 7,
    name: "Rainbow Cupcake",
    price: 22000,
    rating: 4.9,
    image: "/images/cupcake.jpg",
  },
  {
    id: 8,
    name: "Glazed Donut",
    price: 18000,
    rating: 4.7,
    image: "/images/donut.jpg",
  },
]

export function FeaturedProducts() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const { addItem } = useCart()

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -320 : 320
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" })
    }
  }

  const handleAddToCart = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
  }

  return (
    <section id="menu" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex items-end justify-between"
        >
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">
              Koleksi Kami
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
              Produk Unggulan
            </h2>
          </div>
          <div className="hidden gap-2 sm:flex">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={() => scroll("left")}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={() => scroll("right")}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </motion.div>

        {/* Products Carousel */}
        <div
          ref={scrollRef}
          className="scrollbar-hide flex gap-6 overflow-x-auto pb-4"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="min-w-[280px] flex-shrink-0"
              style={{ scrollSnapAlign: "start" }}
            >
              <Card className="group cursor-pointer overflow-hidden border-0 bg-card shadow-md transition-all duration-300 hover:shadow-xl">
                <CardContent className="p-0">
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    <Button
                      size="icon"
                      className="absolute bottom-4 right-4 rounded-full opacity-0 transition-all group-hover:opacity-100"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingCart className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="p-4">
                    <div className="mb-2 flex items-center gap-1">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="text-sm text-muted-foreground">
                        {product.rating}
                      </span>
                    </div>
                    <h3 className="font-medium text-card-foreground">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-lg font-semibold text-primary">
                      {formatRupiah(product.price)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
