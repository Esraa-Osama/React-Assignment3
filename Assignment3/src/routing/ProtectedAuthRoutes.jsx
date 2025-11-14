import { Navigate } from "react-router-dom";

export default function ProtectedAuthRoutes({ children }) {
  if (localStorage.getItem("token")) {
    return (
      <>
        <h1 className="text-3xl">Please logout...</h1>
        <Navigate to="/" />
      </>
    );
  }
  return children;
}
