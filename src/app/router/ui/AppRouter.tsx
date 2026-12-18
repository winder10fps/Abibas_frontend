import { createBrowserRouter, RouterProvider } from "react-router-dom";
import type React from "react";
import { HomePage } from "@/pages/home";
import { Layout } from "@/app/layout";
import { ProfilePage } from "@/pages/profile";
import { LoginPage } from "@/pages/login";
import { RegisterPage } from "@/pages/register";
import { VerifyPage } from "@/pages/verify";
import { ForgotPasswordPage } from "@/pages/forgot-password";
import { ResetPasswordPage } from "@/pages/reset-password";
import ProtectedRouter from "./ProtectedRouter";
import { AUTH_ROUTES, ROUTES } from "@/shared/constans";
import { NotFoundPage } from "@/pages/not-found";
import { ProductPage } from "@/pages/product";
import { CatalogPage } from "@/pages/catalog";
import { AboutPage } from "@/pages/about";
import { ApproachPage } from "@/pages/approach";
import { SizesPage } from "@/pages/sizes";
import { CartPage } from "@/pages/cart";
import { OrderPage } from "@/pages/order/Index";


const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: AUTH_ROUTES.LOGIN,
        element: <LoginPage />
      },
      {
        path: AUTH_ROUTES.REGISTER,
        element: <RegisterPage />
      },
      {
        path: AUTH_ROUTES.VERIFY,
        element: <VerifyPage />
      },
      {
        path: AUTH_ROUTES.FORGOT_PASSWORD,
        element: <ForgotPasswordPage />
      },
      {
        path: AUTH_ROUTES.RESET_PASSWORD,
        element: <ResetPasswordPage />
      },
      {
        path: ROUTES.PRODUCT(),
        element: <ProductPage />
      },
      {
        path: ROUTES.CATALOG,
        element: <CatalogPage />
      },

      // инфо страницы
      {
        path: ROUTES.ABOUT,
        element: <AboutPage />
      },
      {
        path: ROUTES.APPROACH,
        element: <ApproachPage />
      },
      {
        path: ROUTES.SIZES,
        element: <SizesPage />
      },

      // без логина не открыть
      {
        element: <ProtectedRouter />,
        children: [
          {
            path: ROUTES.PROFILE,
            element: <ProfilePage />
          },
          {
            path: ROUTES.CART,
            element: <CartPage />
          },
          {
            path: ROUTES.ORDER,
            element: <OrderPage />
          }
        ]
      },

      // 404
      {
        path: '*',
        element: <NotFoundPage />
      }
    ]
  }
])

export const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />
}