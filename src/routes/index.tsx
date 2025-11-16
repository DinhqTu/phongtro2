// src/routes/index.tsx
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { PublicRoute } from "@/components/auth/PublicRoute";
import { createBrowserRouter } from "react-router-dom";

// Layouts
import AuthLayout from "@/components/layout/AuthLayout";
import PublicLayout from "@/components/layout/PublicLayout";

// Public Pages
// import  AboutPage  from "@/pages/public/AboutPage";
import ContactPage from "@/pages/public/ContactPage";
import HomePage from "@/pages/public/HomePage";
import { default as PublicPropertyDetailPage } from "@/pages/public/PropertyDetailPage";

// Auth Pages
import ForgotPasswordPage from "@/pages/auth/ForgotPasswordPage";
import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";

// Landlord Pages
// import ContractDetailPage from "@/pages/landlord/contracts/ContractDetailPage";
// import ContractsPage from "@/pages/landlord/contracts/ContractsPage";
// import CreateContractPage from "@/pages/landlord/contracts/CreateContractPage";
import ADInvoice from "@/pages/landlord/invoices/invoice";

// Tenant Pages
// import TenantDashboardPage from "@/pages/tenant/DashboardPage";
// import FavoritesPage from "@/pages/tenant/FavoritesPage";
// import { default as TenantMessagesPage } from "@/pages/tenant/MessagesPage";
// import PaymentHistoryPage from "@/pages/tenant/PaymentHistoryPage";
// import ProfilePage from "@/pages/tenant/ProfilePage";

// Admin Pages
import CategoriesPage from "@/pages/admin/categories/CategoriesPage";
import AdminDashboardPage from "@/pages/admin/DashboardPage";
import { default as AdminPropertiesPage } from "@/pages/admin/properties/PropertiesPage";
import { default as AdminPropertyDetailPage } from "@/pages/admin/properties/PropertyDetailPage";
import ReportDetailPage from "@/pages/admin/reports/ReportDetailPage";
import ReportsPage from "@/pages/admin/reports/ReportsPage";
import { default as AdminStatisticsPage } from "@/pages/admin/statistics/StatisticsPage";
import UserDetailPage from "@/pages/admin/users/UserDetailPage";
import UsersPage from "@/pages/admin/users/UsersPage";
import AppointmentsPage from "@/pages/admin/appointments/AppointmentsPage";
import ContractsPage from "@/pages/admin/contracts/ContractsPage";

// Error Pages
import AdminLayout from "@/components/layout/admin-layout";
import LandlordLayout from "@/components/layout/landlord-layout";
import { default as TentantLayout } from "@/components/layout/tentant-layout";
import PricingSection from "@/components/pricing-section";
import Profile from "@/components/profile/profile";
import { SidebarProvider } from "@/components/ui/sidebar";
import NotFoundPage from "@/pages/errors/NotFoundPage";
import ServerErrorPage from "@/pages/errors/ServerErrorPage";
import UnauthorizedPage from "@/pages/errors/UnauthorizedPage";
import ADAppointment from "@/pages/landlord/appointments/appointment";
import ADContract from "@/pages/landlord/contracts/contract";
import CreateContract from "@/pages/landlord/contracts/form/create-contract";
import UpdateContract from "@/pages/landlord/contracts/form/update-contract";
import LandlordOverview from "@/pages/landlord/dashboard/loadlord-overview";
import CreateInvoice from "@/pages/landlord/invoices/form/create-invoice";
import InvoiceDetail from "@/pages/landlord/invoices/invoice-detail";
import CreateListing from "@/pages/landlord/listing/form/create-listing";
import UpdateListing from "@/pages/landlord/listing/form/update-listing";
import ADListing from "@/pages/landlord/listing/listing";
import CreateProperty from "@/pages/landlord/properties/form/create-property";
import UpdateProperty from "@/pages/landlord/properties/form/update-property";
import ADProperty from "@/pages/landlord/properties/property";
import SearchPage from "@/pages/public/search";
import Appointment from "@/pages/tenant/appointment/appointment";
import DashboardTenant from "@/pages/tenant/dashboard/dashboard-tenant";
import Favourite from "@/pages/tenant/favourite/favourite";
import Message from "@/pages/tenant/messages/message";
import PaymentHistory from "@/pages/tenant/payment-history/payment-history";
import Property from "@/pages/tenant/properties/properties";
import Recharge from "@/pages/tenant/recharge/recharge";
import ListingsPage from "@/pages/admin/listings/ListingsPage";
import PaymentsPage from "@/pages/admin/payments/PaymentsPage";
import PricingPlansPage from "@/pages/admin/pricing-plans/PricingPlansPage";
// Định nghĩa danh sách các loại phòng
const PROPERTY_TYPES = [
  "phong-tro",
  "nha-nguyen-can",
  "can-ho",
  "chung-cu-mini",
  "phong-o-ghep",
  "ky-tuc-xa",
  "can-ho-dich-vu",
  "mat-bang",
] as const;

