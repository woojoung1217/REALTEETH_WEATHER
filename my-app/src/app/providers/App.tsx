import { QueryProvider } from "./QueryProvider";
import { HomePage } from "@/pages";

function App() {
  return (
    <QueryProvider>
      <div className="min-h-screen bg-gray-50">
        <HomePage />
      </div>
    </QueryProvider>
  );
}

export default App;
