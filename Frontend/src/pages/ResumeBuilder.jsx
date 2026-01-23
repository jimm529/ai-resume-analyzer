import React, { useState } from "react";
import { ArrowLeft, User, FileText, Briefcase, GraduationCap } from "lucide-react";

export default function ResumeBuilder() {
  const [step, setStep] = useState(0);

  const [resume, setResume] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    profession: "",
    summary: "",
    profileImage: null,
  });

  const steps = [
    { name: "Personal Info", icon: User },
    { name: "Summary", icon: FileText },
    { name: "Experience", icon: Briefcase },
    { name: "Education", icon: GraduationCap },
    { name: "Projects", icon: FileText },
    { name: "Skills", icon: FileText },
    { name: "Achievements", icon: GraduationCap },
  ];

  const [experiences, setExperiences] = useState([
    { company: "", role: "", startDate: "", endDate: "", description: "" },
  ]);

  const [education, setEducation] = useState([
    { school: "", degree: "", field: "", startDate: "", endDate: "" },
  ]);

  const [projects, setProjects] = useState([
    { title: "", description: "", technologies: "", link: "" },
  ]);

  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");

  const [achievements, setAchievements] = useState([
    { title: "", description: "", date: "" },
  ]);

  const [imagePreview, setImagePreview] = useState(null);

  const handleExperienceChange = (index, field, value) => {
    const updated = [...experiences];
    updated[index][field] = value;
    setExperiences(updated);
  };

  const addExperience = () => {
    setExperiences([
      ...experiences,
      { company: "", role: "", startDate: "", endDate: "", description: "" },
    ]);
  };

  const removeExperience = (index) => {
    if (experiences.length === 1) return;
    setExperiences(experiences.filter((_, i) => i !== index));
  };

  const handleEducationChange = (index, field, value) => {
    const updated = [...education];
    updated[index][field] = value;
    setEducation(updated);
  };

  const addEducation = () => {
    setEducation([
      ...education,
      { school: "", degree: "", field: "", startDate: "", endDate: "" },
    ]);
  };

  const removeEducation = (index) => {
    if (education.length === 1) return;
    setEducation(education.filter((_, i) => i !== index));
  };

  const handleProjectChange = (index, field, value) => {
    const updated = [...projects];
    updated[index][field] = value;
    setProjects(updated);
  };

  const addProject = () => {
    setProjects([
      ...projects,
      { title: "", description: "", technologies: "", link: "" },
    ]);
  };

  const removeProject = (index) => {
    if (projects.length === 1) return;
    setProjects(projects.filter((_, i) => i !== index));
  };

  const addSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const removeSkill = (skill) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const handleAchievementChange = (index, field, value) => {
    const updated = [...achievements];
    updated[index][field] = value;
    setAchievements(updated);
  };

  const addAchievement = () => {
    setAchievements([
      ...achievements,
      { title: "", description: "", date: "" },
    ]);
  };

  const removeAchievement = (index) => {
    if (achievements.length === 1) return;
    setAchievements(achievements.filter((_, i) => i !== index));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setResume({ ...resume, profileImage: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const enhanceWithAI = (field) => {
    alert(`AI Enhancement for ${field} coming soon!`);
  };

  const goNext = () => {
    setStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const goPrev = () => {
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const isEssentialFieldsFilled = () => {
    return (
      resume.fullName.trim() !== "" &&
      resume.email.trim() !== "" &&
      resume.phone.trim() !== "" &&
      experiences.some((exp) => exp.company && exp.role) &&
      education.some((edu) => edu.school && edu.degree)
    );
  };

  const downloadResume = () => {
    const element = document.getElementById("resume-preview");
    if (!element) return;

    // Create a new window for printing
    const printWindow = window.open("", "_blank");
    const resumeContent = element.innerHTML;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${resume.fullName || "Resume"} - Resume</title>
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
              padding: 40px;
              max-width: 800px;
              margin: 0 auto;
              color: #111827;
            }
            h3 { font-size: 28px; margin-bottom: 4px; }
            h4 { font-size: 18px; margin-top: 24px; margin-bottom: 12px; font-weight: 600; }
            p { margin: 4px 0; line-height: 1.6; }
            hr { border: none; border-top: 1px solid #e5e7eb; margin: 20px 0; }
            .header { display: flex; align-items: flex-start; gap: 16px; margin-bottom: 24px; }
            .profile-img { width: 80px; height: 80px; border-radius: 50%; object-fit: cover; }
            .contact-info { color: #6b7280; font-size: 14px; }
            .profession { color: #4b5563; font-weight: 500; margin-top: 4px; }
            .section { margin-bottom: 24px; }
            .experience-item, .education-item, .project-item, .achievement-item { margin-bottom: 16px; }
            .item-header { display: flex; justify-content: space-between; margin-bottom: 4px; }
            .item-title { font-weight: 500; }
            .item-subtitle { color: #4b5563; font-size: 14px; }
            .item-date { color: #6b7280; font-size: 14px; }
            .description { color: #4b5563; font-size: 14px; margin-top: 4px; }
            .skills-container { display: flex; flex-wrap: wrap; gap: 8px; }
            .skill-tag { background-color: #f3f4f6; padding: 6px 12px; border-radius: 6px; font-size: 14px; }
            .summary-text { color: #4b5563; font-size: 14px; line-height: 1.6; }
            @media print {
              body { padding: 20px; }
            }
          </style>
        </head>
        <body>
          ${resumeContent}
        </body>
      </html>
    `);

    printWindow.document.close();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
          <h1 className="text-xl font-bold">
            resume<span className="text-green-500">.</span>
          </h1>
          <div className="text-sm text-gray-600">Hi, John Doe</div>
        </div>
      </header>

      {/* BACK & DOWNLOAD */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-700"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </button>
        
        {isEssentialFieldsFilled() && (
          <button
            onClick={downloadResume}
            className="flex items-center gap-2 bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Download Resume
          </button>
        )}
      </div>

      {/* MAIN */}
      <div className="max-w-7xl mx-auto px-6 pb-10 grid grid-cols-12 gap-8">
        {/* LEFT FORM */}
        <div className="col-span-5 bg-white rounded-lg border p-6">
          {/* Progress */}
          <div className="h-2 bg-gray-200 rounded-full mb-6">
            <div
              className="h-2 bg-blue-500 rounded-full transition-all"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>

          {/* Title */}
          <div className="flex items-center gap-2 mb-6 text-gray-700 font-medium">
            {React.createElement(steps[step].icon, { size: 20 })}
            {steps[step].name}
          </div>

          {/* FORM */}
          {step === 0 && (
            <div className="space-y-4">
              <div className="flex flex-col items-center mb-4">
                <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden mb-2">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User size={40} className="text-gray-400" />
                  )}
                </div>
                <label className="text-sm text-blue-500 cursor-pointer hover:underline">
                  Upload Photo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
              </div>
              <input
                className="w-full border rounded-md px-4 py-2"
                placeholder="Full Name"
                value={resume.fullName}
                onChange={(e) =>
                  setResume({ ...resume, fullName: e.target.value })
                }
              />
              <input
                className="w-full border rounded-md px-4 py-2"
                placeholder="Email"
                value={resume.email}
                onChange={(e) =>
                  setResume({ ...resume, email: e.target.value })
                }
              />
              <input
                className="w-full border rounded-md px-4 py-2"
                placeholder="Phone"
                value={resume.phone}
                onChange={(e) =>
                  setResume({ ...resume, phone: e.target.value })
                }
              />
              <input
                className="w-full border rounded-md px-4 py-2"
                placeholder="Location (e.g., New York, NY)"
                value={resume.location}
                onChange={(e) =>
                  setResume({ ...resume, location: e.target.value })
                }
              />
              <input
                className="w-full border rounded-md px-4 py-2"
                placeholder="Profession (e.g., Software Engineer)"
                value={resume.profession}
                onChange={(e) =>
                  setResume({ ...resume, profession: e.target.value })
                }
              />
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <textarea
                className="w-full border rounded-md px-4 py-2 h-32"
                placeholder="Professional Summary"
                value={resume.summary}
                onChange={(e) =>
                  setResume({ ...resume, summary: e.target.value })
                }
              />
              <button
                onClick={() => enhanceWithAI("Summary")}
                className="text-sm text-blue-500 hover:underline"
              >
                ✨ Enhance with AI
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {experiences.map((exp, index) => (
                <div key={index} className="border rounded-md p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">
                      Experience {index + 1}
                    </span>
                    {experiences.length > 1 && (
                      <button
                        onClick={() => removeExperience(index)}
                        className="text-red-500 text-sm hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <input
                    className="w-full border rounded-md px-3 py-2 text-sm"
                    placeholder="Company"
                    value={exp.company}
                    onChange={(e) =>
                      handleExperienceChange(index, "company", e.target.value)
                    }
                  />
                  <input
                    className="w-full border rounded-md px-3 py-2 text-sm"
                    placeholder="Role"
                    value={exp.role}
                    onChange={(e) =>
                      handleExperienceChange(index, "role", e.target.value)
                    }
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      className="w-full border rounded-md px-3 py-2 text-sm"
                      placeholder="Start Date"
                      type="month"
                      value={exp.startDate}
                      onChange={(e) =>
                        handleExperienceChange(
                          index,
                          "startDate",
                          e.target.value
                        )
                      }
                    />
                    <input
                      className="w-full border rounded-md px-3 py-2 text-sm"
                      placeholder="End Date"
                      type="month"
                      value={exp.endDate}
                      onChange={(e) =>
                        handleExperienceChange(index, "endDate", e.target.value)
                      }
                    />
                  </div>
                  <textarea
                    className="w-full border rounded-md px-3 py-2 text-sm h-20"
                    placeholder="Description"
                    value={exp.description}
                    onChange={(e) =>
                      handleExperienceChange(
                        index,
                        "description",
                        e.target.value
                      )
                    }
                  />
                  <button
                    onClick={() => enhanceWithAI("Experience Description")}
                    className="text-xs text-blue-500 hover:underline"
                  >
                    ✨ Enhance with AI
                  </button>
                </div>
              ))}
              <button
                onClick={addExperience}
                className="w-full border-2 border-dashed border-gray-300 rounded-md py-2 text-sm text-gray-600 hover:border-blue-400 hover:text-blue-500"
              >
                + Add Experience
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {education.map((edu, index) => (
                <div key={index} className="border rounded-md p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">
                      Education {index + 1}
                    </span>
                    {education.length > 1 && (
                      <button
                        onClick={() => removeEducation(index)}
                        className="text-red-500 text-sm hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <input
                    className="w-full border rounded-md px-3 py-2 text-sm"
                    placeholder="School/University"
                    value={edu.school}
                    onChange={(e) =>
                      handleEducationChange(index, "school", e.target.value)
                    }
                  />
                  <input
                    className="w-full border rounded-md px-3 py-2 text-sm"
                    placeholder="Degree (e.g., Bachelor of Science)"
                    value={edu.degree}
                    onChange={(e) =>
                      handleEducationChange(index, "degree", e.target.value)
                    }
                  />
                  <input
                    className="w-full border rounded-md px-3 py-2 text-sm"
                    placeholder="Field of Study"
                    value={edu.field}
                    onChange={(e) =>
                      handleEducationChange(index, "field", e.target.value)
                    }
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      className="w-full border rounded-md px-3 py-2 text-sm"
                      placeholder="Start Date"
                      type="month"
                      value={edu.startDate}
                      onChange={(e) =>
                        handleEducationChange(
                          index,
                          "startDate",
                          e.target.value
                        )
                      }
                    />
                    <input
                      className="w-full border rounded-md px-3 py-2 text-sm"
                      placeholder="End Date"
                      type="month"
                      value={edu.endDate}
                      onChange={(e) =>
                        handleEducationChange(index, "endDate", e.target.value)
                      }
                    />
                  </div>
                </div>
              ))}
              <button
                onClick={addEducation}
                className="w-full border-2 border-dashed border-gray-300 rounded-md py-2 text-sm text-gray-600 hover:border-blue-400 hover:text-blue-500"
              >
                + Add Education
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {projects.map((proj, index) => (
                <div key={index} className="border rounded-md p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">
                      Project {index + 1}
                    </span>
                    {projects.length > 1 && (
                      <button
                        onClick={() => removeProject(index)}
                        className="text-red-500 text-sm hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <input
                    className="w-full border rounded-md px-3 py-2 text-sm"
                    placeholder="Project Title"
                    value={proj.title}
                    onChange={(e) =>
                      handleProjectChange(index, "title", e.target.value)
                    }
                  />
                  <textarea
                    className="w-full border rounded-md px-3 py-2 text-sm h-20"
                    placeholder="Description"
                    value={proj.description}
                    onChange={(e) =>
                      handleProjectChange(index, "description", e.target.value)
                    }
                  />
                  <input
                    className="w-full border rounded-md px-3 py-2 text-sm"
                    placeholder="Technologies Used"
                    value={proj.technologies}
                    onChange={(e) =>
                      handleProjectChange(index, "technologies", e.target.value)
                    }
                  />
                  <input
                    className="w-full border rounded-md px-3 py-2 text-sm"
                    placeholder="Project Link (optional)"
                    value={proj.link}
                    onChange={(e) =>
                      handleProjectChange(index, "link", e.target.value)
                    }
                  />
                  <button
                    onClick={() => enhanceWithAI("Project Description")}
                    className="text-xs text-blue-500 hover:underline"
                  >
                    ✨ Enhance with AI
                  </button>
                </div>
              ))}
              <button
                onClick={addProject}
                className="w-full border-2 border-dashed border-gray-300 rounded-md py-2 text-sm text-gray-600 hover:border-blue-400 hover:text-blue-500"
              >
                + Add Project
              </button>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <div className="flex gap-2">
                <input
                  className="flex-1 border rounded-md px-4 py-2"
                  placeholder="Add a skill (e.g., JavaScript)"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addSkill()}
                />
                <button
                  onClick={addSkill}
                  className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                  >
                    {skill}
                    <button
                      onClick={() => removeSkill(skill)}
                      className="text-blue-500 hover:text-blue-700"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {achievements.map((ach, index) => (
                <div key={index} className="border rounded-md p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">
                      Achievement {index + 1}
                    </span>
                    {achievements.length > 1 && (
                      <button
                        onClick={() => removeAchievement(index)}
                        className="text-red-500 text-sm hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <input
                    className="w-full border rounded-md px-3 py-2 text-sm"
                    placeholder="Title/Certificate"
                    value={ach.title}
                    onChange={(e) =>
                      handleAchievementChange(index, "title", e.target.value)
                    }
                  />
                  <textarea
                    className="w-full border rounded-md px-3 py-2 text-sm h-16"
                    placeholder="Description"
                    value={ach.description}
                    onChange={(e) =>
                      handleAchievementChange(
                        index,
                        "description",
                        e.target.value
                      )
                    }
                  />
                  <input
                    className="w-full border rounded-md px-3 py-2 text-sm"
                    placeholder="Date"
                    type="month"
                    value={ach.date}
                    onChange={(e) =>
                      handleAchievementChange(index, "date", e.target.value)
                    }
                  />
                </div>
              ))}
              <button
                onClick={addAchievement}
                className="w-full border-2 border-dashed border-gray-300 rounded-md py-2 text-sm text-gray-600 hover:border-blue-400 hover:text-blue-500"
              >
                + Add Achievement
              </button>
            </div>
          )}

          {/* BUTTONS */}
          <div className="mt-6 flex justify-between">
            <button
              onClick={goPrev}
              disabled={step === 0}
              className={`px-6 py-2 rounded-md ${
                step === 0
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-gray-300 text-gray-700 hover:bg-gray-400"
              }`}
            >
              Previous
            </button>
            <button
              onClick={goNext}
              disabled={step === steps.length - 1}
              className={`px-6 py-2 rounded-md ${
                step === steps.length - 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
            >
              {step === steps.length - 1 ? "Completed" : "Next"}
            </button>
          </div>
        </div>

        {/* RIGHT PREVIEW */}
        <div className="col-span-7 bg-white rounded-lg border p-8 max-h-screen overflow-y-auto">
          <h2 className="text-lg font-semibold mb-6 text-gray-700">
            Resume Preview
          </h2>

          <div id="resume-preview" className="space-y-6">
            {/* Header */}
            <div className="flex items-start gap-4">
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Profile"
                  className="w-20 h-20 rounded-full object-cover"
                />
              )}
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900">
                  {resume.fullName || "Your Name"}
                </h3>
                {resume.profession && (
                  <p className="text-gray-600 font-medium">
                    {resume.profession}
                  </p>
                )}
                <p className="text-gray-500 text-sm mt-1">
                  {resume.email || "email@example.com"} ·{" "}
                  {resume.phone || "Phone"}
                  {resume.location && ` · ${resume.location}`}
                </p>
              </div>
            </div>

            <hr />

            {/* Summary */}
            {resume.summary && (
              <>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Professional Summary
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {resume.summary}
                  </p>
                </div>
                <hr />
              </>
            )}

            {/* Experience */}
            {experiences.some((exp) => exp.company || exp.role) && (
              <>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">
                    Work Experience
                  </h4>
                  <div className="space-y-4">
                    {experiences
                      .filter((exp) => exp.company || exp.role)
                      .map((exp, index) => (
                        <div key={index}>
                          <div className="flex justify-between">
                            <div>
                              <p className="font-medium text-gray-900">
                                {exp.role || "Role"}
                              </p>
                              <p className="text-sm text-gray-600">
                                {exp.company || "Company"}
                              </p>
                            </div>
                            <p className="text-sm text-gray-500">
                              {exp.startDate || "Start"} -{" "}
                              {exp.endDate || "Present"}
                            </p>
                          </div>
                          {exp.description && (
                            <p className="text-sm text-gray-600 mt-1">
                              {exp.description}
                            </p>
                          )}
                        </div>
                      ))}
                  </div>
                </div>
                <hr />
              </>
            )}

            {/* Education */}
            {education.some((edu) => edu.school || edu.degree) && (
              <>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">
                    Education
                  </h4>
                  <div className="space-y-3">
                    {education
                      .filter((edu) => edu.school || edu.degree)
                      .map((edu, index) => (
                        <div key={index}>
                          <div className="flex justify-between">
                            <div>
                              <p className="font-medium text-gray-900">
                                {edu.degree || "Degree"}
                                {edu.field && ` in ${edu.field}`}
                              </p>
                              <p className="text-sm text-gray-600">
                                {edu.school || "School"}
                              </p>
                            </div>
                            <p className="text-sm text-gray-500">
                              {edu.startDate || "Start"} -{" "}
                              {edu.endDate || "End"}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
                <hr />
              </>
            )}

            {/* Projects */}
            {projects.some((proj) => proj.title) && (
              <>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">
                    Projects
                  </h4>
                  <div className="space-y-3">
                    {projects
                      .filter((proj) => proj.title)
                      .map((proj, index) => (
                        <div key={index}>
                          <p className="font-medium text-gray-900">
                            {proj.title}
                            {proj.link && (
                              <a
                                href={proj.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-500 text-sm ml-2 hover:underline"
                              >
                                Link
                              </a>
                            )}
                          </p>
                          {proj.description && (
                            <p className="text-sm text-gray-600 mt-1">
                              {proj.description}
                            </p>
                          )}
                          {proj.technologies && (
                            <p className="text-xs text-gray-500 mt-1">
                              {proj.technologies}
                            </p>
                          )}
                        </div>
                      ))}
                  </div>
                </div>
                <hr />
              </>
            )}

            {/* Skills */}
            {skills.length > 0 && (
              <>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <hr />
              </>
            )}

            {/* Achievements */}
            {achievements.some((ach) => ach.title) && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">
                  Certificates & Achievements
                </h4>
                <div className="space-y-3">
                  {achievements
                    .filter((ach) => ach.title)
                    .map((ach, index) => (
                      <div key={index}>
                        <div className="flex justify-between">
                          <p className="font-medium text-gray-900">
                            {ach.title}
                          </p>
                          {ach.date && (
                            <p className="text-sm text-gray-500">{ach.date}</p>
                          )}
                        </div>
                        {ach.description && (
                          <p className="text-sm text-gray-600 mt-1">
                            {ach.description}
                          </p>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}