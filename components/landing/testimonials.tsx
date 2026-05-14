"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    id: 1,
    name: "Sarah Wijaya",
    avatar: "SW",
    rating: 5,
    text: "Sourdough dari Breadly sangat luar biasa! Kulitnya renyah sempurna dan dalamnya sangat lembut. Bakery terbaik di kota!",
  },
  {
    id: 2,
    name: "Budi Santoso",
    avatar: "BS",
    rating: 5,
    text: "Saya pesan croissant mereka setiap minggu untuk brunch keluarga. Selalu segar dan rasanya seperti langsung dari Paris.",
  },
  {
    id: 3,
    name: "Dewi Lestari",
    avatar: "DL",
    rating: 5,
    text: "Kualitas dan konsistensinya luar biasa. Sudah jadi pelanggan selama 3 tahun dan setiap roti selalu sempurna seperti yang pertama.",
  },
  {
    id: 4,
    name: "Rizky Pratama",
    avatar: "RP",
    rating: 5,
    text: "Akhirnya menemukan bakery yang menggunakan bahan berkualitas asli. Kue ulang tahunnya cantik dan enak banget!",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">
            Testimonials
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
            Apa Kata Pelanggan Kami
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-0 bg-card shadow-md transition-shadow hover:shadow-lg">
                <CardContent className="p-6">
                  <Quote className="mb-4 h-8 w-8 text-primary/30" />

                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-primary text-primary"
                      />
                    ))}
                  </div>

                  <p className="mb-6 text-card-foreground">{testimonial.text}</p>

                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-medium text-primary">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Pelanggan Terverifikasi
                      </p>
                    </div>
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
