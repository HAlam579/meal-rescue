import { supabase } from '../config/supabase.js';

export const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    console.log("Authorization Header received:", authHeader); // Debugging line


    if (!authHeader) {
      return res.status(401).json({ error: "No authorization header provided" });
    }

    // Extract the token from "Bearer <token>"
    const token = authHeader.split(' ')[1]; 
    if (!token) {
      return res.status(401).json({ error: "Malformed authorization header" });
    }

    // Verify the token with Supabase
    const { data: { user }, error } = await supabase.auth.getUser(token);

    console.log("Supabase Error:", error);
    console.log("Supabase User:", user);

    if (error || !user) {
      return res.status(401).json({ error: "Invalid or expired token" });
    }

    // Attach the user to the request
    req.user = user;
    next(); 
  } catch (error) {
    res.status(500).json({ error: "Authentication failed" });
  }
};