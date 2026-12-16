const Home = ({ user, logout }) => {
    {console.log("este es el usuario de home : " + user)}
    return (
        <div>
            <h1>Bienvenido a Twitter</h1>
            {user && (
                <div>
                    <p>Hola, {user}</p>
                    <button onClick={logout}>Cerrar sesion</button>
                </div>
            )}
        </div>
    )
}

export default Home;

