import { createRouter, createWebHashHistory } from "vue-router";
import DashboardPage from "./pages/DashboardPage.vue";
import IdentityPage from "./pages/IdentityPage.vue";
import ProfilePage from "./pages/ProfilePage.vue";
import MigrationTeamPage from "./pages/MigrationTeamPage.vue";
import SystemsPage from "./pages/SystemsPage.vue";
import SbomPage from "./pages/SbomPage.vue";
import CbomPage from "./pages/CbomPage.vue";
import RiskPage from "./pages/RiskPage.vue";
import MaturityPage from "./pages/MaturityPage.vue";
import ReviewPage from "./pages/ReviewPage.vue";
import GuidePage from "./pages/GuidePage.vue";

export const routes = [
  { path: "/", name: "dashboard", component: DashboardPage, meta: { title: "Dashboard" } },
  { path: "/k1", name: "k1", component: IdentityPage, meta: { title: "K1 Identitas" } },
  { path: "/k2", name: "k2", component: ProfilePage, meta: { title: "K2 Profil Organisasi" } },
  { path: "/k23", name: "k23", component: MigrationTeamPage, meta: { title: "K2.3 Tim Migrasi" } },
  { path: "/k31", name: "k31", component: SystemsPage, meta: { title: "K3.1 Inventaris Sistem" } },
  { path: "/k32", name: "k32", component: SbomPage, meta: { title: "K3.2 SBOM" } },
  { path: "/k33", name: "k33", component: CbomPage, meta: { title: "K3.3 CBOM" } },
  { path: "/k4", name: "k4", component: RiskPage, meta: { title: "K4 Risiko Kuantum" } },
  { path: "/k5", name: "k5", component: MaturityPage, meta: { title: "K5 Model Maturitas" } },
  { path: "/review", name: "review", component: ReviewPage, meta: { title: "Review & Data" } },
  { path: "/guide", name: "guide", component: GuidePage, meta: { title: "Panduan Ringkas" } }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

export default router;
