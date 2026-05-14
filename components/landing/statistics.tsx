"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Croissant, Users, Star, Award } from "lucide-react"

const stats = [
  {
    icon: Croissant,
    value: 250000,
    suffix: "+",
    label: "Roti Terjual",
    format: (n: number) => n.toLocaleString("id-ID"),
  },
  {
    icon: Users,
    value: 50000,
    suffix: "+",
    label: "Pelanggan Puas",
    format: (n: number) => n.toLocaleString("id-ID"),
  },
  {
    icon: Star,
    value: 4.9,
    suffix: "",
    label: "Rating Rata-rata",
    format: (n: number) => n.toFixed(1),
  },
  {
    icon: Award,
    value: 15,
    suffix: "+",
    label: "Penghargaan",
    format: (n: number) => n.toString(),
  },
]

function AnimatedCounter({
  value,
  suffix,
  format,
  inView,
}: {
  value: number
  suffix: string
  format: (n: number) => string
  inView: boolean
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return

    const duration = 2000
    const steps = 60
    const stepValue = value / steps
    const stepDuration = duration / steps

    let current = 0
    const timer = setInterval(() => {
      current += stepValue
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(current)
      }
    }, stepDuration)

    return () => clearInterval(timer)
  }, [value, inView])

  return (
    <span>
      {format(count)}
      {suffix}
    </span>
  )
}

export function Statistics() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="bg-primary py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center text-primary-foreground"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
                <stat.icon className="h-7 w-7" />
              </div>
              <p className="font-serif text-4xl font-bold">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  format={stat.format}
                  inView={inView}
                />
              </p>
              <p className="mt-1 text-primary-foreground/80">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
