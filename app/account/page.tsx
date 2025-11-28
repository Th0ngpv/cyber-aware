import Image from "next/image";

export default function AccountPage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-4 font-quantico">
            {/* Form container with custom border */}
            <div className="border-container w-full max-w-md p-6 flex flex-col gap-4">

                {/* Optional logo */}
                <Image
                    src="/svgs/logo-Cyber-Lock.svg"
                    alt="Logo"
                    width={120}
                    height={120}
                    className="mx-auto mb-4"
                />

                <h2 className="text-2xl font-bold text-center mb-4">Create Account</h2>

                {/* Username Input */}
                <input
                    type="text"
                    placeholder="Username"
                    className="border-input w-full p-3 outline-none rounded-md"
                />

                {/* Password Input */}
                <input
                    type="password"
                    placeholder="Password"
                    className="border-input w-full p-3 outline-none rounded-md"
                />

                {/* Login / Submit Button */}
                <button className="border-button w-[70%] mx-auto p-3 rounded-md font-semibold hover:scale-105 transition-transform fill-blue-500">
                    Login
                </button>


            </div>
        </div>
    );
}
