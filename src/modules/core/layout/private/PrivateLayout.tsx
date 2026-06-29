import { Outlet } from "react-router";

export const PrivateLayout = () => {
    return (
        <>
            <h1>Private Layout</h1>
            <p>
                This is the private layout of the application. You can add your private components here.
            </p>
            <Outlet />

            <h1>Footer</h1>
        </>
    );
}