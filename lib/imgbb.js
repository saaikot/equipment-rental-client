// lib/imgbb.js
// Uploads an image file to imgbb and returns the public image URL.
export async function uploadImage(file) {
  const key = process.env.NEXT_PUBLIC_IMGBB_KEY;

  // 1) The key must exist. If this fails, .env.local is not loaded (restart the dev server).
  if (!key) {
    throw new Error("imgbb key is missing. Add NEXT_PUBLIC_IMGBB_KEY to .env.local and restart the dev server.");
  }
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file");
  if (file.size > 5 * 1024 * 1024) throw new Error("Image must be smaller than 5MB");

  const formData = new FormData();
  formData.append("image", file);

  let res;
  try {
    res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body: formData });
  } catch {
    // The request never reached imgbb (internet, VPN, ad blocker or firewall)
    throw new Error("Could not reach imgbb. Check your internet or turn off the ad blocker for localhost.");
  }

  const data = await res.json().catch(() => null);

  // 2) imgbb answered with an error: show its real message
  if (!data?.success) {
    throw new Error(data?.error?.message || `imgbb upload failed (status ${res.status})`);
  }
  return data.data.url; // public link we save in the database
}