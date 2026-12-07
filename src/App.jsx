import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./contexts/AuthContext";
import Accueil from "./pages/Accueil";

const LaCommune = lazy(() => import("./pages/LaCommune"));
const Services = lazy(() => import("./pages/Services"));
const Actualites = lazy(() => import("./pages/Actualites"));
const Agenda = lazy(() => import("./pages/Agenda"));
const Contact = lazy(() => import("./pages/Contact"));
const BoiteAIdees = lazy(() => import("./pages/BoiteAIdees"));
const Documents = lazy(() => import("./pages/Documents"));
const DemandeDocument = lazy(() => import("./pages/DemandeDocument"));
const SuivreDemande = lazy(() => import("./pages/SuivreDemande"));
const LoginAgent = lazy(() => import("./pages/LoginAgent"));
const AdminHome = lazy(() => import("./pages/AdminHome"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const AdminDocuments = lazy(() => import("./pages/AdminDocuments"));
const AdminActualites = lazy(() => import("./pages/AdminActualites"));
const AdminAgenda = lazy(() => import("./pages/AdminAgenda"));
const AdminServices = lazy(() => import("./pages/AdminServices"));
const AdminAgents = lazy(() => import("./pages/AdminAgents"));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-senegal-green border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Route de login sans layout */}
          <Route path="/agent/login" element={<LoginAgent />} />
          
          {/* Routes admin avec leur propre layout */}
          <Route path="/admin" element={<ProtectedRoute><AdminHome /></ProtectedRoute>} />
          <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/documents" element={<ProtectedRoute><AdminDocuments /></ProtectedRoute>} />
          <Route path="/admin/actualites" element={<ProtectedRoute><AdminActualites /></ProtectedRoute>} />
          <Route path="/admin/agenda" element={<ProtectedRoute><AdminAgenda /></ProtectedRoute>} />
          <Route path="/admin/services" element={<ProtectedRoute><AdminServices /></ProtectedRoute>} />
          <Route path="/admin/agents" element={<ProtectedRoute><AdminAgents /></ProtectedRoute>} />
          
          {/* Routes publiques avec layout (Navbar + Footer) */}
          <Route path="/*" element={
            <div className="min-h-screen flex flex-col">
              <ScrollToTop />
              <Navbar />
              <main className="flex-grow">
                <Suspense fallback={<PageLoader />}>
                  <Routes>
                    <Route path="/" element={<Accueil />} />
                    <Route path="/commune" element={<LaCommune />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/actualites" element={<Actualites />} />
                    <Route path="/actualites/:id" element={<Actualites />} />
                    <Route path="/agenda" element={<Agenda />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/boite-a-idees" element={<BoiteAIdees />} />
                    <Route path="/documents" element={<Documents />} />
                    <Route path="/demande-document" element={<DemandeDocument />} />
                    <Route path="/suivre-demande" element={<SuivreDemande />} />
                  </Routes>
                </Suspense>
              </main>
              <Footer />
            </div>
          } />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}
