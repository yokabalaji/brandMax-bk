import { RequestHandler } from "express";
import UserService from "../services/user.service";
import { HttpError } from "../middlewares/error.middleware";
import { generateOtp } from "../utils/generated.otp";
import { sendOtpEmail } from "../utils/mail.otp";
import jwtConfig from "../utils/jwt.config";
import { successResponse } from "../config/constants/success.response";

export const loginUser: RequestHandler = async (req, res, next) => {
  try {
    const { user } = req.body;

    if (!user) {
      throw new HttpError("User (email or phone) is required", 400);
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const isPhone = phoneRegex.test(user);
    const isEmail = emailRegex.test(user);

    if (!isPhone && !isEmail) {
      throw new HttpError("Invalid email or phone number", 400);
    }

    const otp: any = await generateOtp();

    const userService = new UserService();

    let existUser: any;
    let updateUser: any;

    if (isPhone) {
      existUser = await userService.get({ phone: user, is_active: true });
      if (!existUser) throw new HttpError("Your Not Authorize User", 404);

      updateUser = await userService.update({ phone: user }, { otp });
    }

    if (isEmail) {
      existUser = await userService.get({ email: user, is_active: true });
      if (!existUser) throw new HttpError("Your Not Authorize User", 404);

      await sendOtpEmail(user, String(otp));
      updateUser = await userService.update({ email: user }, { otp });
    }

    if (!updateUser) {
      throw new HttpError("Failed to update OTP", 500);
    }
    // return res.status(200).json({
    //   success: true,
    //   message: "OTP sent successfully",
    //   data: existUser,
    // });
    successResponse(res, { message: "OTP sent successfully", data: existUser });
  } catch (error) {
    next(error);
  }
};

export const loginVerifyOtp: RequestHandler = async (req, res, next) => {
  try {
    const { otp, user } = req.body;
    let existUser: any;
    const phoneRegex = /^[6-9]\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const isPhone = phoneRegex.test(user);
    const isEmail = emailRegex.test(user);

    if (!isPhone && !isEmail) {
      throw new HttpError("Invalid email or phone number", 400);
    }
    const userService = new UserService();

    if (isPhone) {
      existUser = await userService.get({ phone: user });
      if (!existUser) throw new HttpError("User not found", 404);
    }

    if (isEmail) {
      existUser = await userService.get({ email: user });
      if (!existUser) throw new HttpError("User not found", 404);
    }
    if (existUser) {
      if (existUser?.otp === otp) {
        const token = jwtConfig({
          email: existUser?.email,
          id: existUser?.id,
          type: "user",
        });
        // return res.status(200).json({
        //   success: true,
        //   message: "OTP verified successfully",
        //   data: token,
        // });
        successResponse(res, {
          message: "OTP verified successfully",
          data: token,
        });
      } else {
        throw new HttpError("Inavalid Otp", 400);
      }
    }
  } catch (error) {
    next(error);
  }
};
