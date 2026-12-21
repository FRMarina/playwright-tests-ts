import dotenv from "dotenv";
dotenv.config();
export const users = {
  standard: {
    username: "standard_user",
    password: process.env.STANDARD_USER_PASSWORD!,
  },
  locked: {
    username: "locked_out_user",
    password: process.env.LOCKED_USER_PASSWORD!,
  },
};
