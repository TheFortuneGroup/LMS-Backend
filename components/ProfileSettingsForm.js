"use client";

import { useEffect, useRef, useState } from "react";
import { UploadCloud, ShieldAlert, Mail, Phone, Hash, User, Star, BookOpen, Globe, Linkedin } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getProfile, updateProfile, uploadAvatar } from "@/lib/services/userService";
import { toApiUrl } from "@/lib/services/apiClient";

const defaultFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  pincode: "",
  headline: "",
  bio: "",
  expertise: "",
  website: "",
  linkedin: "",
};

function getNameParts(name) {
  const parts = name?.split(" ") || [];
  return {
    firstName: parts[0] || "",
    lastName: parts.slice(1).join(" ") || "",
  };
}

export default function ProfileSettingsForm() {
  const { token } = useAuth();
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState(defaultFormData);
  const [avatar, setAvatar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    let cancelled = false;
    if (!token) {
      setError("Authentication required to load profile.");
      setLoading(false);
      return;
    }

    getProfile(token)
      .then((profile) => {
        if (cancelled) return;
        const { firstName, lastName } = getNameParts(profile.name);
        setFormData({
          firstName,
          lastName,
          email: profile.email || "",
          phone: profile.phone || "",
          address: profile.address || "",
          city: profile.city || "",
          pincode: profile.pincode || "",
          headline: profile.headline || "",
          bio: profile.bio || "",
          expertise: profile.expertise || "",
          website: profile.website || "",
          linkedin: profile.linkedin || "",
        });
        setAvatar(toApiUrl(profile.avatar_url || profile.avatar || null));
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message || "Unable to load profile.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatar(URL.createObjectURL(file));
    try {
      const result = await uploadAvatar(token, file);
      setAvatar(toApiUrl(result.path));
    } catch (err) {
      setError(err.message || "Avatar upload failed.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveError("");
    const name = `${formData.firstName} ${formData.lastName}`.trim();
    updateProfile(token, {
      name,
      phone: formData.phone,
      address: formData.address,
      city: formData.city,
      pincode: formData.pincode,
      headline: formData.headline,
      bio: formData.bio,
      expertise: formData.expertise,
      website: formData.website,
      linkedin: formData.linkedin,
    })
      .then(() => {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 2500);
      })
      .catch((err) => setSaveError(err.message || "Failed to save changes."))
      .finally(() => setIsSaving(false));
  };

  if (loading) {
    return (
      <div className="min-h-[56vh] flex items-center justify-center">
        <p className="text-sm text-slate-500">Loading profile…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[56vh] flex items-center justify-center">
        <p className="text-sm text-red-600">{error}</p>
      </div>
    );
  }

  const inputCls =
    "w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#1A73E8] focus:ring-4 focus:ring-[#1A73E8]/5 transition-all bg-[#F4F7FB]/30 font-medium";

  const initials = `${formData.firstName?.[0] || "U"}${formData.lastName?.[0] || ""}`.toUpperCase();

  return (
    <div className="w-full animate-fade-up">
      <div className="bg-white rounded-1xl border border-[#E2E8F0] shadow-[0_8px_30px_rgba(0,0,0,0.02)] overflow-hidden rounded-2xl">
        <div className="bg-gradient-to-r from-[#1A73E8]/5 via-[#1A73E8]/0 to-transparent px-4 py-4 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-[#121212] tracking-tight flex items-center gap-2">
              <User size={20} className="text-[#1A73E8]" />
              Account Settings
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">Manage and maintain your profile specifications.</p>
          </div>

          <button
            type="button"
            className="self-start sm:self-center flex items-center gap-2 px-3 py-1.5 border border-red-100 text-red-500 rounded-xl text-xs font-semibold hover:bg-red-50/60 transition-colors"
          >
            <ShieldAlert size={14} />
            Deactivate
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-8">
          <div className="flex flex-col lg:flex-row items-start gap-8 pb-6 border-b border-[#F4F7FB]">
            <div className="flex flex-col items-center gap-3 w-full lg:w-auto">
              <div className="relative group w-28 h-28 rounded-full overflow-hidden border-2 border-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] bg-slate-50 flex-shrink-0">
                {avatar ? (
                  <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-[#1A73E8]">
                    {initials}
                  </div>
                )}
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white cursor-pointer"
                >
                  <UploadCloud size={18} />
                  <span className="text-[10px] font-medium mt-1">Change</span>
                </div>
              </div>
              <p
                className="text-[11px] font-bold text-[#1A73E8] tracking-wide uppercase cursor-pointer hover:underline"
                onClick={() => fileInputRef.current?.click()}
              >
                Update Photo
              </p>
            </div>

            <div className="flex-1 w-full">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*"
              />
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed border-[#E2E8F0] hover:border-[#1A73E8] rounded-2xl p-5 text-center cursor-pointer transition-colors bg-[#F4F7FB]/40 group"
              >
                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm text-slate-400 group-hover:text-[#1A73E8] transition-colors mx-auto mb-2">
                  <UploadCloud size={16} />
                </div>
                <p className="text-xs font-semibold text-[#121212]">
                  Click to replace image file <span className="text-slate-400 font-normal">or drag here</span>
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5">Supports PNG, JPG, or SVG up to 5MB.</p>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Personal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 flex items-center gap-1.5">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={inputCls}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={inputCls}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                  <Mail size={13} className="text-slate-400" /> Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  readOnly
                  className={inputCls + " bg-slate-100 cursor-not-allowed"}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                  <Phone size={13} className="text-slate-400" /> Phone Number
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={inputCls}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600">Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className={inputCls}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600">City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className={inputCls}
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
              <Hash size={13} className="text-slate-400" /> Pincode / ZIP Code
            </label>
            <input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handleInputChange}
              className={inputCls}
            />
          </div>

          <div className="space-y-5">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Teaching Profile</h3>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                <Star size={13} className="text-slate-400" /> Professional Headline
              </label>
              <input
                type="text"
                name="headline"
                value={formData.headline}
                onChange={handleInputChange}
                placeholder="e.g. Full-Stack Developer & Instructor"
                className={inputCls}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                <BookOpen size={13} className="text-slate-400" /> Bio
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                rows={4}
                className={`${inputCls} resize-none`}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600">Areas of Expertise</label>
              <input
                type="text"
                name="expertise"
                value={formData.expertise}
                onChange={handleInputChange}
                placeholder="e.g. React, Node.js, Python"
                className={inputCls}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                  <Globe size={13} className="text-slate-400" /> Website
                </label>
                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  className={inputCls}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                  <Linkedin size={13} className="text-slate-400" /> LinkedIn
                </label>
                <input
                  type="text"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleInputChange}
                  className={inputCls}
                />
              </div>
            </div>
          </div>

          {saveError && <p className="text-xs text-red-600">{saveError}</p>}

          <button
            type="submit"
            disabled={isSaving}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all duration-200 min-w-[120px] flex items-center justify-center gap-2 ${
              saveSuccess
                ? "bg-green-600 text-white shadow-md shadow-green-100"
                : "bg-[#1A73E8] text-white hover:bg-[#155fa8] active:scale-[0.98] disabled:opacity-50 shadow-md shadow-blue-100"
            }`}
          >
            {isSaving ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : saveSuccess ? (
              "Changes Saved"
            ) : (
              "Save Changes"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
