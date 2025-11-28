import { createUser, findUserByEmail, findUserByEmailByPassword } from "../dao/user.dao.js";
import { ConflictError } from "../utile/errorhandler.js";
import { signToken } from "../utile/helper.js";
// import jsonwebtoken from "jsonwebtoken"
// import User from "../models/user.model.js";

export const registerUser = async (name, email, password) => {
  // console.log(email);
  const user = await findUserByEmail(email);
  if (user) throw new ConflictError("User already exists");

  const newUser = await createUser(name, email, password);
  const token = await signToken({ id: newUser._id });
  // console.log(token);
  return {token, user} ;
};

// loginUser
export const loginUser = async (email, password) => {
  const user = await findUserByEmailByPassword(email)
  // console.log(user)
  if(!user) throw new Error("Invalid email or password")

  // if (!user || user.password !== password)
  //   throw new Error("Invalid Credentials");
  const isPasswordValid = await user.comparePassword(password)
  if (!isPasswordValid) throw new Error("Invalid email or password")
    // console.log(user)
  // delete user.password
  const token = signToken({ id: user._id });
  return {token, user}
};

  