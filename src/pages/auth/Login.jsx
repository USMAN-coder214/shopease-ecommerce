import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Lock,
  ShoppingBag,
  User,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "./LoginSchema";
import { useLoginMutation } from "@/api/authApi";
import { useAuthStore } from "@/store/authStore";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const setAuth = useAuthStore(
    (state) => state.setAuth,
  );

  const loginMutation = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = (values) => {
    loginMutation.mutate(values, {
      onSuccess: (data) => {
        setAuth(data);
        navigate("/");
      },
    });
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-7 shadow-lg sm:p-9">

        {/* Logo */}
        <Link
          to="/"
          className="mx-auto flex w-fit items-center gap-2"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-violet-600 to-indigo-600 text-white">
            <ShoppingBag size={23} />
          </div>

          <span className="text-2xl font-bold text-gray-900">
            Shop
            <span className="text-violet-600">
              Ease
            </span>
          </span>
        </Link>

        {/* Heading */}
        <div className="mt-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome Back
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Sign in to continue shopping
          </p>
        </div>

        {/* Login Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-8 space-y-5"
        >

          {/* Username */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Username
            </label>

            <div
              className={`flex items-center rounded-xl border bg-gray-50 transition focus-within:bg-white focus-within:ring-2 focus-within:ring-violet-100 ${
                errors.username
                  ? "border-red-400"
                  : "border-gray-200 focus-within:border-violet-400"
              }`}
            >
              <User
                size={18}
                className="ml-4 text-gray-400"
              />

              <input
                {...register("username")}
                type="text"
                placeholder="Enter your username"
                className="w-full bg-transparent px-3 py-3.5 text-sm text-gray-700 outline-none"
              />
            </div>

            {errors.username && (
              <p className="mt-1.5 text-xs font-medium text-red-500">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Password
            </label>

            <div
              className={`flex items-center rounded-xl border bg-gray-50 transition focus-within:bg-white focus-within:ring-2 focus-within:ring-violet-100 ${
                errors.password
                  ? "border-red-400"
                  : "border-gray-200 focus-within:border-violet-400"
              }`}
            >
              <Lock
                size={18}
                className="ml-4 text-gray-400"
              />

              <input
                {...register("password")}
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter your password"
                className="w-full bg-transparent px-3 py-3.5 text-sm text-gray-700 outline-none"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((current) => !current)
                }
                className="mr-4 text-gray-400 transition hover:text-violet-600"
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            {errors.password && (
              <p className="mt-1.5 text-xs font-medium text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* API Error */}
          {loginMutation.isError && (
            <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
              Invalid username or password.
            </div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="w-full rounded-xl bg-violet-600 px-5 py-3.5 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loginMutation.isPending
              ? "Signing in..."
              : "Sign In"}
          </button>
        </form>

        {/* Test Credentials */}
        <div className="mt-6 rounded-xl bg-violet-50 p-4">
          <p className="text-xs font-semibold text-violet-700">
            Demo Login
          </p>

          <p className="mt-2 text-xs text-violet-600">
            Username: emilys
          </p>

          <p className="mt-1 text-xs text-violet-600">
            Password: emilyspass
          </p>
        </div>

        <Link
          to="/"
          className="mt-6 block text-center text-sm font-semibold text-violet-600 hover:text-violet-700"
        >
          Back to ShopEase
        </Link>
      </div>
    </main>
  );
}

export default Login;