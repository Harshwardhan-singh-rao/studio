import { AppSidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { ContractAnalysisDashboard } from '@/components/dashboard/contract-analysis-dashboard';

export default function Home() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <ContractAnalysisDashboard />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
