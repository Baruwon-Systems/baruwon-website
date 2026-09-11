import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Home } from "./pages/Home";
import { InternalAiKnowledgeAssistant } from "./pages/InternalAiKnowledgeAssistant";
import { NotFound } from "./pages/NotFound";
import { Services } from "./pages/Services";
import { WorkflowAutomation } from "./pages/WorkflowAutomation";
import { Portal } from "./pages/Portal";

const pageTitles: Record<string, string> = {
  "/": "Secure Internal AI Systems",
  "/services": "Services",
  "/internal-ai-knowledge-assistant": "Internal AI Knowledge Assistant",
  "/ai-workflow-automation": "AI Workflow Automation",
  "/about": "About",
  "/contact": "Contact",
  "/portal": "Client portal",
};

function RouteEffects() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
    document.title = `${pageTitles[location.pathname] ?? "Page not found"} | Baruwon Systems`;
  }, [location.pathname]);

  return null;
}

export function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route
            path="internal-ai-knowledge-assistant"
            element={<InternalAiKnowledgeAssistant />}
          />
          <Route path="ai-workflow-automation" element={<WorkflowAutomation />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="portal" element={<Portal />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
