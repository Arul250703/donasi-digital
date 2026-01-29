import { NavLink } from "react-router-dom";
import "../styles/program.css";

function ProgramCard({ title, image, description, slug }) {
  return (
    <div className="program-card">
      <div className="program-image">
        <img src={image} alt={title} />
      </div>

      <div className="program-content">
        <h3 className="program-title">{title}</h3>
        <p className="program-desc">{description}</p>

        <NavLink
          to={`/donasi/${slug}`}
          className="program-donate-btn"
        >
          Donasi Sekarang
        </NavLink>
      </div>
    </div>
  );
}

export default ProgramCard;
