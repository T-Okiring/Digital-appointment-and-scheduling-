import AuthLayout from "@/components/Forms/auth-layout"
import RegisterForm from "@/components/Forms/register-form"
import Link from "next/link"

export const metadata = {
  title: "Register -  Zia Angelina Hospital Hospital Management",
  description: "Create your  Zia Angelina Hospital account",
}

export default function RegisterPage() {
  return (
    <AuthLayout>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-full border-[1.5px] border-[#2956e6] flex items-center justify-center">
            <div className="w-4 h-4 border-[3px] border-[#2956e6] border-t-transparent rounded-full"></div>
          </div>
          <span className="text-[#2956e6] text-lg tracking-tight font-semibold leading-snug"> Zia Angelina Hospital</span>
        </div>

        {/* Heading */}
        <h1 className="text-2xl tracking-tight font-semibold text-gray-900 leading-tight">Create Account</h1>
        <p className="mt-2 text-base font-normal text-gray-600 leading-relaxed">
          Sign up to start using  Zia Angelina Hospital Hospital Management System
        </p>

        {/* Form */}
        <RegisterForm />

        {/* Footer */}
        <p className="mt-6 text-sm font-normal text-gray-600 text-center leading-relaxed">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-[#2956e6] hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}
