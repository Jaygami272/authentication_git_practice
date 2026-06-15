import { body } from "express-validator";

export const registervalidation_rule=[
                    body("firstname").notEmpty().withMessage("First name is require!")
                    .trim()
                    .isAlpha().withMessage("Enter Valid first name!"),

                    body("lastname").notEmpty().withMessage("Last Name is required!")
                    .trim()
                    .isAlpha().withMessage("Enter Valid Last Name!"),

                    body("email").notEmpty().withMessage("Email is required!")
                    .trim()
                    .isEmail().withMessage("Enter valid email!"),

                    body("password").notEmpty().withMessage("Password is required!")
                    .trim()
                    .isStrongPassword().withMessage("Enter strong password!"),

                    body("captcha").notEmpty().withMessage("captcha is required!")
]

