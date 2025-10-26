// ✅ src/components/auth/Auth.js

// Generate a unique token based on user info
export const generateToken = (payload) => {
  const { username, collegeRegNo } = payload;
  const prefix = "token-";
  const userPart = username?.slice(0, 3) || "usr";
  const regPart = collegeRegNo || Math.round(Math.random() * 10000);
  const timePart = Date.now();
  return `${prefix}${userPart}.${regPart}.${timePart}`;
};

// Save token to localStorage
export const saveToken = (token) => {
  localStorage.setItem("authtoken", JSON.stringify(token));
};

// ✅ NEW: get token from localStorage
export const getToken = () => {
  const token = localStorage.getItem("authtoken");
  return token ? JSON.parse(token) : null;
};

// ✅ Optional: clear token (for logout)
export const clearToken = () => {
  localStorage.removeItem("authtoken");
};
