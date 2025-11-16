// // ============================================
// // EXAMPLES: Cách sử dụng Zustand Store
// // ============================================

// // 1. AUTH EXAMPLE - LoginPage.tsx
// // ============================================
// import { useAuth } from "@/store";
// import { useNavigate } from "react-router-dom";
// import { toast } from "sonner";

// function LoginPage() {
//   const { login, isLoading, error } = useAuth();
//   const navigate = useNavigate();

//   const handleLogin = async (email: string, password: string) => {
//     try {
//       await login(email, password);
//       toast.success("Đăng nhập thành công!");
//       navigate("/dashboard");
//     } catch (error) {
//       toast.error("Đăng nhập thất bại!");
//     }
//   };

//   return (
//     <div>
//       {/* Login form */}
//       {isLoading && <LoadingSpinner />}
//       {error && <ErrorMessage message={error} />}
//     </div>
//   );
// }

// // 2. PROPERTY EXAMPLE - PropertiesPage.tsx
// // ============================================
// import { useProperties } from "@/store";
// import { useEffect } from "react";

// function PropertiesPage() {
//   const {
//     properties,
//     isLoading,
//     pagination,
//     filters,
//     fetchProperties,
//     setFilters,
//     setPage,
//     toggleFavorite,
//     favorites,
//   } = useProperties();

//   useEffect(() => {
//     fetchProperties();
//   }, [fetchProperties, pagination.page, filters]);

//   const handleFilterChange = (newFilters: any) => {
//     setFilters(newFilters);
//   };

//   const handlePageChange = (page: number) => {
//     setPage(page);
//   };

//   const handleToggleFavorite = (propertyId: string) => {
//     toggleFavorite(propertyId);
//     toast.success(
//       favorites.includes(propertyId)
//         ? "Đã xóa khỏi yêu thích"
//         : "Đã thêm vào yêu thích"
//     );
//   };

//   return (
//     <div>
//       <PropertyFilter filters={filters} onFilterChange={handleFilterChange} />

//       {isLoading ? (
//         <LoadingSpinner />
//       ) : (
//         <PropertyGrid
//           properties={properties}
//           favorites={favorites}
//           onToggleFavorite={handleToggleFavorite}
//         />
//       )}

//       <Pagination
//         current={pagination.page}
//         total={pagination.total}
//         pageSize={pagination.limit}
//         onChange={handlePageChange}
//       />
//     </div>
//   );
// }

// // 3. CONTRACT EXAMPLE - CreateContractPage.tsx
// // ============================================
// import { useContracts } from "@/store";
// import { useNavigate } from "react-router-dom";

// function CreateContractPage() {
//   const { createContract, isLoading } = useContracts();
//   const navigate = useNavigate();

//   const handleSubmit = async (data: any) => {
//     try {
//       await createContract(data);
//       toast.success("Tạo hợp đồng thành công!");
//       navigate("/landlord/contracts");
//     } catch (error) {
//       toast.error("Tạo hợp đồng thất bại!");
//     }
//   };

//   return (
//     <div>
//       <ContractForm onSubmit={handleSubmit} isLoading={isLoading} />
//     </div>
//   );
// }

// // 4. INVOICE EXAMPLE - InvoicesPage.tsx
// // ============================================
// import { useInvoices } from "@/store";
// import { useEffect } from "react";

// function InvoicesPage() {
//   const {
//     invoices,
//     statistics,
//     isLoading,
//     fetchInvoices,
//     fetchStatistics,
//     updateInvoice,
//   } = useInvoices();

//   useEffect(() => {
//     fetchInvoices();
//     fetchStatistics();
//   }, [fetchInvoices, fetchStatistics]);

//   const handleMarkAsPaid = async (invoiceId: string) => {
//     try {
//       await updateInvoice(invoiceId, {
//         status: "paid",
//         paidAmount: invoices.find((inv) => inv.id === invoiceId)?.totalAmount,
//         paymentDate: new Date().toISOString(),
//       });
//       toast.success("Đã cập nhật trạng thái thanh toán!");
//     } catch (error) {
//       toast.error("Cập nhật thất bại!");
//     }
//   };

//   return (
//     <div>
//       <div className="grid grid-cols-4 gap-4 mb-6">
//         <StatCard title="Tổng doanh thu" value={statistics.totalRevenue} />
//         <StatCard title="Đã thanh toán" value={statistics.paidInvoices} />
//         <StatCard title="Chưa thanh toán" value={statistics.unpaidInvoices} />
//         <StatCard title="Quá hạn" value={statistics.overdueInvoices} />
//       </div>

