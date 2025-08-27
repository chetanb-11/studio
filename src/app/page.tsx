import Dashboard from "@/components/dashboard";
import { Header } from "@/components/header";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-background flex flex-col">
      <Header />
      <div className="flex-1 w-full">
        <Dashboard />
      </div>
    </div>
  );
}
