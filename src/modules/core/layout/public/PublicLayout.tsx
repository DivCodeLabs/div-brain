import { Outlet } from "react-router";

export const PublicLayout = () => {
    return (
        <>
            <h1>Public Layout</h1>
            <p>
                This is the public layout of the application. You can add your public components here.
            </p>
            <Outlet />

            <h1>Footer</h1>
        </>
    );
}