"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Quote } from "lucide-react"

export function BakeryExperience() {
  return (
    <section id="about" className="bg-secondary/30 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/images/about-bakery.jpg"
                alt="Dapur bakery kami"
                fill
                className="object-cover"
              />
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-2xl bg-primary/10 -z-10" />
            <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-accent/20 -z-10" />
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-sm font-medium uppercase tracking-wider text-primary">
              Cerita Kami
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
              Pengalaman Breadly
            </h2>

            <div className="relative rounded-2xl bg-card p-8 shadow-lg">
              <Quote className="absolute -top-4 left-6 h-8 w-8 text-primary" />
              <blockquote className="font-serif text-xl italic text-card-foreground">
                {`"Kami tidak hanya membuat roti, kami menciptakan kenangan. Setiap roti menceritakan tradisi, passion, dan kebahagiaan berbagi roti hangat dengan orang tersayang."`}
              </blockquote>
              <div className="mt-6 flex items-center gap-4">
                <div className="h-12 w-12 overflow-hidden rounded-full bg-primary/20">
                  <div className="flex h-full w-full items-center justify-center font-serif text-lg font-bold text-primary">
                    AS
                  </div>
                </div>
                <div>
                  <p className="font-medium text-card-foreground">Andi Susanto</p>
                  <p className="text-sm text-muted-foreground">
                    Head Baker & Founder
                  </p>
                </div>
              </div>
            </div>

            <p className="text-muted-foreground">
              Didirikan tahun 2009, Breadly dimulai sebagai bakery keluarga kecil dengan
              misi sederhana: membawa roti artisan asli handmade kembali ke masyarakat.
              Hingga saat ini, kami terus menjaga tradisi itu dengan dedikasi dan cinta
              terhadap kerajinan kami.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="rounded-2xl bg-card p-4 shadow-md">
                <p className="font-serif text-3xl font-bold text-primary">15+</p>
                <p className="text-sm text-muted-foreground">Tahun Keunggulan</p>
              </div>
              <div className="rounded-2xl bg-card p-4 shadow-md">
                <p className="font-serif text-3xl font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground">Bahan Alami</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
