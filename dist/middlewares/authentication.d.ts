import { type Request, type Response, type NextFunction } from "express";
export declare const authmiddlware: (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export declare const changepasswordmiddl: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=authentication.d.ts.map