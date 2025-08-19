import type { Middleware } from "@reduxjs/toolkit";
import { redirect } from "react-router-dom";

interface RejectedAction {
  type: string;
  payload: {
    status: number;
  };
}

export const authMiddleware: Middleware = () => (next) => (action) => {
  const typedAction = action as RejectedAction;
  if (
    typedAction?.type?.endsWith("/rejected") &&
    typedAction?.payload?.status === 401
  ) {
    console.warn("⛔ Unauthorized: redirecting to login");
    localStorage.removeItem("token");
    return redirect("/login");
  }

  return next(action);
};
