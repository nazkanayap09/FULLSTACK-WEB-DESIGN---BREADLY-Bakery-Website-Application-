"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  Truck,
  Store,
  CreditCard,
  Smartphone,
  Building2,
  MapPin,
  Clock,
  CheckCircle,
  Minus,
  Plus,
  Trash2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useCart, formatRupiah } from "@/lib/cart-context"

const deliveryOptions = [
  {
    id: "delivery",
    label: "Pengiriman ke Alamat",
    description: "Diantar langsung ke rumah Anda",
    icon: Truck,
    fee: 15000,
  },
  {
    id: "pickup",
    label: "Ambil di Toko",
    description: "Ambil pesanan di cabang pilihan",
    icon: Store,
    fee: 0,
  },
]

const paymentMethods = [
  {
    id: "gopay",
    label: "GoPay",
    icon: "/images/gopay.png",
    description: "Bayar dengan GoPay",
  },
  {
    id: "ovo",
    label: "OVO",
    icon: "/images/ovo.png",
    description: "Bayar dengan OVO",
  },
  {
    id: "dana",
    label: "DANA",
    icon: "/images/dana.png",
    description: "Bayar dengan DANA",
  },
  {
    id: "shopeepay",
    label: "ShopeePay",
    icon: "/images/shopeepay.png",
    description: "Bayar dengan ShopeePay",
  },
  {
    id: "transfer",
    label: "Transfer Bank",
    icon: null,
    description: "BCA, Mandiri, BNI, BRI",
  },
  {
    id: "cod",
    label: "Bayar di Tempat (COD)",
    icon: null,
    description: "Bayar saat pesanan diterima",
  },
]

const branches = [
  { id: "jakarta", name: "Breadly Jakarta Pusat", address: "Jl. Sudirman No. 123" },
  { id: "kemang", name: "Breadly Kemang", address: "Jl. Kemang Raya No. 45" },
  { id: "bandung", name: "Breadly Bandung", address: "Jl. Dago No. 78" },
  { id: "surabaya", name: "Breadly Surabaya", address: "Jl. Basuki Rahmat No. 56" },
  { id: "bali", name: "Breadly Bali", address: "Jl. Sunset Road No. 88" },
  { id: "yogya", name: "Breadly Yogyakarta", address: "Jl. Malioboro No. 32" },
]

