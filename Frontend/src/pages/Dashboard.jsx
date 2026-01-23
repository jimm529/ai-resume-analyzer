import {
  FilePenLineIcon,
  PlusIcon,
  TrashIcon,
  UploadCloudIcon,
  XIcon,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { dummyResumeData } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const colors = ["#8B5CF6", "#F59E0B", "#EC4899", "#10B981"];

  const [allResumes, setAllResumes] = useState([]);
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const [title, setTitle] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [selectedResume, setSelectedResume] = useState(null);

  const navigate = useNavigate();

  /* ---------------- LOAD DATA ---------------- */
  useEffect(() => {
    setAllResumes(dummyResumeData);
  }, []);

  /* ---------------- DELETE ---------------- */
  const deleteResume = (_id) => {
    const ok = window.confirm("Are you sure you want to delete this resume?");
    if (!ok) return;

    setAllResumes((prev) => prev.filter((r) => r._id !== _id));
  };

  /* ---------------- EDIT ---------------- */
  const openEditModal = (resume) => {
    setSelectedResume(resume);
    setTitle(resume.title);
    setShowEditModal(true);
  };

  const updateResumeTitle = (e) => {
    e.preventDefault();

    setAllResumes((prev) =>
      prev.map((r) =>
        r._id === selectedResume._id ? { ...r, title } : r
      )
    );

    setShowEditModal(false);
    setSelectedResume(null);
  };

  /* ---------------- CREATE / UPLOAD ---------------- */
  const createResume = (e) => {
    e.preventDefault();
    setShowCreateResume(false);
    navigate("/app/builder/new");
  };

  const uploadResume = (e) => {
    e.preventDefault();
    setShowUploadResume(false);
    navigate("/app/builder/upload");
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">

      {/* CREATE / UPLOAD */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setShowCreateResume(true)}
          className="w-full sm:max-w-[150px] h-44 border border-dashed rounded-xl flex flex-col items-center justify-center gap-2 hover:shadow-md"
        >
          <PlusIcon className="w-10 h-10 p-2 bg-indigo-500 text-white rounded-full" />
          <p>Create Resume</p>
        </button>

        <button
          onClick={() => setShowUploadResume(true)}
          className="w-full sm:max-w-[150px] h-44 border border-dashed rounded-xl flex flex-col items-center justify-center gap-2 hover:shadow-md"
        >
          <UploadCloudIcon className="w-10 h-10 p-2 bg-purple-500 text-white rounded-full" />
          <p>Upload Existing</p>
        </button>
      </div>

      {/* RESUME CARDS */}
      <div className="grid grid-cols-2 sm:flex gap-4 flex-wrap">
        {allResumes.map((resume, index) => {
          const color = colors[index % colors.length];

          return (
            <div
              key={resume._id}
              onClick={() => navigate(`/app/builder/${resume._id}`)}
              style={{
                background: `linear-gradient(135deg, ${color}15, ${color}30)`,
                borderColor: `${color}40`,
              }}
              className="group relative w-full sm:max-w-[150px] h-44 rounded-xl border cursor-pointer flex flex-col items-center justify-center gap-1 hover:shadow-lg"
            >
              <FilePenLineIcon className="w-7 h-7" style={{ color }} />

              <p className="text-sm font-medium text-center" style={{ color }}>
                {resume.title}
              </p>

              <p className="absolute bottom-2 text-[11px] text-slate-500">
                Updated on {new Date(resume.updatedAt).toLocaleDateString()}
              </p>

              {/* ACTIONS */}
              <div className="absolute top-2 right-2 hidden group-hover:flex gap-1">
                <TrashIcon
                  className="w-7 h-7 p-1.5 rounded hover:bg-white/60"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteResume(resume._id);
                  }}
                />
                <FilePenLineIcon
                  className="w-7 h-7 p-1.5 rounded hover:bg-white/60"
                  onClick={(e) => {
                    e.stopPropagation();
                    openEditModal(resume);
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* EDIT MODAL */}
      {showEditModal && (
        <div
          onClick={() => setShowEditModal(false)}
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-20"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={updateResumeTitle}
            className="bg-white rounded-lg p-6 w-full max-w-sm relative"
          >
            <h2 className="text-lg font-semibold mb-4">Edit Resume Title</h2>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border px-4 py-2 rounded mb-4"
              required
            />

            <button className="w-full bg-green-600 text-white py-2 rounded">
              Update
            </button>

            <XIcon
              onClick={() => setShowEditModal(false)}
              className="absolute top-4 right-4 cursor-pointer"
            />
          </form>
        </div>
      )}

      {/* CREATE MODAL */}
      {showCreateResume && (
        <div
          onClick={() => setShowCreateResume(false)}
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-20"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={createResume}
            className="bg-white rounded-lg p-6 w-full max-w-sm relative"
          >
            <h2 className="text-lg font-semibold mb-4">Create Resume</h2>

            <input
              className="w-full border px-4 py-2 rounded mb-4"
              placeholder="Resume title"
              required
            />

            <button className="w-full bg-green-600 text-white py-2 rounded">
              Create
            </button>

            <XIcon
              onClick={() => setShowCreateResume(false)}
              className="absolute top-4 right-4 cursor-pointer"
            />
          </form>
        </div>
      )}

      {/* UPLOAD MODAL */}
      {showUploadResume && (
        <div
          onClick={() => setShowUploadResume(false)}
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-20"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={uploadResume}
            className="bg-white rounded-lg p-6 w-full max-w-sm relative"
          >
            <h2 className="text-lg font-semibold mb-4">Upload Resume</h2>

            <input
              type="file"
              onChange={(e) => setResumeFile(e.target.files[0])}
              className="mb-4"
              required
            />

            <button className="w-full bg-green-600 text-white py-2 rounded">
              Upload
            </button>

            <XIcon
              onClick={() => setShowUploadResume(false)}
              className="absolute top-4 right-4 cursor-pointer"
            />
          </form>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
