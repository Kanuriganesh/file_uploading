const express = require("express")  
const multer = require("multer")
const path = require("path") 
const cors  = require("cors")
const app = express()
const { open } = require("sqlite");
const sqlite3 = require("sqlite3");
app.use(express.json())
const dbpath = path.join(__dirname, "GooDady.db")  
// allow requests from any origin
app.use(cors());
let db;  
// 🔹 Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
      cb(null, path.join(__dirname, "uploads")); // ✅ absolute path
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); 
    // e.g., 16998712345.png
  }
});

const initlizingDBAndServer = async () => {
     try {
          db = await open({
               filename: dbpath,
               driver: sqlite3.Database
          })
          app.listen(3000, () => {
               console.log("This server is running at http://localhost:3000")
          })
     }
     catch (err) {
          console.error("Error starting server:", err)
          process.exit(1)
     }
}
initlizingDBAndServer()  

const upload = multer({ storage }); 

//1 posting the users images 
app.post("/upload", upload.single("myFile"), async (req, res) => {
  try {
    console.log("File info:", req.file);
    const { nameEl, emailEl } = req.body;   
    console.log("This is name ", nameEl)
    // Insert into profile table
    const insertQuery = `
      INSERT INTO profile (name, email, profile_image)
      VALUES (?, ?, ?)
    `;
    await db.run(insertQuery, [nameEl, emailEl, req.file.path]);
    res.json({
      message: "Profile created successfully with image!",
      data: {
        nameEl,
        emailEl,
        profile_image: req.file.path
      }
    });
  } catch (err) {
    console.error("Upload failed:", err);
    res.status(500).json({ error: "Upload failed", details: err.message });
  }
});