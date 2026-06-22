"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import ProfileSettingsForm from "@/components/ProfileSettingsForm";

export default function TeacherSettingsPage() {
  return (
    <DashboardLayout requireRole="teacher">
      <ProfileSettingsForm />
    </DashboardLayout>
  );
}
