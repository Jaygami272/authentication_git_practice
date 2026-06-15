declare module "express-session" {
    interface SessionData {
        captcha?: {
            value: string;
            expireat: number;
        };
        salt?: {
            value: string;
            expireat: number;
        };
    }
}
declare const router: import("express-serve-static-core").Router;
export default router;
//# sourceMappingURL=mainrouter.d.ts.map