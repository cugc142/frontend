import { createContext } from "react";

export type User = { id: number; nombre: string; correo: string; rol: "tecnico" | "coordinador" };
export type AuthState = { user: User | null; token: string | null };
export type AuthContextValue = AuthState & {
  login: (token: string, user: User) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  token: null,
  login: () => {},
  logout: () => {}
});
