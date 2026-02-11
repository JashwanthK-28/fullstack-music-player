import React, { useState } from "react";
import Input from "../common/Input";
import { useSelector } from "react-redux";
import {
  clearError,
  setError,
  setLoading,
  setUser,
} from "../../redux/slices/authSlice";
import { closedAuthModal, switchAuthMode } from "../../redux/slices/uiSlice";
import axios from "axios";
import { useDispatch } from "react-redux";
import validator from "validator";
import "../../css/auth/Login.css";

const Login = () => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotMsg, setForgotMsg] = useState("");
  const { isLoading, error } = useSelector((state) => state.auth);
  const { authMode } = useSelector((state) => state.ui);
  const isForgot = authMode === "forgot";

  const handleLogin = async (e) => {
    e.preventDefault();
    dispatch(clearError());

    if (!validator.isEmail(email)) {
      dispatch(setError("Please enter a valid email address"));
      return;
    }

    if (!password) {
      dispatch(setError("Please enter your password"));
      return;
    }

    dispatch(setLoading(true));

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/auth/login`,
        {
          email,
          password,
        },
      );
      const data = res.data || {};

      dispatch(
        setUser({
          user: data.user,
          token: data.token,
        }),
      );

      localStorage.setItem("token", data.token);
      dispatch(closedAuthModal());
      console.log("Login successful");
    } catch (error) {
      const serverMessage =
        error?.response?.data?.message || error?.response?.data?.error;
      dispatch(setError(serverMessage || "Login failed"));
      dispatch(setLoading(false));
    }
  };

  const handleForgotPassword = async () => {
    if (!forgotEmail) {
      setForgotMsg("Please enter your email address");
      return;
    }

    try {
      setForgotMsg("Sending reset link...");
      await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/auth/forget-password`,
        {
          email: forgotEmail,
        },
      );
      setForgotMsg("Password reset link sent to your email");
    } catch (error) {
      setForgotMsg(
        error?.response?.data?.message || "Failed to send the reset email",
      );
    }
  };

  return (
    <div className="login-wrapper">
      <h3 className="login-title">Welcome back!</h3>
      <p className="login-subtitle">Please enter your details to login</p>

      <form className="login-form" onSubmit={handleLogin}>
        <>
          {!isForgot && (
            <>
              <Input
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                label={"Email Address"}
                placeholder={"johndoe@email.com"}
                type="email"
              />

              <Input
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                label={"Password"}
                placeholder={"Min 8 Characters"}
                type="password"
              />
            </>
          )}

          {/* Forgot Password Mode */}
          <div className="forgot-wrapper">
            {!isForgot ? (
              <>
                <span
                  className="forgot-link"
                  onClick={() => {
                    dispatch(clearError());
                    dispatch(switchAuthMode("forgot"));
                  }}
                >
                  Forgot Password?
                </span>
                <span
                  className="forgot-link"
                  onClick={() => {
                    dispatch(clearError());
                    dispatch(switchAuthMode("signup"));
                  }}
                >
                  Don't have an account? Sign Up
                </span>
              </>
            ) : (
              <div className="forgot-box">
                <Input
                  label="Email"
                  type="email"
                  placeholder="Enter your email"
                  value={forgotEmail}
                  onChange={(e) => {
                    setForgotEmail(e.target.value);
                  }}
                />

                {forgotMsg && <p className="forgot-msg">{forgotMsg}</p>}

                <button
                  type="button"
                  className="forgot-btn"
                  onClick={handleForgotPassword}
                >
                  Send the reset link
                </button>
              </div>
            )}
          </div>
          {error && <div className="login-error">{error}</div>}

          {!isForgot && (
            <button
              type="submit"
              className="login-submit-btn"
              disabled={isLoading}
            >
              <span>{isLoading ? "Logging in..." : "Login"}</span>
            </button>
          )}
        </>
      </form>
    </div>
  );
};

export default Login;
