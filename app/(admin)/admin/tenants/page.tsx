import { Plus } from "lucide-react";

import { PageHeader } from "@/components/admin/page-header";
import { TenantTable } from "@/components/admin/tenant-table";
import { Button } from "@/components/ui/button";
import { tenants } from "@/lib/mock-tenants";

export default function TenantsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Tenants"
        description="All organisations using Rubenius."
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            Create tenant
          </Button>
        }
      />
      <TenantTable tenants={tenants} />
    </div>
  );
}
