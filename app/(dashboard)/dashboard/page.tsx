"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Clock, MapPin, Search, MoreHorizontal, Share2, Sliders, AlertCircle, TrendingUp } from "lucide-react"
import { useState } from "react"
import { useSession } from "next-auth/react"

// Blood Pressure Data
const bloodPressureData = [
  { day: "Mon", systolic: 120, diastolic: 80 },
  { day: "Tue", systolic: 125, diastolic: 82 },
  { day: "Wed", systolic: 118, diastolic: 78 },
  { day: "Thu", systolic: 122, diastolic: 81 },
  { day: "Fri", systolic: 130, diastolic: 85 },
  { day: "Sat", systolic: 127, diastolic: 83 },
  { day: "Sun", systolic: 124, diastolic: 79 },
]

// Analytics Overview Data
const analyticsData = [
  { month: "Jan", patients: 240, appointments: 180 },
  { month: "Feb", patients: 320, appointments: 260 },
  { month: "Mar", patients: 280, appointments: 220 },
  { month: "Apr", patients: 350, appointments: 290 },
  { month: "May", patients: 410, appointments: 350 },
  { month: "Jun", patients: 480, appointments: 420 },
]

// Prescription Status
const prescriptionStatus = [
  { name: "Normal", value: 65, fill: "#3b82f6" },
  { name: "Urgent", value: 20, fill: "#1e40af" },
  { name: "Review", value: 15, fill: "#60a5fa" },
]

// Prescriptions Table Data
const prescriptions = [
  {
    id: 1,
    date: "01.08.2024",
    number: "10EWK59",
    type: "NORMAL",
    physician: "Paweł Kowalski",
  },
  {
    id: 2,
    date: "28.07.2024",
    number: "1NU4PLR",
    type: "NORMAL",
    physician: "Sonia Makowska",
  },
  {
    id: 3,
    date: "27.06.2024",
    number: "1MOHGE1",
    type: "NORMAL",
    physician: "Justyna Rutkowska",
  },
  {
    id: 4,
    date: "11.06.2024",
    number: "1MDOTR9",
    type: "URGENT",
    physician: "Paweł Kowalski",
  },
  {
    id: 5,
    date: "05.05.2024",
    number: "1XL8QZ3",
    type: "NORMAL",
    physician: "Anna Lewandowska",
  },
]

