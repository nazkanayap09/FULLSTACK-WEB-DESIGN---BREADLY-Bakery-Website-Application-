"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, ArrowRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
    }
  }

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl glass p-8 sm:p-12"
        >
          {/* Background decorations */}
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Mail className="h-8 w-8 text-primary" />
            </div>

            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
              Tetap Update dengan Newsletter Kami
            </h2>
            <p className="mt-4 text-muted-foreground">
              Berlangganan untuk mendapatkan penawaran eksklusif, pengumuman produk baru, dan
              tips baking langsung ke inbox Anda.
            </p>

            {isSubscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 flex items-center justify-center gap-2 text-primary"
              >
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">
                  Terima kasih sudah berlangganan!
                </span>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
              >
                <Input
                  type="email"
                  placeholder="Masukkan email Anda"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 w-full rounded-full bg-background px-6 sm:max-w-xs"
                  required
                />
                <Button
                  type="submit"
                  size="lg"
                  className="group w-full rounded-full px-8 sm:w-auto"
                >
                  Berlangganan
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            )}

            <p className="mt-4 text-sm text-muted-foreground">
              Tanpa spam, berhenti berlangganan kapan saja.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
