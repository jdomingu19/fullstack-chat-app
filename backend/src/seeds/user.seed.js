// Full-Stack Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ user.seed.js

// Module dependencies
import { config } from "dotenv";
import { connectDatabase } from "../lib/db.js";
import User from "../models/user.model.js";

// Load environment configuration
config();

// Seed user records
const seedUsers = [
  // Female Users
  {
    email: "emily.harrington@example.com",
    fullName: "Emily Harrington",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/21.jpg",
  },
  {
    email: "olivia.bennett@example.com",
    fullName: "Olivia Bennett",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/22.jpg",
  },
  {
    email: "sophie.whitmore@example.com",
    fullName: "Sophie Whitmore",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/23.jpg",
  },
  {
    email: "charlotte.hughes@example.com",
    fullName: "Charlotte Hughes",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/24.jpg",
  },
  {
    email: "amelia.fletcher@example.com",
    fullName: "Amelia Fletcher",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/25.jpg",
  },
  {
    email: "isla.montgomery@example.com",
    fullName: "Isla Montgomery",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/26.jpg",
  },
  {
    email: "grace.wellington@example.com",
    fullName: "Grace Wellington",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/27.jpg",
  },
  {
    email: "florence.ashford@example.com",
    fullName: "Florence Ashford",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/28.jpg",
  },

  // Male Users
  {
    email: "oliver.harrington@example.com",
    fullName: "Oliver Harrington",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/21.jpg",
  },
  {
    email: "george.whitaker@example.com",
    fullName: "George Whitaker",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/22.jpg",
  },
  {
    email: "arthur.pembroke@example.com",
    fullName: "Arthur Pembroke",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/23.jpg",
  },
  {
    email: "henry.crawford@example.com",
    fullName: "Henry Crawford",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/24.jpg",
  },
  {
    email: "jack.fletcher@example.com",
    fullName: "Jack Fletcher",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/25.jpg",
  },
  {
    email: "alfie.bradford@example.com",
    fullName: "Alfie Bradford",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/26.jpg",
  },
  {
    email: "theodore.bennett@example.com",
    fullName: "Theodore Bennett",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/27.jpg",
  },
];

// Seed database records
const seedDatabase = async () => {
  try {
    await connectDatabase();
    await User.insertMany(seedUsers);
    console.log("Database seeded successfully!");
  } catch (error) {
    console.log("Error seeding database:", error);
  }
};

// Call database seeding function
seedDatabase();
