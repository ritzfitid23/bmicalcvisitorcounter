// backend/server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const admin = require("firebase-admin");

const serviceAccount =
  JSON.parse(process.env.FIREBASE_CREDENTIAL) ||
  require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://bmicalculatorporto-default-rtdb.firebaseio.com",
});

const db = admin.database();
const app = express();

app.use(cors());
app.use(express.json());

// Endpoint untuk increment visitor
app.get("/api/visit", async (req, res) => {
  try {
    const ref = db.ref("visitorCount");

    // pakai transaction biar aman kalau banyak pengunjung sekaligus
    ref.transaction(
      (currentValue) => {
        return (currentValue || 0) + 1;
      },
      (error, committed, snapshot) => {
        if (error) {
          console.error("Transaction failed: ", error);
          return res
            .status(500)
            .json({ error: "Failed to update visitor count" });
        }
        if (!committed) {
          return res.status(500).json({ error: "Transaction not committed" });
        }

        const newCount = snapshot.val();
        return res.json({ count: newCount });
      }
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// cek server
app.get("/", (req, res) => {
  res.send("Visitor counter API is running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
