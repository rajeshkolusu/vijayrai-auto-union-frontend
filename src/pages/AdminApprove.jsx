import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export default function AdminApprove() {
  const navigate = useNavigate();
  const token = localStorage.getItem("adminToken");

  const [pending, setPending] = useState([]);
  const [approved, setApproved] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Animation states
  const [animatingId, setAnimatingId] = useState(null);
  const [actionLoadingId, setActionLoadingId] = useState(null);

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("role");
    navigate("/");
  };

  const formatDateTime = (iso) => {
    if (!iso) return "—";
    return new Date(iso).toLocaleString();
  };

  const isToday = (iso) => {
    if (!iso) return false;
    const d = new Date(iso);
    const now = new Date();
    return (
      d.getDate() === now.getDate() &&
      d.getMonth() === now.getMonth() &&
      d.getFullYear() === now.getFullYear()
    );
  };

  const fetchAll = async () => {
    try {
      if (!token) {
        toast.error("Admin not logged in");
        navigate("/");
        return;
      }

      setLoading(true);

      // 🔴 FIXED: Swapped out hardcoded localhost URLs for relative base endpoints
      const [pendingRes, approvedRes] = await Promise.all([
        axios.get("/admin/drivers/pending", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get("/admin/drivers/approved", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      setPending(pendingRes.data || []);
      setApproved(approvedRes.data || []);
    } catch (err) {
      toast.error("Failed to load drivers");
      if (err?.response?.status === 401) logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    // eslint-disable-next-line
  }, []);

  // ✅ Animation wrapper
  const animateAndThen = async (id, fn) => {
    setActionLoadingId(id);
    setAnimatingId(id);

    setTimeout(async () => {
      try {
        await fn();
        await fetchAll();
      } finally {
        setAnimatingId(null);
        setActionLoadingId(null);
      }
    }, 300);
  };

  const approveDriver = (id) => {
    animateAndThen(id, async () => {
      // 🔴 FIXED: Route switched to clean relative URL path
      await axios.put(
        `/admin/drivers/approve/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Driver approved");
    });
  };

  const rejectDriver = (id) => {
    animateAndThen(id, async () => {
      // 🔴 FIXED: Route switched to clean relative URL path
      await axios.put(
        `/admin/drivers/reject/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.info("Driver rejected");
    });
  };

  const deleteDriver = (id) => {
    if (!window.confirm("Are you sure you want to permanently delete this driver?"))
      return;

    animateAndThen(id, async () => {
      // 🔴 FIXED: Route switched to clean relative URL path
      await axios.delete(
        `/admin/drivers/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Local filter update for snappy UX performance
      setApproved((prevApproved) => prevApproved.filter((d) => d._id !== id));
      toast.success("Driver permanently deleted");
    });
  };

  const DriverCard = ({ d, showActions, showApprovedTime }) => (
    <div
      className={[
        "rounded-sm border border-[#16294A]/15 bg-white p-5 transition-all duration-300",
        "hover:shadow-[0_6px_20px_-8px_rgba(22,41,74,0.25)]",
        animatingId === d._id
          ? "scale-95 opacity-0 -translate-y-2"
          : "scale-100 opacity-100",
      ].join(" ")}
    >
      <div className="flex items-start gap-4">
        <img
          src={d.imageUrl}
          alt={d.name || "Driver"}
          className="h-20 w-20 rounded-full border border-[#C7A24A] object-cover"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-serif text-lg font-semibold text-[#16294A]">
              {d.name}
            </h3>

            {showApprovedTime && isToday(d.approvedAt || d.updatedAt) && (
              <span className="rounded-full bg-[#2F7A53]/10 px-2.5 py-1 text-[11px] font-semibold text-[#2F7A53]">
                Approved today
              </span>
            )}
          </div>

          <div className="mt-2 space-y-1 text-sm text-[#5B6472]">
            <p>
              <span className="font-semibold text-[#243043]">Mobile:</span>{" "}
              {d.mobile}
            </p>
            <p>
              <span className="font-semibold text-[#243043]">Email:</span>{" "}
              {d.email || "—"}
            </p>
            <p>
              <span className="font-semibold text-[#243043]">Vehicle:</span>{" "}
              {d.vehicleNumber}
            </p>
            <p>
              <span className="font-semibold text-[#243043]">UPI:</span>{" "}
              {d.upiId || "—"}
            </p>
          </div>

          <div className="mt-2">
            <span
              className={[
                "inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold",
                d.vehicleCategory === "Goods Carrier"
                  ? "bg-[#C7A24A]/15 text-[#8A6C21]"
                  : "bg-[#16294A]/10 text-[#16294A]",
              ].join(" ")}
            >
              {d.vehicleCategory === "Goods Carrier"
                ? "Goods carrier"
                : "Passenger"}
            </span>
          </div>

          <p className="mt-3 text-xs text-[#5B6472]">
            Registered: {formatDateTime(d.createdAt)}
          </p>

          {showApprovedTime && (
            <p className="text-xs text-[#5B6472]">
              Approved: {formatDateTime(d.approvedAt || d.updatedAt)}
            </p>
          )}
        </div>
      </div>

      {showActions && (
        <div className="mt-4 flex gap-2">
          <button
            disabled={actionLoadingId === d._id}
            onClick={() => approveDriver(d._id)}
            className={[
              "rounded-md bg-[#2F7A53] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#276644]",
              actionLoadingId === d._id ? "cursor-not-allowed opacity-60" : "",
            ].join(" ")}
          >
            {actionLoadingId === d._id ? "Processing…" : "Approve"}
          </button>

          <button
            disabled={actionLoadingId === d._id}
            onClick={() => rejectDriver(d._id)}
            className={[
              "rounded-md border border-[#16294A]/20 bg-white px-4 py-2 text-sm font-semibold text-[#16294A] transition-colors hover:bg-[#16294A]/5",
              actionLoadingId === d._id ? "cursor-not-allowed opacity-60" : "",
            ].join(" ")}
          >
            {actionLoadingId === d._id ? "Processing…" : "Reject"}
          </button>
        </div>
      )}

      {showApprovedTime && (
        <div className="mt-4 flex justify-end">
          <button
            disabled={actionLoadingId === d._id}
            onClick={() => deleteDriver(d._id)}
            className={[
              "rounded-md border border-[#8B3A3A]/40 px-4 py-2 text-sm font-semibold text-[#8B3A3A] transition-colors hover:bg-[#8B3A3A]/10",
              actionLoadingId === d._id ? "cursor-not-allowed opacity-60" : "",
            ].join(" ")}
          >
            {actionLoadingId === d._id ? "Deleting…" : "Delete"}
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F3F4F7] px-3 pb-14 pt-8 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* LETTERHEAD */}
        <div className="rounded-sm border border-[#16294A]/15 bg-white px-6 py-8 sm:px-10 sm:py-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-serif text-2xl font-semibold tracking-tight text-[#16294A] sm:text-3xl">
                Admin — Driver Management
              </div>
              <p className="mt-1 text-sm text-[#5B6472]">
                Review new registrations and manage the approved directory.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={fetchAll}
                className="rounded-md border border-[#16294A]/20 bg-white px-4 py-2 text-sm font-semibold text-[#16294A] transition-colors hover:bg-[#16294A]/5"
              >
                Refresh
              </button>

              <button
                onClick={logout}
                className="rounded-md border border-[#8B3A3A]/40 px-4 py-2 text-sm font-semibold text-[#8B3A3A] transition-colors hover:bg-[#8B3A3A]/10"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="rounded-sm border border-[#16294A]/15 bg-white p-8 text-center text-sm font-medium text-[#5B6472]">
            Loading drivers…
          </div>
        ) : (
          <>
            {/* PENDING */}
            <div>
              <div className="mb-3 flex items-center gap-3">
                <h3 className="font-serif text-lg font-semibold text-[#16294A]">
                  Pending drivers
                </h3>
                <span className="rounded-full bg-[#C7A24A]/15 px-2.5 py-0.5 text-xs font-semibold text-[#8A6C21]">
                  {pending.length}
                </span>
              </div>

              {pending.length === 0 ? (
                <div className="rounded-sm border border-[#16294A]/15 bg-white p-6 text-sm font-medium text-[#5B6472]">
                  No pending drivers
                </div>
              ) : (
                <div className="space-y-4">
                  {pending.map((d) => (
                    <DriverCard
                      key={d._id}
                      d={d}
                      showActions={true}
                      showApprovedTime={false}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* APPROVED */}
            <div>
              <div className="mb-3 flex items-center gap-3">
                <h3 className="font-serif text-lg font-semibold text-[#16294A]">
                  Approved drivers
                </h3>
                <span className="rounded-full bg-[#2F7A53]/10 px-2.5 py-0.5 text-xs font-semibold text-[#2F7A53]">
                  {approved.length}
                </span>
              </div>

              {approved.length === 0 ? (
                <div className="rounded-sm border border-[#16294A]/15 bg-white p-6 text-sm font-medium text-[#5B6472]">
                  No approved drivers
                </div>
              ) : (
                <div className="space-y-4">
                  {approved.map((d) => (
                    <DriverCard
                      key={d._id}
                      d={d}
                      showActions={false}
                      showApprovedTime={true}
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}