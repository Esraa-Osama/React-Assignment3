import { createBrowserRouter } from "react-router-dom";
import ProtectedRoutes from "./ProtectedRoutes";
import ProtectedAuthRoutes from "./ProtectedAuthRoutes";

import { lazy, Suspense } from "react";

const Layout = lazy(() => import("../components/Layout/Layout"));

const Posts = lazy(() => import("../pages/Posts/Posts"));

const Login = lazy(() => import("./../pages/Auth/Login/Login"));

const Register = lazy(() => import("./../pages/Auth/Register/Register"));

const NotFound = lazy(() => import("./../pages/NotFound/NotFound"));

const PostDetails = lazy(() => import("./../pages/PostDetails/PostDetails"));

const Profile = lazy(() => import("../pages/Auth/Profile/Profile"));

export const routes = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <Layout />
      </Suspense>
    ),
    children: [
      {
        index: true,
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<div>Loading...</div>}>
              <Posts />
            </Suspense>
          </ProtectedRoutes>
        ),
      },
      {
        path: "/posts",
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<div>Loading...</div>}>
              <Posts />
            </Suspense>
          </ProtectedRoutes>
        ),
      },
      {
        path: "/profile",
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<div>Loading...</div>}>
              <Profile />
            </Suspense>
          </ProtectedRoutes>
        ),
      },
      {
        path: "/posts/:id",
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<div>Loading...</div>}>
              <PostDetails />
            </Suspense>
          </ProtectedRoutes>
        ),
      },
      {
        path: "/login",
        element: (
          <ProtectedAuthRoutes>
            <Suspense fallback={<div>Loading...</div>}>
              <Login />
            </Suspense>
          </ProtectedAuthRoutes>
        ),
      },
      {
        path: "/register",
        element: (
          <ProtectedAuthRoutes>
            <Suspense fallback={<div>Loading...</div>}>
              <Register />
            </Suspense>
          </ProtectedAuthRoutes>
        ),
      },
      {
        path: "*",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <NotFound />
          </Suspense>
        ),
      },
    ],
  },
]);
