"use client"

import { DollarSign, ShoppingCart, Package, Users } from "lucide-react"
import { StatsCard } from "@/components/admin/stats-card"
import { ProductsTable } from "@/components/admin/products-table"
import { OrdersTable } from "@/components/admin/orders-table"
import { RevenueChart } from "@/components/admin/revenue-chart"

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground lg:text-3xl">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s what&apos;s happening with your bakery today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Revenue"
          value="$24,580"
          change={12.5}
          changeLabel="vs last month"
          icon={DollarSign}
          iconColor="bg-green-100 text-green-700"
        />
        <StatsCard
          title="Total Orders"
          value="1,245"
          change={8.2}
          changeLabel="vs last month"
          icon={ShoppingCart}
          iconColor="bg-blue-100 text-blue-700"
        />
        <StatsCard
          title="Products Sold"
          value="3,847"
          change={-2.4}
          changeLabel="vs last month"
          icon={Package}
          iconColor="bg-amber-100 text-amber-700"
        />
        <StatsCard
          title="New Customers"
          value="284"
          change={18.7}
          changeLabel="vs last month"
          icon={Users}
          iconColor="bg-purple-100 text-purple-700"
        />
      </div>

      {/* Charts and Tables */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart />
        <ProductsTable />
      </div>

      {/* Orders Table */}
      <OrdersTable />
    </div>
  )
}
