import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ onLogin }) => {
    const [username, setUsername] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        onLogin(username);
    };


    return (
        <>
        <h1>INICIAR SESION</h1>
        <form onSubmit={handleSubmit}>
            <input 
            type="text"
            placeholder="Nombre de usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            />
            <button type="submit">Iniciar sesion</button><br/>
            <button onClick={() => navigate("/register")}>Registrar</button>
        </form>
        {!username && <p>CAMPO VACIO</p>}
        </>
    )
}

export default Login;

