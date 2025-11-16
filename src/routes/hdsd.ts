// // ============================================
// // ROUTING USAGE EXAMPLES
// // ============================================

// // 1. BASIC NAVIGATION - Using Link
// // ============================================
// import { Link } from "react-router-dom";
// import { ROUTES } from "@/routes/routes.constants";

// function NavigationExample() {
//   return (
//     <nav>
//       <Link to={ROUTES.HOME}>Trang chủ</Link>
//       <Link to={ROUTES.PROPERTIES}>Danh sách phòng</Link>
//       <Link to={ROUTES.PROPERTY_DETAIL("123")}>Chi tiết phòng</Link>
//       <Link to={ROUTES.LANDLORD.DASHBOARD}>Dashboard</Link>
//     </nav>
//   );
// }

// // 2. PROGRAMMATIC NAVIGATION - Using useNavigate
// // ============================================
// import { useNavigate } from "react-router-dom";
// import { ROUTES } from "@/routes/routes.constants";
// import { toast } from "sonner";

// function LoginForm() {
//   const navigate = useNavigate();
//   const { login } = useAuth();

//   const handleSubmit = async (data: LoginData) => {
//     try {
//       await login(data.email, data.password);
//       toast.success("Đăng nhập thành công!");

//       // Navigate based on user role
//       const user = useAuth.getState().user;
//       if (user?.role === "landlord") {
//         navigate(ROUTES.LANDLORD.DASHBOARD);
//       } else if (user?.role === "tenant") {
//         navigate(ROUTES.TENANT.DASHBOARD);
//       } else {
//         navigate(ROUTES.ADMIN.DASHBOARD);
//       }
//     } catch (error) {
//       toast.error("Đăng nhập thất bại!");
//     }
//   };

//   return <form onSubmit={handleSubmit}>...</form>;
// }

// // 3. NAVIGATION WITH STATE
// // ============================================
// import { useNavigate, useLocation } from "react-router-dom";

// function PropertyCard({ property }: { property: Property }) {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const handleView = () => {
//     // Pass state to next page
//     navigate(ROUTES.PROPERTY_DETAIL(property.id), {
//       state: {
//         from: location.pathname,
//         property: property,
//       },
//     });
//   };

//   return <div onClick={handleView}>{/* Card content */}</div>;
// }

// // Get state in destination page
// function PropertyDetailPage() {
//   const location = useLocation();
//   const state = location.state as { from?: string; property?: Property };

//   return (
//     <div>
//       {state?.from && (
//         <Button onClick={() => navigate(state.from)}>Quay lại</Button>
//       )}
//       {/* Page content */}
//     </div>
//   );
// }

// // 4. PROTECTED ROUTE NAVIGATION
// // ============================================
// import { useCanAccess } from "@/hooks/useNavigationGuard";
// import { ROUTES } from "@/routes/routes.constants";

// function SidebarMenu() {
//   const { user } = useAuth();
//   const canAccessLandlord = useCanAccess(["landlord"]);
//   const canAccessAdmin = useCanAccess(["admin"]);

//   return (
//     <nav>
//       {canAccessLandlord && (
//         <Link to={ROUTES.LANDLORD.PROPERTIES}>Quản lý phòng</Link>
//       )}

//       {canAccessAdmin && (
//         <Link to={ROUTES.ADMIN.USERS}>Quản lý người dùng</Link>
//       )}
//     </nav>
//   );
// }

// // 5. ROLE-BASED NAVIGATION
// // ============================================
// import { useRoleBasedNavigation } from "@/hooks/useNavigationGuard";

// function Header() {
//   const { user, logout } = useAuth();
//   const { navigateToDashboard } = useRoleBasedNavigation();

//   const handleLogout = () => {
//     logout();
//     toast.success("Đã đăng xuất!");
//   };

//   return (
//     <header>
//       <Button onClick={navigateToDashboard}>Dashboard</Button>
//       <Button onClick={handleLogout}>Đăng xuất</Button>
//     </header>
//   );
// }

// // 6. CONDITIONAL RENDERING BASED ON ROUTE
// // ============================================
// import { useLocation, matchPath } from "react-router-dom";
// import { ROUTES } from "@/routes/routes.constants";

// function Layout() {
//   const location = useLocation();

//   const isLandlordRoute = matchPath("/landlord/*", location.pathname);

//   const isDashboard = [
//     ROUTES.LANDLORD.DASHBOARD,
//     ROUTES.TENANT.DASHBOARD,
//     ROUTES.ADMIN.DASHBOARD,
//   ].includes(location.pathname);

//   return (
//     <div>
//       {isLandlordRoute && <LandlordSidebar />}
//       {isDashboard && <DashboardHeader />}
//       <main>
//         <Outlet />
//       </main>
//     </div>
//   );
// }

