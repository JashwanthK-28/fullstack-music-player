import React from "react";
import { useState } from "react";
import Input from "../common/Input";
import { useDispatch, useSelector } from "react-redux";
import { closedAuthModal, switchAuthMode } from "../../redux/slices/uiSlice";
import { clearError, setError, setLoading } from "../../redux/slices/authSlice";
import { CiUser } from "react-icons/ci";
import axios from "axios";
import { setUser } from "../../redux/slices/authSlice";
import "../../css/auth/Signup.css";

const Signup = () => {
  const dispatch = useDispatch();
  const { isLoading, error } = useSelector((state) => state.auth);
  const [fullname, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //avatar states
  const [previewImage, setPreviewImage] = useState("");
  const [base64Image, setBase64Image] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = () => {
      setPreviewImage(reader.result);
      setBase64Image(reader.result);
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearError());

    if (!fullname || !email || !password) {
      dispatch(setError("All fields are required"));
      return;
    }
    dispatch(setLoading(true));
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/auth/signup`,
        {
          name: fullname,
          email,
          password,
          avatar: base64Image ? base64Image : null,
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
      console.log("Signup succesful");
    } catch (error) {
      error?.data?.message || error?.response?.data?.error;
      dispatch(setError(errorMessage || "Signup failed. Please try again."));
    }
  };
  return (
    <div className="signup-wrapper">
      <h3 className="signup-title">Create an account</h3>
      <p className="signup-subtitle">Join us today by entering your details</p>
      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="profile-image-container">
          {previewImage ? (
            <img src={previewImage} alt="avatar" className="profile-image" />
          ) : (
            <div className="profile-placeholder">
              <CiUser size={40} />
            </div>
          )}

          <label className="image-upload-icon">
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleImageChange}
            />
          </label>
        </div>

        <Input
          label={"Name"}
          type={"text"}
          placeholder={"Enter your name"}
          value={fullname}
          onChange={(e) => {
            setFullName(e.target.value);
          }}
        />

        <Input
          label={"Email"}
          type={"email"}
          placeholder={"Enter your email"}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />

        <Input
          label={"Password"}
          type={"password"}
          placeholder={"Enter your password"}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />

        <span
          className="forget-link"
          onClick={() => {
            dispatch(clearError());
            dispatch(switchAuthMode());
          }}
        >
          Already have an account?
        </span>
        {error && <div className="signup-error">{error}</div>}

        <div className="signup-actions">
          <button
            className="signup-btn-submit"
            disabled={isLoading}
            type="submit"
          >
            <span>{isLoading ? "Signing up..." : "Sign Up"}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default Signup;
