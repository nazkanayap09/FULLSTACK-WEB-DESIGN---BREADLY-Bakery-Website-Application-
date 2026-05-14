"use client"

import { motion } from "framer-motion"
import { Wheat, Clock, Truck, ShieldCheck } from "lucide-react"

const features = [
  {
    icon: Wheat,
    title: "Bahan Segar",
    description:
      "Kami hanya menggunakan tepung organik dan bahan-bahan premium untuk setiap resep.",
  },
  {
    icon: Clock,
    title: "Dibuat Harian",
    description:
      "Setiap produk dipanggang segar setiap pagi oleh baker artisan kami.",
  },
  {
    icon: Truck,
    title: "Pengiriman Cepat",
    description:
      "Roti hangat diantar langsung ke rumah Anda dalam hitungan jam.",
  },
  {
    icon: ShieldCheck,
    title: "Tanpa Pengawet",
    description:
      "Kebaikan alami murni tanpa bahan tambahan atau pengawet buatan.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">
            Janji Kami
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
            Kenapa Pilih Breadly
          </h2>
        </motion.div>

        {/* Features Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group text-center"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary">
                <feature.icon className="h-8 w-8 text-primary transition-colors group-hover:text-primary-foreground" />
              </div>
              <h3 className="mb-3 font-serif text-xl font-bold text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
