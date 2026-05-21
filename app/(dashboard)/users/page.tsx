import { Mail, UserPlus, Users } from "lucide-react";

import { MetricCard } from "@/components/dashboard/metric-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { TeamTable } from "@/components/dashboard/team-table";
import { Button } from "@/components/ui/button";
import { team } from "@/lib/mock-team";

export default function UsersPage() {
  const active = team.filter((m) => m.status === "active").length;
  const invited = team.filter((m) => m.status === "invited").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Team"
        description="People who can sign in to this workspace."
        actions={
          <Button>
            <UserPlus className="h-4 w-4" />
            Invite member
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          label="Active members"
          value={String(active)}
          icon={Users}
          hint="signing in regularly"
        />
        <MetricCard
          label="Pending invites"
          value={String(invited)}
          icon={Mail}
          hint="invite link sent"
        />
        <MetricCard
          label="Seats remaining"
          value={String(18 - team.length)}
          icon={Users}
          hint="of 18 included"
        />
      </div>

      <TeamTable members={team} />
    </div>
  );
}
