const express = require("express");
const router = express.Router();
const User = require("../models/user");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware");

const userController = require("../controllers/user");

//Router - route
//Signup routes
router
  .route("/signup")
  .get(userController.reviewSignupForm) //Signup GET Route
  .post(wrapAsync(userController.signup)); //Signup POST Route

//Logout - GET Route
router.get("/logout", userController.renderLogoutForm);

//Login RR
router
  .route("/login")
  .get(userController.renderLoginForm) //Login - GET Route
  .post(  
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userController.login
  ); 
router;//Login - POST Route

module.exports = router;