// Tạo routes tự động cho các loại phòng
const propertyTypeRoutes = PROPERTY_TYPES.map((type) => ({
  path: type,
  element: <HomePage />,
}));
export const router = createBrowserRouter([
  // ============================================
  // PUBLIC ROUTES
  // ============================================
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      // Spread các property type routes
      ...propertyTypeRoutes,
      {
        path: "phong/:id",
        element: <PublicPropertyDetailPage />,
      },
      {
        path: "bang-gia-dich-vu",
        element: <PricingSection />,
      },
      {
        path: "tim-kiem",
        element: <SearchPage />,
      },
      {
        path: "lien-he",
        element: <ContactPage />,
      },
    ],
  },

  // ============================================
  // AUTH ROUTES (Only for non-authenticated users)
  // ============================================
  {
    path: "/auth",
    // element: <PublicRoute restrictedForAuthenticated={true} />,
    element: <PublicRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: "login",
            element: <LoginPage />,
          },
          {
            path: "register",
            element: <RegisterPage />,
          },
          {
            path: "forgot-password",
            element: <ForgotPasswordPage />,
          },
        ],
      },
    ],
  },

  // ============================================
  // LANDLORD ROUTES (Protected)
  // ============================================
  {
    path: "/landlord",
    element: (
      <SidebarProvider>
        <ProtectedRoute allowedRoles={["landlord"]} />
      </SidebarProvider>
    ),
    // element: (
    //   <SidebarProvider>
    //     <ProtectedRoute />
    //   </SidebarProvider>
    // ),
    children: [
      {
        element: <LandlordLayout />,
        children: [
          {
            index: true,
            element: <LandlordOverview />,
          },
          // Listing
          {
            path: "quan-ly-bai-dang",
            element: <ADListing />,
          },
          {
            path: "quan-ly-bai-dang/tao-moi",
            element: <CreateListing />,
          },
          {
            path: "quan-ly-bai-dang/:id/cap-nhat",
            element: <UpdateListing />,
          },
          // Contract
          {
            path: "quan-ly-hop-dong",
            element: <ADContract />,
          },
          {
            path: "quan-ly-hop-dong/tao-moi",
            element: <CreateContract />,
          },
          {
            path: "quan-ly-hop-dong/:id/cap-nhat",
            element: <UpdateContract />,
          },
          // Properties
          {
            path: "quan-ly-phong",
            element: <ADProperty />,
          },
          {
            path: "quan-ly-phong/tao-moi",
            element: <CreateProperty />,
          },
          {
            path: "quan-ly-phong/:id/cap-nhat",
            element: <UpdateProperty />,
          },
          {
            path: "quan-ly-phong/:id/phong",
            element: <UpdateProperty />,
          },
          {
            path: "quan-ly-phong/:id/phong/:unit",
            element: <UpdateProperty />,
          },
          // Appointments
          {
            path: "quan-ly-cuoc-hen",
            element: <AppointmentsPage />,
          },
          // Invoices
          {
            path: "lich-hen",
            element: <ADInvoice />,
          },
          {
            path: "lich-hen/tao-moi",
            element: <CreateInvoice />,
          },
          {
            path: "lich-hen/:id",
            element: <InvoiceDetail />,
          },
          {
            path: "phong-da-thue",
            element: <Property />,
          },
          {
            path: "lich-hen",
            element: <Appointment />,
          },
          {
            path: "nap-tien",
            element: <Recharge />,
          },
          {
            path: "lich-su-thanh-toan",
            element: <PaymentHistory />,
          },
          {
            path: "yeu-thich",
            element: <Favourite />,
          },
          {
            path: "hop-dong",
            element: <Favourite />,
          },
          {
            path: "tin-nhan",
            element: <Message />,
          },
          {
            path: "tai-khoan",
            element: <Profile />,
          },
          {
            path: "bang-gia-dich-vu",
            element: <PricingSection />,
          },
        ],
      },
    ],
  },

  // ============================================
  // TENANT ROUTES (Protected)
  // ============================================
  {
    path: "/tenant",
    // element: <ProtectedRoute allowedRoles={["tenant"]} />,
    element: <ProtectedRoute />,
    children: [
      {
        element: <TentantLayout />,
        children: [
          {
            index: true,
            element: <DashboardTenant />,
          },
          {
            path: "phong-da-thue",
            element: <Property />,
          },
          {
            path: "lich-hen",
            element: <Appointment />,
          },
          {
            path: "nap-tien",
            element: <Recharge />,
          },
          {
            path: "lich-su-thanh-toan",
            element: <PaymentHistory />,
          },
          {
            path: "yeu-thich",
            element: <Favourite />,
          },
          {
            path: "hop-dong",
            element: <Favourite />,
          },
          {
            path: "tin-nhan",
            element: <Message />,
          },
          {
            path: "tai-khoan",
            element: <Profile />,
          },
        ],
      },
    ],
  },

  // ============================================
  // ADMIN ROUTES (Protected)
  // ============================================
  {
    path: "/admin",
    element: <ProtectedRoute allowedRoles={["admin"]} />,
    // element: <ProtectedRoute />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <AdminDashboardPage />,
          },
          // Users
          {
            // path: "users",
            path: "tai-khoan",
            element: <UsersPage />,
          },
          {
            path: "tai-khoan/:id",
            element: <UserDetailPage />,
          },
          // Listing
          {
            path: "bai-dang",
            element: <ListingsPage />,
          },
          // Appointments
          {
            path: "lich-hen",
            element: <AppointmentsPage />,
          },
          // Contracts
          {
            path: "hop-dong",
            element: <ContractsPage />,
          },
          // Properties (Approval)
          {
            // path: "properties",
            path: "lich-su-thanh-toan",
            element: <PaymentsPage />,
          },
          {
            // path: "properties",
            path: "bang-gia-dich-vu",
            element: <PricingPlansPage />,
          },
          {
            path: "properties/:id",
            element: <AdminPropertyDetailPage />,
          },
          // Reports
          {
            path: "reports",
            element: <ReportsPage />,
          },
          {
            path: "reports/:id",
            element: <ReportDetailPage />,
          },
          // Categories
          {
            path: "categories",
            element: <CategoriesPage />,
          },
          // Statistics
          {
            path: "statistics",
            element: <AdminStatisticsPage />,
          },
        ],
      },
    ],
  },

  // ============================================
  // ERROR ROUTES
  // ============================================
  {
    path: "/unauthorized",
    element: <UnauthorizedPage />,
  },
  {
    path: "/server-error",
    element: <ServerErrorPage />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
