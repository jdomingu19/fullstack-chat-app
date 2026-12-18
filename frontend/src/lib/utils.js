// Full-Stack Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ utils.js

// Utility exports
export function formatMessageTime(date) {
  return new Date(date).toLocaleTimeString("en-UK", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}
