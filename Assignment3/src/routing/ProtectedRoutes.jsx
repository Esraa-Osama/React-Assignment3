import { Navigate } from "react-router-dom";

export default function ProtectedRoutes({ children }) {
  if (!localStorage.getItem("token")) {
    return (
      <>
        <h1 className="text-3xl">Please login...</h1>
        <Navigate to="/login" />
      </>
    );
  }
  return children;
}
