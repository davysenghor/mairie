import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./contexts/AuthContext";
import Accueil from "./pages/Accueil";

const LaCommune = lazy(() => import("./pages/LaCommune"));
const Realisations = lazy(() => import("./pages/Realisations"));
const Galerie = lazy(() => import("./pages/Galerie"));
const Services = lazy(() => import("./pages/Services"));
const Actualites = lazy(() => import("./pages/Actualites"));
const Agenda = lazy(() => import("./pages/Agenda"));
const Contact = lazy(() => import("./pages/Contact"));
const BoiteAIdees = lazy(() => import("./pages/BoiteAIdees"));
const Documents = lazy(() => import("./pages/Documents"));
const DemandeDocument = lazy(() => import("./pages/DemandeDocument"));
const SuivreDemande = lazy(() => import("./pages/SuivreDemande"));
const LoginAgent = lazy(() => import("./pages/LoginAgent"));
const AdminPanel = lazy(() => import("./pages/AdminPanel"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const AdminDocuments = lazy(() => import("./pages/AdminDocuments"));
const AdminActualites = lazy(() => import("./pages/AdminActualites"));
const AdminAgenda = lazy(() => import("./pages/AdminAgenda"));
const AdminRealisations = lazy(() => import("./pages/AdminRealisations"));
const AdminGalerie = lazy(() => import("./pages/AdminGalerie"));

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
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Route de login sans layout */}
          <Route path="/agent/login" element={<LoginAgent />} />
          
          {/* Routes admin sans layout public */}
          <Route path="/admin" element={<ProtectedRoute><AdminPanel /></ProtectedRoute>} />
          <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/documents" element={<ProtectedRoute><AdminDocuments /></ProtectedRoute>} />
          <Route path="/admin/actualites" element={<ProtectedRoute><AdminActualites /></ProtectedRoute>} />
          <Route path="/admin/agenda" element={<ProtectedRoute><AdminAgenda /></ProtectedRoute>} />
          <Route path="/admin/realisations" element={<ProtectedRoute><AdminRealisations /></ProtectedRoute>} />
          <Route path="/admin/galerie" element={<ProtectedRoute><AdminGalerie /></ProtectedRoute>} />
          
          {/* Routes publiques avec layout (Navbar + Footer) */}
          <Route path="/" element={<Layout><Accueil /></Layout>} />
          <Route path="/commune" element={<Layout><LaCommune /></Layout>} />
          <Route path="/commune/realisations" element={<Layout><Realisations /></Layout>} />
          <Route path="/commune/galerie" element={<Layout><Galerie /></Layout>} />
          <Route path="/services" element={<Layout><Services /></Layout>} />
          <Route path="/actualites" element={<Layout><Actualites /></Layout>} />
          <Route path="/actualites/:id" element={<Layout><Actualites /></Layout>} />
          <Route path="/agenda" element={<Layout><Agenda /></Layout>} />
          <Route path="/contact" element={<Layout><Contact /></Layout>} />
          <Route path="/boite-a-idees" element={<Layout><BoiteAIdees /></Layout>} />
          <Route path="/documents" element={<Layout><Documents /></Layout>} />
          <Route path="/demande-document" element={<Layout><DemandeDocument /></Layout>} />
          <Route path="/suivre-demande" element={<Layout><SuivreDemande /></Layout>} />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}
