import dns from "dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { nanoid } from "nanoid";

import Url from "./models/Url.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 1234;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

console.log("MONGO_URI =", process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => {
        console.log("MongoDB Connection Error");
        console.error(err);
    });

app.post("/shorten", async (req, res) => {
    try {
        const { longUrl } = req.body;

        if (!longUrl) {
            return res.status(400).json({ msg: "URL is required" });
        }

        try {
            new URL(longUrl);
        } catch {
            return res.status(400).json({ msg: "Invalid URL format" });
        }

        // Check if URL already exists
        const existing = await Url.findOne({ longUrl });
        if (existing) {
            return res.status(200).json({
                shortUrl: `http://localhost:${port}/url/${existing.shortCode}`
            });
        }

        const shortCode = nanoid(6);
        const newUrl = new Url({ shortCode, longUrl });
        await newUrl.save();

        res.status(201).json({
            shortUrl: `http://localhost:${port}/url/${shortCode}`
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Server Error" });
    }
});

app.get("/url/:code", async (req, res) => {
    try {
        const shortCode = req.params.code;
        const url = await Url.findOne({ shortCode });

        if (!url) {
            return res.status(404).json({ msg: "URL not found" });
        }

        res.redirect(url.longUrl);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Server Error" });
    }
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});