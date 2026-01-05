import { useState } from "react";
import "./auth.css";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth, db } from "../lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import upload from "../lib/upload";

const Auth = () => {
  const [mode, setMode] = useState("login"); // login | register
  {/* Avatar state and handler */}
  const [avatar, setAvatar] = useState({
    file: null,
    url : "",
  });
  {/* Handle avatar file selection */}
  const handleAvatar = (e) => {
    if(e.target.files[0]) {
      setAvatar({
        file: e.target.files[0],
        url: URL.createObjectURL(e.target.files[0]),
      })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target)

    const { username, email, password, confirmPassword } = Object.fromEntries(formData);

    if (mode === "register" && password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      if (mode === "register") {

        const res = await createUserWithEmailAndPassword(auth, email, password);
        const imgUrl = await upload(avatar.file);
        await setDoc(doc(db, "users", res.user.uid), {
          username,
          email,
          avatar: imgUrl,
          id: res.user.uid,
          block: []
        });


        await setDoc(doc(db, "userchats", res.user.uid), {
          chat : [],
        })
      } else {
        await signInWithEmailAndPassword(auth, email, password);      }
    } catch (error) {
      alert(error.code);
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>{mode === "login" ? "Login" : "Create Account"}</h2>

        {mode === "register" && (
          <div className="register-fields">
            <div className="avatar-wrapper">
              <img
                src={
                  avatar.url || "/avatar.png"
                }
                alt=""
                className="avatar-img"
              />

              <label className="file-upload">
                Upload photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatar}
                  hidden
                />
              </label>
            </div>

            <input
              type="text"
              name="username"
              placeholder="Username"
              required
            />
          </div>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          required
        />

        {mode === "register" && (
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            required
          />
        )}

        <button type="submit">
          {mode === "login" ? "Login" : "Create Account"}
        </button>

        <p className="switch-text">
          {mode === "login" ? (
            <>
              Don’t have an account?{" "}
              <span onClick={() => setMode("register")}>Create account</span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span onClick={() => setMode("login")}>Login</span>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default Auth;
