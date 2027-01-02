import type { ReactElement } from "react";
import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

type restrictProps = {
    children: ReactElement
}
function RestrictRouting({ children }: restrictProps) {
    const { logged } = useAuth();
    return logged ? children : <Navigate to="/login" replace />;
}

export default RestrictRouting;