// // 7. QUERY PARAMETERS
// // ============================================
// import { useSearchParams } from "react-router-dom";

// function PropertiesPage() {
//   const [searchParams, setSearchParams] = useSearchParams();

//   // Get params
//   const city = searchParams.get("city");
//   const minPrice = searchParams.get("minPrice");

//   // Set params
//   const handleFilter = (filters: any) => {
//     setSearchParams({
//       city: filters.city,
//       minPrice: filters.minPrice.toString(),
//     });
//   };

//   // Navigate with params
//   const navigate = useNavigate();
//   const goToSearch = () => {
//     navigate({
//       pathname: ROUTES.SEARCH,
//       search: "?city=Ho Chi Minh&minPrice=2000000",
//     });
//   };

//   return <div>...</div>;
// }

// // 8. ACTIVE LINK STYLING
// // ============================================
// import { NavLink } from "react-router-dom";
// import { cn } from "@/lib/utils";

// function NavigationMenu() {
//   return (
//     <nav className="flex flex-col gap-2">
//       <NavLink
//         to={ROUTES.LANDLORD.DASHBOARD}
//         className={({ isActive }) =>
//           cn(
//             "px-4 py-2 rounded-md transition-colors",
//             isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted"
//           )
//         }
//       >
//         Dashboard
//       </NavLink>

//       <NavLink
//         to={ROUTES.LANDLORD.PROPERTIES}
//         className={({ isActive }) =>
//           cn(
//             "px-4 py-2 rounded-md transition-colors",
//             isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted"
//           )
//         }
//       >
//         Quản lý phòng
//       </NavLink>
//     </nav>
//   );
// }

// // 9. ROUTE PARAMS
// // ============================================
// import { useParams, useNavigate } from "react-router-dom";

// function PropertyDetailPage() {
//   const { id } = useParams<{ id: string }>();
//   const navigate = useNavigate();
//   const { fetchPropertyById, selectedProperty } = useProperties();

//   useEffect(() => {
//     if (id) {
//       fetchPropertyById(id);
//     }
//   }, [id]);

//   const handleEdit = () => {
//     navigate(ROUTES.LANDLORD.EDIT_PROPERTY(id!));
//   };

//   if (!selectedProperty) {
//     return <LoadingSpinner />;
//   }

//   return (
//     <div>
//       <h1>{selectedProperty.title}</h1>
//       <Button onClick={handleEdit}>Chỉnh sửa</Button>
//     </div>
//   );
// }

// // 10. NAVIGATION GUARD IN COMPONENT
// // ============================================
// import { useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "@/store";
// import { canAccessRoute } from "@/routes/routePermissions";

// function GuardedComponent() {
//   const { user, isAuthenticated } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();

//   useEffect(() => {
//     if (!canAccessRoute(location.pathname, user, isAuthenticated)) {
//       navigate("/unauthorized", { replace: true });
//     }
//   }, [user, isAuthenticated, location.pathname]);

//   return <div>Protected Content</div>;
// }

// // 11. REDIRECT AFTER ACTION
// // ============================================
// function CreatePropertyPage() {
//   const navigate = useNavigate();
//   const { createProperty } = useProperties();
//   const location = useLocation();

//   const handleSubmit = async (data: PropertyFormData) => {
//     try {
//       const newProperty = await createProperty(data);
//       toast.success("Tạo phòng thành công!");

//       // Get return URL from state or default
//       const returnUrl =
//         (location.state as any)?.returnUrl || ROUTES.LANDLORD.PROPERTIES;

//       navigate(returnUrl, {
//         replace: true,
//         state: { propertyId: newProperty.id },
//       });
//     } catch (error) {
//       toast.error("Tạo phòng thất bại!");
//     }
//   };

//   return <PropertyForm onSubmit={handleSubmit} />;
// }

// // 12. NAVIGATION WITH CONFIRMATION
// // ============================================
// import { useBlocker } from "react-router-dom";

// function PropertyForm() {
//   const [isDirty, setIsDirty] = useState(false);

//   // Block navigation if form is dirty
//   const blocker = useBlocker(
//     ({ currentLocation, nextLocation }) =>
//       isDirty && currentLocation.pathname !== nextLocation.pathname
//   );

//   useEffect(() => {
//     if (blocker.state === "blocked") {
//       const confirm = window.confirm(
//         "Bạn có thay đổi chưa lưu. Bạn có chắc muốn rời khỏi trang?"
//       );
//       if (confirm) {
//         blocker.proceed();
//       } else {
//         blocker.reset();
//       }
//     }
//   }, [blocker]);

//   return <form>...</form>;
// }
