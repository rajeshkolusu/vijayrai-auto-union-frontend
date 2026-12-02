import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#F3F4F7] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl rounded-sm border border-[#16294A]/15 bg-white px-6 py-10 sm:px-10 sm:py-12">
        {/* emblem */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#C7A24A] font-serif text-base font-semibold text-[#16294A]">
            VAU
          </div>
          <h2 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-[#16294A] sm:text-3xl">
            Welcome, Admin
          </h2>
          <div className="mx-auto mt-3 h-px w-12 bg-[#C7A24A]" />
          <p className="mt-3 text-sm text-[#5B6472]">
            Manage driver registrations for the union
          </p>
        </div>

        {/* Action Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <button
            onClick={() => navigate("/admin/approve")}
            className="group flex flex-col items-start gap-2 rounded-sm border border-[#16294A]/15 bg-white p-6 text-left transition-shadow hover:shadow-[0_6px_20px_-8px_rgba(22,41,74,0.25)]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C7A24A]/15 font-serif text-sm font-semibold text-[#8A6C21]">
              ✓
            </div>
            <h3 className="font-serif text-base font-semibold text-[#16294A]">
              Approve drivers
            </h3>
            <p className="text-sm leading-relaxed text-[#5B6472]">
              Review and approve or reject driver registrations.
            </p>
            <span className="mt-1 text-sm font-semibold text-[#16294A] transition-transform group-hover:translate-x-0.5">
              Open →
            </span>
          </button>

          <button
            onClick={logout}
            className="group flex flex-col items-start gap-2 rounded-sm border border-[#8B3A3A]/30 bg-white p-6 text-left transition-shadow hover:shadow-[0_6px_20px_-8px_rgba(139,58,58,0.25)]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8B3A3A]/10 font-serif text-sm font-semibold text-[#8B3A3A]">
              ⏻
            </div>
            <h3 className="font-serif text-base font-semibold text-[#8B3A3A]">
              Logout
            </h3>
            <p className="text-sm leading-relaxed text-[#5B6472]">
              Securely sign out of the admin panel.
            </p>
            <span className="mt-1 text-sm font-semibold text-[#8B3A3A] transition-transform group-hover:translate-x-0.5">
              Sign out →
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;