export default function CheckoutPage() {
  const { items, updateQuantity, removeItem, totalPrice, clearCart } = useCart()
  const [deliveryMethod, setDeliveryMethod] = useState("delivery")
  const [paymentMethod, setPaymentMethod] = useState("gopay")
  const [selectedBranch, setSelectedBranch] = useState("jakarta")
  const [isOrdered, setIsOrdered] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const deliveryFee = deliveryMethod === "delivery" ? 15000 : 0
  const grandTotal = totalPrice + deliveryFee

  const handleOrder = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
    setIsOrdered(true)
    clearCart()
  }

  if (isOrdered) {
    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-2xl px-4 py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle className="h-12 w-12 text-primary" />
            </div>
            <h1 className="font-serif text-3xl font-bold text-foreground">
              Pesanan Berhasil!
            </h1>
            <p className="mt-4 text-muted-foreground">
              Terima kasih sudah memesan di Breadly. Pesanan Anda sedang diproses dan akan segera
              {deliveryMethod === "delivery"
                ? " dikirim ke alamat Anda."
                : " siap diambil di toko."}
            </p>
            <p className="mt-2 text-muted-foreground">
              Nomor Pesanan: <span className="font-bold text-primary">BRD-{Date.now().toString().slice(-8)}</span>
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/">
                <Button variant="outline" className="w-full rounded-full sm:w-auto">
                  Kembali ke Beranda
                </Button>
              </Link>
              <Link href="#menu">
                <Button className="w-full rounded-full sm:w-auto">
                  Pesan Lagi
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-2xl px-4 py-20">
          <div className="text-center">
            <h1 className="font-serif text-3xl font-bold text-foreground">
              Keranjang Kosong
            </h1>
            <p className="mt-4 text-muted-foreground">
              Keranjang belanja Anda masih kosong. Yuk mulai belanja!
            </p>
            <Link href="/#menu">
              <Button className="mt-6 rounded-full">Lihat Menu</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-12">
      {/* Header */}
      <div className="sticky top-0 z-40 glass">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Kembali</span>
            </Link>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                <span className="font-serif text-sm font-bold text-primary-foreground">B</span>
              </div>
              <span className="font-serif text-xl font-bold text-foreground">Breadly</span>
            </Link>
            <div className="w-20" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="mb-8 font-serif text-3xl font-bold text-foreground">Checkout</h1>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Cart Items */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="font-serif">Pesanan Anda</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 rounded-xl bg-secondary/50 p-4"
                  >
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="font-medium text-foreground">{item.name}</h3>
                        <p className="text-sm font-semibold text-primary">
                          {formatRupiah(item.price)}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-background text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-background text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-muted-foreground transition-colors hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">
                        {formatRupiah(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Delivery Method */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="font-serif">Metode Pengiriman</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={deliveryMethod}
                  onValueChange={setDeliveryMethod}
                  className="space-y-3"
                >
                  {deliveryOptions.map((option) => (
                    <label
                      key={option.id}
                      className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition-colors ${
                        deliveryMethod === option.id
                          ? "border-primary bg-primary/5"
                          : "border-transparent bg-secondary/50 hover:bg-secondary"
                      }`}
                    >
                      <RadioGroupItem value={option.id} />
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                        <option.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{option.label}</p>
                        <p className="text-sm text-muted-foreground">{option.description}</p>
                      </div>
                      <p className="font-semibold text-foreground">
                        {option.fee === 0 ? "Gratis" : formatRupiah(option.fee)}
                      </p>
                    </label>
                  ))}
                </RadioGroup>

                {/* Delivery Address or Branch Selection */}
                {deliveryMethod === "delivery" ? (
                  <div className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nama Lengkap</Label>
                        <Input id="name" placeholder="Masukkan nama lengkap" className="rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Nomor Telepon</Label>
                        <Input id="phone" placeholder="08xxxxxxxxxx" className="rounded-xl" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Alamat Lengkap</Label>
                      <Textarea
                        id="address"
                        placeholder="Masukkan alamat lengkap termasuk RT/RW, kelurahan, kecamatan"
                        className="rounded-xl"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="notes">Catatan (opsional)</Label>
                      <Input
                        id="notes"
                        placeholder="Contoh: rumah warna biru, dekat minimarket"
                        className="rounded-xl"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="mt-6">
                    <Label className="mb-3 block">Pilih Cabang</Label>
                    <RadioGroup
                      value={selectedBranch}
                      onValueChange={setSelectedBranch}
                      className="space-y-2"
                    >
                      {branches.map((branch) => (
                        <label
                          key={branch.id}
                          className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 transition-colors ${
                            selectedBranch === branch.id
                              ? "border-primary bg-primary/5"
                              : "border-transparent bg-secondary/50 hover:bg-secondary"
                          }`}
                        >
                          <RadioGroupItem value={branch.id} />
                          <MapPin className="h-5 w-5 text-primary" />
                          <div>
                            <p className="font-medium text-foreground">{branch.name}</p>
                            <p className="text-sm text-muted-foreground">{branch.address}</p>
                          </div>
                        </label>
                      ))}
                    </RadioGroup>
                    <div className="mt-4 rounded-xl bg-primary/5 p-4">
                      <div className="flex items-center gap-2 text-sm text-primary">
                        <Clock className="h-4 w-4" />
                        <span>Pesanan akan siap dalam 30-45 menit setelah pembayaran dikonfirmasi</span>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="font-serif">Metode Pembayaran</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={setPaymentMethod}
                  className="grid gap-3 sm:grid-cols-2"
                >
                  {paymentMethods.map((method) => (
                    <label
                      key={method.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 transition-colors ${
                        paymentMethod === method.id
                          ? "border-primary bg-primary/5"
                          : "border-transparent bg-secondary/50 hover:bg-secondary"
                      }`}
                    >
                      <RadioGroupItem value={method.id} />
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-background">
                        {method.id === "transfer" ? (
                          <Building2 className="h-5 w-5 text-primary" />
                        ) : method.id === "cod" ? (
                          <CreditCard className="h-5 w-5 text-primary" />
                        ) : (
                          <Smartphone className="h-5 w-5 text-primary" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{method.label}</p>
                        <p className="text-xs text-muted-foreground">{method.description}</p>
                      </div>
                    </label>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="font-serif">Ringkasan Pesanan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.name} x{item.quantity}
                      </span>
                      <span className="text-foreground">
                        {formatRupiah(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-foreground">{formatRupiah(totalPrice)}</span>
                  </div>
                  <div className="mt-2 flex justify-between text-sm">
                    <span className="text-muted-foreground">Ongkos Kirim</span>
                    <span className="text-foreground">
                      {deliveryFee === 0 ? "Gratis" : formatRupiah(deliveryFee)}
                    </span>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex justify-between">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="text-xl font-bold text-primary">
                      {formatRupiah(grandTotal)}
                    </span>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full rounded-full"
                  onClick={handleOrder}
                  disabled={isLoading}
                >
                  {isLoading ? "Memproses..." : "Bayar Sekarang"}
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                  Dengan memesan, Anda menyetujui Syarat & Ketentuan kami
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
