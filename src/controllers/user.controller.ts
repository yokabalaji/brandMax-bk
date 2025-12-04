import { RequestHandler } from "express";
import { User } from "../models/user.model";
import UserService from "../services/user.service";
import { HttpError } from "../middlewares/error.middleware";
import { successResponse } from "../config/constants/success.response";

export const createUser: RequestHandler = async (req, res, next) => {
  try {
    const userService = new UserService();

    const emailUser = await userService.get({ email: req.body.email });
    const phoneUser = await userService.get({ phone: req.body.phone });

    if (emailUser || phoneUser) {
      throw new HttpError("Already exist the user", 400);
    }

    const userCreated = await userService.create(req.body);

    // return res.status(201).json({
    //   message: "User created successfully",
    //   data: userCreated,
    // });
       successResponse(res, {
      message: "User created successfully",
      data: userCreated,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllUsers: RequestHandler = async (req, res) => {
  try {
    const users = await User.findAll();

    // res.status(200).json(users);
    successResponse(res, {
      message: "User Fetched successfully",
      data: users,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error });
  }
};

export const getUserById: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findOne({ where: { id: id } });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // res.status(200).json(user);
    successResponse(res, {
      message: "User Fetched successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching user", error });
  }
};

export const updateUser: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;

    const [affectedRows] = await User.update(req.body, {
      where: { id: id },
    });

    if (affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const updatedUser = await User.findOne({ where: { id: id } });

    // res.status(200).json({
    //   message: "User updated successfully",
    //   data: updatedUser,
    // });
    successResponse(res, {
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating user", error });
  }
};

export const deleteUser: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await User.destroy({
      where: { id: id },
    });

    if (deleted === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    // res.status(200).json({ message: "User deleted successfully" });
    successResponse(res, {
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user", error });
  }
};
