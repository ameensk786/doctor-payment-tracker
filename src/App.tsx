
import { useState } from "react";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import Dashboard from "./pages/Dashboard/Dashboard";

type Screen = "login" | "signup" | "dashboard";

function App() {
  const [screen, setScreen] = useState<Screen>("login");

  if (screen === "login") {
    return (
      <Login
        onLogin={() => setScreen("dashboard")}
        onSignup={() => setScreen("signup")}
      />
    );
  }

  if (screen === "signup") {
    return <Signup onBackToLogin={() => setScreen("login")} />;
  }

return (
  <Dashboard onLogout={() => setScreen("login")} />
);}

export default App;
