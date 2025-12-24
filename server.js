const express = require("express");
const multer = require("multer");
const cors = require("cors");
const twilio = require("twilio");
const fs = require("fs");

const app = express();
app.use(cors());
const upload = multer({ dest: "uploads/" });

const client = twilio("ACCOUNT_SID", "AUTH_TOKEN");

app.post("/upload", upload.single("photo"), async (req, res) => {
  const fileUrl = "https://" + req.headers.host + "/uploads/" + req.file.filename;

  await client.messages.create({
    from: "whatsapp:+14155238886",
    to: "whatsapp:+966XXXXXXXXX",
    body: "📸 New photo received",
    mediaUrl: [fileUrl]
  });

  res.send("OK");
});

app.use("/uploads", express.static("uploads"));
app.listen(3000);
