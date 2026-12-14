"use client";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Mail, User, Phone, AlertTriangle, ArrowLeft, Shield } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

export default function PortalLoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");

    const supabase = getSupabaseClient();
    if (!supabase) {
      setError("Backend authentication is not configured yet.");
      return;
    }

    setLoading(true);
    try {
      if (mode === "register") {
        if (!fullName.trim()) {
          setError("Full name is required.");
          return;
        }
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim(),
              phone: phone.trim() || null,
            },
          },
        });

        if (signUpError || !data.user) {
          setError(signUpError?.message || "Could not create account.");
          return;
        }

        if (data.session) {
          router.push("/portal");
        } else {
          setNotice(
            "Registration successful! Please check your email to confirm your account before signing in."
          );
          setMode("login");
        }
        return;
      }

      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError || !data.user) {
        setError(authError?.message || "Invalid login credentials.");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single();

      if (profile?.role === "admin" || profile?.role === "project_manager") {
        router.push("/admin");
      } else {
        router.push("/portal");
      }
    } catch {
      setError("Unable to complete request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20 pb-16 bg-light-bg flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border border-navy/10 p-6 sm:p-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-navy mb-6"
          >
            <ArrowLeft size={14} /> Back to Website
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-navy flex items-center justify-center text-white">
              <Shield size={20} className="text-orange" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-navy">Client & Team Portal</h1>
              <p className="text-xs text-muted">
                Sign in or register a client account
              </p>
            </div>
          </div>

          {!isSupabaseConfigured ? (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900 space-y-2">
              <div className="flex items-center gap-2 font-semibold">
                <AlertTriangle size={16} className="text-amber-600 shrink-0" />
                Supabase Configuration Required
              </div>
              <p className="text-xs leading-relaxed">
                Real authentication, client registration, and role-based project
                tracking require Supabase credentials. Configure{" "}
                <code className="bg-amber-100 px-1 rounded">
                  NEXT_PUBLIC_SUPABASE_URL
                </code>{" "}
                and{" "}
                <code className="bg-amber-100 px-1 rounded">
                  NEXT_PUBLIC_SUPABASE_ANON_KEY
                </code>{" "}
                in <code className="bg-amber-100 px-1 rounded">.env.local</code>{" "}
                and run <code className="bg-amber-100 px-1 rounded">supabase/schema.sql</code>.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-2 bg-light-bg p-1 rounded-xl mb-5">
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setError("");
                  }}
                  className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
                    mode === "login"
                      ? "bg-navy text-white"
                      : "text-muted hover:text-navy"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("register");
                    setError("");
                  }}
                  className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
                    mode === "register"
                      ? "bg-navy text-white"
                      : "text-muted hover:text-navy"
                  }`}
                >
                  Client Registration
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl p-3">
                    {error}
                  </div>
                )}
                {notice && (
                  <div className="bg-green-50 border border-green-200 text-green-800 text-xs rounded-xl p-3">
                    {notice}
                  </div>
                )}

                {mode === "register" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-navy mb-1.5">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User
                          size={16}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                        />
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-navy/15 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy mb-1.5">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone
                          size={16}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                        />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="10-digit mobile number"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-navy/15 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-navy/15 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                    />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-navy/15 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-orange hover:bg-orange-dark disabled:opacity-60 text-white py-3 rounded-xl font-semibold text-sm transition-colors"
                >
                  {loading
                    ? "Please wait..."
                    : mode === "login"
                    ? "Sign In"
                    : "Create Client Account"}
                </button>
              </form>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
