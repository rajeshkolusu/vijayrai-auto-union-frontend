import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Home() {
  const navigate = useNavigate();

  const role = localStorage.getItem("role");
  const adminToken = localStorage.getItem("adminToken");
  const driverId = localStorage.getItem("driverId");

  const isLoggedIn =
    (role === "admin" && !!adminToken) || (role === "driver" && !!driverId);

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const apply = () => setIsSidebarOpen(!mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const closeOnMobile = () => {
    if (window.matchMedia("(max-width: 900px)").matches) setIsSidebarOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("driverId");
    localStorage.removeItem("role");
    toast.info("Logged out");
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    [
      "flex items-center justify-between gap-3 px-4 py-3.5 text-[15px] font-medium",
      "border-l-[3px] text-[#E7E2D3] transition-colors",
      isActive
        ? "border-l-[#C7A24A] bg-[#1F3A63] text-white"
        : "border-l-transparent hover:bg-[#1F3A63]/60",
    ].join(" ");

  return (
    <div className="min-h-screen bg-[#F3F4F7] text-[#243043]">
      {/* TOP BAR */}
      <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between bg-white px-3 sm:px-5 border-b border-[#C7A24A]">
        <button
          onClick={() => setIsSidebarOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full transition-colors hover:bg-[#16294A]/5"
          aria-label="Toggle sidebar"
          title="Menu"
        >
          <span className="h-[1.5px] w-5 bg-[#16294A]" />
          <span className="h-[1.5px] w-5 bg-[#16294A]" />
          <span className="h-[1.5px] w-5 bg-[#16294A]" />
        </button>

        <div className="truncate px-2 font-serif text-base font-semibold tracking-tight text-[#16294A] sm:text-lg">
          Vijayarai Auto Union
        </div>

        <span className="rounded-full border border-[#C7A24A] px-3 py-1.5 text-[11px] font-semibold text-[#16294A] sm:text-xs">
          {isLoggedIn ? `Role: ${role}` : "Guest"}
        </span>
      </header>

      {/* OVERLAY (mobile) */}
      <div
        onClick={() => setIsSidebarOpen(false)}
        className={[
          "fixed inset-0 top-16 z-40 bg-[#0B1526]/50 transition-opacity",
          isSidebarOpen ? "opacity-100 md:hidden" : "pointer-events-none opacity-0",
        ].join(" ")}
      />

      {/* SIDEBAR */}
      <aside
        className={[
          "fixed left-0 top-16 z-50 h-[calc(100vh-64px)] overflow-hidden bg-[#16294A]",
          "transition-all duration-200",
          isSidebarOpen ? "w-[85vw] max-w-[300px] md:w-72" : "w-0",
        ].join(" ")}
      >
        <div className="flex h-full flex-col">
          {/* emblem */}
          <div className="flex items-center gap-3 px-5 pb-5 pt-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C7A24A] font-serif text-sm font-semibold text-[#C7A24A]">
              VAU
            </div>
            <div>
              <div className="font-serif text-sm font-semibold text-white">
                Auto Union
              </div>
              <div className="text-xs text-[#9FAEC7]">Drivers Network</div>
            </div>
          </div>

          <div className="mx-5 border-t border-white/10" />

          {/* links */}
          <nav className="flex flex-col py-2">
            <NavLink to="/drivers" onClick={closeOnMobile} className={linkClass}>
              <span>Drivers</span>
              <span className="text-[#9FAEC7]">›</span>
            </NavLink>

            {!isLoggedIn ? (
              <>
                <NavLink to="/login" onClick={closeOnMobile} className={linkClass}>
                  <span>Login</span>
                  <span className="text-[#9FAEC7]">›</span>
                </NavLink>

                <NavLink to="/create" onClick={closeOnMobile} className={linkClass}>
                  <span>Register as driver</span>
                  <span className="text-[#9FAEC7]">›</span>
                </NavLink>
              </>
            ) : (
              <>
                {role === "admin" && (
                  <NavLink
                    to="/admin/approve"
                    onClick={closeOnMobile}
                    className={linkClass}
                  >
                    <span>Admin panel</span>
                    <span className="text-[#9FAEC7]">›</span>
                  </NavLink>
                )}
                {role === "driver" && (
                  <NavLink
                    to="/driver/profile"
                    onClick={closeOnMobile}
                    className={linkClass}
                  >
                    <span>My profile</span>
                    <span className="text-[#9FAEC7]">›</span>
                  </NavLink>
                )}
              </>
            )}
          </nav>

          {/* logout */}
          <div className="mt-auto p-5">
            <button
              onClick={() => {
                handleLogout();
                closeOnMobile();
              }}
              disabled={!isLoggedIn}
              className={[
                "w-full rounded-md py-3 text-sm font-semibold transition-colors",
                isLoggedIn
                  ? "border border-[#C7A24A] text-[#C7A24A] hover:bg-[#C7A24A] hover:text-[#16294A]"
                  : "cursor-not-allowed border border-white/10 text-white/30",
              ].join(" ")}
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main
        className={[
          "min-h-screen pt-16 pb-10 transition-all duration-200",
          isSidebarOpen ? "md:pl-72" : "md:pl-0",
        ].join(" ")}
      >
        <div className="mx-auto w-full max-w-4xl px-3 py-8 sm:px-6 sm:py-12">
          {/* letterhead */}
          <div className="overflow-hidden rounded-sm border border-[#16294A]/15 bg-white px-6 py-10 text-center sm:px-10 sm:py-14">
            <style>{`
              @keyframes vauRingIn {
                from { opacity: 0; transform: scale(0.8); }
                to { opacity: 1; transform: scale(1); }
              }
              @keyframes vauRiseIn {
                from { opacity: 0; transform: translateY(12px); }
                to { opacity: 1; transform: translateY(0); }
              }
              @keyframes vauLineIn {
                from { width: 0; opacity: 0; }
                to { width: 4rem; opacity: 1; }
              }
              @keyframes vauTextReveal {
                0% { clip-path: inset(0 100% 0 0); }
                100% { clip-path: inset(0 0% 0 0); }
              }
              @keyframes vauRickshawDrive {
                0% { left: -14%; opacity: 0; }
                6% { opacity: 1; }
                88% { opacity: 1; }
                100% { left: 102%; opacity: 0; }
              }
              @keyframes vauRickshawBounce {
                0%, 100% { transform: translateY(0px) rotate(0deg); }
                25% { transform: translateY(-1.5px) rotate(-0.4deg); }
                50% { transform: translateY(0.5px) rotate(0.25deg); }
                75% { transform: translateY(-1px) rotate(-0.25deg); }
              }
              @keyframes vauWheelSpin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
              @keyframes vauTreadRoll {
                from { stroke-dashoffset: 0; }
                to { stroke-dashoffset: -12; }
              }
              .vau-rickshaw-body {
                animation: vauRickshawBounce 0.34s ease-in-out infinite;
                transform-origin: center bottom;
              }
              .vau-wheel-rear,
              .vau-wheel-front {
                transform-box: fill-box;
                transform-origin: center;
                animation: vauWheelSpin 0.4s linear infinite;
              }
              .vau-tyre-tread {
                animation: vauTreadRoll 0.25s linear infinite;
              }
              @media (prefers-reduced-motion: reduce) {
                .vau-anim { animation: none !important; clip-path: none !important; }
                .vau-rickshaw,
                .vau-rickshaw-body,
                .vau-wheel-rear,
                .vau-wheel-front,
                .vau-tyre-tread {
                  animation: none !important;
                  display: none !important;
                }
              }
            `}</style>

            <div
              className="vau-anim mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#C7A24A] font-serif text-lg font-semibold text-[#16294A]"
              style={{ animation: "vauRingIn 0.5s ease-out both" }}
            >
              VAU
            </div>

            <div className="relative mx-auto mt-5 inline-block max-w-full">
              <h1
                className="vau-anim font-serif text-3xl font-semibold tracking-tight text-[#16294A] sm:text-4xl"
                style={{ animation: "vauTextReveal 2.8s cubic-bezier(0.25, 0.8, 0.35, 1) 0.5s both" }}
              >
                Vijayarai Auto Union
              </h1>

              {/* Bajaj Maxima style Indian passenger auto-rickshaw driving left to right */}
              <span
                aria-hidden="true"
                className="vau-rickshaw pointer-events-none absolute top-1/2 z-10 h-12 w-[78px] -translate-y-1/2 opacity-0 drop-shadow-[0_4px_5px_rgba(22,41,74,0.24)] sm:h-14 sm:w-[92px]"
                style={{ animation: "vauRickshawDrive 2.8s cubic-bezier(0.25, 0.8, 0.35, 1) 0.5s both" }}
              >
                <svg
                  viewBox="0 0 180 124"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="vau-rickshaw-body h-full w-full overflow-visible"
                >
                  <defs>
                    {/* Glossy Indian auto-rickshaw bright yellow */}
                    <linearGradient id="vauYellowGloss" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FEF08A" />
                      <stop offset="38%" stopColor="#FACC15" />
                      <stop offset="85%" stopColor="#EAB308" />
                      <stop offset="100%" stopColor="#CA8A04" />
                    </linearGradient>

                    {/* Highlighted yellow fender & cheek sheen */}
                    <linearGradient id="vauYellowCheek" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FDE047" />
                      <stop offset="55%" stopColor="#FACC15" />
                      <stop offset="100%" stopColor="#CA8A04" />
                    </linearGradient>

                    {/* Matte black soft-top roof & sculpted Maxima nose mask */}
                    <linearGradient id="vauMatteBlack" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#27272A" />
                      <stop offset="55%" stopColor="#18181B" />
                      <stop offset="100%" stopColor="#09090B" />
                    </linearGradient>

                    {/* Light blue tinted curved windshield glass */}
                    <linearGradient id="vauWindshieldGlass" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.92" />
                      <stop offset="50%" stopColor="#BAE6FD" stopOpacity="0.72" />
                      <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.78" />
                    </linearGradient>

                    {/* Chrome headlight reflector */}
                    <radialGradient id="vauHeadlightLens" cx="45%" cy="45%" r="55%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="55%" stopColor="#FEF9C3" />
                      <stop offset="85%" stopColor="#CBD5E1" />
                      <stop offset="100%" stopColor="#64748B" />
                    </radialGradient>

                    {/* Warm headlight glow beam */}
                    <linearGradient id="vauBeamGlow" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
                    </linearGradient>

                    {/* Metallic grey wheel hub */}
                    <radialGradient id="vauHubMetal" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#F8FAFC" />
                      <stop offset="65%" stopColor="#94A3B8" />
                      <stop offset="100%" stopColor="#475569" />
                    </radialGradient>
                  </defs>

                  {/* Ground contact shadow under all 3 wheels */}
                  <ellipse cx="90" cy="117" rx="70" ry="3.8" fill="#16294A" fillOpacity="0.18" />

                  {/* Warm headlight beam projecting ahead */}
                  <polygon points="154,64 180,55 180,77 154,73" fill="url(#vauBeamGlow)" />

                  {/* REAR WHEEL (left-rear axle + black tyre + metallic hub) */}
                  <g className="vau-wheel-rear">
                    <circle cx="38" cy="100" r="14" fill="#18181B" />
                    <circle cx="38" cy="100" r="11" fill="none" stroke="#3F3F46" strokeWidth="1" />
                    <circle cx="38" cy="100" r="7" fill="url(#vauHubMetal)" stroke="#334155" strokeWidth="1" />
                    <line x1="38" y1="93" x2="38" y2="107" stroke="#1E293B" strokeWidth="1.3" />
                    <line x1="31" y1="100" x2="45" y2="100" stroke="#1E293B" strokeWidth="1.3" />
                    <line x1="33" y1="95" x2="43" y2="105" stroke="#1E293B" strokeWidth="1.1" />
                    <line x1="43" y1="95" x2="33" y2="105" stroke="#1E293B" strokeWidth="1.1" />
                    <circle cx="38" cy="100" r="2.4" fill="#E2E8F0" stroke="#1E293B" strokeWidth="0.9" />
                  </g>

                  {/* Rear engine & muffler assembly */}
                  <rect x="14" y="88" width="16" height="6.5" rx="2.5" fill="#27272A" />
                  <rect x="10" y="90" width="5" height="3" rx="1.2" fill="#64748B" />

                  {/* Cabin interior backwall & seats */}
                  <path
                    d="M30 28 L108 28 L116 56 L116 88 L26 88 L24 52 Z"
                    fill="#1E293B"
                  />
                  {/* Passenger backrest & cushion */}
                  <rect x="31" y="46" width="8.5" height="25" rx="3" fill="#0F172A" />
                  <rect x="33" y="66" width="27" height="7" rx="3" fill="#0F172A" />
                  {/* Driver seat & handlebar */}
                  <rect x="82" y="64" width="16" height="6.5" rx="2.5" fill="#0F172A" />
                  <path
                    d="M112 56 L102 48 M99 48 L105 48"
                    stroke="#334155"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />

                  {/* Black soft-top canopy roof matching Bajaj Maxima silhouette */}
                  <path
                    d="M22 30 C21 13 31 8 52 8 L105 8 C113 8 118 12 121 20 L125 32 L22 32 Z"
                    fill="url(#vauMatteBlack)"
                    stroke="#09090B"
                    strokeWidth="1.2"
                  />
                  {/* Canopy roof top seam & support ribs */}
                  <path
                    d="M44 8.5 L43 31 M73 8.5 L73 31 M100 8.5 L102 31"
                    stroke="#3F3F46"
                    strokeWidth="1.2"
                  />
                  {/* Rear black canvas side curtain */}
                  <path d="M22 31 L38 31 L38 56 L20 56 Z" fill="#18181B" />
                  {/* Rear side tinted glass */}
                  <rect
                    x="24.5"
                    y="35"
                    width="9.5"
                    height="13"
                    rx="2"
                    fill="url(#vauWindshieldGlass)"
                    stroke="#3F3F46"
                    strokeWidth="1"
                  />

                  {/* Cabin vertical support pillar */}
                  <line x1="74" y1="31" x2="74" y2="68" stroke="#18181B" strokeWidth="2.6" />

                  {/* Yellow upper windshield surround & curved light-blue glass (like reference photo) */}
                  <path
                    d="M114 17 C116 14 121 14 124 18 L142 54 L128 54 L112 22 Z"
                    fill="url(#vauYellowGloss)"
                    stroke="#A16207"
                    strokeWidth="1.1"
                  />
                  <path
                    d="M116 20 L122 20 L138 51 L131 51 Z"
                    fill="url(#vauWindshieldGlass)"
                    stroke="#18181B"
                    strokeWidth="1.2"
                  />
                  {/* Diagonal windshield wiper */}
                  <line
                    x1="127"
                    y1="50"
                    x2="121"
                    y2="30"
                    stroke="#09090B"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />

                  {/* Prominent side-mounted rearview mirror on dual stalk (matching photo) */}
                  <path
                    d="M123 30 L135 27 M124 33 L135 29"
                    stroke="#18181B"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <rect
                    x="134"
                    y="23"
                    width="5.5"
                    height="9"
                    rx="2"
                    fill="#18181B"
                    stroke="#3F3F46"
                    strokeWidth="0.8"
                  />

                  {/* Main bright-yellow sculpted lower body shell & rear side skirt */}
                  <path
                    d="M18 56 L66 56 L66 70 L108 70 L115 54 L145 54 C153 54 159 60 159 69 L159 83 C159 88 154 91 148 91 L122 91 C119 79 107 79 104 91 L52 91 C49 78 28 78 25 91 L18 91 C14 91 12 88 12 83 L12 62 C12 58.5 14.5 56 18 56 Z"
                    fill="url(#vauYellowGloss)"
                    stroke="#A16207"
                    strokeWidth="1.3"
                    strokeLinejoin="round"
                  />

                  {/* Sculpted bright yellow side cheek highlight */}
                  <path
                    d="M116 62 C126 60 144 61 154 67 L152 84 C142 86 124 85 116 80 Z"
                    fill="url(#vauYellowCheek)"
                  />

                  {/* Amber front turn indicator lamp below windshield frame */}
                  <rect
                    x="137"
                    y="55.5"
                    width="8.5"
                    height="4.2"
                    rx="1.5"
                    fill="#F97316"
                    stroke="#9A3412"
                    strokeWidth="0.8"
                  />
                  <rect x="138.5" y="56.5" width="4" height="2" rx="0.6" fill="#FDE047" />

                  {/* Signature Bajaj Maxima sculpted black front mask & grille */}
                  <path
                    d="M144 59.5 L157 59.5 C160 60 161 64 160 69 L156 81 C154 83 150 83 148 80 L145 71 C143 66 142 62 144 59.5 Z"
                    fill="url(#vauMatteBlack)"
                    stroke="#09090B"
                    strokeWidth="1"
                  />
                  {/* Horizontal louver slats on black front grille */}
                  <line x1="149" y1="72" x2="155" y2="72" stroke="#52525B" strokeWidth="1.1" strokeLinecap="round" />
                  <line x1="149.5" y1="74.5" x2="154.5" y2="74.5" stroke="#52525B" strokeWidth="1.1" strokeLinecap="round" />
                  {/* Metallic Maxima-style emblem badge on front mask */}
                  <rect x="148.5" y="66.5" width="6.5" height="2.4" rx="1.2" fill="#E2E8F0" />

                  {/* Round chrome-bezel headlight in the black mask */}
                  <circle cx="155.5" cy="63.5" r="4.4" fill="#334155" stroke="#CBD5E1" strokeWidth="1.1" />
                  <circle cx="155.5" cy="63.5" r="3.1" fill="url(#vauHeadlightLens)" />

                  {/* Rear tail light & indicator */}
                  <rect x="10.5" y="61" width="3.2" height="8" rx="1.2" fill="#DC2626" />
                  <rect x="10.5" y="69.5" width="3.2" height="3.5" rx="1" fill="#F97316" />

                  {/* Passenger entry step / footboard */}
                  <rect x="66" y="88" width="38" height="3.5" rx="1.5" fill="#1E293B" />

                  {/* Front fork suspension coils & splash flap */}
                  <line x1="127" y1="68" x2="136" y2="96" stroke="#18181B" strokeWidth="3.8" strokeLinecap="round" />
                  <path
                    d="M130 78 L134 77 M131 81 L135 80 M132 84 L136 83 M133 87 L137 86"
                    stroke="#64748B"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />

                  {/* Curved bright yellow front wheel mudguard (matching photo) */}
                  <path
                    d="M121 88 C124 76 148 76 153 88 C144 85 129 85 121 88 Z"
                    fill="url(#vauYellowGloss)"
                    stroke="#A16207"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />

                  {/* FRONT WHEEL (Black tyre + metallic grey hub + animated tread/spokes) */}
                  <g className="vau-wheel-front">
                    <circle cx="137" cy="98" r="15.5" fill="#18181B" />
                    <circle
                      cx="137"
                      cy="98"
                      r="13.2"
                      fill="none"
                      stroke="#3F3F46"
                      strokeWidth="1.4"
                      strokeDasharray="3 3"
                      className="vau-tyre-tread"
                    />
                    <circle cx="137" cy="98" r="8" fill="url(#vauHubMetal)" stroke="#334155" strokeWidth="1" />
                    <line x1="137" y1="90" x2="137" y2="106" stroke="#1E293B" strokeWidth="1.3" />
                    <line x1="129" y1="98" x2="145" y2="98" stroke="#1E293B" strokeWidth="1.3" />
                    <line x1="131.5" y1="92.5" x2="142.5" y2="103.5" stroke="#1E293B" strokeWidth="1.1" />
                    <line x1="142.5" y1="92.5" x2="131.5" y2="103.5" stroke="#1E293B" strokeWidth="1.1" />
                    <circle cx="137" cy="98" r="2.6" fill="#F1F5F9" stroke="#1E293B" strokeWidth="1" />
                  </g>
                </svg>
              </span>
            </div>

            <div
              className="vau-anim mx-auto mt-3 h-px bg-[#C7A24A]"
              style={{ animation: "vauLineIn 0.45s ease-out 3.35s both" }}
            />
            <p
              className="vau-anim mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#5B6472] sm:text-base"
              style={{ animation: "vauRiseIn 0.5s ease-out 3.55s both" }}
            >
              The directory and registration office for every approved
              auto-rickshaw driver in the union.
            </p>

            <div
              className="vau-anim mt-6 flex items-center justify-center gap-4 text-xs font-medium text-[#5B6472] sm:text-sm"
              style={{ animation: "vauRiseIn 0.5s ease-out 3.75s both" }}
            >
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2F7A53]" />
                {isLoggedIn ? `Signed in as ${role}` : "Browsing as guest"}
              </span>
              <span className="h-3 w-px bg-[#16294A]/15" />
              <span>Union-verified drivers only</span>
            </div>
          </div>

          {/* how it works */}
          <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[#16294A]/15 bg-[#16294A]/15 sm:grid-cols-3">
            <div className="bg-white p-5">
              <div className="font-serif text-sm font-semibold text-[#16294A]">
                Register
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#5B6472]">
                Drivers sign up with their own details and license.
              </p>
            </div>
            <div className="bg-white p-5">
              <div className="font-serif text-sm font-semibold text-[#16294A]">
                Verify
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#5B6472]">
                An admin reviews and approves each new registration.
              </p>
            </div>
            <div className="bg-white p-5">
              <div className="font-serif text-sm font-semibold text-[#16294A]">
                Appear in the directory
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#5B6472]">
                Approved drivers are listed for passengers to find.
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <NavLink
              to="/drivers"
              className="rounded-md border border-[#16294A] bg-[#16294A] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1F3A63]"
            >
              View the drivers directory
            </NavLink>
          </div>
        </div>
      </main>
    </div>
  );
}