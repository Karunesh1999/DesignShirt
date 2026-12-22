import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { SplashPage } from './pages/Splash/SplashPage';
import { OnboardingPage } from './pages/Onboarding/OnboardingPage';
import { LoginPage } from './pages/Auth/LoginPage';
import { RegisterPage } from './pages/Auth/RegisterPage';
import { ForgotPasswordPage } from './pages/Auth/ForgotPasswordPage';
import { VerifyOtpPage } from './pages/Auth/VerifyOtpPage';
import { HomePage } from './pages/Home/HomePage';
import { SearchPage } from './pages/Home/SearchPage';
import { CategoriesPage } from './pages/Categories/CategoriesPage';
import { ProductListPage } from './pages/Products/ProductListPage';
import { ProductDetailsPage } from './pages/ProductDetails/ProductDetailsPage';
import { DesignStudioPage } from './pages/DesignStudio/DesignStudioPage';
import { ModelGalleryPage } from './pages/DesignStudio/ModelGalleryPage';
import { CartPage } from './pages/Cart/CartPage';
import { CheckoutPage } from './pages/Checkout/CheckoutPage';
import { OrdersPage } from './pages/Orders/OrdersPage';
import { SavedDesignsPage } from './pages/SavedDesigns/SavedDesignsPage';
import { AccountPage } from './pages/Account/AccountPage';
import { SpecialsPage } from './pages/Specials/SpecialsPage';
import { BlogPage } from './pages/Blog/BlogPage';
import { ContactPage } from './pages/Contact/ContactPage';
import { SupportPage } from './pages/Support/SupportPage';

function ReloadToSplash() {
  const navigate = useNavigate();
  useEffect(() => {
    if (window.location.pathname !== '/') {
      navigate('/', { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ReloadToSplash />
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/" element={<SplashPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/verify" element={<VerifyOtpPage />} />
        </Route>

        <Route element={<MainLayout />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/studio" element={<DesignStudioPage />} />
          <Route path="/studio/gallery" element={<ModelGalleryPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/products" element={<ProductListPage />} />
          <Route path="/products/:category" element={<ProductListPage />} />
          <Route path="/product/:id" element={<ProductDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/:id" element={<OrdersPage />} />
          <Route path="/saved-designs" element={<SavedDesignsPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/specials" element={<SpecialsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/support" element={<SupportPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
