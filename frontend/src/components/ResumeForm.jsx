import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useReactToPrint } from "react-to-print";
import "./ResumeForm.css";

function ResumeForm() {

  // FORM STATE
  const [formData, setFormData] = useState({

    // PERSONAL INFORMATION
    fullName: "",
    professionalTitle: "",
    email: "",
    phone: "",
    address: "",

    // PROFESSIONAL LINKS
    linkedin: "",
    github: "",
    portfolio: "",

    // PROFILE PHOTO
    profilePhoto: "",

    // RESUME DETAILS
    summary: "",
    skills: "",
    education: "",
    experience: "",
    projects: "",
    certifications: "",
    languages: "",
    interests: ""

  });

  // SHOW PREVIEW
  const [showPreview, setShowPreview] = useState(false);

  // DISABLE FORM AFTER SAVE
  const [isSaved, setIsSaved] = useState(false);


  // PRINT REF
  const printRef = useRef();

  // PRINT FUNCTION
  const reactToPrintFn = useReactToPrint({
    contentRef: printRef,
    documentTitle: "Professional Resume"
  });

  // HANDLE PRINT
  const handlePrint = () => {

  
    reactToPrintFn();

  };

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    const { name, value, files } = e.target;

    // PROFILE PHOTO
    if (name === "profilePhoto") {

      const file = files[0];

      if (file) {

        const imageURL = URL.createObjectURL(file);

        setFormData({
          ...formData,
          profilePhoto: imageURL
        });

      }

    } else {

      setFormData({
        ...formData,
        [name]: value
      });

    }

  };

  // HANDLE SAVE
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "https://adharshlogin.onrender.com/saveResume",
        formData
      );

      alert("Resume Saved Successfully");


      // SHOW PREVIEW
      setShowPreview(true);

      // DISABLE FORM
      setIsSaved(true);

    } catch (error) {

      console.log(error);

      alert("Error Saving Resume");

    }

  };

  return (

    <div className={showPreview ? "main-container split" : "main-container center"}>

      {/* LEFT SECTION */}

      <div className="left-section">

        <div className="resume-card">

          <h1 className="title">
            Professional Resume Builder
          </h1>

          <p className="subtitle">
            Create Your ATS Friendly Resume
          </p>

          <form
            onSubmit={handleSubmit}
            className="resume-form"
          >

            {/* PERSONAL INFORMATION */}

            <h2>Personal Information</h2>

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              disabled={isSaved}
              required
            />

            <input
              type="text"
              name="professionalTitle"
              placeholder="Professional Title"
              value={formData.professionalTitle}
              onChange={handleChange}
              disabled={isSaved}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              disabled={isSaved}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              disabled={isSaved}
              required
            />

            <input
              type="text"
              name="address"
              placeholder="Address / Location"
              value={formData.address}
              onChange={handleChange}
              disabled={isSaved}
            />

            {/* PROFILE PHOTO */}

            <h2>Profile Photo</h2>

            <input
              type="file"
              name="profilePhoto"
              accept="image/*"
              onChange={handleChange}
              disabled={isSaved}
            />

            {/* PROFESSIONAL LINKS */}

            <h2>Professional Links</h2>

            <input
              type="text"
              name="linkedin"
              placeholder="LinkedIn Profile URL"
              value={formData.linkedin}
              onChange={handleChange}
              disabled={isSaved}
            />

            <input
              type="text"
              name="github"
              placeholder="GitHub Profile URL"
              value={formData.github}
              onChange={handleChange}
              disabled={isSaved}
            />

            <input
              type="text"
              name="portfolio"
              placeholder="Portfolio Website URL"
              value={formData.portfolio}
              onChange={handleChange}
              disabled={isSaved}
            />

            {/* SUMMARY */}

            <h2>Professional Summary</h2>

            <textarea
              name="summary"
              placeholder="Write Your Professional Summary"
              value={formData.summary}
              onChange={handleChange}
              disabled={isSaved}
            ></textarea>

            {/* SKILLS */}

            <h2>Skills</h2>

            <textarea
              name="skills"
              placeholder="React.js, Node.js, MongoDB..."
              value={formData.skills}
              onChange={handleChange}
              disabled={isSaved}
            ></textarea>

            {/* EDUCATION */}

            <h2>Education</h2>

            <textarea
              name="education"
              placeholder="Degree, College Name, Year..."
              value={formData.education}
              onChange={handleChange}
              disabled={isSaved}
            ></textarea>

            {/* EXPERIENCE */}

            <h2>Experience</h2>

            <textarea
              name="experience"
              placeholder="Company Name, Role, Responsibilities..."
              value={formData.experience}
              onChange={handleChange}
              disabled={isSaved}
            ></textarea>

            {/* PROJECTS */}

            <h2>Projects</h2>

            <textarea
              name="projects"
              placeholder="Project Name, Technologies Used..."
              value={formData.projects}
              onChange={handleChange}
              disabled={isSaved}
            ></textarea>

            {/* CERTIFICATIONS */}

            <h2>Certifications</h2>

            <textarea
              name="certifications"
              placeholder="Certification Name..."
              value={formData.certifications}
              onChange={handleChange}
              disabled={isSaved}
            ></textarea>

            {/* LANGUAGES */}

            <h2>Languages</h2>

            <textarea
              name="languages"
              placeholder="English, Tamil..."
              value={formData.languages}
              onChange={handleChange}
              disabled={isSaved}
            ></textarea>

            {/* INTERESTS */}

            <h2>Interests</h2>

            <textarea
              name="interests"
              placeholder="Coding, Designing..."
              value={formData.interests}
              onChange={handleChange}
              disabled={isSaved}
            ></textarea>

            {/* SAVE BUTTON */}

            {!isSaved && (

              <button type="submit">
                Save Resume
              </button>

            )}

          </form>

        </div>

      </div>

      {/* RIGHT SECTION */}

      {showPreview === true && (

        <div className="right-section">

          <div
            className="preview-card"
            ref={printRef}
          >

            {/* PROFILE IMAGE */}

            {formData.profilePhoto && (

              <img
                src={formData.profilePhoto}
                alt="Profile"
                className="profile-image"
              />

            )}

            {/* HEADER */}

            <h1 className="preview-name">
              {formData.fullName}
            </h1>

            <h3>
              {formData.professionalTitle}
            </h3>

            <p>
              <strong>Email:</strong> {formData.email}
            </p>

            <p>
              <strong>Phone:</strong> {formData.phone}
            </p>

            <p>
              <strong>Address:</strong> {formData.address}
            </p>

            <p>
              <strong>LinkedIn:</strong> {formData.linkedin}
            </p>

            <p>
              <strong>GitHub:</strong> {formData.github}
            </p>

            <p>
              <strong>Portfolio:</strong> {formData.portfolio}
            </p>

            <hr />

            <h2>Professional Summary</h2>
            <p>{formData.summary}</p>

            <h2>Skills</h2>
            <p>{formData.skills}</p>

            <h2>Education</h2>
            <p>{formData.education}</p>

            <h2>Experience</h2>
            <p>{formData.experience}</p>

            <h2>Projects</h2>
            <p>{formData.projects}</p>

            <h2>Certifications</h2>
            <p>{formData.certifications}</p>

            <h2>Languages</h2>
            <p>{formData.languages}</p>

            <h2>Interests</h2>
            <p>{formData.interests}</p>

          </div>

          {/* BUTTONS */}

          <button
            className="print-btn"
            onClick={handlePrint}
          >
            Print Resume
          </button>

          <button
            className="edit-btn"
            onClick={() => setIsSaved(false)}
          >
            Edit Resume
          </button>

          <button
            className="clear-btn"
            onClick={() => {
            setShowPreview(false);
            setIsSaved(false);
            }}
          >
            Clear Resume
          </button>

        </div>

      )}

    </div>

  );

}

export default ResumeForm;