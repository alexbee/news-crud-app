import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { type LoginRequest, OpenAPI } from "@/api";
import { Login } from "@/components";
import { useLoginMutation } from "@/services/api.ts";
import { setToken } from "@/store/auth/slice.ts";

export const LoginContainer = () => {
  const dispatch = useDispatch();
  const [login, { error }] = useLoginMutation();
  const navigate = useNavigate();
  const [authError, setAuthError] = useState<string>();

  const onSubmitHandler = async (data: LoginRequest) => {
    const res = await login(data).unwrap();
    dispatch(setToken(res.token));
    OpenAPI.TOKEN = res.token;
    localStorage.setItem("token", res.token);
    navigate("/home");
  };

  useEffect(() => {
    if (error && "message" in error && error.message) {
      setAuthError(error.message);
    }
  }, [error]);

  return <Login onSubmit={onSubmitHandler} authError={authError} />;
};