//       <InvoiceTable
//         invoices={invoices}
//         isLoading={isLoading}
//         onMarkAsPaid={handleMarkAsPaid}
//       />
//     </div>
//   );
// }

// // 5. CHAT EXAMPLE - MessagesPage.tsx
// // ============================================
// import { useChat } from "@/store";
// import { useEffect } from "react";

// function MessagesPage() {
//   const {
//     conversations,
//     messages,
//     activeConversation,
//     isLoading,
//     fetchConversations,
//     setActiveConversation,
//     sendMessage,
//   } = useChat();

//   useEffect(() => {
//     fetchConversations();
//   }, [fetchConversations]);

//   const handleSelectConversation = (conversationId: string) => {
//     setActiveConversation(conversationId);
//   };

//   const handleSendMessage = async (content: string) => {
//     if (!activeConversation) return;

//     try {
//       await sendMessage(activeConversation, content);
//     } catch (error) {
//       toast.error("Không thể gửi tin nhắn!");
//     }
//   };

//   return (
//     <div className="flex h-screen">
//       <ChatList
//         conversations={conversations}
//         activeId={activeConversation}
//         onSelect={handleSelectConversation}
//       />

//       {activeConversation && (
//         <ChatBox
//           messages={messages[activeConversation] || []}
//           onSend={handleSendMessage}
//           isLoading={isLoading}
//         />
//       )}
//     </div>
//   );
// }

// // 6. UI EXAMPLE - Header.tsx
// // ============================================
// import { useUI, useAuth } from "@/store";

// function Header() {
//   const { isSidebarOpen, toggleSidebar, notifications, theme, setTheme } =
//     useUI();

//   const { user, logout } = useAuth();

//   const handleLogout = () => {
//     logout();
//     toast.success("Đã đăng xuất!");
//   };

//   const handleToggleTheme = () => {
//     setTheme(theme === "light" ? "dark" : "light");
//   };

//   const unreadCount = notifications.filter((n) => !n.read).length;

//   return (
//     <header className="flex items-center justify-between p-4">
//       <button onClick={toggleSidebar}>
//         <MenuIcon />
//       </button>

//       <div className="flex items-center gap-4">
//         <button onClick={handleToggleTheme}>
//           {theme === "light" ? <MoonIcon /> : <SunIcon />}
//         </button>

//         <NotificationBell count={unreadCount} />

//         <UserMenu user={user} onLogout={handleLogout} />
//       </div>
//     </header>
//   );
// }

// // 7. MULTIPLE STORES EXAMPLE - Dashboard.tsx
// // ============================================
// import { useAuth, useProperties, useContracts, useInvoices } from "@/store";
// import { useEffect } from "react";

// function LandlordDashboard() {
//   const { user } = useAuth();
//   const { properties, fetchProperties } = useProperties();
//   const { contracts, fetchContracts } = useContracts();
//   const { statistics, fetchStatistics } = useInvoices();

//   useEffect(() => {
//     if (user?.role === "landlord") {
//       fetchProperties();
//       fetchContracts();
//       fetchStatistics();
//     }
//   }, [user]);

//   return (
//     <div className="grid grid-cols-3 gap-6">
//       <StatCard title="Tổng phòng" value={properties.length} />
//       <StatCard
//         title="Đang cho thuê"
//         value={contracts.filter((c) => c.status === "active").length}
//       />
//       <StatCard title="Doanh thu tháng này" value={statistics.totalRevenue} />
//     </div>
//   );
// }

// // 8. DIRECT STORE ACCESS (without hook)
// // ============================================
// import { useStore } from "@/store";

// function SomeComponent() {
//   // Access entire store
//   const store = useStore();

//   // Or access specific slices
//   const user = useStore((state) => state.user);
//   const properties = useStore((state) => state.properties);
//   const login = useStore((state) => state.login);

//   // Use them
//   return (
//     <div>
//       <p>Welcome {user?.name}</p>
//       <p>Total properties: {properties.length}</p>
//     </div>
//   );
// }

// // 9. INITIALIZE STORE IN APP.tsx
// // ============================================
// import { initializeStore } from "@/store";
// import { useEffect } from "react";

// function App() {
//   useEffect(() => {
//     // Initialize store when app loads
//     initializeStore();
//   }, []);

//   return <RouterProvider router={router} />;
// }
