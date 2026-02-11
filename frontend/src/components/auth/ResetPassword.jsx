import React, { useState } from "react";
import axios from "axios";
import "../../css/auth/ResetPassword.css";
import { useParams, useNavigate } from "react-router-dom";
import Input from "../common/Input";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    if (!password || password.length < 6) {
      setStatus("error");
      setMessage("Password must be at least 6 characters long");
      return;
    }

    try {
      setLoading(true);
      setStatus("info");
      setMessage("Resetting password...");

      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/auth/reset-password/${token}`,
        {
          password,
        },
      );

      setStatus("success");
      setMessage(
        "Password reset successful. You can now log in with your new password.",
      );
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (error) {
      setStatus("error");
      setMessage(error?.response?.data?.message || "Password reset failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="reset-wrapper">
      <h3 className="reset-title">Reset Password</h3>
      <p className="reset-subtitle">Enter your new password below</p>
      <div className="reset-form">
        <Input
          label="New Password"
          type="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {status === "error" && <div className="reset-error">{message}</div>}
        {status === "success" && <div className="reset-success">{message}</div>}

        <button
          className="reset-submit-btn"
          onClick={handleReset}
          disabled={loading}
        >
          <span>{loading ? "Resetting..." : "Reset"}</span>
        </button>
      </div>
    </div>
  );
};

export default ResetPassword;
