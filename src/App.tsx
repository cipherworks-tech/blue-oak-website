import { useEffect, useState } from "react";
import {
  Switch,
  Route,
  Router as WouterRouter,
  useLocation,
} from "wouter";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import NotFound from "@/pages/not-found";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Core pages
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import Pricing from "@/pages/Pricing";
import PricingJamaica from "@/pages/PricingJamaica";
import CommunityImpactApplication from "@/pages/CommunityImpactApplication";
import CommunityImpactUS from "@/pages/CommunityImpactUS";
import PricingUS from "@/pages/PricingUS";
import Testimonials from "@/pages/Testimonials";
import Contact from "@/pages/Contact";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import About from "@/pages/About";

// Revenue journey pages
import RevenueSnapshot from "@/pages/RevenueSnapshot";
import RevenueAudit from "@/pages/RevenueAudit";
import RevenueInfrastructureAssessment from "@/pages/RevenueInfrastructureAssessment";
import RevenueRecoveryScenarios from "@/pages/RevenueRecoveryScenarios";
import RevenueIntelligenceFAQ from "@/pages/RevenueIntelligenceFAQ";
import WhatIsRevenueInfrastructure from "@/pages/WhatIsRevenueInfrastructure";
import MissedCallRevenue from "@/pages/MissedCallRevenue";
import WhyMarketingFails from "@/pages/WhyMarketingFails";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";

// Industries
import Industries from "@/pages/Industries";
import IndustryPage from "@/pages/IndustryPage";


/**
 * BLUE OAK — SCROLL RESTORATION
 *
 * Ensures that internal navigation starts at the top
 * of the destination page.
 *
 * Preserves intentional anchor navigation.
 *
 * Works across:
 * - United States pages
 * - Jamaica pages
 * - Blog pages
 * - Industry pages
 * - Revenue Intelligence pages
 */
function ScrollRestoration() {
  const [location] = useLocation();

  useEffect(() => {
    const hash = window.location.hash;

    if (!hash) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "auto",
      });

      return;
    }

    let targetId = "";

    try {
      targetId = decodeURIComponent(hash.substring(1));
    } catch {
      targetId = hash.substring(1);
    }

    let attempts = 0;

    const scrollToTarget = () => {
      const target = document.getElementById(targetId);

      if (target) {
        target.scrollIntoView({
          behavior: "auto",
          block: "start",
        });

        return;
      }

      attempts += 1;

      if (attempts < 10) {
        requestAnimationFrame(scrollToTarget);
      } else {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "auto",
        });
      }
    };

    requestAnimationFrame(scrollToTarget);
  }, [location]);

  return null;
}

