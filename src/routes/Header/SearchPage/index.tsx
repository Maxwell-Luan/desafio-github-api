/* eslint-disable @typescript-eslint/no-explicit-any */
import { Outlet } from "react-router-dom";
import Button from "../../../components/Button";
import "./styles.css";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function SearchPage() {

  const descricaoBotao = "Encontrar";
  const [login, setLogin] = useState("");

  function handleInputChange(event : any){
    setLogin(event.target.value);
  }

  return (
    <main id="dg-main-container">
      <section className="dg-content-box">
        <div className="dg-sub-content">
          <h2>Encontre um perfil Github</h2>
          <form className="dg-form" onSubmit={(e) => e.preventDefault()}>
            <div>
              <input
                name="login"
                value={login}
                type="text"
                placeholder="Digite o login"
                onChange={handleInputChange}
              />
            </div>
            <div>
              <Link to={`profile/${login}`}>
                <Button description={descricaoBotao} />
              </Link>
            </div>
          </form>
        </div>
      </section>
      <Outlet />
    </main>
  );
}
