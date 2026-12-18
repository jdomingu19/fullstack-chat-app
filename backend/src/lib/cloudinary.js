// Full-Stack Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ cloudinary.js

// Module dependencies
import { v2 as cloudinary } from "cloudinary";
import { config } from "dotenv";

// Load environment configuration
config();

// Configure media service
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Export cloudinary
export default cloudinary;
