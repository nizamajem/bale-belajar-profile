"use client";

import { useEffect, useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, Check, Download, Loader2, ShieldCheck, Smartphone } from 'lucide-react';

const apiUrl = (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1').replace(/\/+$/, '');
type PublicRelease = {
  platform: 'android' | 'ios'; version: string; buildNumber: string;
  releaseNotes: string; minimumOs: string; fileSize: number | null;
  updatedAt: string; installUrl: string | null;
};

function isIosInstallUrl(value: string | null) {
  if (!value) return false;
  try { return new URL(value).protocol === 'itms-services:'; } catch { return false; }
}

export function AppDownloads() {
  const [releases, setReleases] = useState<PublicRelease[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    setLoading(true); setError(false);
    fetch(`${apiUrl}/public/app-releases`, { cache: 'no-store', signal: controller.signal })
      .then(async response => {
        const result = await response.json();
        if (!response.ok || result.success !== true || !Array.isArray(result.data)) throw new Error();
        if (active) setReleases(result.data as PublicRelease[]);
      })
      .catch(() => { if (active) { setReleases([]); setError(true); } })
      .finally(() => { window.clearTimeout(timeout); if (active) setLoading(false); });
    return () => { active = false; window.clearTimeout(timeout); controller.abort(); };
  }, [retry]);

  return <section id="download" className="scroll-mt-24 bg-[#f7fbff] px-4 py-16 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-5xl">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-[#1767C3]">BALEBELAJAR DI GENGGAMANMU</p>
        <h2 className="font-heading mt-3 text-3xl font-black leading-tight text-[#172033] sm:text-5xl">Belajar bahasa.<br />Mulai kebiasaan baik.</h2>
        <p className="mt-5 text-base leading-7 text-slate-500">Latih bahasa Inggris dan Korea, lalu kelola pemasukan dan pengeluaran harian dalam satu aplikasi.</p>
      </div>
      {loading && <div role="status" className="mt-8 flex justify-center gap-2 text-sm text-slate-500"><Loader2 size={18} className="animate-spin" />Memeriksa versi terbaru…</div>}
      {error && <div role="alert" className="mx-auto mt-8 max-w-xl rounded-xl border border-amber-200 bg-amber-50 p-4 text-center text-sm text-amber-900">Informasi unduhan belum bisa dimuat. <button type="button" onClick={() => setRetry(v => v + 1)} className="font-bold underline">Coba lagi</button></div>}
      <div className="mt-10 grid items-start gap-5 md:grid-cols-2">
        {(['android', 'ios'] as const).map(platform => {
          const ios = platform === 'ios';
          const release = releases.find(r => r.platform === platform);
          const available = !loading && !error && !!release;
          const installable = available && (!ios || isIosInstallUrl(release.installUrl));
          return <article key={platform} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_12px_40px_-20px_rgba(14,58,95,0.25)]">
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3"><span className={`grid size-14 place-items-center rounded-2xl ${ios ? 'bg-slate-100 text-slate-700' : 'bg-emerald-50 text-emerald-700'}`}><Smartphone size={30} /></span>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${ios ? 'bg-amber-50 text-amber-800' : 'bg-blue-50 text-[#1767C3]'}`}>{ios ? 'Perangkat uji terdaftar' : 'Unduh langsung'}</span></div>
              <h3 className="font-heading mt-6 text-2xl font-black">{ios ? 'BaleBelajar untuk iOS' : 'BaleBelajar untuk Android'}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">{ios ? 'Versi pengujian Ad Hoc untuk iPhone dan iPad yang telah didaftarkan.' : 'Unduh APK resmi BaleBelajar dan pasang di perangkat Android kamu.'}</p>
              {release && available ? <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600"><span>Versi <strong>{release.version}</strong>{release.buildNumber && ` (${release.buildNumber})`}</span>{release.fileSize != null && <span>{(release.fileSize / 1024 / 1024).toFixed(1)} MB</span>}</div> : <p className="mt-5 text-sm text-slate-400">{loading ? 'Memuat informasi versi…' : error ? 'Informasi versi belum tersedia' : 'Rilis sedang disiapkan'}</p>}
              {installable ? <a href={ios ? release!.installUrl! : `${apiUrl}/public/app-releases/android/file`} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0E3A5F] px-5 py-4 font-bold text-white transition hover:bg-[#1767C3]">
                {ios ? <ArrowUpRight size={20} /> : <Download size={20} />}{ios ? 'Pasang iOS untuk pengujian' : 'Download APK Android'}</a> :
                <button type="button" disabled className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 px-5 py-4 font-bold text-slate-400"><Download size={20} />{loading ? 'Memuat…' : 'Belum tersedia'}</button>}
              {ios && available && <a href={`${apiUrl}/public/app-releases/ios/file`} className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-[#1767C3]"><ArrowDownToLine size={16} />Unduh berkas IPA</a>}
              {available && release.minimumOs && <p className="mt-4 text-center text-xs text-slate-500">Kebutuhan sistem: {release.minimumOs}</p>}
            </div>
            <div className="border-t border-slate-100 bg-slate-50/70 p-6 text-sm leading-6 text-slate-500 sm:px-8">
              <p className="mb-2 flex items-center gap-2 font-bold text-slate-700"><ShieldCheck size={17} />{ios ? 'Sebelum memasang di iOS' : 'Cara memasang APK'}</p>
              <p>{ios ? 'Buka halaman ini di Safari pada perangkat uji yang UDID-nya sudah didaftarkan. Tekan tombol pemasangan dan ikuti konfirmasi perangkat. IPA ini tidak dapat dipasang pada perangkat yang belum terdaftar.' : 'Selesai mengunduh, buka berkas APK. Jika diminta, izinkan pemasangan aplikasi dari browser atau pengelola berkas yang kamu gunakan.'}</p>
              {available && release.releaseNotes && <details className="mt-4 border-t border-slate-200 pt-4"><summary className="cursor-pointer font-semibold text-slate-700">Apa yang baru di versi ini?</summary><p className="mt-3 whitespace-pre-line break-words">{release.releaseNotes}</p></details>}
            </div>
          </article>;
        })}
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs font-semibold text-slate-500">{['Bahasa Inggris', 'Bahasa Korea', 'Catatan keuangan harian'].map(label => <span key={label} className="flex items-center gap-2"><Check size={15} className="text-emerald-600" />{label}</span>)}</div>
    </div>
  </section>;
}
