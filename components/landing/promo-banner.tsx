"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Percent } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PromoBanner() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground sm:p-12"
        >
          {/* Background decorations */}
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10" />
          <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-white/10" />
          <div className="absolute bottom-1/4 right-1/4 h-24 w-24 rounded-full bg-white/5" />

          <div className="relative z-10 flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
            <div className="flex items-center gap-6">
              <div className="hidden h-20 w-20 items-center justify-center rounded-2xl bg-white/20 sm:flex">
                <Percent className="h-10 w-10" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold sm:text-3xl">
                  Diskon Pesanan Pertama
                </h3>
                <p className="mt-2 text-lg text-primary-foreground/80">
                  Dapatkan <span className="font-bold">DISKON 20%</span> untuk pesanan pertama dengan kode{" "}
                  <span className="rounded bg-white/20 px-2 py-1 font-mono font-bold">
                    BREADLY20
                  </span>
                </p>
              </div>
            </div>

            <Link href="#menu">
              <Button
                size="lg"
                variant="secondary"
                className="group rounded-full px-8"
              >
                Belanja Sekarang
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
