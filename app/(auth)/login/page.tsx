import AuthLayout from "@/components/Forms/auth-layout"
import LoginForm from "@/components/Forms/login-form"
import Link from "next/link"

export const metadata = {
  title: "Login -  Zia Angelina Hospital Hospital Management",
  description: "Login to your  Zia Angelina Hospital account",
}

export default function LoginPage() {
  return (
    <AuthLayout>
      <div className="">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-full border-[1.5px] border-[#2956e6] flex items-center justify-center">
            <div className="w-4 h-4 border-[3px] border-[#2956e6] border-t-transparent rounded-full"></div>
          </div>
          <span className="text-[#2956e6] text-lg tracking-tight font-semibold leading-snug"> Zia Angelina Hospital</span>
        </div>

        {/* Heading */}
        <h1 className="text-2xl tracking-tight font-semibold text-gray-900 leading-tight">Login</h1>
        <p className="mt-2 text-base font-normal text-gray-600 leading-relaxed">
          Enter your credentials to login to your account
        </p>

        {/* Form */}
        <LoginForm />

        {/* Footer */}
        <p className="mt-6 text-sm font-normal text-gray-600 text-center leading-relaxed">
          Don't have an account?{" "}
          <Link href="/register" className="font-medium text-[#2956e6] hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}
