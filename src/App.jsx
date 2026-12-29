import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import AppRoutes from "@/app/AppRoutes";
import ScrollToTop from "@/app/ScrollToTop";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppRoutes />
        <WhatsAppButton />
      </BrowserRouter>
    </HelmetProvider>
  );
}
