import DashboardShell from "@/components/DashboardShell";
import ProtectedRoute from "@/components/ProtectedRoute";
import { memberNav } from "@/lib/nav";
import ProfileForm from "@/components/ProfileForm";

export default function MemberProfilePage() {
  return (
    <ProtectedRoute role="member">
      <DashboardShell title="Member" items={memberNav}>
        <ProfileForm />
      </DashboardShell>
    </ProtectedRoute>
  );
}
