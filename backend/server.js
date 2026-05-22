import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

/* =========================================
   MONGODB ATLAS CONNECTION
========================================= */

mongoose.connect(
  "mongodb+srv://adharshsr2003_db_user:mh3LaN7Csz0R3heu@resumebuilder.hz0tfib.mongodb.net/loginpage?retryWrites=true&w=majority&appName=ResumeBuilder"
)
.then(() => {
  console.log("MongoDB Atlas Connected Successfully");
})
.catch((err) => {
  console.log("MongoDB Connection Error:", err);
});


/* =========================================
   USER SCHEMA
========================================= */

const UserSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  }

});

/* =========================================
   USER MODEL
========================================= */

const User = mongoose.model("User", UserSchema);


/* =========================================
   SIGNUP API
========================================= */

app.post("/signup", async (req, res) => {

  try {

    const { name, email, password } = req.body;

    // CHECK USER EXIST
    const existingUser = await User.findOne({ email });

    if (existingUser) {

      return res.status(400).json({
        message: "User already exists"
      });

    }

    // CREATE USER
    const newUser = new User({
      name,
      email,
      password
    });

    // SAVE USER
    await newUser.save();

    res.status(201).json({
      message: "Signup Successful",
      user: newUser
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Signup Failed"
    });

  }

});


/* =========================================
   LOGIN API
========================================= */

app.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    // FIND USER
    const user = await User.findOne({ email });

    if (!user) {

      return res.status(404).json({
        message: "User Not Found"
      });

    }

    // PASSWORD CHECK
    if (user.password !== password) {

      return res.status(401).json({
        message: "Invalid Password"
      });

    }

    res.status(200).json({
      message: "Login Successful",
      user
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Login Failed"
    });

  }

});


/* =========================================
   RESUME SCHEMA
========================================= */

const ResumeSchema = new mongoose.Schema({

  /* USER ID */

  userId: {
    type: String,
    default: ""
  },

  /* PERSONAL INFORMATION */

  fullName: {
    type: String,
    default: ""
  },

  professionalTitle: {
    type: String,
    default: ""
  },

  email: {
    type: String,
    default: ""
  },

  phone: {
    type: String,
    default: ""
  },

  address: {
    type: String,
    default: ""
  },

  /* PROFILE PHOTO */

  profilePhoto: {
    type: String,
    default: ""
  },

  /* PROFESSIONAL LINKS */

  linkedin: {
    type: String,
    default: ""
  },

  github: {
    type: String,
    default: ""
  },

  portfolio: {
    type: String,
    default: ""
  },

  /* RESUME DETAILS */

  summary: {
    type: String,
    default: ""
  },

  skills: {
    type: String,
    default: ""
  },

  education: {
    type: String,
    default: ""
  },

  experience: {
    type: String,
    default: ""
  },

  projects: {
    type: String,
    default: ""
  },

  certifications: {
    type: String,
    default: ""
  },

  languages: {
    type: String,
    default: ""
  },

  interests: {
    type: String,
    default: ""
  }

},
{
  timestamps: true
});


/* =========================================
   RESUME MODEL
========================================= */

const Resume = mongoose.model("Resume", ResumeSchema);


/* =========================================
   SAVE RESUME API
========================================= */

app.post("/saveResume", async (req, res) => {

  try {

    // CREATE NEW RESUME
    const newResume = new Resume({

      userId: req.body.userId,

      fullName: req.body.fullName,

      professionalTitle: req.body.professionalTitle,

      email: req.body.email,

      phone: req.body.phone,

      address: req.body.address,

      profilePhoto: req.body.profilePhoto,

      linkedin: req.body.linkedin,

      github: req.body.github,

      portfolio: req.body.portfolio,

      summary: req.body.summary,

      skills: req.body.skills,

      education: req.body.education,

      experience: req.body.experience,

      projects: req.body.projects,

      certifications: req.body.certifications,

      languages: req.body.languages,

      interests: req.body.interests

    });

    // SAVE TO DATABASE
    await newResume.save();

    res.status(201).json({
      message: "Resume Saved Successfully",
      data: newResume
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }

});


/* =========================================
   GET ALL RESUMES API
========================================= */

app.get("/getResumes", async (req, res) => {

  try {

    const resumes = await Resume.find();

    res.status(200).json(resumes);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error Fetching Resumes"
    });

  }

});


/* =========================================
   HOME ROUTE
========================================= */

app.get("/", (req, res) => {

  res.send("Backend Running Successfully");

});


/* =========================================
   SERVER
========================================= */

app.listen(5000, () => {

  console.log("Server Running On Port 5000");

});