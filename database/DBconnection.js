import mongoose from "mongoose";

export const DBconnection = () => {
  mongoose
    .connect(process.env.DB_CONNECTION)
    .then(() => {
      console.log("connection");
    })
    .catch((err) => {
      console.log("Error connection", err);
    });
};
