const Profile = ({ user }) => {
    return (
        <div>
            <h1>Perfile</h1>
            {user && <p>Nombre de usuario: {user.username}</p>}
        </div>
    )
}

export default Profile;