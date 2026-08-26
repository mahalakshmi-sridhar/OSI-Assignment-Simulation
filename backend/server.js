const express = require("express");
const cors = require("cors");
const multer = require("multer");

const app = express();

app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

app.post("/api/upload", upload.single("assignment"), (req, res) => {
  const { student, registerNo } = req.body;

  res.json({
    success: true,
    message: "Assignment uploaded successfully",
    student: student,
    registerNo: registerNo,
    file: req.file ? req.file.originalname : "No file",
    simulation: {
      encapsulation: [
        "Application Layer",
        "Presentation Layer",
        "Session Layer",
        "Transport Layer",
        "Network Layer",
        "Data Link Layer",
        "Physical Layer"
      ],
      transmission: "Client PC → Network → College Server",
      decapsulation: [
        "Physical Layer",
        "Data Link Layer",
        "Network Layer",
        "Transport Layer",
        "Session Layer",
        "Presentation Layer",
        "Application Layer"
      ]
    }
  });
});

app.get("/", (req, res) => {
  res.send("OSI Assignment Backend is Running");
});

app.listen(5000, () => {
  console.log("Backend server running on http://localhost:5000");
});