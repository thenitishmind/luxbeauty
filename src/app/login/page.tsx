"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiMail, FiLock, FiUser, FiEye, FiEyeOff, FiArrowRight, FiArrowLeft, FiCheck } from "react-icons/fi";
import { useAuth } from "@/lib/useAuth";

type Mode = "login" | "register" | "forgot";

export default function LoginPage() {
    const router = useRouter();
    const { login, register } = useAuth();

    const [mode, setMode] = useState<Mode>("login");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [resetToken, setResetToken] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [showResetForm, setShowResetForm] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(""); setLoading(true);
        const result = await login(email, password);
        setLoading(false);
        if (result.error) { setError(result.error); return; }
        router.push("/");
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(""); setLoading(true);
        const result = await register(name, email, password);
        setLoading(false);
        if (result.error) { setError(result.error); return; }
        router.push("/");
    };

    const handleForgotPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(""); setSuccess(""); setLoading(true);
        try {
            const res = await fetch("/api/auth/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });
            const data = await res.json();
            if (data.resetToken) {
                setResetToken(data.resetToken);
                setSuccess("Reset token generated! Use it below to set a new password.");
                setShowResetForm(true);
            } else {
                setSuccess(data.message || "Check your email for reset instructions.");
            }
        } catch { setError("Network error. Please try again."); }
        setLoading(false);
    };

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(""); setLoading(true);
        try {
            const res = await fetch("/api/auth/reset-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token: resetToken, newPassword }),
            });
            const data = await res.json();
            if (!res.ok) { setError(data.error); setLoading(false); return; }
            setSuccess("Password reset! You can now login.");
            setShowResetForm(false);
            setMode("login");
        } catch { setError("Network error."); }
        setLoading(false);
    };

    const switchMode = (m: Mode) => { setMode(m); setError(""); setSuccess(""); setShowResetForm(false); };

    return (
        <div className="min-h-screen flex items-center justify-center py-16 px-4 relative overflow-hidden">
            <div className="absolute inset-0 luxury-gradient-bg" />
            <div className="absolute top-20 right-20 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-20 left-20 w-72 h-72 bg-luxury-gold/15 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />

            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 w-full max-w-md">
                <div className="glass-card rounded-3xl p-8 backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl">
                    <div className="text-center mb-8">
                        <Link href="/">
                            <h1 className="font-display text-3xl font-bold text-white">LUXÉ <span className="gold-text">BEAUTY</span></h1>
                            <p className="text-xs text-gray-300 tracking-widest uppercase mt-1">Premium Cosmetics</p>
                        </Link>
                    </div>

                    {mode !== "forgot" && (
                        <div className="flex rounded-xl bg-white/10 p-1 mb-8">
                            {(["login", "register"] as Mode[]).map((m) => (
                                <button key={m} onClick={() => switchMode(m)}
                                    className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${mode === m ? "bg-primary-500 text-white shadow-lg" : "text-gray-300 hover:text-white"}`}>
                                    {m === "login" ? "Sign In" : "Register"}
                                </button>
                            ))}
                        </div>
                    )}

                    {mode === "forgot" && (
                        <div className="mb-6">
                            <button onClick={() => switchMode("login")} className="flex items-center gap-2 text-gray-300 hover:text-white text-sm mb-4">
                                <FiArrowLeft className="w-4 h-4" /> Back to Login
                            </button>
                            <h2 className="text-white font-bold text-xl">Reset Password</h2>
                            <p className="text-gray-400 text-sm mt-1">Enter your email to get a reset token</p>
                        </div>
                    )}

                    <AnimatePresence>
                        {error && (
                            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                className="mb-4 px-4 py-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-200 text-sm">
                                {error}
                            </motion.div>
                        )}
                        {success && (
                            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                className="mb-4 px-4 py-3 rounded-xl bg-green-500/20 border border-green-500/30 text-green-200 text-sm flex items-start gap-2">
                                <FiCheck className="w-4 h-4 mt-0.5 shrink-0" />{success}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {mode === "login" && (
                        <form onSubmit={handleLogin} className="space-y-4">
                            <AuthInput icon={<FiMail />} type="email" placeholder="Email Address" value={email} onChange={setEmail} />
                            <PasswordInput placeholder="Password" value={password} onChange={setPassword} show={showPassword} toggle={() => setShowPassword(!showPassword)} />
                            <div className="flex justify-end">
                                <button type="button" onClick={() => switchMode("forgot")} className="text-primary-400 hover:text-primary-300 text-sm">Forgot password?</button>
                            </div>
                            <SubmitBtn loading={loading} label="Sign In" />
                        </form>
                    )}

                    {mode === "register" && (
                        <form onSubmit={handleRegister} className="space-y-4">
                            <AuthInput icon={<FiUser />} type="text" placeholder="Full Name" value={name} onChange={setName} />
                            <AuthInput icon={<FiMail />} type="email" placeholder="Email Address" value={email} onChange={setEmail} />
                            <PasswordInput placeholder="Password (min 6 chars)" value={password} onChange={setPassword} show={showPassword} toggle={() => setShowPassword(!showPassword)} />
                            <SubmitBtn loading={loading} label="Create Account" />
                        </form>
                    )}

                    {mode === "forgot" && !showResetForm && (
                        <form onSubmit={handleForgotPassword} className="space-y-4">
                            <AuthInput icon={<FiMail />} type="email" placeholder="Your Email Address" value={email} onChange={setEmail} />
                            <SubmitBtn loading={loading} label="Send Reset Token" />
                        </form>
                    )}

                    {mode === "forgot" && showResetForm && (
                        <form onSubmit={handleResetPassword} className="space-y-4">
                            <div>
                                <label className="text-xs text-gray-400 uppercase tracking-wider mb-1.5 block">Reset Token</label>
                                <input value={resetToken} onChange={e => setResetToken(e.target.value)} required
                                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-primary-500" />
                            </div>
                            <PasswordInput placeholder="New Password" value={newPassword} onChange={setNewPassword} show={showPassword} toggle={() => setShowPassword(!showPassword)} />
                            <SubmitBtn loading={loading} label="Reset Password" />
                        </form>
                    )}
                </div>
            </motion.div>
        </div>
    );
}

function AuthInput({ icon, type, placeholder, value, onChange }: { icon: React.ReactNode; type: string; placeholder: string; value: string; onChange: (v: string) => void }) {
    return (
        <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">{icon}</span>
            <input type={type} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} required
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
        </div>
    );
}

function PasswordInput({ placeholder, value, onChange, show, toggle }: { placeholder: string; value: string; onChange: (v: string) => void; show: boolean; toggle: () => void }) {
    return (
        <div className="relative">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type={show ? "text" : "password"} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} required
                className="w-full pl-12 pr-12 py-3.5 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
            <button type="button" onClick={toggle} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                {show ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
            </button>
        </div>
    );
}

function SubmitBtn({ loading, label }: { loading: boolean; label: string }) {
    return (
        <button type="submit" disabled={loading} className="w-full btn-gold py-4 text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
            {loading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>{label} <FiArrowRight /></>}
        </button>
    );
}
