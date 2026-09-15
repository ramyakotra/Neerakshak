import "../styles/MenuCard.css";

function MenuCard({ icon, title, description, onClick }) {
  return (
    <div className="menu-card" onClick={onClick}>
      <div className="menu-icon">
        {icon}
      </div>

      <div className="menu-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default MenuCard;