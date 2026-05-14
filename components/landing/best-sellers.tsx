"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Star, Flame, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart, formatRupiah } from "@/lib/cart-context"

const bestSellers = [
  {
    id: 101,
    name: "Classic Sourdough",
    description: "Roti signature kami dengan kulit renyah yang sempurna",
    price: 45000,
    rating: 4.9,
    reviews: 2453,
    sales: 12500,
    image: "/images/sourdough.jpg",
    isHot: true,
  },
  {
    id: 102,
    name: "Birthday Cake Lucu",
    description: "Kue ulang tahun cantik dengan dekorasi lucu dan krim lembut",
    price: 285000,
    rating: 4.9,
    reviews: 1876,
    sales: 9800,
    image: "/images/birthday-cake.jpg",
    isHot: true,
  },
  {
    id: 103,
    name: "Cinnamon Swirl",
    description: "Roti gulung lembut dengan krim keju",
    price: 28000,
    rating: 4.9,
    reviews: 1543,
    sales: 7600,
    image: "/images/cinnamon-roll.jpg",
    isHot: false,
  },
  {
    id: 104,
    name: "Fruit Tart",
    description: "Tart buah segar dengan krim pastry yang lembut",
    price: 65000,
    rating: 4.8,
    reviews: 1234,
    sales: 5400,
    image: "/images/tart.jpg",
    isHot: true,
  },
  {
    id: 105,
    name: "Fudgy Brownies",
    description: "Brownies cokelat dengan tekstur fudgy yang lembut",
    price: 35000,
    rating: 4.8,
    reviews: 987,
    sales: 4200,
    image: "/images/brownies.jpg",
    isHot: false,
  },
  {
    id: 106,
    name: "Rainbow Cupcake",
    description: "Cupcake warna-warni dengan frosting yang lembut",
    price: 22000,
    rating: 4.9,
    reviews: 2100,
    sales: 8900,
    image: "/images/cupcake.jpg",
    isHot: true,
  },
]

export function BestSellers() {
  const { addItem } = useCart()

  const handleAddToCart = (product: typeof bestSellers[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
  }

  return (
    <section className="bg-secondary/50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">
            Favorit Pelanggan
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
            Produk Terlaris
          </h2>
        </motion.div>

        {/* Products Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {bestSellers.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl bg-card p-6 shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              {product.isHot && (
                <Badge className="absolute right-4 top-4 z-10 gap-1 bg-destructive text-destructive-foreground">
                  <Flame className="h-3 w-3" />
                  LARIS
                </Badge>
              )}

              <div className="relative mb-4 aspect-square overflow-hidden rounded-2xl">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-primary text-primary" />
                    <span className="font-medium text-foreground">
                      {product.rating}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({product.reviews.toLocaleString()} ulasan)
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-card-foreground">
                  {product.name}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {product.description}
                </p>

                <p className="text-sm text-muted-foreground">
                  {product.sales.toLocaleString()} terjual
                </p>

                <div className="flex items-center justify-between pt-2">
                  <p className="text-2xl font-bold text-primary">
                    {formatRupiah(product.price)}
                  </p>
                  <Button
                    className="gap-2 rounded-full"
                    onClick={() => handleAddToCart(product)}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Tambah
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
