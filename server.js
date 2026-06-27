const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.get("/track", (req, res) => {

    const email = req.query.email || "Unknown";
    const business = req.query.business || "Unknown";
    const time = new Date().toLocaleString();

    console.log("=================================");
    console.log("📩 EMAIL OPENED");
    console.log("Business:", business);
    console.log("Email:", email);
    console.log("Time:", time);
    console.log("=================================");

    fs.appendFileSync(
        "opens.csv",
        `"${business}","${email}","${time}"\n`
    );

    const pixel = Buffer.from(
        "R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==",
        "base64"
    );

    res.set("Content-Type", "image/gif");
    res.send(pixel);

});

app.listen(PORT, () => {

    console.log(`Tracking server running: http://localhost:${PORT}`);

});