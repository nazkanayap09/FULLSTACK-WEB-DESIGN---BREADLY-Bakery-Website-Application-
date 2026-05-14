"use client"

import { motion } from "framer-motion"
import { MapPin, Clock, Phone } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const branches = [
  {
    id: 1,
    name: "Breadly Jakarta Pusat",
    address: "Jl. Sudirman No. 123, Menteng, Jakarta Pusat 10220",
    phone: "(021) 555-1234",
    hours: "07:00 - 21:00",
    isMain: true,
  },
  {
    id: 2,
    name: "Breadly Kemang",
    address: "Jl. Kemang Raya No. 45, Jakarta Selatan 12730",
    phone: "(021) 555-5678",
    hours: "07:00 - 22:00",
    isMain: false,
  },
  {
    id: 3,
    name: "Breadly Bandung",
    address: "Jl. Dago No. 78, Coblong, Bandung 40135",
    phone: "(022) 555-9012",
    hours: "08:00 - 21:00",
    isMain: false,
  },
  {
    id: 4,
    name: "Breadly Surabaya",
    address: "Jl. Basuki Rahmat No. 56, Surabaya 60271",
    phone: "(031) 555-3456",
    hours: "07:00 - 21:00",
    isMain: false,
  },
  {
    id: 5,
    name: "Breadly Bali",
    address: "Jl. Sunset Road No. 88, Kuta, Bali 80361",
    phone: "(0361) 555-7890",
    hours: "08:00 - 22:00",
    isMain: false,
  },
  {
    id: 6,
    name: "Breadly Yogyakarta",
    address: "Jl. Malioboro No. 32, Yogyakarta 55213",
    phone: "(0274) 555-2345",
    hours: "07:00 - 21:00",
    isMain: false,
  },
]

export function Branches() {
  return (
    <section id="branches" className="bg-secondary/30 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">
            Lokasi Kami
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
            Cabang Breadly
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Kunjungi cabang Breadly terdekat untuk menikmati roti dan kue segar langsung dari oven kami.
          </p>
        </motion.div>

        {/* Branches Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {branches.map((branch, index) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`h-full border-0 shadow-md transition-shadow hover:shadow-lg ${branch.isMain ? "ring-2 ring-primary" : "bg-card"}`}>
                <CardContent className="p-6">
                  {branch.isMain && (
                    <span className="mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      Cabang Utama
                    </span>
                  )}
                  
                  <h3 className="font-serif text-xl font-bold text-card-foreground">
                    {branch.name}
                  </h3>
                  
                  <div className="mt-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-sm text-muted-foreground">
                        {branch.address}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-sm text-muted-foreground">
                        {branch.phone}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-sm text-muted-foreground">
                        Buka setiap hari: {branch.hours}
                      </span>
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
