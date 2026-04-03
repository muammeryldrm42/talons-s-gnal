"use client";

import { AppShell } from "@/components/app-shell";
import { QuestCard } from "@/components/quest-card";
import { ProfileStat } from "@/components/profile-stat";
import { useAppUser } from "@/components/user-provider";
import { referralQuest } from "@/lib/mock-data";

export default function QuestPage() {
  const { user } = useAppUser();

  return (
    <AppShell title="Quest" subtitle="Referral quest only for now. More tasks can be added later.">
      <section className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <ProfileStat label="Total TS" value={`${user.tsPoints} TS`} />
          <ProfileStat label="Referrals" value={`${user.referrals}`} />
        </div>

        <QuestCard quest={referralQuest} />
      </section>
    </AppShell>
  );
}
