import { useNavigate } from "react-router-dom";
import "../styles/BackButton.css";

export default function BackButton() {
  const navigate = useNavigate();

  const handleBack = () => {
    // Check if there is browser history available
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/admin/dashboard");
    }
  };

  return (
    <button className="back-button" onClick={handleBack}>
      <span className="back-arrow">←</span>
      <span>Back</span>
    </button>
  );
}