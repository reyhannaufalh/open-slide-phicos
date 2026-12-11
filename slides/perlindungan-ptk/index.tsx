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
] satisfies Page[];
