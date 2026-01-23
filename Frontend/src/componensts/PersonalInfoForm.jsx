import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Linkedin,
  Globe,
  LayoutTemplate,
  Palette,
} from "lucide-react";
import { useResume } from "../../context/ResumeContext";
import { useState } from "react";

export default function PersonalInfo() {
  const { resume, setResume } = useResume();
  const [data, setData] = useState(resume.personal || {});

  const handleChange = (key, value) => {
    const updated = { ...data, [key]: value };
    setData(updated);
    setResume({ ...resume, personal: updated });
  };

  return (
    <div className="space-y-6">

      {/* TOP BAR */}
      <div className="flex items-center justify-between border-b pb-3">
        <div className="flex gap-2">
          <button className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-md bg-blue-100 text-blue-600">
            <LayoutTemplate className="w-4 h-4" />
            Template
          </button>

          <button className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-md bg-purple-100 text-purple-600">
            <Palette className="w-4 h-4" />
            Accent
          </button>
        </div>

        <button className="text-sm text-gray-500 hover:text-gray-700">
          Next →
        </button>
      </div>

      {/* HEADER */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900">
          Personal Information
        </h3>
        <p className="text-sm text-gray-600">
          Get started with the personal information
        </p>
      </div>

      {/* IMAGE UPLOAD */}
      <label className="flex items-center gap-4 cursor-pointer">
        {data.image ? (
          <img
            src={
              typeof data.image === "string"
                ? data.image
                : URL.createObjectURL(data.image)
            }
            alt="user"
            className="w-16 h-16 rounded-full object-cover ring ring-gray-300"
          />
        ) : (
          <div className="flex items-center gap-2 text-gray-600">
            <User className="w-10 h-10 p-2 border rounded-full" />
            Upload user image
          </div>
        )}

        <input
          type="file"
          accept="image/png,image/jpeg"
          className="hidden"
          onChange={(e) => handleChange("image", e.target.files[0])}
        />
      </label>

      {/* INPUTS */}
      <Input icon={User} label="Full Name" required value={data.name || ""} onChange={(v) => handleChange("name", v)} />
      <Input icon={Mail} label="Email Address" required value={data.email || ""} onChange={(v) => handleChange("email", v)} />
      <Input icon={Phone} label="Phone Number" value={data.phone || ""} onChange={(v) => handleChange("phone", v)} />
      <Input icon={MapPin} label="Location" value={data.location || ""} onChange={(v) => handleChange("location", v)} />
      <Input icon={Briefcase} label="Profession" value={data.profession || ""} onChange={(v) => handleChange("profession", v)} />
      <Input icon={Linkedin} label="LinkedIn Profile" placeholder="Enter your LinkedIn profile" value={data.linkedin || ""} onChange={(v) => handleChange("linkedin", v)} />
      <Input icon={Globe} label="Personal Website" placeholder="Enter your personal website" value={data.website || ""} onChange={(v) => handleChange("website", v)} />

      {/* SAVE BUTTON */}
      <button className="bg-green-200 hover:bg-green-300 text-green-800 px-6 py-2 rounded-md text-sm font-medium">
        Save Changes
      </button>
    </div>
  );
}

/* INPUT COMPONENT */0
function Input({ icon:  label, required, value, onChange, placeholder }) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <div className="flex items-center border rounded-md px-3">
        <Icon className="w-4 h-4 text-gray-400" />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-2 py-2 text-sm outline-none"
        />
      </div>
    </div>
  );
}
