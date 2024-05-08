import { useContext, useEffect, useState } from "react";
import { UserContext } from "../userContext";
import { Navigate } from "react-router-dom";
import fotka from "../images/default_pfp.jpg";
import style from "./profile.module.css";

function Profile() {
  const userContext = useContext(UserContext);
  const [profile, setProfile] = useState({});
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const getProfile = async () => {
      const res = await fetch("http://localhost:3001/users/profile", {
        credentials: "include",
      });
      const data = await res.json();
      setProfile(data);
    };
    getProfile();
  }, []);

  const handleImageChange = async (event) => {
    const file = event.target.files[0];
    const formData = new FormData();
    formData.append("avatarPath", file);

    try {
      const sessionID = userContext.user._id; // Assuming the session ID is available in the user context
      console.log(userContext);
      console.log(sessionID);

      const url = `http://localhost:3001/users/${sessionID}`; // Construct the URL with the session ID
      const res = await fetch(url, {
        method: "PUT",
        body: formData,
        credentials: "include",
      });
      if (res.ok) {
        // If successful, update profile picture in UI
        const updatedProfile = await res.json();
        setProfile({
          ...profile,
          avatarPath: updatedProfile.avatarPath,
        });
      } else {
        // Handle error response
        console.error("Failed to upload profile picture");
      }
    } catch (error) {
      console.error("Error uploading profile picture:", error);
    }
  };

  return (
    <>
      {!userContext.user ? <Navigate replace to="/login" /> : ""}
      <h1>User profile</h1>
      <p>Username: {profile.username}</p>
      <p>Email: {profile.email}</p>
      <div
        className={style.imageContainer}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          className={style.cardImg}
          src={profile.profilePicture || fotka}
          alt=""
        />
        {hovered && (
          <label className={style.overlay} htmlFor="fileInput">
            Change profile picture
          </label>
        )}
        <input
          id="fileInput"
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={handleImageChange}
        />
      </div>
    </>
  );
}

export default Profile;
