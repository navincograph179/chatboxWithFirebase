import { useState } from "react";
import "./auth.css";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth, db } from "../lib/firebase";
import { doc, setDoc } from "firebase/firestore";

const Auth = () => {
  const [avatar, setAvatar] = useState(null);
  const [mode, setMode] = useState("login"); // login | register

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target)

    const { name, email, password, confirmPassword } = Object.fromEntries(formData);

    if (mode === "register" && password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      if (mode === "register") {

        const res = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, "users", res.user.uid), {
          name,
          email,
          id: res.user.uid,
          block: []
        });


        await setDoc(doc(db, "userchats", res.user.uid), {
          chat : [],
        })

        alert("Account created");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        alert("Congratulations! Logged in");
      }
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
                  avatar ? URL.createObjectURL(avatar) : "/avatar.png"
                }
                alt=""
                className="avatar-img"
              />

              <label className="file-upload">
                Upload photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setAvatar(e.target.files[0])}
                  hidden
                />
              </label>
            </div>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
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
