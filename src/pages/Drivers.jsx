import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔎 search
  const [search, setSearch] = useState("");

  // 📄 pagination
  const perPage = 9;
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchApprovedDrivers();
  }, []);

  const fetchApprovedDrivers = async () => {
    try {
      setLoading(true);
      // 🔴 FIXED: Updated native fetch to use your live production Choreo cloud instance path instead of localhost
      const res = await fetch("https://d5816076-422e-4156-8125-98bade78084f-dev.e1-us-east-azure.choreoapis.dev/default/vijayrai-auto-union-backe/v1.0/api/drivers");
      const data = await res.json();
      setDrivers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching drivers:", error);
      setDrivers([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ copy UPI
  const copyUpi = async (upiId) => {
    if (!upiId || upiId === "-") {
      toast.warning("No UPI ID to copy");
      return;
    }
    try {
      await navigator.clipboard.writeText(upiId);
      toast.success("UPI copied");
    } catch (err) {
      toast.error("Copy failed (browser blocked)");
    }
  };

  // ✅ filter drivers by name
  const filteredDrivers = useMemo(() => {
    return drivers.filter((driver) =>
      (driver.name || "").toLowerCase().includes(search.toLowerCase().trim())
    );
  }, [drivers, search]);

  // ✅ pagination values
  const totalPages = Math.max(1, Math.ceil(filteredDrivers.length / perPage));

  // if search changes, go to page 1
  useEffect(() => {
    setPage(1);
  }, [search]);

  // if page becomes invalid after filtering
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const paginatedDrivers = useMemo(() => {
    const start = (page - 1) * perPage;
    return filteredDrivers.slice(start, start + perPage);
  }, [filteredDrivers, page]);

  return (
    <div className="min-h-screen bg-[#F3F4F7] text-[#243043]">
      <main className="min-h-screen pt-8 px-3 sm:px-6 pb-14">
        <div className="mx-auto w-full max-w-5xl">
          {/* LETTERHEAD */}
          <div className="rounded-sm border border-[#16294A]/15 bg-white px-6 py-8 sm:px-10 sm:py-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="font-serif text-2xl font-semibold tracking-tight text-[#16294A] sm:text-3xl">
                  Drivers Directory
                </div>
                <p className="mt-1 text-sm text-[#5B6472]">
                  Every union-verified driver, open for passengers to browse.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to="/"
                  className="rounded-md border border-[#16294A]/20 bg-white px-4 py-2 text-sm font-semibold text-[#16294A] transition-colors hover:bg-[#16294A]/5"
                >
                  ← Back
                </Link>

                <div className="flex items-center gap-1.5 rounded-full border border-[#2F7A53]/30 bg-[#2F7A53]/10 px-3 py-2 text-xs font-semibold text-[#2F7A53]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2F7A53] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2F7A53]" />
                  </span>
                  Public view
                </div>
              </div>
            </div>

            <div className="mx-auto mt-6 h-px w-full bg-[#16294A]/10" />

            {/* meta row */}
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-[#5B6472] sm:text-sm">
              <span>Only approved drivers appear here</span>
              <span className="h-3 w-px bg-[#16294A]/15" />
              <span>Tap a mobile number to call</span>
              <span className="h-3 w-px bg-[#16294A]/15" />
              <span>Every listing is verified by an admin</span>
            </div>

            {/* SEARCH */}
            <div className="mt-6">
              <label className="mb-2 block text-sm font-semibold text-[#16294A]">
                Search by name
              </label>
              <div className="relative w-full sm:max-w-md">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6472]"
                >
                  <circle cx="8.5" cy="8.5" r="6" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M13 13L17.5 17.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Type a driver's name…"
                  className="w-full rounded-full border border-[#16294A]/20 bg-white py-3 pl-11 pr-10 text-sm text-[#243043] shadow-sm outline-none transition-all focus:border-[#C7A24A] focus:shadow-[0_0_0_4px_rgba(199,162,74,0.15)]"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[#5B6472] transition-colors hover:bg-[#16294A]/5 hover:text-[#16294A]"
                  >
                    ✕
                  </button>
                )}
              </div>

              {search && (
                <div className="mt-2 text-xs text-[#5B6472]">
                  {filteredDrivers.length}{" "}
                  {filteredDrivers.length === 1 ? "match" : "matches"} for “{search}”
                </div>
              )}
            </div>
          </div>

          {/* CONTENT */}
          <div className="mt-6">
            {loading ? (
              <div className="rounded-sm border border-[#16294A]/15 bg-white p-8 text-center text-sm font-medium text-[#5B6472]">
                Loading drivers…
              </div>
            ) : filteredDrivers.length === 0 ? (
              <div className="rounded-sm border border-[#16294A]/15 bg-white p-8 text-center text-sm font-medium text-[#5B6472]">
                No approved drivers available
              </div>
            ) : (
              <>
                {/* GRID */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {paginatedDrivers.map((driver) => (
                    <div
                      key={driver._id}
                      className="rounded-sm border border-[#16294A]/15 bg-white p-5 transition-shadow hover:shadow-[0_6px_20px_-8px_rgba(22,41,74,0.25)]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="truncate font-serif text-lg font-semibold text-[#16294A]">
                            {driver.name || "Driver"}
                          </div>
                          <div className="mt-1 text-xs text-[#5B6472]">
                            Vehicle{" "}
                            <span className="font-semibold text-[#243043]">
                              {driver.vehicleNumber || "-"}
                            </span>
                          </div>

                          <div className="mt-2">
                            <span
                              className={[
                                "inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold",
                                driver.vehicleCategory === "Goods Carrier"
                                  ? "bg-[#C7A24A]/15 text-[#8A6C21]"
                                  : "bg-[#16294A]/10 text-[#16294A]",
                              ].join(" ")}
                            >
                              {driver.vehicleCategory === "Goods Carrier"
                                ? "Goods carrier"
                                : "Passenger"}
                            </span>
                          </div>
                        </div>

                        {/* avatar */}
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#C7A24A]">
                          {driver.imageUrl ? (
                            <img
                              src={driver.imageUrl}
                              alt={driver.name || "Driver"}
                              className="h-full w-full object-cover"
                              onError={(e) =>
                                (e.currentTarget.style.display = "none")
                              }
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-[#16294A]/5 font-serif text-sm font-semibold text-[#16294A]">
                              {(driver.name || "D").trim().charAt(0).toUpperCase()}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* info rows */}
                      <div className="mt-4 divide-y divide-[#16294A]/10 rounded-md border border-[#16294A]/10">
                        <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                          <span className="text-xs font-semibold text-[#5B6472]">
                            Mobile
                          </span>
                          <a
                            href={`tel:${driver.mobile}`}
                            className="text-xs font-semibold text-[#2F7A53]"
                          >
                            {driver.mobile || "-"}
                          </a>
                        </div>

                        <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                          <span className="text-xs font-semibold text-[#5B6472]">
                            Email
                          </span>
                          <span className="break-all text-right text-xs text-[#243043]">
                            {driver.email || "-"}
                          </span>
                        </div>

                        {/* UPI + Copy */}
                        <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                          <span className="text-xs font-semibold text-[#5B6472]">
                            UPI
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="max-w-[150px] break-all text-right text-xs text-[#243043]">
                              {driver.upiId || "-"}
                            </span>
                            <button
                              type="button"
                              onClick={() => copyUpi(driver.upiId)}
                              className="shrink-0 rounded border border-[#C7A24A] px-2 py-1 text-[11px] font-semibold text-[#8A6C21] transition-colors hover:bg-[#C7A24A]/10"
                              title="Copy UPI ID"
                            >
                              Copy
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Call Now */}
                      <div className="mt-4 flex justify-end">
                        <a
                          href={`tel:${driver.mobile}`}
                          className="rounded-md bg-[#16294A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1F3A63]"
                        >
                          Call now
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                {/* PAGINATION */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-sm text-[#5B6472]">
                    Showing{" "}
                    <span className="font-semibold text-[#16294A]">
                      {paginatedDrivers.length}
                    </span>{" "}
                    of{" "}
                    <span className="font-semibold text-[#16294A]">
                      {filteredDrivers.length}
                    </span>{" "}
                    drivers
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className={[
                        "rounded-md border border-[#16294A]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#16294A] transition-colors",
                        page === 1
                          ? "cursor-not-allowed opacity-40"
                          : "hover:bg-[#16294A]/5",
                      ].join(" ")}
                    >
                      ← Prev
                    </button>

                    <div className="rounded-md border border-[#16294A]/20 bg-white px-4 py-2.5 text-sm font-medium text-[#5B6472]">
                      Page {page} / {totalPages}
                    </div>

                    <button
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className={[
                        "rounded-md border border-[#16294A]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#16294A] transition-colors",
                        page === totalPages
                          ? "cursor-not-allowed opacity-40"
                          : "hover:bg-[#16294A]/5",
                      ].join(" ")}
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}