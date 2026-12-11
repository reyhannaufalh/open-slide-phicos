import type { CSSProperties, ReactNode } from 'react';
import { useSlidePageNumber } from '@open-slide/core';
import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import logo from '@assets/logo-kemendikdasmen.png';
import shotBeranda from './assets/01-beranda.png';
import shotPortal from './assets/02-portal.png';
import shotForm from './assets/03-form-registrasi.png';
import shotBerhasil from './assets/05-registrasi-berhasil.png';
import shotLogin from './assets/06-login.png';
import shotAlertSk from './assets/07-alert-sk.png';
import shotSkAnggota from './assets/08-form-sk-anggota.png';
import shotKonfirmasi from './assets/09-konfirmasi-pengajuan.png';
import shotStatus from './assets/12-tombol-batal.png';
import shotBatal from './assets/13-batal-dialog.png';
import shotDitolak from './assets/14-ditolak-alert.png';
import shotAjukanUlang from './assets/15-ajukan-ulang.png';
import shotDisetujui from './assets/16-disetujui.png';
import shotGantiAkun from './assets/17-ganti-akun.png';
import shotDashboard from './assets/20-dashboard.png';
import shotPortalAduan from './assets/21-portal-aduan.png';
import shotDaftarAduan from './assets/22-daftar-aduan.png';
import shotKunci from './assets/23-kunci-konfirmasi.png';
import shotTerkunci from './assets/24-daftar-terkunci.png';
import shotDetailAduan from './assets/25-form-detail.png';
import shotTindakLanjut from './assets/26-form-tindak-lanjut.png';
import shotSuratRekomendasi from './assets/27-surat-rekomendasi.png';
import shotPilihStatus from './assets/28-status-kosong.png';
import shotStatusTolak from './assets/29-status-ditolak.png';
import shotStatusEskalasi from './assets/30-status-eskalasi.png';
import shotKonfirmasiStatus from './assets/32-konfirmasi-status.png';
import shotAduanSelesai from './assets/33-daftar-selesai.png';

export const design: DesignSystem = {
  palette: { bg: '#ffffff', text: '#0b2545', accent: '#0b6bb5' },
  fonts: {
    display: '"Segoe UI", system-ui, -apple-system, sans-serif',
    body: '"Segoe UI", system-ui, -apple-system, sans-serif',
  },
  typeScale: { hero: 160, body: 30 },
  radius: 14,
};

const muted = '#5b6b82';
const soft = '#eaf3fb';
const line = '#d6e2ef';
const PROD = 'perlindungan-ptk.gtk.kemendikdasmen.go.id';

// Most screenshots are captured at 1600×900 (some at 1920×1080); highlight
// coordinates are given in the screenshot's own pixel space.
const SRC_W = 1600;
const SRC_H = 900;
const WIDE = { srcW: 1920, srcH: 1080 };
const IMG_W = 1408;
const IMG_H = 792;
const BAR_H = 40;

const fill: CSSProperties = {
  width: '100%',
  height: '100%',
  fontFamily: 'var(--osd-font-body)',
  background: 'var(--osd-bg)',
  color: 'var(--osd-text)',
  position: 'relative',
};

/* ---------- shared pieces ---------- */

const Browser = ({ src, path, children }: { src: string; path: string; children?: ReactNode }) => (
  <div
    style={{
      width: IMG_W,
      borderRadius: 'var(--osd-radius)',
      border: `1px solid ${line}`,
      boxShadow: '0 24px 60px rgba(11, 37, 69, 0.14)',
      background: '#fff',
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        height: BAR_H,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '0 18px',
        background: '#f3f6fa',
        borderBottom: `1px solid ${line}`,
      }}
    >
      <span style={{ width: 12, height: 12, borderRadius: 6, background: '#f87171' }} />
      <span style={{ width: 12, height: 12, borderRadius: 6, background: '#fbbf24' }} />
      <span style={{ width: 12, height: 12, borderRadius: 6, background: '#34d399' }} />
      <div
        style={{
          marginLeft: 18,
          flex: 1,
          height: 26,
          borderRadius: 13,
          background: '#fff',
          border: `1px solid ${line}`,
          display: 'flex',
          alignItems: 'center',
          padding: '0 14px',
          fontSize: 17,
          color: muted,
        }}
      >
        🔒&nbsp; {PROD}
        <span style={{ color: 'var(--osd-text)' }}>{path}</span>
      </div>
    </div>
    <div style={{ position: 'relative', width: IMG_W, height: IMG_H }}>
      <img src={src} style={{ width: IMG_W, height: IMG_H, display: 'block' }} />
      {children}
    </div>
  </div>
);

