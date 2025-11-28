import { cookieOptions } from "../config/config.js";
import { registerUser, loginUser } from "../services/auth.service.js";
import wrapAsync from "../utile/tryCatchWrapper.js";

export const register_user = wrapAsync(async (req, res) => {
  // res.send("Register")
  const { name, email, password } = req.body;
  const {token, user} = await registerUser(name, email, password);
  req.user = user;
  res.cookie("accessToken", token, cookieOptions);
  // res.status(200).json({ message: "register success" });
  res.status(200).json({ message: "register success",
    user: user,
    token: token, });

  //   res.status(200).json({ message: "login success" });
});

export const login_user = wrapAsync(async (req, res) => {
  // res.send("Login")

  const { email, password } = req.body;
  // console.log(req.body)
  const { token, user } = await loginUser(email, password);

  req.user = user;
  // console.log(user);
  // console.log(token);
  // console.log(cookieOptions);
  res.cookie("accessToken", token, cookieOptions);
  res.status(200).json({ user: user, message: "login success" });
});


export const logout_user = wrapAsync( async (req, res) => {
    res.clearCookie("accessToken", cookieOptions)
    res.status(200).json({message:"logout success"})
})

export const get_current_user = wrapAsync( async (req, res) => {
    res.status(200).json({user:req.user})
})
