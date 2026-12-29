// FeLAÁ Atelier: the open studio. The shop is closed for now.
// The earlier shop pages are kept in the repo and can be restored from history.
import Studio from "@/pages/Studio";
import ErrorBoundary from "./components/ErrorBoundary";

export default function App() {
  return (
    <ErrorBoundary>
      <Studio />
    </ErrorBoundary>
  );
}
