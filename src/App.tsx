import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./components/About";
import Achievements from "./components/Achievements";
import SocialActivities from "./components/SocialActivities";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import AddCertificate from "./pages/AddCertificate";
import EditCertificate from "./pages//EditCertificate";
import MessagesPage from "./pages/Messages";
import NotFound from "./pages/NotFound";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
   <Routes>
    {/* Routes WITH header & footer */}
    <Route element={<Layout />}>
      <Route path="/" element={<Index />} />
      <Route path="/home" element={<Index />} />
      <Route path="/about" element={<About />} />
      <Route path="/achievements" element={<Achievements />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/admin/login" element={<Login />} />
      <Route path="/social-activities" element={<SocialActivities />} />
      <Route path="/admin/add-certificate" element={<AddCertificate />} />
      <Route path="/admin/edit-certificate/:id" element={<EditCertificate />} />
      <Route path="/admin/messages" element={<MessagesPage />} />

    </Route>
    {/* Routes WITHOUT header/footer */}
    <Route path="*" element={<NotFound />} />
  </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