function Router() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* GLOBAL NAVIGATION */}
      <Navbar />

      {/* GLOBAL SCROLL CORRECTION */}
      <ScrollRestoration />

      <main className="flex-grow">
        <Switch>

          {/* =====================================
              UNITED STATES — REGIONAL ROUTES
              ===================================== */}

          <Route path="/us" component={Home} />
          <Route path="/us/" component={Home} />

          <Route
            path="/us/services"
            component={Services}
          />
          
          <Route
            path="/us/community-impact/apply"
            component={CommunityImpactUS}
          />

          <Route
            path="/us/pricing"
            component={PricingUS}
          />

          <Route
            path="/us/contact"
            component={Contact}
          />

          <Route
            path="/us/about"
            component={About}
          />

          <Route
            path="/us/revenue-snapshot"
            component={RevenueSnapshot}
          />

          <Route
            path="/us/revenue-infrastructure-assessment"
            component={RevenueInfrastructureAssessment}
          />

          <Route
            path="/us/revenue-intelligence-faq"
            component={RevenueIntelligenceFAQ}
          />

          <Route
            path="/us/industries"
            component={Industries}
          />

          <Route
            path="/us/industries/:slug"
            component={IndustryPage}
          />

          <Route
            path="/us/blog"
            component={Blog}
          />

          <Route
            path="/us/blog/:slug"
            component={BlogPost}
          />

          {/* =====================================
              JAMAICA — REGIONAL ROUTES
              ===================================== */}

          <Route path="/jm" component={Home} />
          <Route path="/jm/" component={Home} />

          <Route
            path="/jm/services"
            component={Services}
          />

          <Route
            path="/jm/community-impact/apply"
            component={CommunityImpactApplication}
          />
          
          <Route
            path="/jm/pricing"
            component={PricingJamaica}
          />

          <Route
            path="/jm/contact"
            component={Contact}
          />

          <Route
            path="/jm/about"
            component={About}
          />

          <Route
            path="/jm/revenue-snapshot"
            component={RevenueSnapshot}
          />

          <Route
            path="/jm/revenue-infrastructure-assessment"
            component={RevenueInfrastructureAssessment}
          />

          <Route
            path="/jm/revenue-intelligence-faq"
            component={RevenueIntelligenceFAQ}
          />

          <Route
            path="/jm/industries"
            component={Industries}
          />

          <Route
            path="/jm/industries/:slug"
            component={IndustryPage}
          />

          <Route
            path="/jm/blog"
            component={Blog}
          />

          <Route
            path="/jm/blog/:slug"
            component={BlogPost}
          />

          {/* =====================================
              GENERAL WEBSITE ROUTES
              ===================================== */}

          <Route path="/" component={Home} />

          <Route
            path="/services"
            component={Services}
          />

          <Route
            path="/pricing"
            component={Pricing}
          />

          <Route
            path="/pricing/jamaica"
            component={PricingJamaica}
          />

          <Route
            path="/pricing/united-states"
            component={PricingUS}
          />

          <Route
            path="/testimonials"
            component={Testimonials}
          />

          <Route
            path="/contact"
            component={Contact}
          />

          <Route
            path="/blog"
            component={Blog}
          />

          <Route
            path="/blog/:slug"
            component={BlogPost}
          />

          <Route
            path="/about"
            component={About}
          />

          {/* =====================================
              REVENUE INFRASTRUCTURE ROUTES
              ===================================== */}

          <Route
            path="/revenue-snapshot"
            component={RevenueSnapshot}
          />

          <Route
            path="/revenue-infrastructure-assessment"
            component={RevenueInfrastructureAssessment}
          />

          <Route
            path="/revenue-audit"
            component={RevenueAudit}
          />

          <Route
            path="/revenue-recovery-scenarios"
            component={RevenueRecoveryScenarios}
          />

          <Route
            path="/revenue-intelligence-faq"
            component={RevenueIntelligenceFAQ}
          />

          <Route
            path="/what-is-revenue-infrastructure"
            component={WhatIsRevenueInfrastructure}
          />

          <Route
            path="/how-much-revenue-are-you-losing-from-missed-calls"
            component={MissedCallRevenue}
          />

          <Route
            path="/why-marketing-fails-without-revenue-infrastructure"
            component={WhyMarketingFails}
          />

          {/* =====================================
              LEGAL ROUTES
              ===================================== */}

          <Route
            path="/privacy"
            component={Privacy}
          />

          <Route
            path="/terms"
            component={Terms}
          />

          {/* =====================================
              INDUSTRY ROUTES
              ===================================== */}

          <Route
            path="/industries"
            component={Industries}
          />

          <Route
            path="/industries/:slug"
            component={IndustryPage}
          />

          {/* =====================================
              404 — PAGE NOT FOUND
              ===================================== */}

          <Route component={NotFound} />

        </Switch>
      </main>

      <Footer />
    </div>
  );
}

function App({ ssrPath }: { ssrPath?: string }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter
          ssrPath={ssrPath}
          base={import.meta.env.BASE_URL.replace(/\/$/, "")}
        >
          <Router />
        </WouterRouter>

        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
