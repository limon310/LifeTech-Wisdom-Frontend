import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLaouts";

const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout
    }
])

export default router;