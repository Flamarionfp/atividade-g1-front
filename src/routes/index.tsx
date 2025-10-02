import { Routes, Route } from "react-router";
import {
  ListPage,
  LoginPage,
  ProductPage,
  RegisterPage,
  AdminPage,
} from "./pages";
import { LayoutDefault, LayoutLogin } from "./layouts";
import { QueryProvider, SessionProvider } from "@/providers";

import { ErrorBoundary } from "./pages/error";

export const CustomRoutes = () => {
  return (
    <SessionProvider>
      <QueryProvider>
        <Routes>
          <Route element={<LayoutLogin />} ErrorBoundary={ErrorBoundary}>
            <Route index path="/" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
          </Route>

          <Route element={<LayoutDefault />} ErrorBoundary={ErrorBoundary}>
            <Route index path="product" element={<ListPage />} />
            <Route path="product/:productId" element={<ProductPage />} />
          </Route>

          <Route element={<LayoutDefault />} ErrorBoundary={ErrorBoundary}>
            <Route index path="admin" element={<AdminPage />} />
          </Route>

          <Route path="*" element={<h1>404</h1>} />
        </Routes>
      </QueryProvider>
    </SessionProvider>
  );
};
