import { useContext } from "react"
import { UserContext } from "./user-context"

export const useUser = () => {
    const ctx = useContext(UserContext);
    return ctx;
}