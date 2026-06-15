import { validationResult } from "express-validator";
export const validation = (req, res, next) => {
    const error = validationResult(req);
    if (!error.isEmpty()) {
        return res.status(500).json({ error: error.array() });
    }
    next();
};
//# sourceMappingURL=validationmiddleware.js.map