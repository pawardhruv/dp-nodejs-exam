import jwt from "jsonwebtoken";
import User from "../models/user.js";
import envConfig from "../config/envconfig.js";

const userAuth = async (req, res, next) => {

  try {
    if (!req.headers.authorization) {
      return res.status(401).json({ success: false, message: "No token provided" });
    }
    const token = req.headers.authorization.split(" ")[1];
    
    try {
      const decoded = jwt.verify(token, envConfig.JWT_SECRET);// validation ne verification ne handle karse 
      if (decoded) {
        const user = await User.findById(decoded.id);
        if (user) {
          req.user = user;
          next();
        } else {
          return res.status(400).json({ success: false, message: "User not Found" });
        }
      }

    } catch (error) {
      if (error.name === "TokenExpiredError") {
        return res.status(401).json({ success: false, message: "Token invalid ra-login" });
      } else {
        return res.status(401).json({ success: false, message: "Invalid Token" });
      }
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

export default userAuth;

// middleware use karelu che j thi routes secure rhey without token sensitive data access ni thase
// middleware token generatre karse ui na header par verify karse token joii ne ke user exist kare ke ni validation pass jose
// aane pachi controller execute thase