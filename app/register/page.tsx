"use client";
import { useAuth } from "../../hooks/useAuth";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useRouter } from "next/navigation";

const schema = yup.object({
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
  password: yup
    .string()
    .min(4, "Password must be at least 4 characters")
    .required("Password is required"),
});

export default function RegisterPage() {
  const { registerUser } = useAuth();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = (data: any) => {
    try {
      registerUser(data.email, data.password);
      router.push("/login");
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-black">Register</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
        <input
          {...register("email")}
          placeholder="Email"
          className="p-2 border rounded text-black"
        />
        <p className="text-red-500 text-sm">{errors.email?.message}</p>
        <input
          type="password"
          {...register("password")}
          placeholder="Password"
          className="p-2 border rounded text-black"
        />
        <p className="text-red-500 text-sm">{errors.password?.message}</p>
        <button className="bg-green-500 text-white p-2 rounded cursor-pointer hover:bg-green-600">
          Register
        </button>
      </form>
    </div>
  );
}
