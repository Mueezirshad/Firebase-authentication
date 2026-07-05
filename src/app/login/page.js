"use client"
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/firebase/firebase";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();


    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            await signInWithEmailAndPassword(auth, email, password);

            Swal.fire({
                icon: "success",
                title: "Login Successful",
                timer: 1500,
                showConfirmButton: false,
            });

            router.push("/");

        } catch (error) {
            Swal.fire({
                icon: "error",
                title: error.message,
            });
        }
    };


    return (
        <div className="min-h-screen  flex items-center justify-center bg-gray-400">
            <form onSubmit={handleLogin}
                className="bg-gray-300  text-black p-8 rounded-lg shadow-md w-96 space-y-4">
                <h1 className="text-2xl text-black font-bold text-center">Login</h1>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border p-3 rounded"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border p-3 rounded"
                />

                <button
                    className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
                >
                    Login
                </button>
                <p className="text-center">
                    Don`t have an account?{" "}
                    <Link href="/register" className="text-blue-600 font-semibold hover:underline">
                        Create Account
                    </Link>
                </p>
            </form>
        </div>
    );
}