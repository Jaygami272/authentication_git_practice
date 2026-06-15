import type { Request, Response } from "express";
import { Usermodel } from "../models/usermodel.js";
export declare class UserController {
    usermodel: Usermodel;
    registeruser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    loginuser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    forgotpassword: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    updatepassword: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
}
//# sourceMappingURL=usercontroller.d.ts.map