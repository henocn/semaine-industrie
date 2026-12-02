import type { ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { RequireAdmin } from './components/auth/RequireAdmin'
import { RequireOrga } from './components/auth/RequireOrga'
import { ScrollToTop } from './components/ScrollToTop'
// Après l'événement : le site public devient une page unique (récit, chiffres, photos), comme le site PPP.
// import { PublicLayout } from './components/layout/PublicLayout'
import { BilanLayout } from './bilan/BilanLayout'
import BilanPage from './bilan/BilanPage'
import { isBackofficeHost } from './lib/seo'
import { peekOrgaUser } from './api/auth'
// Pages publiques d'avant l'événement : conservées, plus branchées (voir le bloc des routes publiques commenté).
// Rencontres d'affaires et vote retirés du public (programme validé) ; pages conservées pour une reprise éventuelle.
// import BusinessRegisterPage from './pages/BusinessRegisterPage'
// Accréditations médias et demandes de label closes ; pages conservées pour une reprise éventuelle.
// import AccreditationMediasPage from './pages/AccreditationMediasPage'
// import ClosedFormPage from './pages/ClosedFormPage'
// import ConcoursVideoPage from './pages/ConcoursVideoPage'
// Points de départ désactivés en attendant les infos de l'organisation ; page conservée.
// import DeparturePointsPage from './pages/DeparturePointsPage'
// import FaqPage from './pages/FaqPage'
// import HomePage from './pages/HomePage'
// import IndustriesPage from './pages/IndustriesPage'
// Visites des écoles / universités retirées du public (inscriptions closes) ; page conservée pour une reprise éventuelle.
// import InscriptionGroupPage from './pages/InscriptionGroupPage'
// Toutes les inscriptions sont closes ; pages conservées pour une reprise éventuelle.
// Inscriptions des particuliers closes ; page conservée.
// Inscriptions des particuliers : ouvertes ou fermées depuis les Paramètres (ParticulierRoute).
// import ParticulierRoute from './pages/ParticulierRoute'
// import JourneesPalaisPage from './pages/JourneesPalaisPage'
// import LabelRequestPage from './pages/LabelRequestPage'
import LoginPage from './pages/LoginPage'
// import MapPage from './pages/MapPage'
// import MonEspacePage from './pages/MonEspacePage'
// import NotFoundPage from './pages/NotFoundPage'
// Fiche détaillée retirée : les industries s'ouvrent en carte sur /industrie (QR /o/:slug redirigés).
// import OrganizationPage from './pages/OrganizationPage'
import OrgaAuditPage from './pages/OrgaAuditPage'
import OrgaChatbotPage from './pages/OrgaChatbotPage'
import OrgaChatbotDetailPage from './pages/OrgaChatbotDetailPage'
import OrgaBusinessPage from './pages/OrgaBusinessPage'
import OrgaDashboardPage from './pages/OrgaDashboardPage'
import OrgaScanPage from './pages/OrgaScanPage'
import OrgaSettingsPage from './pages/OrgaSettingsPage'
import OrgaLabelsPage from './pages/OrgaLabelsPage'
import OrgaParticipationsPage from './pages/OrgaParticipationsPage'
import OrgaSurveyPage from './pages/OrgaSurveyPage'
import OrgaUsersPage from './pages/OrgaUsersPage'
import OrgaVisitsPage from './pages/OrgaVisitsPage'
// import PassagePage from './pages/PassagePage'
import PrivacyPage from './pages/PrivacyPage'
// import ReglesPage from './pages/ReglesPage'
// import ReservationVisitePage from './pages/ReservationVisitePage'
// import ProgrammePage from './pages/ProgrammePage'
// import VotePage from './pages/VotePage'
// import VueParVousPage from './pages/VueParVousPage'

/* Redirections d'avant l'événement : plus utilisées, toutes les anciennes adresses publiques mènent à la page bilan.
function SurveyRedirect() {
  const { search } = useLocation()
  const extra = search.replace(/^\?/, '')
  return <Navigate to={`/vue-par-vous?jeu=sondage${extra ? `&${extra}` : ''}`} replace />
}

function PassportRedirect() {
  const { code = '' } = useParams()
  return <Navigate to={`/mon-espace?code=${encodeURIComponent(code)}`} replace />
}

function OrganizationRedirect() {
  const { slug = '' } = useParams()
  return <Navigate to={`/industrie/?o=${encodeURIComponent(slug)}`} replace />
}
*/

/* Sur le sous-domaine backoffice, n'autorise que login + espace orga. */
function BackofficeGate({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  if (!isBackofficeHost()) return children
  if (pathname === '/' || pathname === '/bilan') {
    return <Navigate to={peekOrgaUser() ? '/orga' : '/login'} replace />
  }
  const allowed = pathname === '/login' || pathname.startsWith('/orga')
  if (!allowed) return <Navigate to="/login" replace />
  return children
}

/*
 * Site public d'avant l'événement : conservé, plus branché (routes d'origine, à remettre dans AppRoutes au besoin).
 */
// <Route element={<PublicLayout />}>
//   <Route path="/" element={<HomePage />} />
//   <Route path="/programme" element={<ProgrammePage />} />
//   {/* <Route path="/label" element={<LabelRequestPage />} /> */}
//   {/* <Route path="/inscription" element={<Navigate to="/inscription-groupe/" replace />} /> */}
//   {/* <Route path="/inscription-groupe" element={<InscriptionGroupPage />} /> */}
//   {/* Formulaires fermés : « Inscriptions clôturées » au lieu d'une 404. */}
//   <Route path="/label" element={<ClosedFormPage path="/label" subject="Les demandes de label pour les industries" />} />
//   <Route path="/accreditation-medias" element={<ClosedFormPage path="/accreditation-medias" subject="Les demandes d’accréditation médias" />} />
//   <Route path="/inscription-groupe" element={<ClosedFormPage path="/inscription-groupe" subject="Les inscriptions des écoles et universités aux visites d’usines" />} />
//   <Route path="/affaires" element={<ClosedFormPage path="/affaires" subject="Les inscriptions aux rencontres d’affaires" />} />
//   {/* Visites des particuliers : inscriptions closes. */}
//   {/* <Route path="/inscription-particulier" element={<InscriptionParticulierPage />} /> */}
//   {/* <Route path="/inscription-particulier" element={<ClosedFormPage path="/inscription-particulier" subject="Les inscriptions des particuliers aux visites d’usines" />} /> */}
//   <Route path="/inscription-particulier" element={<ParticulierRoute />} />
//   <Route path="/visites" element={<ReservationVisitePage />} />
//   {/* <Route path="/journees-au-palais" element={<JourneesPalaisPage />} /> */}
//   <Route path="/journees-au-palais" element={<ClosedFormPage path="/journees-au-palais" subject="Les inscriptions aux rendez-vous du Palais des Congrès" />} />
//   {/* <Route path="/accreditation-medias" element={<AccreditationMediasPage />} /> */}
//   <Route path="/ressources" element={<Navigate to="/#ressources" replace />} />
//   <Route path="/mon-espace" element={<MonEspacePage />} />
//   {/* <Route path="/affaires" element={<BusinessRegisterPage />} /> */}
//   <Route path="/carte" element={<MapPage />} />
//   {/* Points de départ : page réactivée (lien du modèle WhatsApp des particuliers). */}
//   <Route path="/points-de-depart" element={<DeparturePointsPage />} />
//   <Route path="/industrie" element={<IndustriesPage />} />
//   <Route path="/passeport/:code" element={<PassportRedirect />} />
//   <Route path="/passage/:code" element={<PassagePage />} />
//   <Route path="/questions" element={<Navigate to="/" replace />} />
//   {/* <Route path="/vote" element={<VotePage />} /> */}
//   <Route path="/questionnaire" element={<SurveyRedirect />} />
//   <Route path="/vue-par-vous" element={<VueParVousPage />} />
//   <Route path="/concours-video" element={<ConcoursVideoPage />} />
//   <Route path="/faq" element={<FaqPage />} />
//   <Route path="/confidentialite" element={<PrivacyPage />} />
//   <Route path="/regles-de-participation" element={<ReglesPage />} />
//   <Route path="/o/:slug" element={<OrganizationRedirect />} />
// </Route>
// <Route path="*" element={<NotFoundPage />} />

/* Arbre des routes, partagé par le navigateur (BrowserRouter) et le pré-rendu (StaticRouter). */
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <BackofficeGate>
        <Routes>
          {/* Après l'événement : une seule page publique (récit, chiffres, photos) et la confidentialité. */}
          <Route element={<BilanLayout />}>
            <Route path="/" element={<BilanPage />} />
            <Route path="/confidentialite" element={<PrivacyPage />} />
          </Route>
          {/* Toutes les anciennes adresses publiques (programme, inscriptions, Mon espace, carte…) mènent à la page bilan. */}
          <Route path="*" element={<Navigate to="/" replace />} />


          <Route path="/login" element={<LoginPage />} />
          <Route path="/bilan" element={<Navigate to="/orga" replace />} />

          <Route element={<RequireOrga />}>
            <Route path="/orga" element={<OrgaDashboardPage />} />
            <Route path="/orga/labels" element={<OrgaLabelsPage />} />
            <Route path="/orga/participations" element={<OrgaParticipationsPage />} />
            <Route path="/orga/visites" element={<OrgaVisitsPage />} />
            <Route path="/orga/affaires" element={<OrgaBusinessPage />} />
            <Route path="/orga/enquete" element={<OrgaSurveyPage />} />
            <Route path="/orga/scan" element={<OrgaScanPage />} />
            {/* Paramètres : réservés aux admins (déplacés dans RequireAdmin). */}
            {/* <Route path="/orga/parametres" element={<OrgaSettingsPage />} /> */}
            {/* <Route path="/orga/ressources" element={<Navigate to="/orga/parametres?onglet=ressources" replace />} /> */}
            <Route element={<RequireAdmin />}>
              <Route path="/orga/parametres" element={<OrgaSettingsPage />} />
              {/* Ressources : déplacées dans Paramètres. */}
              <Route path="/orga/ressources" element={<Navigate to="/orga/parametres?onglet=ressources" replace />} />
              <Route path="/orga/chatbot" element={<OrgaChatbotPage />} />
              <Route path="/orga/chatbot/:phone" element={<OrgaChatbotDetailPage />} />
              <Route path="/orga/audit" element={<OrgaAuditPage />} />
              <Route path="/orga/utilisateurs" element={<OrgaUsersPage />} />
            </Route>
            <Route path="/orga/qr" element={<Navigate to="/orga/labels" replace />} />
            <Route path="/orga/live" element={<Navigate to="/orga/enquete" replace />} />
            <Route path="/orga/passeports" element={<Navigate to="/orga" replace />} />
          </Route>
        </Routes>
      </BackofficeGate>
    </>
  )
}

/* Routeur : layout public partagé + espace orga. */
export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
