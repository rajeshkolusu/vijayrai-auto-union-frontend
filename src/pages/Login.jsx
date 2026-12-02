import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState(""); // admin | driver
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [fadeIn, setFadeIn] = useState(false); // for fade-in animation

  useEffect(() => {
    setFadeIn(true); // trigger fade-in on mount
  }, []);

  // ---------- ADMIN LOGIN ----------
  const adminLogin = async () => {
    if (!email || !password) {
      toast.warning("Please enter email and password");
      return;
    }

    try {
      // 🔴 FIXED: Changed from hardcoded localhost to relative cloud path
      const res = await axios.post("/admin/login", {
        email,
        password,
      });

      localStorage.setItem("adminToken", res.data.token);
      localStorage.setItem("role", "admin");

      toast.success("Admin login successful");

      setTimeout(() => {
        navigate("/admin");
      }, 1500);
    } catch (err) {
      toast.error("Invalid admin credentials");
    }
  };

  // ---------- DRIVER LOGIN ----------
  const driverLogin = async () => {
    if (!mobile) {
      toast.warning("Please enter mobile number");
      return;
    }

    try {
      // 🔴 FIXED: Changed from hardcoded localhost to relative cloud path
      const res = await axios.post("/drivers/login", {
        mobile,
      });

      localStorage.setItem("driverId", res.data.driverId);
      localStorage.setItem("role", "driver");

      toast.success("Driver login successful");

      setTimeout(() => {
        navigate("/driver/profile");
      }, 1500);
    } catch (err) {
      toast.error("Driver not found or not approved");
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#F3F4F7] p-5">
      <div
        className="w-full max-w-[400px] rounded-sm border border-[#16294A]/15 bg-white px-7 py-10 transition-all duration-500"
        style={{
          opacity: fadeIn ? 1 : 0,
          transform: fadeIn ? "translateY(0)" : "translateY(20px)",
        }}
      >
        {/* emblem */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#C7A24A] font-serif text-base font-semibold text-[#16294A]">
            VAU
          </div>
          <div className="mt-4 font-serif text-xl font-semibold tracking-tight text-[#16294A]">
            Vijayarai Auto Union
          </div>
          <div className="mx-auto mt-3 h-px w-12 bg-[#C7A24A]" />
          <p className="mt-3 text-sm text-[#5B6472]">
            Sign in to continue to the portal
          </p>
        </div>

        {/* Role Selection */}
        <div className="mt-7 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRole("admin")}
            className={[
              "rounded-md border py-3 text-sm font-semibold transition-colors",
              role === "admin"
                ? "border-[#16294A] bg-[#16294A] text-white"
                : "border-[#16294A]/20 bg-white text-[#16294A] hover:bg-[#16294A]/5",
            ].join(" ")}
          >
            Admin
          </button>

          <button
            type="button"
            onClick={() => setRole("driver")}
            className={[
              "rounded-md border py-3 text-sm font-semibold transition-colors",
              role === "driver"
                ? "border-[#16294A] bg-[#16294A] text-white"
                : "border-[#16294A]/20 bg-white text-[#16294A] hover:bg-[#16294A]/5",
            ].join(" ")}
          >
            Driver
          </button>
        </div>

        {/* Admin Form */}
        {role === "admin" && (
          <div className="mt-6 flex flex-col gap-3 text-left">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#16294A]">
                Admin email
              </label>
              <input
                type="email"
                placeholder="you@union.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-[#16294A]/20 bg-white px-4 py-3 text-sm text-[#243043] outline-none transition-colors focus:border-[#C7A24A] focus:shadow-[0_0_0_4px_rgba(199,162,74,0.15)]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#16294A]">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border border-[#16294A]/20 bg-white px-4 py-3 text-sm text-[#243043] outline-none transition-colors focus:border-[#C7A24A] focus:shadow-[0_0_0_4px_rgba(199,162,74,0.15)]"
              />
            </div>

            <button
              onClick={adminLogin}
              className="mt-2 rounded-md bg-[#16294A] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F3A63]"
            >
              Login as admin
            </button>
          </div>
        )}

        {/* Driver Form */}
        {role === "driver" && (
          <div className="mt-6 flex flex-col gap-3 text-left">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#16294A]">
                Mobile number
              </label>
              <input
                type="text"
                placeholder="10-digit mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full rounded-md border border-[#16294A]/20 bg-white px-4 py-3 text-sm text-[#243043] outline-none transition-colors focus:border-[#C7A24A] focus:shadow-[0_0_0_4px_rgba(199,162,74,0.15)]"
              />
            </div>

            <button
              onClick={driverLogin}
              className="mt-2 rounded-md bg-[#16294A] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F3A63]"
            >
              Login as driver
            </button>
          </div>
        )}

        {!role && (
          <p className="mt-6 text-center text-xs text-[#5B6472]">
            Choose how you'd like to sign in above
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;