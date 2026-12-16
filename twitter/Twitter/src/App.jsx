import { useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate
} from "react-router-dom";

import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";

const App = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState(() => {
    const storedUsers = localStorage.getItem("users");
    return storedUsers ? JSON.parse(storedUsers) : [];
  });

  const [user, setUser] = useState ('');

  const login = (username) => {
    if(getUser(username)){
       setUser(username)
    }

  };

  const logout = () => {
    setUsers(null);
    localStorage.removeItem("user");
  };

  const register = (username) => {
    if (getUser(username)) {
      alert("Usuario ya existe");
      return;
    }

    const userData = { username, twists: [] };
    const updateUsers = [...users, userData];
    setUsers(updateUsers);
    localStorage.setItem("users", JSON.stringify(updateUsers));
    navigate("/login");
  };

  const getUser = (username) => {
    const userData = JSON.parse(localStorage.getItem("users"));

    return userData.some((user) => user.username === username);
  };

   return (
    <Routes>
      <Route
        path="/login"
        element={
          user
            ? <Navigate to="/" replace />
            : <Login onLogin={login} />
        }
      />

      <Route
        path="/register"
        element={
          user
            ? <Navigate to="/" replace />
            : <Register onRegister={register} />
        }
      />

      <Route
        path="/"
        element={
          user
            ? <Home user={user} logout={logout} />
            : <Navigate to="/login" replace />
        }
      />

      <Route
        path="/profile"
        element={
          user
            ? <Profile user={user} />
            : <Navigate to="/login" replace />
        }
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
};

export default App;
