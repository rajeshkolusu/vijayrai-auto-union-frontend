import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

export default function CreateProfile() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    vehicleNumber: "",
    upiId: "",
    vehicleCategory: "Passenger", // ✅ Added default state value
  });

  const [imageFile, setImageFile] = useState(null); // ✅ file
  const [preview, setPreview] = useState(""); // ✅ preview url
  const [loading, setLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    // cleanup preview url
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const processFile = (file) => {
    if (!file) return;

    // ✅ basic validation
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be under 2MB");
      return;
    }

    setImageFile(file);
    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    processFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    processFile(file);
  };

  const removeImage = () => {
    if (preview) URL.revokeObjectURL(preview);
    setImageFile(null);
    setPreview("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const uploadImage = async () => {
    if (!imageFile) return ""; // optional

    const fd = new FormData();
    fd.append("image", imageFile);

    // 🔴 FIXED: Changed from hardcoded localhost to relative endpoint path
    const res = await axios.post("/drivers/upload", fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data?.imageUrl || "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ required fields
    if (!formData.name || !formData.mobile || !formData.vehicleNumber) {
      toast.warning("Please fill all required fields");
      return;
    }

    setLoading(true);

    try {
      // 1) upload image (if selected)
      const imageUrl = await uploadImage();

      // 2) register driver with imageUrl
      // 🔴 FIXED: Changed from hardcoded localhost to relative endpoint path
      await axios.post("/drivers/register", {
        ...formData,
        imageUrl,
      });

      toast.success("Registration successful — waiting for admin approval");

      // clear form
      setFormData({
        name: "",
        mobile: "",
        email: "",
        vehicleNumber: "",
        upiId: "",
        vehicleCategory: "Passenger", // ✅ Added clear handler fallback
      });
      removeImage();
      formRef.current?.reset(); // ✅ clears file input also
    } catch (error) {
      const errMsg = error.response?.data?.message || "Registration failed";
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "mt-1.5 w-full rounded-md border border-[#16294A]/20 bg-white px-4 py-3 text-sm text-[#243043] outline-none transition-all placeholder:text-[#5B6472]/50 focus:border-[#C7A24A] focus:shadow-[0_0_0_4px_rgba(199,162,74,0.15)]";

  const labelClass = "text-sm font-semibold text-[#16294A]";

  return (
    <div className="min-h-screen bg-[#F3F4F7] px-3 pb-14 pt-8 sm:px-6">
      <div className="mx-auto w-full max-w-3xl">
        {/* LETTERHEAD */}
        <div className="rounded-sm border border-[#16294A]/15 bg-white px-6 py-8 sm:px-10 sm:py-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-serif text-2xl font-semibold tracking-tight text-[#16294A] sm:text-3xl">
                Driver Registration
              </div>
              <p className="mt-1 text-sm text-[#5B6472]">
                Join the union directory — approval usually takes a day or two.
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
                Self register
              </div>
            </div>
          </div>
        </div>

        {/* FORM CARD */}
        <div className="mt-5 overflow-hidden rounded-sm border border-[#16294A]/15 bg-white">
          <form ref={formRef} onSubmit={handleSubmit}>
            {/* SECTION: Personal details */}
            <div className="px-6 py-7 sm:px-10 sm:py-8">
              <h3 className="font-serif text-base font-semibold text-[#16294A]">
                Personal details
              </h3>
              <p className="mt-1 text-xs text-[#5B6472]">
                This is how passengers and the admin will identify you.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Full name <span className="text-[#C7A24A]">*</span>
                  </label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Mobile number <span className="text-[#C7A24A]">*</span>
                  </label>
                  <input
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="10-digit mobile number"
                  />
                  <p className="mt-1.5 text-xs text-[#5B6472]">
                    Used for login and for passengers to call you
                  </p>
                </div>

                <div>
                  <label className={labelClass}>Email</label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="you@example.com"
                  />
                  <p className="mt-1.5 text-xs text-[#5B6472]">Optional</p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#16294A]/10" />

            {/* SECTION: Vehicle details */}
            <div className="px-6 py-7 sm:px-10 sm:py-8">
              <h3 className="font-serif text-base font-semibold text-[#16294A]">
                Vehicle details
              </h3>
              <p className="mt-1 text-xs text-[#5B6472]">
                Tell us what you drive so passengers know what to expect.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Vehicle number <span className="text-[#C7A24A]">*</span>
                  </label>
                  <input
                    name="vehicleNumber"
                    value={formData.vehicleNumber}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="AP XX XXXX"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Vehicle category <span className="text-[#C7A24A]">*</span>
                  </label>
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
                    Lets passengers pay you directly — optional
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#16294A]/10" />

            {/* SECTION: Profile photo */}
            <div className="px-6 py-7 sm:px-10 sm:py-8">
              <h3 className="font-serif text-base font-semibold text-[#16294A]">
                Profile photo
              </h3>
              <p className="mt-1 text-xs text-[#5B6472]">
                Optional, but it helps passengers recognize you. Max 2MB.
              </p>

              <div className="mt-5">
                {!preview ? (
                  <label
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={[
                      "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed px-6 py-10 text-center transition-colors",
                      isDragging
                        ? "border-[#C7A24A] bg-[#C7A24A]/5"
                        : "border-[#16294A]/20 hover:border-[#16294A]/40",
                    ].join(" ")}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#16294A]/5 text-[#16294A]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-5 w-5"
                      >
                        <path
                          d="M12 16V4m0 0L7 9m5-5l5 5M5 20h14"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="text-sm font-semibold text-[#16294A]">
                      Click to upload or drag a photo here
                    </div>
                    <div className="text-xs text-[#5B6472]">
                      PNG or JPG, up to 2MB
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div className="flex items-center gap-4 rounded-md border border-[#16294A]/15 bg-[#F3F4F7] p-4">
                    <img
                      src={preview}
                      alt="Selected preview"
                      className="h-16 w-16 rounded-full border border-[#C7A24A] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-[#16294A]">
                        {imageFile?.name}
                      </div>
                      <div className="text-xs text-[#5B6472]">
                        {imageFile ? `${(imageFile.size / 1024).toFixed(0)} KB` : ""}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={removeImage}
                      className="shrink-0 rounded-md border border-[#16294A]/20 px-3 py-1.5 text-xs font-semibold text-[#16294A] transition-colors hover:bg-[#16294A]/5"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t border-[#16294A]/10" />

            {/* SUBMIT */}
            <div className="flex flex-col gap-3 px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-8">
              <p className="text-xs text-[#5B6472]">
                After registering, your status will be{" "}
                <span className="font-semibold text-[#8A6C21]">Pending</span>{" "}
                until an admin approves you.
              </p>

              <button
                type="submit"
                disabled={loading}
                className={[
                  "flex items-center justify-center gap-2 rounded-md bg-[#16294A] px-7 py-3 text-sm font-semibold text-white transition-colors sm:shrink-0",
                  loading ? "cursor-not-allowed opacity-70" : "hover:bg-[#1F3A63]",
                ].join(" ")}
              >
                {loading && (
                  <svg
                    className="h-4 w-4 animate-spin text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                )}
                {loading ? "Submitting…" : "Register"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}