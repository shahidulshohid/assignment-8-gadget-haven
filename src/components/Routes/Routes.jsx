import {
    createBrowserRouter
  } from "react-router-dom";
import MainLayout from "../MainLayout/MainLayout";
import Statistics from "../Statistics/Statistics";
import Dashboard from "../Dashboard/Dashboard";
import Home from "../Home/Home"
import GadgetCarts from "../GadgetCards/GadgetCards";
import CardDetails from "../CardDetails/CardDetails";

  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout></MainLayout>,
      children: [
        {
            path:'/',
            element: <Home></Home>,
            loader: ()=> fetch('../categories.json'),
            children: [
              {
                path:'/',
                element: <GadgetCarts></GadgetCarts>,
                loader: ()=> fetch('../gadgetCards.json'),
              },
              {
                path:'/category/:category',
                element: <GadgetCarts></GadgetCarts>,
                loader: ()=> fetch('../gadgetCards.json'),
              },
            ]
        },
        {
          path:'/card/:id',
          element: <CardDetails></CardDetails>,
          loader: ()=> fetch('../gadgetCards.json'),
        },
        {
            path:'/statistics',
            element: <Statistics></Statistics>
        },
        {
            path:'dashboard',
            element: <Dashboard></Dashboard>
        }
      ]
    },
  ]);

  export default router;