export default function Dashboard() {
    const { data: session, status } = useSession()
  
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <main className="flex-1 overflow-y-auto bg-blue-50/30 p-4 md:p-6 lg:p-8 overflow-hidden">
      {/* Header Section */}
      <div className="mb-8">
     <h1 className="text-2xl md:text-2xl font-bold text-slate-900 tracking-tight mb-2">Welcome back, {session?.user.name}</h1>
        <p className="text-slate-600 text-base md:text-sm flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-blue-600" />
          You've got a new message from Dr. Paweł. Check your inbox! 🩺
        </p>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 border-0 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">Total Patients</p>
                <p className="text-2xl font-bold mt-2">1,284</p>
              </div>
              <TrendingUp className="w-12 h-12 opacity-20" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-blue-600 to-blue-700 border-0 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">Appointments</p>
                <p className="text-2xl font-bold mt-2">156</p>
              </div>
              <Clock className="w-12 h-12 opacity-20" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border border-slate-200">
          <CardContent className="p-6">
            <p className="text-slate-600 text-sm font-medium">Active Prescriptions</p>
            <p className="text-2xl font-bold text-slate-900 mt-2">89</p>
          </CardContent>
        </Card>
        <Card className="bg-white border border-slate-200">
          <CardContent className="p-6">
            <p className="text-slate-600 text-sm font-medium">Pending Reviews</p>
            <p className="text-2xl font-bold text-slate-900 mt-2">12</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Blood Pressure Chart */}
        <Card className="lg:col-span-2 shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle className="text-blue-900 text-xl">Blood Pressure Trend</CardTitle>
            <CardDescription>Weekly systolic and diastolic readings</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                systolic: {
                  label: "Systolic",
                  color: "#3b82f6",
                },
                diastolic: {
                  label: "Diastolic",
                  color: "#0ea5e9",
                },
              }}
              className="h-80"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={bloodPressureData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="day" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="systolic"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: "#3b82f6", r: 5 }}
                    activeDot={{ r: 7 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="diastolic"
                    stroke="#0ea5e9"
                    strokeWidth={3}
                    dot={{ fill: "#0ea5e9", r: 5 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Prescription Status Pie */}
        <Card className="shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle className="text-blue-900">Prescription Status</CardTitle>
            <CardDescription>Distribution by priority</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                normal: { label: "Normal", color: "#3b82f6" },
                urgent: { label: "Urgent", color: "#1e40af" },
                review: { label: "Review", color: "#60a5fa" },
              }}
              className="h-80"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={prescriptionStatus}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {prescriptionStatus.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2 shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle className="text-blue-900">Patient & Appointment Trends</CardTitle>
            <CardDescription>Last 6 months overview</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                patients: {
                  label: "Patients",
                  color: "#3b82f6",
                },
                appointments: {
                  label: "Appointments",
                  color: "#0ea5e9",
                },
              }}
              className="h-80"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analyticsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="patients"
                    stackId="1"
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.6}
                  />
                  <Area
                    type="monotone"
                    dataKey="appointments"
                    stackId="1"
                    stroke="#0ea5e9"
                    fill="#0ea5e9"
                    fillOpacity={0.6}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Next Appointment Card */}
        <Card className="shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle className="text-blue-900 text-lg">Next Appointment</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col justify-between h-full">
            <div>
              <p className="text-xl font-bold text-slate-900 mb-4">Friday, Nov 4</p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span className="text-sm">11:30 - 12:00 (30 min)</span>
                </div>
                <div className="flex items-start gap-2 text-slate-600">
                  <MapPin className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm leading-relaxed">Szpital Uniwersytecki Gdańsk</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg mb-6">
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=100&auto=format&fit=crop"
                  alt="Dr. Paweł Kowalski"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-slate-900 text-sm">Dr. Paweł Kowalski</p>
                  <p className="text-xs text-slate-500">Cardiologist</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Reschedule
              </Button>
              <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Details
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Prescriptions Table */}
      <Card className="shadow-sm border-slate-200">
        <CardHeader className="border-b border-slate-200">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle className="text-blue-900 text-lg">Prescriptions</CardTitle>
              <CardDescription>Recent prescriptions and orders</CardDescription>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto flex-wrap">
              <div className="relative flex-1 sm:flex-none">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Search prescriptions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 h-9 w-full sm:w-64 border-slate-200"
                />
              </div>
              <Button variant="ghost" size="sm" className="text-slate-500">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Share2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Share</span>
              </Button>
              <Button variant="ghost" size="sm" className="text-slate-500">
                <Sliders className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-50/50 hover:bg-slate-50/50">
                <TableRow className="border-slate-200">
                  <TableHead className="text-slate-700 font-semibold text-xs uppercase">Date</TableHead>
                  <TableHead className="text-slate-700 font-semibold text-xs uppercase">Number</TableHead>
                  <TableHead className="text-slate-700 font-semibold text-xs uppercase">Type</TableHead>
                  <TableHead className="text-slate-700 font-semibold text-xs uppercase">Physician</TableHead>
                  <TableHead className="text-slate-700 font-semibold text-xs uppercase">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prescriptions.map((rx) => (
                  <TableRow key={rx.id} className="border-slate-100 hover:bg-blue-50/30">
                    <TableCell className="font-medium text-slate-900 py-4">{rx.date}</TableCell>
                    <TableCell className="text-slate-600">{rx.number}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          rx.type === "URGENT" ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {rx.type}
                      </span>
                    </TableCell>
                    <TableCell className="text-slate-600">{rx.physician}</TableCell>
                    <TableCell>
                      <Button variant="link" size="sm" className="text-blue-600 hover:text-blue-700 p-0 h-auto">
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
