"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import ProfileSettingsForm from "@/components/ProfileSettingsForm";

export default function ProfilePage() {
  return (
    <DashboardLayout>
      <ProfileSettingsForm />
    </DashboardLayout>
  );
}
