import React from 'react';
import { Users, UserCheck, LogIn, LogOut, CheckCircle2 } from 'lucide-react';

export default function StatsBar({ stats }) {
  const safeStats = stats || {
    totalEmployees: 5,
    registeredFaces: 0,
    presentToday: 0,
    currentlyIn: 0,
    punchedOutToday: 0,
  };

  const cards = [
    {
      title: 'Authorized Staff',
      value: safeStats.totalEmployees,
      label: 'Pre-seeded Catalog',
      icon: Users,
      badgeBg: 'bg-blue-500/10 text-blue-300 border-blue-500/30',
      iconBg: 'bg-blue-500/15 text-blue-400 border border-blue-500/30',
    },
    {
      title: 'Biometric Enrolled',
      value: `${safeStats.registeredFaces} / ${safeStats.totalEmployees}`,
      label: 'InsightFace Profiles',
      icon: UserCheck,
      badgeBg: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
      iconBg: 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30',
    },
    {
      title: 'Present Today',
      value: safeStats.presentToday,
      label: 'Marked Attendance',
      icon: CheckCircle2,
      badgeBg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
      iconBg: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
    },
    {
      title: 'Active on Duty',
      value: safeStats.currentlyIn,
      label: 'Currently Punched In',
      icon: LogIn,
      badgeBg: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
      iconBg: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
    },
    {
      title: 'Completed Shift',
      value: safeStats.punchedOutToday,
      label: 'Punched Out Today',
      icon: LogOut,
      badgeBg: 'bg-purple-500/10 text-purple-300 border-purple-500/30',
      iconBg: 'bg-purple-500/15 text-purple-400 border border-purple-500/30',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 mb-8">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="p-4.5 rounded-2xl bg-slate-900 border border-slate-800 shadow-lg shadow-black/20 hover:shadow-xl hover:border-slate-700 transition-all duration-200 relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                {card.title}
              </span>
              <div className={`p-1.5 rounded-xl ${card.iconBg}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-extrabold tracking-tight text-white font-mono">
              {card.value}
            </div>
            <div className="text-[11px] text-slate-400 mt-1 font-medium">
              {card.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}