type Place = 'top' | 'bottom' | 'left' | 'right' | 'inside';
type Align = 'start' | 'center' | 'end';

const Highlight = ({
  x1,
  y1,
  x2,
  y2,
  label,
  place = 'bottom',
  align = 'center',
  srcW = SRC_W,
  srcH = SRC_H,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  place?: Place;
  align?: Align;
  srcW?: number;
  srcH?: number;
}) => {
  const labelPos: CSSProperties = {};
  const gap = 14;
  if (place === 'top' || place === 'bottom') {
    if (place === 'top') labelPos.bottom = `calc(100% + ${gap}px)`;
    else labelPos.top = `calc(100% + ${gap}px)`;
    if (align === 'start') labelPos.left = 0;
    else if (align === 'end') labelPos.right = 0;
    else {
      labelPos.left = '50%';
      labelPos.transform = 'translateX(-50%)';
    }
  } else if (place === 'inside') {
    labelPos.right = 16;
    labelPos.top = '50%';
    labelPos.transform = 'translateY(-50%)';
  } else {
    if (place === 'left') labelPos.right = `calc(100% + ${gap}px)`;
    else labelPos.left = `calc(100% + ${gap}px)`;
    labelPos.top = '50%';
    labelPos.transform = 'translateY(-50%)';
  }
  return (
    <div
      style={{
        position: 'absolute',
        left: `${(x1 / srcW) * 100}%`,
        top: `${(y1 / srcH) * 100}%`,
        width: `${((x2 - x1) / srcW) * 100}%`,
        height: `${((y2 - y1) / srcH) * 100}%`,
        border: '4px solid var(--osd-accent)',
        borderRadius: 12,
        boxShadow: '0 0 0 6px rgba(11, 107, 181, 0.22)',
      }}
    >
      {label ? (
        <div
          style={{
            position: 'absolute',
            ...labelPos,
            whiteSpace: 'nowrap',
            background: 'var(--osd-accent)',
            color: '#fff',
            fontSize: 24,
            fontWeight: 700,
            padding: '10px 20px',
            borderRadius: 999,
            boxShadow: '0 8px 20px rgba(11, 37, 69, 0.25)',
          }}
        >
          {label}
        </div>
      ) : null}
    </div>
  );
};

const StepHeader = ({ n, title, sub, aside }: { n: string; title: string; sub: string; aside?: ReactNode }) => (
  <div
    style={{
      position: 'absolute',
      top: 52,
      left: (1920 - IMG_W) / 2,
      width: IMG_W,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 40,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 28, minWidth: 0 }}>
      <div
        style={{
          width: 88,
          height: 88,
          borderRadius: 'var(--osd-radius)',
          background: 'var(--osd-accent)',
          color: '#fff',
          fontSize: 40,
          fontWeight: 800,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {n}
      </div>
      <div>
        <h2
          style={{
            margin: 0,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 50,
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: '-0.01em',
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </h2>
        <p
          style={{
            margin: '6px 0 0',
            fontSize: 'var(--osd-size-body)',
            color: muted,
            lineHeight: 1.3,
            whiteSpace: 'nowrap',
          }}
        >
          {sub}
        </p>
      </div>
    </div>
    {aside}
  </div>
);

const InfoNote = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      background: soft,
      border: '2px solid var(--osd-accent)',
      borderRadius: 'var(--osd-radius)',
      padding: '16px 24px',
      fontSize: 26,
      fontWeight: 600,
      color: 'var(--osd-text)',
      width: 500,
      flexShrink: 0,
      lineHeight: 1.3,
    }}
  >
    <span
      style={{
        width: 36,
        height: 36,
        borderRadius: 18,
        background: 'var(--osd-accent)',
        color: '#fff',
        fontSize: 24,
        fontWeight: 800,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      i
    </span>
    <span>{children}</span>
  </div>
);

const PageNo = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        right: (1920 - IMG_W) / 2,
        bottom: 20,
        fontSize: 22,
        fontWeight: 600,
        color: muted,
        letterSpacing: '0.06em',
      }}
    >
      <span style={{ color: 'var(--osd-accent)' }}>{String(current).padStart(2, '0')}</span> /{' '}
      {String(total).padStart(2, '0')}
    </div>
  );
};

const ShotArea = ({ children }: { children: ReactNode }) => (
  <>
    <div style={{ position: 'absolute', top: 184, left: (1920 - IMG_W) / 2 }}>{children}</div>
    <PageNo />
  </>
);

