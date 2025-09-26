if(process.env.NODE_ENV != "production"){
  require('dotenv').config()
}

console.log(process.env.CLOUD_API_KEY)

const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListings } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer');
const { storage } = require("../cloudConfig.js"); // <- destructure
const upload = multer({ storage });     


//router-route
//For "/"
router
  .route("/")
  .get(wrapAsync(listingController.index)) //Index route
  .post(upload.single('listing[image]'),
  isLoggedIn,validateListings,wrapAsync(listingController.createListing)); //Create route
  

// Insert route
router.get("/new", isLoggedIn, listingController.renderNewFrom);

//For "/:id"
router
  .route("/:id")
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing)) //Delete route
  .put(
    isLoggedIn,
    isOwner,
    upload.single('listing[image]'),
    validateListings,
    wrapAsync(listingController.updateListings)
  ) //Update route
  .get(wrapAsync(listingController.showListing)); //Show route

//Edit route
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm)
);

module.exports = router;
