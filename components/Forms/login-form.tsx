"use client"

import { useState } from "react"
import { Eye, EyeOff, Loader2, Mail, Lock } from "lucide-react"
import { useForm } from "react-hook-form"
import { useRouter, useSearchParams } from "next/navigation"
import { signIn } from "next-auth/react"
import toast from "react-hot-toast"
import { Input } from "../ui/input"
import { LoginProps } from "@/types/types"

export default function LoginForm() {
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [passErr, setPassErr] = useState("")
  
  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
  } = useForm<LoginProps>()
  
  const params = useSearchParams()
  const returnUrl = params.get("returnUrl") || "/dashboard"
  const router = useRouter()

  async function onSubmit(data: LoginProps) {
    try {
      setLoading(true)
      setPassErr("")
      console.log("Attempting to sign in with credentials:", data)
      const loginData = await signIn("credentials", {
        ...data,
        redirect: false,
      })
      console.log("SignIn response:", loginData)
      if (loginData?.error) {
        setLoading(false)
        toast.error("Sign-in error: Check your credentials")
        setPassErr("Wrong Credentials, Check again")
      } else {
        reset()
        setLoading(false)
        toast.success("Login Successful")
        setPassErr("")
        router.push(returnUrl)
      }
    } catch (error) {
      setLoading(false)
      console.error("Network Error:", error)
      toast.error("It seems something is wrong with your Network")
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
      {/* Email */}
      <div className="space-y-2">
        <label htmlFor="email" className="block text-sm font-medium text-gray-800">
          Email
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input
            {...register("email", { required: "Email is required" })}
            id="email"
            type="email"
            placeholder="example@hospital.com"
            className="w-full pl-10 border-2 border-gray-300 focus:border-[#2956e6] focus:ring-0 outline-none transition-colors"
          />
        </div>
        {errors.email && (
          <p className="text-xs text-red-600">{errors.email.message}</p>
        )}
      </div>

      {/* Password */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="block text-sm font-medium text-gray-800">
            Password
          </label>
        </div>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input
            {...register("password", { required: "Password is required" })}
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className="w-full pl-10 pr-10 border-2 border-gray-300 focus:border-[#2956e6] focus:ring-0 outline-none transition-colors"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && (
          <p className="text-xs text-red-600">{errors.password.message}</p>
        )}
        {passErr && (
          <p className="text-xs text-red-600">{passErr}</p>
        )}
        <div className="flex justify-end">
          <a href="#" className="text-xs font-medium text-[#2956e6] hover:underline">
            Forgot Password?
          </a>
        </div>
      </div>

      {/* Sign In Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#2956e6] px-4 py-2.5 text-base font-semibold text-white tracking-tight shadow hover:bg-[#264fce] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" size={18} />
            Signing In...
          </>
        ) : (
          <>
            <Lock size={18} />
            Sign In
          </>
        )}
      </button>
    </form>
  )
}