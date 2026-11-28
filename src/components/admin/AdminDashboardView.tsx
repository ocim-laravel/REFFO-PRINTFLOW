import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Clock3, PackageCheck, Wallet, ArrowRight, RefreshCw } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { formatRupiah, formatTanggalSingkat } from '../../lib/format';
import type { NavKey } from '../AppShell';

type DashboardOrder = {
  id: number;
  no_nota: string;
  nama_pelanggan: string;
  instansi: string;
  deadline: string | null;
  jatuh_tempo: string | null;
  sisa_tagihan: number;
  total_tagihan: number;
  status_bayar: string;
};

type DashboardData = {
  summary: {
    review_acc: number;
    deadline_dekat: number;
    jatuh_tempo: number;
    siap_diambil: number;
    piutang_aktif: number;
    total_aktif: number;
  };
  review_acc: DashboardOrder[];
  deadline_dekat: DashboardOrder[];
  jatuh_tempo: DashboardOrder[];
  siap_diambil: DashboardOrder[];
};

interface Props {
  onSelectNav: (nav: NavKey) => void;
  onGoOrders: (tab: 'semua' | 'siap_diambil' | 'piutang') => void;
  onNotify: (type: 'success' | 'error' | 'info', message: string) => void;
}

const StatCard: React.FC<{ label: string; value: number; icon: React.ReactNode; tone: string; onClick: () => void }> = ({
  label, value, icon, tone, onClick,
}) => (
  <button type="button" onClick={onClick} className={`text-left rounded-xl border p-4 hover:shadow-sm transition cursor-pointer ${tone}`}>
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="text-xs font-medium text-slate-600">{label}</p>
        <p className="mt-1 text-2xl font-semibold font-mono tabular-nums text-slate-900">{value}</p>
      </div>
      <div className="shrink-0">{icon}</div>
    </div>
  </button>
);

const OrderList: React.FC<{ title: string; orders: DashboardOrder[]; empty: string; onClick: () => void; meta: (o: DashboardOrder) => string }> = ({
  title, orders, empty, onClick, meta,
}) => (
  <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
    <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-2">
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <button type="button" onClick={onClick} className="text-xs font-medium text-blue-700 hover:text-blue-900 inline-flex items-center gap-1 cursor-pointer">
        Buka <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </div>
    {orders.length === 0 ? (
      <p className="px-4 py-6 text-sm text-slate-500">{empty}</p>
    ) : (
      <ul className="divide-y divide-slate-100">
        {orders.map((o) => (
          <li key={o.id}>
            <button type="button" onClick={onClick} className="w-full text-left px-4 py-3 hover:bg-slate-50 cursor-pointer">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate"><span className="font-mono">{o.no_nota}</span> · {o.nama_pelanggan}</p>
                  <p className="text-xs text-slate-500 truncate">{o.instansi}</p>
                </div>
                <p className="text-xs text-slate-600 shrink-0">{meta(o)}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>
    )}
  </div>
);

export const AdminDashboardView: React.FC<Props> = ({ onSelectNav, onGoOrders, onNotify }) => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      setData(await apiFetch<DashboardData>('/api/admin/dashboard'));
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal memuat dashboard admin.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void load(); }, []);

  if (loading && !data) {
    return <div className="rounded-xl border border-slate-200 bg-white p-8 text-sm text-slate-500">Memuat dashboard admin...</div>;
  }
  if (!data || !data.summary) return null;
  const s = data.summary;
  const reviewAcc = data.review_acc ?? [];
  const deadlineDekat = data.deadline_dekat ?? [];
  const jatuhTempo = data.jatuh_tempo ?? [];
  const siapDiambil = data.siap_diambil ?? [];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-600">Tugas dan tindakan admin yang perlu perhatian.</p>
        <button type="button" onClick={() => void load()} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer">
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} /> Segarkan
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        <StatCard label="Perlu Review ACC" value={s.review_acc} icon={<CheckCircle2 className="h-5 w-5 text-amber-600" />} tone="bg-amber-50 border-amber-200" onClick={() => onSelectNav('admin_reviews')} />
        <StatCard label="Deadline Dekat/Lewat" value={s.deadline_dekat} icon={<Clock3 className="h-5 w-5 text-rose-600" />} tone="bg-rose-50 border-rose-200" onClick={() => onGoOrders('semua')} />
        <StatCard label="Jatuh Tempo Piutang" value={s.jatuh_tempo} icon={<Wallet className="h-5 w-5 text-orange-600" />} tone="bg-orange-50 border-orange-200" onClick={() => onGoOrders('piutang')} />
        <StatCard label="Siap Diambil" value={s.siap_diambil} icon={<PackageCheck className="h-5 w-5 text-emerald-600" />} tone="bg-emerald-50 border-emerald-200" onClick={() => onGoOrders('siap_diambil')} />
        <StatCard label="Piutang Aktif" value={s.piutang_aktif} icon={<AlertTriangle className="h-5 w-5 text-slate-600" />} tone="bg-white border-slate-200" onClick={() => onGoOrders('piutang')} />
        <StatCard label="Total Nota Aktif" value={s.total_aktif} icon={<CheckCircle2 className="h-5 w-5 text-blue-600" />} tone="bg-white border-slate-200" onClick={() => onGoOrders('semua')} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <OrderList title="Perlu Tindakan: Review ACC Desain" orders={reviewAcc} empty="Tidak ada ACC desain yang menunggu." onClick={() => onSelectNav('admin_reviews')} meta={(o) => o.deadline ? `Deadline ${formatTanggalSingkat(o.deadline)}` : 'Tanpa deadline'} />
        <OrderList title="Deadline Dekat / Terlewat" orders={deadlineDekat} empty="Tidak ada deadline dekat." onClick={() => onGoOrders('semua')} meta={(o) => o.deadline ? formatTanggalSingkat(o.deadline) : '-'} />
        <OrderList title="Piutang Jatuh Tempo" orders={jatuhTempo} empty="Tidak ada piutang jatuh tempo dekat." onClick={() => onGoOrders('piutang')} meta={(o) => formatRupiah(o.sisa_tagihan)} />
        <OrderList title="Order Siap Diambil" orders={siapDiambil} empty="Belum ada order siap diambil." onClick={() => onGoOrders('siap_diambil')} meta={(o) => o.status_bayar === 'lunas' ? 'Lunas' : `Sisa ${formatRupiah(o.sisa_tagihan)}`} />
      </div>
    </div>
  );
};
