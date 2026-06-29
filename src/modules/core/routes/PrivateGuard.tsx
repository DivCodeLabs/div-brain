import { Navigate, Outlet } from "react-router";

export const PrivateGuard = () => {
    const isAuthenticated = true; // Aquí deberías verificar si el usuario está autenticado

    return isAuthenticated ? <Outlet /> : <Navigate to='/login' />;
}