const OutcomeCard = ({
  tone,
  title,
  points,
}: {
  tone: string;
  title: string;
  points: [string, string];
}) => (
  <div
    style={{
      flex: 1,
      borderRadius: 'var(--osd-radius)',
      border: `2px solid ${line}`,
      borderTop: `10px solid ${tone}`,
      padding: '48px 56px',
    }}
  >
    <div style={{ fontSize: 56, fontWeight: 800, color: tone }}>{title}</div>
    <div style={{ marginTop: 32, fontSize: 34, lineHeight: 1.6 }}>→ {points[0]}</div>
    <div style={{ fontSize: 34, lineHeight: 1.6 }}>→ {points[1]}</div>
  </div>
);

const FlowItem = ({ n, label }: { n: string; label: string }) => (
  <div
    style={{
      flex: 1,
      borderTop: '4px solid var(--osd-accent)',
      paddingTop: 22,
    }}
  >
    <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--osd-accent)' }}>{n}</div>
    <div style={{ marginTop: 10, fontSize: 28, fontWeight: 600, lineHeight: 1.3 }}>{label}</div>
  </div>
);

/* ---------- pages ---------- */

const Cover: Page = () => (
  <div style={{ ...fill, padding: '0 160px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
    <img src={logo} style={{ position: 'absolute', top: 72, left: 140, height: 96 }} />
    <div style={{ width: 120, height: 10, background: 'var(--osd-accent)', borderRadius: 5 }} />
    <h1
      style={{
        margin: '48px 0 0',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 'var(--osd-size-hero)',
        fontWeight: 800,
        lineHeight: 1.05,
        letterSpacing: '-0.02em',
      }}
    >
      Perlindungan <span style={{ color: 'var(--osd-accent)' }}>PTK</span>
    </h1>
    <p style={{ margin: '36px 0 0', fontSize: 44, color: muted, fontWeight: 500 }}>
      Panduan penggunaan sistem
    </p>
    <div style={{ position: 'absolute', bottom: 80, left: 160, fontSize: 26, color: muted }}>
      Direktorat Jenderal Guru dan Tenaga Kependidikan
    </div>
    <PageNo />
  </div>
);

const ModulAkunSatgas: Page = () => (
  <div style={{ ...fill, padding: '0 160px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
    <div style={{ fontSize: 30, fontWeight: 700, color: 'var(--osd-accent)', letterSpacing: '0.16em' }}>
      MODUL 01
    </div>
    <h2
      style={{
        margin: '24px 0 0',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 112,
        fontWeight: 800,
        lineHeight: 1.1,
        letterSpacing: '-0.02em',
      }}
    >
      Akun Satgas Kab/Kota
    </h2>
    <p style={{ margin: '24px 0 0', fontSize: 36, color: muted }}>Dari registrasi sampai pengajuan terkirim.</p>
    <div style={{ display: 'flex', gap: 28, marginTop: 110 }}>
      <FlowItem n="01" label="Buka Portal Satgas" />
      <FlowItem n="02" label="Isi form registrasi" />
      <FlowItem n="03" label="Registrasi berhasil" />
      <FlowItem n="04" label="Login" />
      <FlowItem n="05" label="Isi SK & anggota" />
      <FlowItem n="06" label="Kirim pengajuan" />
      <FlowItem n="07" label="Hasil verifikasi" />
    </div>
    <PageNo />
  </div>
);

const BukaPortal: Page = () => (
  <div style={fill}>
    <StepHeader n="01" title="Buka laman, klik Portal Satgas" sub={PROD} />
    <ShotArea>
      <Browser src={shotBeranda} path="/">
        <Highlight x1={1400} y1={10} x2={1568} y2={67} label="Klik Portal Satgas" place="bottom" align="end" />
      </Browser>
    </ShotArea>
  </div>
);

const HalamanPortal: Page = () => (
  <div style={fill}>
    <StepHeader
      n="01"
      title="Halaman pendaftaran"
      sub="Form Daftar Akun Satgas PTK"
      aside={<InfoNote>Cukup 1 perwakilan dari tiap Dinas yang mendaftar</InfoNote>}
    />
    <ShotArea>
      <Browser src={shotPortal} path="/pengumpulan-akun">
        <Highlight x1={26} y1={92} x2={1574} y2={708} />
      </Browser>
    </ShotArea>
  </div>
);

const IsiForm: Page = () => (
  <div style={fill}>
    <StepHeader
      n="02"
      title="Isi form registrasi"
      sub="Kirim Registrasi → Ya, Kirim"
      aside={<InfoNote>Diisi oleh perwakilan Dinas Pendidikan Kab/Kota</InfoNote>}
    />
    <ShotArea>
      <Browser src={shotForm} path="/pengumpulan-akun">
        <Highlight x1={45} y1={285} x2={1555} y2={321} label="Pilih Dinas Kab/Kota" place="top" align="end" />
        <Highlight x1={45} y1={591} x2={1555} y2={639} label="Kirim Registrasi" place="inside" />
      </Browser>
    </ShotArea>
  </div>
);

const RegistrasiBerhasil: Page = () => (
  <div style={fill}>
    <StepHeader n="03" title="Registrasi berhasil" sub="Lanjut ke halaman login" />
    <ShotArea>
      <Browser src={shotBerhasil} path="/pengumpulan-akun">
        <Highlight x1={700} y1={459} x2={900} y2={519} label="Klik Masuk Sekarang" place="right" />
      </Browser>
    </ShotArea>
  </div>
);

const Login: Page = () => (
  <div style={fill}>
    <StepHeader n="04" title="Login" sub="Pakai username & password yang baru dibuat" />
    <ShotArea>
      <Browser src={shotLogin} path="/masuk-satgas">
        <Highlight x1={926} y1={328} x2={1340} y2={522} label="Username + password" place="left" />
      </Browser>
    </ShotArea>
  </div>
);

const AlertSk: Page = () => (
  <div style={fill}>
    <StepHeader n="05" title="Muncul peringatan isi SK" sub="Pengajuan belum dikirim — klik OK untuk lanjut" />
    <ShotArea>
      <Browser src={shotAlertSk} path="/pengumpulan-akun/form/registrasi-satgas">
        <Highlight x1={760} y1={561} x2={840} y2={625} label="Klik OK" place="right" />
      </Browser>
    </ShotArea>
  </div>
);

const SkAnggota: Page = () => (
  <div style={fill}>
    <StepHeader n="05" title="Upload SK & tambah anggota" sub="SK format PDF · maks. 6 akun anggota" />
    <ShotArea>
      <Browser src={shotSkAnggota} path="/pengumpulan-akun/form/registrasi-satgas">
        <Highlight x1={340} y1={516} x2={1550} y2={563} label="1  Upload SK Penetapan" place="top" align="end" />
        <Highlight x1={1404} y1={567} x2={1549} y2={611} label="2  Tambah anggota" place="left" />
        <Highlight x1={340} y1={791} x2={1550} y2={840} label="3  Kirim Pengajuan" place="inside" />
      </Browser>
    </ShotArea>
  </div>
);

const KirimPengajuan: Page = () => (
  <div style={fill}>
    <StepHeader n="06" title="Kirim pengajuan" sub="Konfirmasi, lalu muncul notifikasi Berhasil!" />
    <ShotArea>
      <Browser src={shotKonfirmasi} path="/pengumpulan-akun/form/registrasi-satgas">
        <Highlight x1={697} y1={542} x2={815} y2={600} label="Klik Ya, kirim" place="left" />
      </Browser>
    </ShotArea>
  </div>
);

const MenungguVerifikasi: Page = () => (
  <div style={fill}>
    <StepHeader n="06" title="Menunggu verifikasi" sub="Kotak kuning = sedang diverifikasi Kementerian" />
    <ShotArea>
      <Browser src={shotStatus} path="/pengumpulan-akun/form/registrasi-satgas">
        <Highlight x1={344} y1={441} x2={1546} y2={684} />
        <Highlight x1={344} y1={706} x2={1546} y2={789} />
      </Browser>
    </ShotArea>
  </div>
);

const BatalkanPengajuan: Page = () => (
  <div style={fill}>
    <StepHeader
      n="06"
      title="Ada kesalahan data?"
      sub="Klik Batalkan Pengajuan"
      aside={<InfoNote>Hanya bisa selama pengajuan belum diverifikasi</InfoNote>}
    />
    <ShotArea>
      <Browser src={shotStatus} path="/pengumpulan-akun/form/registrasi-satgas">
        <Highlight x1={1309} y1={725} x2={1532} y2={770} label="Batalkan Pengajuan" place="bottom" align="end" />
      </Browser>
    </ShotArea>
  </div>
);

const KonfirmasiBatal: Page = () => (
  <div style={fill}>
    <StepHeader n="06" title="Konfirmasi pembatalan" sub="Data anggota dihapus, form bisa diisi ulang" />
    <ShotArea>
      <Browser src={shotBatal} path="/pengumpulan-akun/form/registrasi-satgas">
        <Highlight x1={785} y1={596} x2={927} y2={649} label="Klik Ya, batalkan" place="bottom" />
      </Browser>
    </ShotArea>
  </div>
);

const HasilVerifikasi: Page = () => (
  <div style={{ ...fill, padding: '0 160px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
    <div style={{ fontSize: 30, fontWeight: 700, color: 'var(--osd-accent)', letterSpacing: '0.16em' }}>LANGKAH 07</div>
    <h2
      style={{
        margin: '24px 0 0',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 96,
        fontWeight: 800,
        lineHeight: 1.1,
        letterSpacing: '-0.02em',
      }}
    >
      Hasil verifikasi
    </h2>
    <div style={{ display: 'flex', gap: 48, marginTop: 80 }}>
      <OutcomeCard tone="#c0392b" title="Ditolak" points={['Baca alasan penolakan', 'Perbaiki, lalu ajukan ulang']} />
      <OutcomeCard tone="#1f8a4c" title="Disetujui" points={['Akun anggota aktif', 'Bisa ganti akun anggota']} />
    </div>
    <PageNo />
  </div>
);

const Ditolak: Page = () => (
  <div style={fill}>
    <StepHeader n="07" title="Jika ditolak" sub="Alasan penolakan tampil di atas form" />
    <ShotArea>
      <Browser src={shotDitolak} path="/pengumpulan-akun/form/registrasi-satgas">
        <Highlight x1={344} y1={489} x2={1546} y2={602} />
      </Browser>
    </ShotArea>
  </div>
);

const AjukanUlang: Page = () => (
  <div style={fill}>
    <StepHeader n="07" title="Ajukan ulang" sub="Upload SK baru, cek data anggota, lalu kirim" />
    <ShotArea>
      <Browser src={shotAjukanUlang} path="/pengumpulan-akun/form/registrasi-satgas">
        <Highlight x1={344} y1={433} x2={1546} y2={476} label="1  Upload SK baru" place="top" align="end" />
        <Highlight x1={344} y1={743} x2={1546} y2={790} label="2  Kirim Ulang Pengajuan" place="inside" />
      </Browser>
    </ShotArea>
  </div>
);

const Disetujui: Page = () => (
  <div style={fill}>
    <StepHeader
      n="07"
      title="Jika disetujui"
      sub="Akun aktif · password default anggota tampil"
      aside={<InfoNote>Ganti akun hanya oleh perwakilan (ketua)</InfoNote>}
    />
    <ShotArea>
      <Browser src={shotDisetujui} path="/pengumpulan-akun/form/registrasi-satgas">
        <Highlight {...WIDE} x1={1214} y1={296} x2={1288} y2={594} />
        <Highlight {...WIDE} x1={1448} y1={412} x2={1684} y2={594} />
        <Highlight {...WIDE} x1={1692} y1={428} x2={1856} y2={578} label="Ganti Akun" place="bottom" align="end" />
      </Browser>
    </ShotArea>
  </div>
);

const GantiAkun: Page = () => (
  <div style={fill}>
    <StepHeader
      n="07"
      title="Ganti akun anggota"
      sub="Alasan, SK baru, dan data pengganti"
      aside={<InfoNote>Akun lama tetap aktif sampai penggantian disetujui</InfoNote>}
    />
    <ShotArea>
      <Browser src={shotGantiAkun} path="/pengumpulan-akun/form/registrasi-satgas">
        <Highlight {...WIDE} x1={1105} y1={782} x2={1349} y2={829} label="Ajukan Penggantian" place="top" align="end" />
      </Browser>
    </ShotArea>
  </div>
);

/* ---------- Modul 02 · Kelola Aduan ---------- */

const KELOLA = '/kelola-pengaduan';
const FORM_ADUAN = '/kelola-pengaduan/form/…?tipe=pengaduan';

const JenisCard = ({ label, sub }: { label: string; sub: string }) => (
  <div
    style={{
      flex: 1,
      borderRadius: 'var(--osd-radius)',
      border: `2px solid ${line}`,
      padding: '36px 36px',
      background: '#fff',
    }}
  >
    <div style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>{label}</div>
    <div style={{ marginTop: 12, fontSize: 26, color: muted, lineHeight: 1.4 }}>{sub}</div>
  </div>
);

const StatusCard = ({ tone, title, line1, line2 }: { tone: string; title: string; line1: string; line2: string }) => (
  <div
    style={{
      flex: 1,
      borderRadius: 'var(--osd-radius)',
      border: `2px solid ${line}`,
      borderTop: `10px solid ${tone}`,
      padding: '40px 40px',
    }}
  >
    <div style={{ fontSize: 44, fontWeight: 800, color: tone, lineHeight: 1.15 }}>{title}</div>
    <div style={{ marginTop: 28, fontSize: 30, lineHeight: 1.5 }}>{line1}</div>
    <div style={{ marginTop: 8, fontSize: 30, lineHeight: 1.5, color: muted }}>{line2}</div>
  </div>
);

const ModulKelolaAduan: Page = () => (
  <div style={{ ...fill, padding: '0 160px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
    <div style={{ fontSize: 30, fontWeight: 700, color: 'var(--osd-accent)', letterSpacing: '0.16em' }}>
      MODUL 02
    </div>
    <h2
      style={{
        margin: '24px 0 0',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 112,
        fontWeight: 800,
        lineHeight: 1.1,
        letterSpacing: '-0.02em',
      }}
    >
      Kelola Aduan
    </h2>
    <p style={{ margin: '24px 0 0', fontSize: 36, color: muted }}>
      Satgas Kab/Kota menangani aduan dari wilayahnya.
    </p>
    <div style={{ display: 'flex', gap: 28, marginTop: 110 }}>
      <FlowItem n="01" label="Dashboard" />
      <FlowItem n="02" label="Menu Kelola Aduan" />
      <FlowItem n="03" label="Kunci aduan" />
      <FlowItem n="04" label="Isi tindak lanjut" />
      <FlowItem n="05" label="Pilih status" />
    </div>
    <PageNo />
  </div>
);

const SatuMekanisme: Page = () => (
  <div style={{ ...fill, padding: '0 160px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
    <div style={{ fontSize: 30, fontWeight: 700, color: 'var(--osd-accent)', letterSpacing: '0.16em' }}>
      4 JENIS PENGADUAN
    </div>
    <h2
      style={{
        margin: '24px 0 0',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 88,
        fontWeight: 800,
        lineHeight: 1.1,
        letterSpacing: '-0.02em',
      }}
    >
      Cara penanganannya <span style={{ color: 'var(--osd-accent)' }}>sama</span>
    </h2>
    <div style={{ display: 'flex', gap: 32, marginTop: 72 }}>
      <JenisCard label="Pengaduan PTK" sub="Diajukan PTK sendiri" />
      <JenisCard label="Keluarga" sub="Diajukan keluarga PTK" />
      <JenisCard label="Pihak Kuasa" sub="Diwakilkan pihak kuasa" />
      <JenisCard label="Sekelompok PTK" sub="Lebih dari satu PTK" />
    </div>
    <div style={{ marginTop: 64 }}>
      <InfoNote>Contoh di modul ini memakai Pengaduan PTK</InfoNote>
    </div>
    <PageNo />
  </div>
);

const Dashboard: Page = () => (
  <div style={fill}>
    <StepHeader n="01" title="Dashboard" sub="Setelah login, klik menu Kelola Aduan" />
    <ShotArea>
      <Browser src={shotDashboard} path="/dashboard">
        <Highlight x1={329} y1={612} x2={724} y2={882} label="Jumlah aduan" place="top" align="start" />
        <Highlight x1={18} y1={340} x2={272} y2={386} />
      </Browser>
    </ShotArea>
  </div>
);

const PortalAduan: Page = () => (
  <div style={fill}>
    <StepHeader
      n="02"
      title="Pilih jenis aduan"
      sub="Klik Lihat Data pada jenis aduan"
      aside={<InfoNote>Langkah berikutnya sama untuk ke-4 jenis</InfoNote>}
    />
    <ShotArea>
      <Browser src={shotPortalAduan} path="/kelola-pengaduan/portal">
        <Highlight x1={318} y1={216} x2={1572} y2={508} />
        <Highlight x1={344} y1={439} x2={586} y2={482} label="Lihat Data" place="bottom" align="start" />
      </Browser>
    </ShotArea>
  </div>
);

const DaftarAduan: Page = () => (
  <div style={fill}>
    <StepHeader
      n="03"
      title="Daftar aduan masuk"
      sub="Aduan dari wilayah Kab/Kota Anda"
      aside={<InfoNote>Kunci maks. 3 hari kerja sejak aduan diajukan</InfoNote>}
    />
    <ShotArea>
      <Browser src={shotDaftarAduan} path={`${KELOLA}?tipe=pengaduan`}>
        <Highlight {...WIDE} x1={404} y1={496} x2={664} y2={548} label="Tenggat kunci" place="bottom" align="start" />
        <Highlight {...WIDE} x1={1748} y1={473} x2={1800} y2={521} label="Kunci aduan" place="bottom" align="end" />
      </Browser>
    </ShotArea>
  </div>
);

const KunciAduan: Page = () => (
  <div style={fill}>
    <StepHeader n="03" title="Kunci aduan" sub="Aduan ditangani atas nama Anda" />
    <ShotArea>
      <Browser src={shotKunci} path={`${KELOLA}?tipe=pengaduan`}>
        <Highlight {...WIDE} x1={854} y1={651} x2={979} y2={707} label="Klik Ya, Kunci!" place="left" />
      </Browser>
    </ShotArea>
  </div>
);

const AduanTerkunci: Page = () => (
  <div style={fill}>
    <StepHeader n="03" title="Aduan terkunci" sub="Status berubah, tombol Tindak Lanjut muncul" />
    <ShotArea>
      <Browser src={shotTerkunci} path={`${KELOLA}?tipe=pengaduan`}>
        <Highlight {...WIDE} x1={1472} y1={474} x2={1666} y2={524} />
        <Highlight {...WIDE} x1={1681} y1={473} x2={1733} y2={521} label="Tindak Lanjut" place="bottom" align="end" />
      </Browser>
    </ShotArea>
  </div>
);

const DetailAduan: Page = () => (
  <div style={fill}>
    <StepHeader n="04" title="Pelajari data aduan" sub="Data pengaduan & identitas pengadu (hanya baca)" />
    <ShotArea>
      <Browser src={shotDetailAduan} path={FORM_ADUAN}>
        <Highlight {...WIDE} x1={336} y1={280} x2={1874} y2={704} />
        <Highlight {...WIDE} x1={336} y1={744} x2={1874} y2={1020} />
      </Browser>
    </ShotArea>
  </div>
);

const TindakLanjut: Page = () => (
  <div style={fill}>
    <StepHeader n="04" title="Isi tindak lanjut" sub="Lengkapi semua isian, lalu Simpan Draft" />
    <ShotArea>
      <Browser src={shotTindakLanjut} path={FORM_ADUAN}>
        <Highlight {...WIDE} x1={320} y1={405} x2={1884} y2={447} label="1  Metode komunikasi" place="top" align="end" />
        <Highlight {...WIDE} x1={850} y1={462} x2={1884} y2={700} label="2  Kesimpulan" place="inside" />
        <Highlight {...WIDE} x1={850} y1={713} x2={1884} y2={951} label="3  Rekomendasi & tindak lanjut" place="inside" />
        <Highlight {...WIDE} x1={314} y1={955} x2={1896} y2={996} label="4  Simpan Draft" place="inside" />
      </Browser>
    </ShotArea>
  </div>
);

const SuratRekomendasi: Page = () => (
  <div style={fill}>
    <StepHeader
      n="04"
      title="Unduh Surat Rekomendasi"
      sub="Tombol muncul setelah draft tersimpan"
      aside={<InfoNote>Dokumen pendukung tindak lanjut aduan</InfoNote>}
    />
    <ShotArea>
      <Browser src={shotPilihStatus} path={FORM_ADUAN}>
        <Highlight {...WIDE} x1={712} y1={673} x2={1498} y2={718} label="Klik untuk unduh" place="left" />
      </Browser>
    </ShotArea>
  </div>
);

const SuratRekomendasiPdf: Page = () => (
  <div style={fill}>
    <StepHeader n="04" title="Surat Rekomendasi Satgas" sub="Terbuka sebagai PDF di tab baru, siap diunduh" />
    <ShotArea>
      <Browser src={shotSuratRekomendasi} path={`${KELOLA}/export-surat-rekomendasi/…`}>
        <Highlight x1={600} y1={100} x2={1300} y2={190} />
        <Highlight x1={1480} y1={10} x2={1512} y2={46} label="Unduh" place="bottom" align="end" />
      </Browser>
    </ShotArea>
  </div>
);

const PilihStatus: Page = () => (
  <div style={fill}>
    <StepHeader n="05" title="Pilih status penanganan" sub="Isi setelah penanganan pengaduan telah dilakukan (di luar sistem)" />
    <ShotArea>
      <Browser src={shotPilihStatus} path={FORM_ADUAN}>
        <Highlight {...WIDE} x1={850} y1={798} x2={1885} y2={841} label="1  Upload keputusan (PDF, maks. 2 MB)" place="inside" />
        <Highlight {...WIDE} x1={780} y1={970} x2={1430} y2={1015} label="2  Pilih status" place="right" />
      </Browser>
    </ShotArea>
  </div>
);

const TigaStatus: Page = () => (
  <div style={{ ...fill, padding: '0 160px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
    <div style={{ fontSize: 30, fontWeight: 700, color: 'var(--osd-accent)', letterSpacing: '0.16em' }}>LANGKAH 05</div>
    <h2
      style={{
        margin: '24px 0 0',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 96,
        fontWeight: 800,
        lineHeight: 1.1,
        letterSpacing: '-0.02em',
      }}
    >
      Tiga pilihan status
    </h2>
    <div style={{ display: 'flex', gap: 36, marginTop: 80 }}>
      <StatusCard tone="#1f8a4c" title="Selesai" line1="Aduan tuntas di Kab/Kota" line2="Cukup PDF keputusan" />
      <StatusCard tone="#c0392b" title="Ditolak" line1="Wajib pilih kategori" line2="Mis. laporan tidak lengkap" />
      <StatusCard tone="#0b6bb5" title="Ke Kementerian" line1="Wajib isi laporan" line2="Pengadu yang meneruskan" />
    </div>
    <PageNo />
  </div>
);

const StatusDitolak: Page = () => (
  <div style={fill}>
    <StepHeader n="05" title="Jika ditolak" sub="Pilih kategori alasan penolakan" />
    <ShotArea>
      <Browser src={shotStatusTolak} path={FORM_ADUAN}>
        <Highlight {...WIDE} x1={917} y1={671} x2={1058} y2={716} />
        <Highlight {...WIDE} x1={342} y1={856} x2={1868} y2={906} label="Kategori laporan" place="top" align="end" />
      </Browser>
    </ShotArea>
  </div>
);

const StatusEskalasi: Page = () => (
  <div style={fill}>
    <StepHeader n="05" title="Perlu penanganan Kementerian" sub="Tulis laporan untuk Satgas Kementerian" />
    <ShotArea>
      <Browser src={shotStatusEskalasi} path={FORM_ADUAN}>
        <Highlight {...WIDE} x1={1056} y1={456} x2={1430} y2={501} />
        <Highlight {...WIDE} x1={342} y1={642} x2={1868} y2={904} label="Laporan pengaduan" place="inside" />
      </Browser>
    </ShotArea>
  </div>
);

const KonfirmasiStatus: Page = () => (
  <div style={fill}>
    <StepHeader
      n="05"
      title="Konfirmasi"
      sub="Klik Konfirmasi, lalu Ya, Konfirmasi"
      aside={<InfoNote>Pengadu menerima email perubahan status</InfoNote>}
    />
    <ShotArea>
      <Browser src={shotKonfirmasiStatus} path={FORM_ADUAN}>
        <Highlight {...WIDE} x1={924} y1={634} x2={1083} y2={688} label="Ya, Konfirmasi" place="right" />
      </Browser>
    </ShotArea>
  </div>
);

const AduanSelesai: Page = () => (
  <div style={fill}>
    <StepHeader n="05" title="Status diperbarui" sub="Contoh: Diselesaikan Satgas Kabupaten" />
    <ShotArea>
      <Browser src={shotAduanSelesai} path={`${KELOLA}?tipe=pengaduan`}>
        <Highlight {...WIDE} x1={1512} y1={473} x2={1712} y2={524} />
      </Browser>
    </ShotArea>
  </div>
);

export const meta: SlideMeta = {
  title: 'Perlindungan PTK',
  createdAt: '2026-12-11T07:52:35.556Z',
};

export default [
  Cover,
  ModulAkunSatgas,
  BukaPortal,
  HalamanPortal,
  IsiForm,
  RegistrasiBerhasil,
  Login,
  AlertSk,
  SkAnggota,
  KirimPengajuan,
  MenungguVerifikasi,
  BatalkanPengajuan,
  KonfirmasiBatal,
  HasilVerifikasi,
  Ditolak,
  AjukanUlang,
  Disetujui,
  GantiAkun,
  ModulKelolaAduan,
  SatuMekanisme,
  Dashboard,
  PortalAduan,
  DaftarAduan,
  KunciAduan,
  AduanTerkunci,
  DetailAduan,
  TindakLanjut,
  SuratRekomendasi,
  SuratRekomendasiPdf,
  PilihStatus,
  TigaStatus,
  StatusDitolak,
  StatusEskalasi,
  KonfirmasiStatus,
  AduanSelesai,
] satisfies Page[];
