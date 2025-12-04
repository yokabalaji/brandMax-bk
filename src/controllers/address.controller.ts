/* eslint-disable no-unsafe-optional-chaining */
import { Request, RequestHandler, Response } from "express";
import { successResponse } from "../config/constants/success.response";
import { AddressCreationAttributes } from "../models/address.model";
import AddressService from "../services/address.service";

export const addAddress: RequestHandler = async (
  req: Request,
  res: Response
) => {
  try {
    const body: AddressCreationAttributes = req.body;
    const user_id = req.user_id;

    const createAddress = await new AddressService().create({
      ...body,
      user_id: user_id,
    });
    if (!createAddress) {
      res.status(400).json({
        success: false,
        message: "Address Insert time having the error",
      });
    }

    successResponse(res, { message: "Address Added Successfully" });
  } catch (error: any) {
    res
      .status(500)
      .json({ success: false, message: "Error Add the Cart", error });
  }
};

export const updateAddress: RequestHandler = async (req, res) => {
  try {
    const body: AddressCreationAttributes = req.body;
    const { id } = req.params;

    const updateAddress = await new AddressService().update({ id }, body);

    if (!updateAddress) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    successResponse(res, { message: "Address Updated Successfully" });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Failed to update address",
      error: error.message,
    });
  }
};

export const deleteAddress: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;

    const deleteAddress = await new AddressService().delete({ id });

    if (!deleteAddress) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    successResponse(res, { message: "Address Deleted Successfully" });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Failed to Deleted address",
      error: error.message,
    });
  }
};

export const getAddress: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req?.user_id;

    let getAddress: any;

    if (id) {
      getAddress = await new AddressService().get({ id });
    }

    if (!getAddress) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    successResponse(res, {
      message: "Address fetched Successfully",
      data: getAddress,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Failed to Fetched address",
      error: error.message,
    });
  }
};

export const getAllAddress: RequestHandler = async (req, res) => {
  try {
    const user_id = req?.user_id;
    const where: any = {};
    if (!user_id) {
      return res.status(400).json({
        success: false,
        message: "User ID missing from token",
      });
    }
    where.user_id = user_id;

    const getAddress = await new AddressService().list(where);

    if (!getAddress) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    const data: any = getAddress.rows ?? null;

    successResponse(res, {
      message: "Address fetched Successfully",
      data,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Failed to Fetched address",
      error: error.message,
    });
  }
};
