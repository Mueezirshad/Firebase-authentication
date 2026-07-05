"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "@/firebase/firebase";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import Link from "next/link";


export default function RegisterPage() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const router = useRouter();


    const handleRegister = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            Swal.fire({
                icon: "error",
                title: "Passwords do not match",
            });
            return;
        }

        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            await updateProfile(userCredential.user, {
                displayName: name,
            });

            Swal.fire({
                icon: "success",
                title: "Account Created Successfully!",
            });

            router.push("/login");

        } catch (error) {
            Swal.fire({
                icon: "error",
                title: error.message,
            });
        }
    };

    return (
        <div className="min-h-screen  flex items-center justify-center bg-gray-400">
            <form onSubmit={handleRegister}
                className="bg-gray-300  text-black p-8 rounded-lg shadow-md w-96 space-y-4">
                <h1 className="text-2xl text-black font-bold text-center">Register</h1>

                <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border p-3 rounded"
                />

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

                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full border p-3 rounded"
                />

                <button
                    className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
                >
                    Register
                </button>
                <p className="text-center">
                    Already have an account?{" "}
                    <Link href="/login" className="text-blue-600 font-semibold hover:underline">

                        Login
                    </Link>
                </p>
            </form>
        </div>
    );
}