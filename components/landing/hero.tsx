"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import { formatRupiah } from "@/lib/cart-context"

export function Hero() {
  return (
    <section className="grain-overlay relative min-h-screen overflow-hidden pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[calc(100vh-5rem)] items-center gap-12 py-12 lg:grid-cols-2 lg:gap-8 lg:py-0">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm text-primary"
            >
              <Sparkles className="h-4 w-4" />
              <span>Dipanggang Segar Setiap Pagi</span>
            </motion.div>

            <h1 className="font-serif text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
              <span className="text-balance">Roti Segar</span>
              <br />
              <span className="text-primary">Kebahagiaan</span>
              <br />
              <span className="text-balance">Setiap Hari</span>
            </h1>

            <p className="mx-auto mt-6 max-w-lg text-pretty text-lg text-muted-foreground lg:mx-0">
              Rasakan kehangatan roti artisan asli. Setiap roti dibuat dengan cinta menggunakan bahan-bahan pilihan terbaik.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Link href="#menu">
                <Button size="lg" className="group rounded-full px-8">
                  Pesan Sekarang
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="#menu">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8"
                >
                  Lihat Menu
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 flex items-center justify-center gap-8 lg:justify-start">
              <div className="text-center">
                <p className="font-serif text-3xl font-bold text-foreground">15+</p>
                <p className="text-sm text-muted-foreground">Tahun Pengalaman</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="text-center">
                <p className="font-serif text-3xl font-bold text-foreground">50K+</p>
                <p className="text-sm text-muted-foreground">Pelanggan Puas</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="text-center">
                <p className="font-serif text-3xl font-bold text-foreground">4.9</p>
                <p className="text-sm text-muted-foreground">Rating</p>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10"
          >
            <div className="relative mx-auto aspect-square max-w-lg lg:max-w-none">
              {/* Main Image */}
              <div className="relative h-full w-full overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src="/images/hero-bread.jpg"
                  alt="Roti artisan segar"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -left-6 top-1/4 rounded-2xl bg-card p-4 shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-xl">
                    <Image
                      src="/images/croissant.jpg"
                      alt="Croissant"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">Croissant</p>
                    <p className="text-sm text-primary">{formatRupiah(25000)}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -right-6 bottom-1/4 rounded-2xl bg-card p-4 shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-xl">
                    <Image
                      src="/images/sourdough.jpg"
                      alt="Sourdough"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">Sourdough</p>
                    <p className="text-sm text-primary">{formatRupiah(45000)}</p>
                  </div>
                </div>
              </motion.div>

              {/* Decorative circle */}
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute left-0 top-0 h-full w-full">
        <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
      </div>
    </section>
  )
}
