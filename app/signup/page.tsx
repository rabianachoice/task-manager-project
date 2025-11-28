// app/signup/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type FormData = {
    email: string;
    password: string;
    confirmPassword: string;
};

type Errors = {
    email?: string;
    password?: string;
    confirmPassword?: string;
    general?: string;
};

export default function SignupPage() {
    const router = useRouter();
    const [form, setForm] = useState<FormData>({
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [errors, setErrors] = useState<Errors>({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        // Clear errors on change
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const validateForm = (): boolean => {
        const newErrors: Errors = {};
        if (!form.email.trim()) newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email format";
        if (!form.password) newErrors.password = "Password is required";
        else if (form.password.length < 6) newErrors.password = "Password must be at least 6 characters";
        if (form.password !== form.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        setLoading(true);
        setErrors({});

        try {
            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: form.email, password: form.password }),
            });

            const data = await res.json();
            if (res.ok) {
                alert("Signup successful! Redirecting to login...");
                router.push("/login");  // Redirect to login page (create this next if needed)
            } else {
                setErrors({ general: data.error || "Signup failed" });
            }
        } catch (err) {
            setErrors({ general: "Network error. Try again." });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            style={{
                maxWidth: 400,
                margin: "2rem auto",
                padding: "2rem",
                border: "1px solid #ddd",
                borderRadius: 8,
                backgroundColor: "#f9f9f9",
            }}
        >
            <h1>Sign Up</h1>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "1rem" }}>
                    <label>Email:</label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        style={{
                            width: "100%",
                            padding: "0.5rem",
                            border: errors.email ? "1px solid red" : "1px solid #ccc",
                            borderRadius: 4,
                        }}
                    />
                    {errors.email && <small style={{ color: "red" }}>{errors.email}</small>}
                </div>

                <div style={{ marginBottom: "1rem" }}>
                    <label>Password:</label>
                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        style={{
                            width: "100%",
                            padding: "0.5rem",
                            border: errors.password ? "1px solid red" : "1px solid #ccc",
                            borderRadius: 4,
                        }}
                    />
                    {errors.password && <small style={{ color: "red" }}>{errors.password}</small>}
                </div>

                <div style={{ marginBottom: "1rem" }}>
                    <label>Confirm Password:</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        style={{
                            width: "100%",
                            padding: "0.5rem",
                            border: errors.confirmPassword ? "1px solid red" : "1px solid #ccc",
                            borderRadius: 4,
                        }}
                    />
                    {errors.confirmPassword && <small style={{ color: "red" }}>{errors.confirmPassword}</small>}
                </div>

                {errors.general && <p style={{ color: "red" }}>{errors.general}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        width: "100%",
                        padding: "0.75rem",
                        backgroundColor: "#0070f3",
                        color: "#fff",
                        border: "none",
                        borderRadius: 4,
                        cursor: loading ? "not-allowed" : "pointer",
                    }}
                >
                    {loading ? "Signing up..." : "Sign Up"}
                </button>
            </form>

            <p style={{ marginTop: "1rem", textAlign: "center" }}>
                Already have an account? <a href="/login">Log in</a>
            </p>
        </div>
    );
}