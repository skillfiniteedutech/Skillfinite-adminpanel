// API Configuration
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

// API helper function with authentication
export async function apiRequest(
    endpoint: string,
    options: RequestInit = {}
): Promise<Response> {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null

    const headers: Record<string, string> = {
        "Content-Type": "application/json",
        ...(options.headers as Record<string, string>),
    }

    // Add authorization header if token exists
    if (token) {
        headers["Authorization"] = `Bearer ${token}`
    }

    const config: RequestInit = {
        ...options,
        headers,
        credentials: "include", // Include cookies
    }

    const response = await fetch(`${API_URL}${endpoint}`, config)

    // Handle 401 Unauthorized - token expired
    if (response.status === 401) {
        // Clear local storage and redirect to login
        if (typeof window !== "undefined") {
            localStorage.removeItem("token")
            localStorage.removeItem("refreshToken")
            localStorage.removeItem("user")
            window.location.href = "/login"
        }
    }

    return response
}

// Convenience methods
export const api = {
    get: (endpoint: string, options?: RequestInit) =>
        apiRequest(endpoint, { ...options, method: "GET" }),

    post: (endpoint: string, data?: unknown, options?: RequestInit) =>
        apiRequest(endpoint, {
            ...options,
            method: "POST",
            body: data ? JSON.stringify(data) : undefined,
        }),

    put: (endpoint: string, data?: unknown, options?: RequestInit) =>
        apiRequest(endpoint, {
            ...options,
            method: "PUT",
            body: data ? JSON.stringify(data) : undefined,
        }),

    delete: (endpoint: string, options?: RequestInit) =>
        apiRequest(endpoint, { ...options, method: "DELETE" }),
}
