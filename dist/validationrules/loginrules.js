import { body } from "express-validator";
export const validation_rule = [
    body("email").notEmpty().withMessage("email is required..")
        .trim()
        .isEmail().withMessage("Enter valid Email.."),
    body("password").notEmpty().withMessage("Password is require..")
];
//# sourceMappingURL=loginrules.js.map