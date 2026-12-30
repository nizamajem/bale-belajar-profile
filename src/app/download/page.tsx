import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { AppDownloads } from '@/components/app-downloads';

export const metadata: Metadata = {
  title: 'Download Aplikasi Android dan iOS',
  description: 'Unduh APK BaleBelajar untuk Android atau pasang versi pengujian iOS untuk perangkat terdaftar. Belajar bahasa Inggris, Korea, dan catat keuangan harian.',
  alternates: { canonical: '/download' },
};

export default function DownloadPage() {
  return <main className="min-h-screen bg-[#f7fbff]">
    <header className="border-b border-slate-200 bg-white"><nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
      <Link href="/" className="flex items-center gap-3 font-heading text-xl font-black"><span className="rounded-xl bg-[#F4B400] p-2.5 text-[#0E3A5F]"><BookOpen size={24} /></span>BaleBelajar</Link>
      <Link href="/" className="flex items-center gap-2 text-sm font-bold text-slate-500"><ArrowLeft size={16} /><span className="hidden sm:inline">Kembali ke </span>Beranda</Link>
    </nav></header>
    <AppDownloads />
    <footer className="mx-auto flex max-w-5xl flex-wrap justify-between gap-4 border-t border-slate-200 px-4 py-8 text-xs text-slate-500 sm:px-6"><span>BaleBelajar · Belajar dan bertumbuh setiap hari.</span><div className="flex gap-4"><Link href="/kebijakan-privasi">Privasi</Link><Link href="/kontak">Bantuan</Link></div></footer>
  </main>;
}
