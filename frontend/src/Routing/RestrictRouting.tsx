import type { ReactElement } from "react";

type restrictProps = {
    children: ReactElement
}
function RestrictRouting({ children }: restrictProps) {
    return children;
}

export default RestrictRouting;