"use client"

import { signOut } from "firebase/auth";
import { auth } from "@/firebase/firebase";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";


export default function Home() {
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await signOut(auth);

            Swal.fire({
                icon: "success",
                title: "Logout Successfully",
                timer: 1500,
                showConfirmButton: false,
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
        <ProtectedRoute>
            <div className="min-h-screen gap-7 flex items-center justify-center">
                <h2 className="text-2x1 bg-blue-500 font-bold">Welcome</h2>
                <h1 className="text-3xl font-bold">Home Page</h1>
                <button
                    onClick={handleLogout}
                    className="bg-blue-900 text-white px-4 py-2 rounded"
                >
                    Logout
                </button>
            </div>
        </ProtectedRoute>
    );
}