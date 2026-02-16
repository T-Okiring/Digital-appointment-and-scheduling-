"use client"

import { useState } from "react"
import { Eye, EyeOff, Loader2, Mail, Lock, User, Phone } from "lucide-react"
import { useForm } from "react-hook-form"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"
import { Input } from "../ui/input"
import { UserProps } from "@/types/types"
import { createUser } from "@/actions/users"

export default function RegisterForm() {
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [emailErr, setEmailErr] = useState<string | null>(null)
  
  // Extend UserProps with confirmPassword for form usage
  type RegisterFormValues = UserProps & { confirmPassword?: string }
  
  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
    watch,
  } = useForm<RegisterFormValues>()
  
  const router = useRouter()
  const password = watch("password")

  async function onSubmit(data: UserProps) {
    setLoading(true)
    setEmailErr(null)
    
    data.name = `${data.firstName} ${data.lastName}`
    data.image = "https://utfs.io/f/59b606d1-9148-4f50-ae1c-e9d02322e834-2558r.png"
    
    try {
      const res = await createUser(data)
      if (res.status === 409) {
        setLoading(false)
        setEmailErr(res.error)
        toast.error(res.error)
      } else if (res.status === 200) {
        setLoading(false)
        toast.success("Account Created successfully")
        reset()
        router.push("/login")
      } else {
        setLoading(false)
        toast.error("Something went wrong")
      }
    } catch (error) {
      setLoading(false)
      console.error("Network Error:", error)
      toast.error("It seems something is wrong, try again")
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
      {/* Name Fields */}
      <div className="grid grid-cols-2 gap-3">
        {/* First Name */}
        <div className="space-y-2">
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-800">
            First Name
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <Input
              {...register("firstName", { required: "First name is required" })}
              id="firstName"
              type="text"
              placeholder="John"
              className="w-full pl-10 border-2 border-gray-300 focus:border-[#2956e6] focus:ring-0 outline-none transition-colors"
            />
          </div>
          {errors.firstName && (
            <p className="text-xs text-red-600">{errors.firstName.message}</p>
          )}
        </div>

        {/* Last Name */}
        <div className="space-y-2">
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-800">
            Last Name
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <Input
              {...register("lastName", { required: "Last name is required" })}
              id="lastName"
              type="text"
              placeholder="Doe"
              className="w-full pl-10 border-2 border-gray-300 focus:border-[#2956e6] focus:ring-0 outline-none transition-colors"
            />
          </div>
          {errors.lastName && (
            <p className="text-xs text-red-600">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      {/* Email */}
      <div className="space-y-2">
        <label htmlFor="email" className="block text-sm font-medium text-gray-800">
          Email
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input
            {...register("email", { 
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address"
              }
            })}
            id="email"
            type="email"
            placeholder="john@hospital.com"
            className="w-full pl-10 border-2 border-gray-300 focus:border-[#2956e6] focus:ring-0 outline-none transition-colors"
          />
        </div>
        {errors.email && (
          <p className="text-xs text-red-600">{errors.email.message}</p>
        )}
        {emailErr && (
          <p className="text-xs text-red-600">{emailErr}</p>
        )}
      </div>

      {/* Phone */}
      <div className="space-y-2">
        <label htmlFor="phone" className="block text-sm font-medium text-gray-800">
          Phone Number
        </label>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input
            {...register("phone", { 
              required: "Phone number is required",
              pattern: {
                value: /^[0-9+\-\s()]*$/,
                message: "Invalid phone number"
              }
            })}
            id="phone"
            type="tel"
            placeholder="+1 (555) 000-0000"
            className="w-full pl-10 border-2 border-gray-300 focus:border-[#2956e6] focus:ring-0 outline-none transition-colors"
          />
        </div>
        {errors.phone && (
          <p className="text-xs text-red-600">{errors.phone.message}</p>
        )}
      </div>

     <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
         {/* Password */}
      <div className="space-y-2">
        <label htmlFor="password" className="block text-sm font-medium text-gray-800">
          Password
        </label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input
            {...register("password", { 
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters"
              }
            })}
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Minimum 8 characters"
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
      </div>

      {/* Confirm Password */}
      <div className="space-y-2">
        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-800">
          Confirm Password
        </label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input
            {...register("confirmPassword", { 
              required: "Please confirm your password",
              validate: (value) => value === password || "Passwords do not match"
            })}
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm password"
            className="w-full pl-10 pr-10 border-2 border-gray-300 focus:border-[#2956e6] focus:ring-0 outline-none transition-colors"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
          >
            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="text-xs text-red-600">{errors.confirmPassword.message}</p>
        )}
      </div>
     </div>

      {/* Sign Up Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-[#2956e6] px-4 py-2.5 text-base font-semibold text-white tracking-tight shadow hover:bg-[#264fce] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" size={18} />
            Creating Account...
          </>
        ) : (
          <>
            <User size={18} />
            Create Account
          </>
        )}
      </button>
    </form>
  )
}