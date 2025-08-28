import { Outlet } from "react-router-dom";
import "./styles.css";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <>
      <header className="dg-header">
        <Link to="/">
          <h3>Github API</h3>
        </Link>
      </header>
      <Outlet />
    </>
  );
}
