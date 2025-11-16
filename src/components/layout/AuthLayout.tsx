import { Outlet } from "react-router-dom";
import Header from "./Header/header";

const AuthLayout = () => {
  return (
    <div>
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default AuthLayout;
