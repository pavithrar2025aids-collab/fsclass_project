
const multer = require("multer");

const storage = multer.memoryStorage();

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
        console.log("upload middle ware check")
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  }
});

module.exports = upload;