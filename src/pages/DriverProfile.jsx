import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function DriverProfile() {
  const navigate = useNavigate();
  const driverId = localStorage.getItem("driverId");

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    vehicleNumber: "",
    imageUrl: "",
    upiId: "",
    vehicleCategory: "Passenger",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");

  const inputClass =
    "mt-1.5 w-full rounded-md border border-[#16294A]/20 bg-white px-4 py-3 text-sm text-[#243043] outline-none transition-all placeholder:text-[#5B6472]/50 focus:border-[#C7A24A] focus:shadow-[0_0_0_4px_rgba(199,162,74,0.15)]";

  const labelClass = "text-sm font-semibold text-[#16294A]";

  const handleLogout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("driverId");
    localStorage.removeItem("token");
    toast.info("Logged out");
    navigate("/");
  };

  useEffect(() => {
    if (!driverId) {
      navigate("/login");
      return;
    }

    const load = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/drivers/${driverId}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data?.message || "Failed to load profile");
        }

        setFormData({
          name: data.name || "",
          mobile: data.mobile || "",
          email: data.email || "",
          vehicleNumber: data.vehicleNumber || "",
          imageUrl: data.imageUrl || "",
          upiId: data.upiId || "",
          vehicleCategory: data.vehicleCategory || "Passenger",
        });
      } catch (err) {
        console.error(err);
        toast.error(err.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [driverId, navigate]);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be under 2MB");
      e.target.value = "";
      return;
    }

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const uploadImage = async () => {
    if (!imageFile) return formData.imageUrl || "";

    const fd = new FormData();
    fd.append("image", imageFile);

    const res = await fetch("/drivers/upload", {
      method: "POST",
      body: fd,
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data?.message || "Image upload failed");

    return data.imageUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.mobile || !formData.vehicleNumber) {
      toast.warning("Please fill required fields (Mobile, Vehicle)");
      return;
    }

    setSaving(true);

    try {
      const imageUrl = await uploadImage();

      const res = await fetch(`/drivers/${driverId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, imageUrl }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data?.message || "Update failed");
        return;
      }

      setFormData((p) => ({ ...p, imageUrl }));
      setImageFile(null);
      setPreview("");
      toast.success("Profile updated successfully");
    } catch (err) {
      console.error(err);
      toast.error(err?.message || "Server error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F3F4F7] px-3 pb-14 pt-8 sm:px-6">
        <div className="mx-auto w-full max-w-3xl rounded-sm border border-[#16294A]/15 bg-white px-6 py-8 text-sm font-semibold text-[#16294A] shadow-sm sm:px-10">
          Loading profile...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F4F7] px-3 pb-14 pt-8 sm:px-6">
      <div className="mx-auto w-full max-w-3xl">
        {/* PAGE HEADER */}
        <div className="rounded-sm border border-[#16294A]/15 bg-white px-6 py-8 sm:px-10 sm:py-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="font-serif text-2xl font-semibold tracking-tight text-[#16294A] sm:text-3xl">
                My Profile
              </h1>
              <p className="mt-1 text-sm text-[#5B6472]">
                View and update your driver and vehicle details.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/"
                className="rounded-md border border-[#16294A]/20 bg-white px-4 py-2 text-sm font-semibold text-[#16294A] transition-colors hover:bg-[#16294A]/5"
              >
                Back to Home
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-md border border-[#9B3D35]/20 bg-white px-4 py-2 text-sm font-semibold text-[#9B3D35] transition-colors hover:bg-[#9B3D35]/5"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* PROFILE FORM */}
        <div className="mt-5 overflow-hidden rounded-sm border border-[#16294A]/15 bg-white">
          <form onSubmit={handleSubmit}>
            {/* PERSONAL DETAILS */}
            <div className="px-6 py-7 sm:px-10 sm:py-8">
              <h2 className="font-serif text-base font-semibold text-[#16294A]">
                Personal details
              </h2>
              <p className="mt-1 text-xs text-[#5B6472]">
                Your name is managed by the union and cannot be changed here.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelClass}>Full name</label>
                  <input
                    name="name"
                    value={formData.name}
                    disabled
                    className={`${inputClass} cursor-not-allowed bg-[#F3F4F7]`}
                  />
                </div>

                <div>
                  <label className={labelClass}>Mobile number *</label>
                  <input
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="10-digit mobile number"
                  />
                </div>

                <div>
                  <label className={labelClass}>Email</label>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="you@example.com"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-[#16294A]/10" />

            {/* VEHICLE DETAILS */}
            <div className="px-6 py-7 sm:px-10 sm:py-8">
              <h2 className="font-serif text-base font-semibold text-[#16294A]">
                Vehicle details
              </h2>
              <p className="mt-1 text-xs text-[#5B6472]">
                Keep your vehicle information up to date for passengers.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Vehicle number *</label>
                  <input
                    name="vehicleNumber"
                    value={formData.vehicleNumber}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="AP XX XXXX"
                  />
                </div>

                <div>
                  <label className={labelClass}>Vehicle category *</label>
                  <select
                    name="vehicleCategory"
                    value={formData.vehicleCategory}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="Passenger">Passenger service</option>
                    <option value="Goods Carrier">Goods carrier</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>UPI ID</label>
                  <input
                    name="upiId"
                    value={formData.upiId}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="yourname@upi"
                  />
                  <p className="mt-1.5 text-xs text-[#5B6472]">
                    Optional. Passengers can use this ID to pay you directly.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#16294A]/10" />

            {/* PROFILE PHOTO */}
            <div className="px-6 py-7 sm:px-10 sm:py-8">
              <h2 className="font-serif text-base font-semibold text-[#16294A]">
                Profile photo
              </h2>
              <p className="mt-1 text-xs text-[#5B6472]">
                Choose a new photo if you want to update your current one. Maximum size: 2MB.
              </p>

              <div className="mt-5">
                <label className={labelClass}>Upload new photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="mt-1.5 block w-full rounded-md border border-[#16294A]/20 bg-white px-4 py-3 text-sm text-[#243043] file:mr-4 file:rounded-md file:border-0 file:bg-[#16294A] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-[#1F3A63]"
                />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <p className={labelClass}>Current photo</p>
                  <div className="mt-2 flex h-44 items-center justify-center overflow-hidden rounded-md border border-[#16294A]/15 bg-[#F3F4F7]">
                    {formData.imageUrl ? (
                      <img
                        src={formData.imageUrl}
                        alt="Current driver profile"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-sm text-[#5B6472]">
                        No profile photo uploaded
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <p className={labelClass}>New photo preview</p>
                  <div className="mt-2 flex h-44 items-center justify-center overflow-hidden rounded-md border border-[#16294A]/15 bg-[#F3F4F7]">
                    {preview ? (
                      <img
                        src={preview}
                        alt="New profile photo preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-sm text-[#5B6472]">
                        Select a photo to preview
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[#16294A]/10" />

            {/* SAVE BUTTON */}
            <div className="flex flex-col gap-3 px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-8">
              <p className="text-xs text-[#5B6472]">
                Your updated details will be saved to your driver profile.
              </p>

              <button
                type="submit"
                disabled={saving}
                className={[
                  "flex items-center justify-center rounded-md bg-[#16294A] px-7 py-3 text-sm font-semibold text-white transition-colors sm:shrink-0",
                  saving
                    ? "cursor-not-allowed opacity-70"
                    : "hover:bg-[#1F3A63]",
                ].join(" ")}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>

        {/* INFORMATION NOTE */}
        <div className="mt-4 rounded-sm border border-[#16294A]/15 bg-white px-5 py-4">
          <p className="text-xs text-[#5B6472]">
            Tip: When you select a new photo, it will be uploaded first. Your
            profile will then be updated with the new photo.
          </p>
        </div>
      </div>
    </div>
  );
}
