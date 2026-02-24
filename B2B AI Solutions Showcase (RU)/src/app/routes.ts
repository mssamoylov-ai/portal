import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import IndustryPage from "./pages/IndustryPage";
import CaseDetail from "./pages/CaseDetail";
import AdminLogin from "./pages/admin/Login";
import AdminDashboard from "./pages/admin/Dashboard";
import CaseForm from "./pages/admin/CaseForm";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/industry/:industryId",
    Component: IndustryPage,
  },
  {
    path: "/case/:caseId",
    Component: CaseDetail,
  },
  {
    path: "/admin",
    Component: AdminLogin,
  },
  {
    path: "/admin/dashboard",
    Component: AdminDashboard,
  },
  {
    path: "/admin/cases/new",
    Component: CaseForm,
  },
  {
    path: "/admin/cases/:caseId/edit",
    Component: CaseForm,
  },
]);
