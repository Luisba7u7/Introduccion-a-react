import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = ({ onRegister }) => {
    const [username, setUsername] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        onRegister(username);
    };

    return (
        <>
        <h1>REGISTRAR</h1>
        <form onSubmit={handleSubmit}>
            <input 
            type="text"
            placeholder="Nombre de usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            />
            <button type="submit">Registrar</button> <br/>
            <button onClick={() => navigate("/login")}>Iniciar sesion</button>
        </form>
        </>
    )
}

export default Register;

