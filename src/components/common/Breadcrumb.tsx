// // src/components/common/Breadcrumb.tsx
// import { ROUTE_TITLES } from "@/routes/routes.constants";
// import { ChevronRight, Home } from "lucide-react";
// import { Link, useLocation } from "react-router-dom";

// interface BreadcrumbItem {
//   label: string;
//   path: string;
//   active: boolean;
// }

// export function Breadcrumb() {
//   const location = useLocation();
//   const breadcrumbs = generateBreadcrumbs(location.pathname);

//   if (breadcrumbs.length <= 1) {
//     return null; // Don't show breadcrumbs on home page
//   }

//   return (
//     <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-4">
//       {breadcrumbs.map((item, index) => (
//         <div key={item.path} className="flex items-center">
//           {index > 0 && <ChevronRight className="h-4 w-4 mx-2" />}
//           {item.active ? (
//             <span className="font-medium text-foreground">{item.label}</span>
//           ) : (
//             <Link
//               to={item.path}
//               className="hover:text-foreground transition-colors"
//             >
//               {index === 0 ? <Home className="h-4 w-4" /> : item.label}
//             </Link>
//           )}
//         </div>
//       ))}
//     </nav>
//   );
// }

// function generateBreadcrumbs(pathname: string): BreadcrumbItem[] {
//   const paths = pathname.split("/").filter(Boolean);
//   const breadcrumbs: BreadcrumbItem[] = [
//     {
//       label: "Trang chủ",
//       path: "/",
//       active: pathname === "/",
//     },
//   ];

//   let currentPath = "";
//   paths.forEach((path, index) => {
//     currentPath += `/${path}`;
//     const isLast = index === paths.length - 1;

//     breadcrumbs.push({
//       label: ROUTE_TITLES[currentPath] || capitalizeFirst(path),
//       path: currentPath,
//       active: isLast,
//     });
//   });

//   return breadcrumbs;
// }

// function capitalizeFirst(str: string): string {
//   // Convert kebab-case or camelCase to Title Case
//   return str
//     .replace(/[-_]/g, " ")
//     .replace(/\b\w/g, (char) => char.toUpperCase());
// }
