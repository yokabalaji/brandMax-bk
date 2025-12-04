import { Response } from "express";

export const successResponse = (
  res: Response,
  {
    message,
    data,
    total_amount,
    total_quantity,
    count,
    token,
    tax,
  }: {
    message: string;
    data?: any;
    count?: number;
    total_amount?: number;
    total_quantity?: number;
    token?: string;
    tax?:number;
  },
  statusCode: number = 200
): void => {
  res.status(statusCode).json({
    success: true,
    message,
    total_amount,
    total_quantity,
    token,
    data,
    count,
    tax
  });
};

export interface ISuccessResponse {
  status?: boolean;
  message?: string;
  total_amount?: number;
  total_quantity?: number;
  data?: any;
  count?: number;
  token?: string;
  tax?:number;
}
