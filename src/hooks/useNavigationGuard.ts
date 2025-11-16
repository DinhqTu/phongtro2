// // src/hooks/useNavigationGuard.ts
// import { getDefaultRouteByRole } from "@/routes/routes.constants";
// import { useAuth } from "@/store";
// import { useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";

// /**
//  * Hook to guard navigation and redirect based on authentication state
//  */
// export function useNavigationGuard() {
//   const { user, isAuthenticated } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();

//   useEffect(() => {
//     // Don't guard on auth pages
//     if (location.pathname.startsWith("/auth")) {
//       return;
//     }

//     // If user is authenticated and on root, redirect to their dashboard
//     if (isAuthenticated && user && location.pathname === "/") {
//       const defaultRoute = getDefaultRouteByRole(user.role);
//       navigate(defaultRoute, { replace: true });
//     }
//   }, [isAuthenticated, user, location.pathname, navigate]);
// }

// /**
//  * Hook to check if user can access a specific route
//  */
// export function useCanAccess(
//   allowedRoles?: Array<"admin" | "landlord" | "tenant">
// ): boolean {
//   const { user, isAuthenticated } = useAuth();

//   if (!isAuthenticated || !user) {
//     return false;
//   }

//   if (!allowedRoles || allowedRoles.length === 0) {
//     return true;
//   }

//   return allowedRoles.includes(user.role);
// }

// /**
//  * Hook to navigate to appropriate route based on user role
//  */
// export function useRoleBasedNavigation() {
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   const navigateToDefault = () => {
//     if (user) {
//       const defaultRoute = getDefaultRouteByRole(user.role);
//       navigate(defaultRoute);
//     } else {
//       navigate("/");
//     }
//   };

//   const navigateToDashboard = () => {
//     if (user) {
//       const dashboardRoute = getDefaultRouteByRole(user.role);
//       navigate(dashboardRoute);
//     }
//   };

//   return {
//     navigateToDefault,
//     navigateToDashboard,
//   };
// }
