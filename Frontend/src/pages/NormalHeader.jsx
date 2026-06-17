import { Link } from "react-router-dom";

const NormalHeader = () => {
  return (
    <ul class="navbar-nav ms-auto mb-2 mb-lg-0 me-5">
      <li class="nav-item">
        <Link to="/user/register" class="nav-link active" aria-current="page">
        <div className="rounded-card2">
          <b className="text-color">Register User</b>
        </div>
        </Link>
      </li>

      <li class="nav-item">
        <Link to="/user/login" class="nav-link active" aria-current="page">
        <div className="rounded-card3">
          <b className="text-color2">Login User</b>
        </div>
        </Link>
      </li>
    </ul>
  );
};

export default NormalHeader;
