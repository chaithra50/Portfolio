import { ArrowLeft } from "lucide-react";
import { BackToTop, Cursor, Loader, Nav, ScrollProgress } from "./components/Chrome";
import { About, Contact, Credentials, GitHubSection, Hero, Projects, Skills } from "./components/Sections";

function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div><p className="font-display text-8xl font-extrabold grad">404</p>
        <p className="mt-3 text-muted">That page doesn't exist.</p>
        <a href="/" className="btn-p mt-6"><ArrowLeft size={16} /> Back to portfolio</a></div>
    </main>
  );
}

export default function App() {
  const p = window.location.pathname;
  if (p !== "/" && p !== "/index.html") return <NotFound />;
  return (
    <>
      <Loader /><ScrollProgress /><Cursor /><Nav />
      <main id="main">
        <Hero /><About /><Skills /><Projects /><Credentials /><GitHubSection /><Contact />
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">© {new Date().getFullYear()} Chaithra B H</footer>
      <BackToTop />
    </>
  );
}
