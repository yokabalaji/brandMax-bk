import { Request, RequestHandler, Response } from "express";
import TaxService from "../services/tax.service";
import { successResponse } from "../config/constants/success.response";

export const createTax: RequestHandler = async (req, res) => {
  try {
    const createTax = await new TaxService().create(req.body);

    return successResponse(res, {
      message: "Tax created successfully",
      data: createTax,
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET ALL
export const getAllTax: RequestHandler = async (req, res) => {
  try {
    const { rows }: any = await new TaxService().list();

    return successResponse(res, {
      message: "All taxes fetched successfully",
      data: rows,
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET ONE
export const getTaxById: RequestHandler = async (req, res) => {
  try {
    const tax = await new TaxService().get({ id: req.params.id });

    if (!tax) {
      return res.status(404).json({ success: false, message: "Tax not found" });
    }

    return successResponse(res, {
      message: "Tax fetched successfully",
      data: tax,
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// UPDATE
export const updateTax: RequestHandler = async (req, res) => {
  try {
    const tax = await new TaxService().update(
      { id: req.params.id },
      { ...req.body }
    );

    if (!tax) {
      return res.status(400).json({ success: false, message: "Update failed" });
    }

    return successResponse(res, { message: "Tax updated successfully" });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE
export const deleteTax: RequestHandler = async (req, res) => {
  try {
    const tax = await new TaxService().delete({ id: req.params.id });

    if (!tax) {
      return res.status(404).json({ success: false, message: "Tax not found" });
    }

    return successResponse(res, { message: "Tax deleted successfully" });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
