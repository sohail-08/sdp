import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import AuthLayout from "../layouts/AuthLayout";

import Home from "../pages/Home/Home/Home";
import Login from "../pages/Authentication/Login/Login";
import Register from "../pages/Authentication/Register/Register";
import StoryDetails from "../pages/Story/StoryDetails";
import PrivateRoute from "../routes/PrivateRoute";
import PackageDetailsPage from "../pages/PackageDetails/PackageDetailsPage/PackageDetailsPage";
import Community from "../pages/Community/Community";
import AboutUs from "../pages/AboutUs/AboutUs";
import AllTrips from "../pages/AllTrips/AllTrips";
import TourGuideProfile from "../pages/TourGuideProfile/TourGuideProfile";



export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "story/:id",
        element: (
          <PrivateRoute>
            <StoryDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "package/:id",
        element: (
          <PrivateRoute>
            <PackageDetailsPage />
          </PrivateRoute>
        ),
      },
      {
        path: "community",
        element: <Community />,
      },
      {
        path: "about",
        element: <AboutUs />,
      },
      {
        path: "trips",
        element: <AllTrips />,
      },
      {
        path: "guides/:id",
        element: <TourGuideProfile />,
      }
    ],
  },
  {
    path: "/login",
    Component: AuthLayout,
    children: [
      {
        index: true,
        Component: Login,
      },
    ],
  },
  {
    path: "/register",
    Component: AuthLayout,
    children: [
      {
        index: true,
        Component: Register,
      },
    ],
  },
]);