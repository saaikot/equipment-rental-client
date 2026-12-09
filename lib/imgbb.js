// lib/imgbb.js
// Uploads an image file to imgbb and returns the public image URL.
export async function uploadImage(file) {
  // Basic checks before we send anything
  if (!file.type.startsWith("image/")) {
    throw new Error("Please choose an image file");
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image must be smaller than 5MB");
  }

  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(
    `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`,
    { method: "POST", body: formData }
  );
  const data = await res.json();

  if (!data.success) throw new Error("Image upload failed");
  return data.data.url; // public link we save in the database
}