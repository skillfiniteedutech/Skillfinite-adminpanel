"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react"

export function SignupForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [validationState, setValidationState] = useState({
    fullName: null as boolean | null,
    email: null as boolean | null,
    password: null as boolean | null,
    confirmPassword: null as boolean | null,
  })

  const validateFullName = (value: string) => {
    const isValid = value.trim().length >= 2
    return isValid
  }

  const validateEmail = (value: string) => {
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    return isValid
  }

  const validatePassword = (value: string) => {
    const isValid = value.length >= 8
    return isValid
  }

  const validateConfirmPassword = (value: string) => {
    const isValid = value === formData.password && value.length >= 8
    return isValid
  }

  const handleChange = (field: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setFormData((prev) => ({ ...prev, [field]: value }))
    setError("")

    // Validate as user types
    let isValid = false
    if (field === "fullName") isValid = validateFullName(value)
    else if (field === "email") isValid = validateEmail(value)
    else if (field === "password") isValid = validatePassword(value)
    else if (field === "confirmPassword") isValid = validateConfirmPassword(value)

    setValidationState((prev) => ({
      ...prev,
      [field]: value ? isValid : null,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")

    if (!validateFullName(formData.fullName)) {
      setError("Full name must be at least 2 characters")
      return
    }

    if (!validateEmail(formData.email)) {
      setError("Please enter a valid email address")
      return
    }

    if (!validatePassword(formData.password)) {
      setError("Password must be at least 8 characters")
      return
    }

    if (!validateConfirmPassword(formData.confirmPassword)) {
      setError("Passwords do not match")
      return
    }

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsLoading(false)
    console.log("Signup attempt:", formData)
    // Reset form on success
    setFormData({ fullName: "", email: "", password: "", confirmPassword: "" })
    setValidationState({ fullName: null, email: null, password: null, confirmPassword: null })
  }

  const isFormValid =
    formData.fullName &&
    formData.email &&
    formData.password &&
    formData.confirmPassword &&
    Object.values(validationState).every((v) => v === true)

  return (
    <Card className="border-border bg-card shadow-lg">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Error Alert */}
          {error && (
            <div className="flex gap-3 rounded-lg border border-destructive/20 bg-destructive/5 p-3">
              <AlertCircle className="h-5 w-5 flex-shrink-0 text-destructive mt-0.5" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {/* Full Name Field */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="fullName" className="text-sm font-medium">
                Full name
              </Label>
              {validationState.fullName === true && <CheckCircle2 className="h-4 w-4 text-green-500" />}
            </div>
            <Input
              id="fullName"
              type="text"
              placeholder="John Doe"
              value={formData.fullName}
              onChange={handleChange("fullName")}
              className={`bg-background transition-all ${
                validationState.fullName === false
                  ? "border-destructive focus-visible:ring-destructive/20"
                  : validationState.fullName === true
                    ? "border-green-500/30 focus-visible:ring-green-500/20"
                    : ""
              }`}
              required
              disabled={isLoading}
            />
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="email" className="text-sm font-medium">
                Email address
              </Label>
              {validationState.email === true && <CheckCircle2 className="h-4 w-4 text-green-500" />}
            </div>
            <Input
              id="email"
              type="email"
              placeholder="name@company.com"
              value={formData.email}
              onChange={handleChange("email")}
              className={`bg-background transition-all ${
                validationState.email === false
                  ? "border-destructive focus-visible:ring-destructive/20"
                  : validationState.email === true
                    ? "border-green-500/30 focus-visible:ring-green-500/20"
                    : ""
              }`}
              required
              disabled={isLoading}
            />
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              {validationState.password === true && <CheckCircle2 className="h-4 w-4 text-green-500" />}
            </div>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange("password")}
                className={`bg-background transition-all ${
                  validationState.password === false
                    ? "border-destructive focus-visible:ring-destructive/20"
                    : validationState.password === true
                      ? "border-green-500/30 focus-visible:ring-green-500/20"
                      : ""
                }`}
                required
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
                disabled={isLoading}
              >
                {showPassword ? (
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-4.803m5.596-3.856a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Confirm Password Field */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="confirmPassword" className="text-sm font-medium">
                Confirm password
              </Label>
              {validationState.confirmPassword === true && <CheckCircle2 className="h-4 w-4 text-green-500" />}
            </div>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange("confirmPassword")}
                className={`bg-background transition-all ${
                  validationState.confirmPassword === false
                    ? "border-destructive focus-visible:ring-destructive/20"
                    : validationState.confirmPassword === true
                      ? "border-green-500/30 focus-visible:ring-green-500/20"
                      : ""
                }`}
                required
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
                disabled={isLoading}
              >
                {showConfirmPassword ? (
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-4.803m5.596-3.856a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Terms Checkbox */}
          <div className="flex items-start gap-2 pt-2">
            <input
              id="terms"
              type="checkbox"
              className="h-4 w-4 rounded border-border bg-background text-primary focus-visible:ring-2 focus-visible:ring-primary/20 cursor-pointer mt-0.5"
              required
              disabled={isLoading}
            />
            <Label htmlFor="terms" className="text-xs text-muted-foreground cursor-pointer">
              I agree to the{" "}
              <a href="#" className="underline text-foreground hover:no-underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="underline text-foreground hover:no-underline">
                Privacy Policy
              </a>
            </Label>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading || !isFormValid}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-6"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating account...
              </>
            ) : (
              "Create account"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
