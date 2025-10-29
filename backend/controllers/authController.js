const User = require("../models/User");
const jwt = require("jsonwebtoken");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1h" });
};

exports.registerUser = async (req, res) => {
   console.log("Signup payload received:", req.body);
  const { fullName, email, password, profileImageUrl } = req.body;

  // Validation: check for missing fields
  if (!fullName || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User with this email already exists" });
    }

    const user = await User.create({
      fullName,
      email,
      password,
      profileImageUrl,
    });

    res.status(201).json({
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      profileImageUrl: user.profileImageUrl,
      token: generateToken(user._id),
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error in registering user", error: err.message });
  }
};


exports.loginUser = async(req, res)=>{
  const { email, password } = req.body;
  if(!email || !password){
    return res.status(400).json({message : "All credendials are required"})
  }
  try {
    const user = await User.findOne({email});
    if(!user || !(await user.comparePassword(password))){
      return res.status(400).json({message : "Invalid credendials"})
    }
    res.status(200).json({
      id : user._id,
      user,
      token : generateToken(user._id)
    })
  } catch (err) {
    res.status(500).json({message :"Error while registering user", error: err.message})
  }
}

exports.getUserInfo = async(req, res)=>{
  try {
    const user = await User.findById(req.user.id).select("-password")

    if(!user){
      return res.status(404).json({message : "User not found"})
    }
    res.status(200).json(user)
  } catch (error) {
    res.status(500).json({message :"Error while registering user", error: err.message})
  }
}