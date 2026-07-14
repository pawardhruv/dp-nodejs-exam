import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    require: true,
  },
});

const User = mongoose.model("user", userSchema);

export default User;

// database sturcture ne define kare ,
// mongoose scehma use karine email name password user ni required field aapeli che 
// validation mate 