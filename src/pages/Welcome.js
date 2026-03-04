
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const username = localStorage.getItem("username");
  const navigate = useNavigate();

  useEffect(() => {
    if (!username) {
      navigate("/");
    }
  }, [username, navigate]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome, {username} 🎉</h1>
    </div>
  );
};

export default Welcome;
