'use client';

import dynamic from 'next/dynamic';

const DynamicMorphicDashboard = dynamic(
  () => import('./components/MorphicDashboard').then((mod) => mod.MorphicDashboard),
  { ssr: false }
);

export default function Home() {
  return <DynamicMorphicDashboard />;
}
