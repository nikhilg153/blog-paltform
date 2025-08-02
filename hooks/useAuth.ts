import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { loginSuccess, logout } from "../redux/authSlice";

export function useAuth() {
  const dispatch = useDispatch();
  const { token, isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );

  // Simulate registration
  const registerUser = (email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u: any) => u.email === email)) {
      throw new Error("User already exists");
    }
    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));
    const fakeToken = "token-" + Date.now();
    dispatch(loginSuccess({ token: fakeToken, user: { email } }));
  };

  // Simulate login
  const login = (email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const userExists = users.find(
      (u: any) => u.email === email && u.password === password
    );
    if (!userExists) throw new Error("Invalid credentials");
    const fakeToken = "token-" + Date.now();
    dispatch(loginSuccess({ token: fakeToken, user: { email } }));
  };

  const logoutUser = () => dispatch(logout());

  return { registerUser, login, logoutUser, isAuthenticated, token, user };
}
