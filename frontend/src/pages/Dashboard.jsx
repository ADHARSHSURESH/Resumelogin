import { useState } from "react";

import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";

function Dashboard() {

  const [resumeData, setResumeData] = useState({

    // Personal Information
    fullName: "",
    professionalTitle: "",
    email: "",
    phone: "",
    address: "",

    // Professional Links
    linkedin: "",
    github: "",
    portfolio: "",

    // Profile Photo
    profilePhoto: "",

    // Resume Sections
    summary: "",
    skills: "",
    education: "",
    experience: "",
    projects: "",
    certifications: "",
    languages: "",
    interests: "",

  });

  return (

    <div className="dashboard-container">

      {/* Resume Form */}
      <ResumeForm setResumeData={setResumeData} />

      {/* Resume Preview */}
      <ResumePreview resumeData={resumeData} />

    </div>
  );
}

export default Dashboard;