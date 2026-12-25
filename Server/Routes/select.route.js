const express = require("express");
const plan = require("../Models/subscription.model");
const User = require("../Models/user.model");
const authCheck = require("../Middlewares/authcheck.middleware");

const router = express.Router();

const select = router.post("/select", authCheck, async (req, res) => {
  // planId is not required while the plans page is switched off
  const { teams, contributionHours } = req.body || {};

  try {
    const user = await User.findById(req.userId).select("firstName lastName name email mobile");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "The logged-in user was not found.",
      });
    }

    const userName = user.name?.trim() || [user.firstName, user.lastName].filter(Boolean).join(" ");
    const teamData = await plan.findOneAndUpdate(
      { userId: req.userId },
      {
        $set: {
          teams,
          contributionHours,
          teamsSelected: true,
          userName,
          userEmail: user.email,
          userMobile: user.mobile,
        },
      },
      {
        new: true,
        upsert: true, // create the record if the user does not have one yet
        sort: { teamsSelected: -1, _id: -1 },
        runValidators: true,
      },
    );

    return res.status(200).json({

      success: true,
      message: "Team Selection Successfull",
      plan: teamData.plan,
      teamsSelected: teamData.teamsSelected,
      userName: teamData.userName,
      userEmail: teamData.userEmail,
      userMobile: teamData.userMobile,

    });


  } catch (err) {
    console.error("Team selection update failed:", err);

    return res.status(500).json({
      success: false,
      message: "Unable to save your team selection.",


    });

  }

});

module.exports = select;
