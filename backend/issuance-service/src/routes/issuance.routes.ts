import express, { Request, Response, NextFunction } from "express";

const issuanceRouter = express.Router();

issuanceRouter.post(
  "/issue",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
    } catch (error) {}
  }
);

export default issuanceRouter;
