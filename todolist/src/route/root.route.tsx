import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "../layout/user.layout.tsx";
import Index from "../page/index.page.tsx";
import Label from "../page/label.page.tsx";
import Today from "../page/today.page.tsx";
import Completed from "../page/complete.page.tsx";

const route = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Index />,
      },
      {
        path: "label",
        element: <Label />,
      },
      {
        path: "today",
        element: <Today />,
      },{
        path:"completed",
        element:<Completed/>
      }
    ],
  },

  {
    path:"/authentication",
    children:[{
      path:'login',
    },{
      path:'reset-password'
    },{
      path:'register'
    }]
  }
]);

export default route;
