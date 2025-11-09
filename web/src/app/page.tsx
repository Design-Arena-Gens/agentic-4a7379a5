"use client";

import { useMemo } from "react";

export default function Home() {
  const today = useMemo(() => {
    const d = new Date();
    return d.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }, []);

  return (
    <div className="min-h-screen w-full bg-white">
      {/* Top bar */}
      <div className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
          <div className="text-sm font-medium text-zinc-700">
            Laporan Ekspor Banyuwangi
          </div>
          <button
            className="no-print inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-800 shadow-sm hover:bg-zinc-50"
            onClick={() => window.print()}
          >
            Cetak / Simpan PDF
          </button>
        </div>
      </div>

      {/* Cover */}
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-zinc-900">
          Laporan 30 Halaman: 5 Produk Potensial Ekspor Kabupaten Banyuwangi
        </h1>
        <p className="mt-3 text-zinc-600">
          Konsultan Ekspor Virtual ? Tanggal: {today}
        </p>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-700">
          Laporan ini menyajikan analisis komprehensif terhadap lima produk
          unggulan Kabupaten Banyuwangi yang memiliki potensi tinggi untuk
          memasuki pasar internasional. Untuk setiap produk, laporan
          memaparkan HS code, dokumen ekspor yang diperlukan, perizinan dan
          legalitas usaha, negara tujuan sasaran, serta model bisnis yang
          disarankan.
        </p>
      </section>

      {/* Daftar Isi */}
      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-2xl font-semibold">Daftar Isi</h2>
        <ol className="mt-4 grid gap-1 text-zinc-700 sm:grid-cols-2">
          <li><a href="#ringkasan" className="hover:underline">1. Ringkasan Eksekutif</a></li>
          <li><a href="#metodologi" className="hover:underline">2. Metodologi & Ruang Lingkup</a></li>
          <li><a href="#profil" className="hover:underline">3. Sekilas Profil Ekonomi Banyuwangi</a></li>
          <li><a href="#produk1" className="hover:underline">4. Kopi Arabika Ijen?Raung (HS 0901)</a></li>
          <li><a href="#produk2" className="hover:underline">5. Biji Kakao Fermentasi (HS 1801)</a></li>
          <li><a href="#produk3" className="hover:underline">6. Udang Vannamei Beku (HS 0306.17)</a></li>
          <li><a href="#produk4" className="hover:underline">7. Buah Naga Merah Segar (HS 0810.90)</a></li>
          <li><a href="#produk5" className="hover:underline">8. Minyak Atsiri Cengkeh (HS 3301.25)</a></li>
          <li><a href="#lampiran" className="hover:underline">9. Lampiran: Daftar Dokumen & Checklist Ekspor</a></li>
        </ol>
      </section>

      {/* Ringkasan Eksekutif */}
      <section id="ringkasan" className="mx-auto max-w-5xl px-6 py-10 border-t">
        <h2 className="text-2xl font-semibold">Ringkasan Eksekutif</h2>
        <div className="mt-4 space-y-4 text-zinc-800 leading-7">
          <p>
            Banyuwangi memiliki kombinasi sumber daya alam, agroklimat, dan
            infrastruktur logistik yang mendukung pengembangan produk ekspor.
            Laporan ini merekomendasikan lima komoditas prioritas: kopi Arabika
            Ijen?Raung, biji kakao fermentasi, udang vannamei beku, buah naga
            merah segar, dan minyak atsiri cengkeh. Kelima komoditas ini dipilih
            berdasarkan daya saing bahan baku lokal, tren permintaan global,
            persyaratan regulasi yang dapat dipenuhi, serta peluang diferensiasi
            nilai tambah.
          </p>
          <ul className="list-disc pl-5">
            <li>
              <span className="font-semibold">Fokus regulasi:</span> HS code
              dan klasifikasi, dokumen ekspor (PEB, COO/SKA, invoice, packing
              list, BL/AWB, asuransi), sertifikasi mutu/keamanan pangan
              (HACCP/ISO, NKV, phytosanitary), dan perizinan usaha (NIB OSS,
              NIK DJBC, izin edar BPOM/PIRT, Halal).
            </li>
            <li>
              <span className="font-semibold">Arah pasar:</span> Amerika
              Serikat, Uni Eropa, Jepang, Tiongkok/Hong Kong, Asia Tenggara,
              dan Timur Tengah?disesuaikan per produk.
            </li>
            <li>
              <span className="font-semibold">Model bisnis:</span> ekspor
              langsung melalui agregator koperasi/klaster, kemitraan OEM/private
              label, dan distribusi B2B melalui marketplace internasional.
            </li>
          </ul>
        </div>
      </section>

      {/* Metodologi */}
      <section id="metodologi" className="mx-auto max-w-5xl px-6 py-10 border-t">
        <h2 className="text-2xl font-semibold">Metodologi & Ruang Lingkup</h2>
        <p className="mt-4 text-zinc-800 leading-7">
          Analisis menggabungkan tinjauan regulasi ekspor Indonesia, tren
          permintaan global, benchmark kompetitor, serta kesesuaian standar
          teknis negara tujuan. Informasi HS code merujuk pada Harmonized System
          6-digit yang lazim digunakan secara internasional, dilengkapi contoh
          subpos terkait. Dokumen/izin disusun mengikuti praktik ekspor di
          Indonesia melalui OSS dan sistem Bea Cukai (CEISA).
        </p>
      </section>

      {/* Profil Ekonomi */}
      <section id="profil" className="mx-auto max-w-5xl px-6 py-10 border-t">
        <h2 className="text-2xl font-semibold">Sekilas Profil Ekonomi Banyuwangi</h2>
        <p className="mt-4 text-zinc-800 leading-7">
          Banyuwangi menonjol pada agrokomoditas (kopi, kakao, hortikultura),
          perikanan budidaya (udang), dan tanaman rempah (cengkeh). Akses
          logistik melalui pelabuhan di Jawa Timur dan bandara memperkuat
          konektivitas. Ketersediaan lahan, tenaga kerja, serta berkembangnya
          ekosistem koperasi/UMKM menjadi modal dalam pengembangan ekspor.
        </p>
      </section>

      {/* Produk 1: Kopi */}
      <section id="produk1" className="mx-auto max-w-5xl px-6 py-12 border-t">
        <h2 className="text-2xl font-semibold">1) Kopi Arabika Ijen?Raung</h2>
        <p className="mt-2 text-zinc-600">HS utama: 0901 (Coffee)</p>
        <div className="mt-6 space-y-6">
          <div>
            <h3 className="text-xl font-semibold">HS Code & Klasifikasi</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>0901.11: Kopi tidak disangrai, tidak dihilangkan kafeinnya.</li>
              <li>0901.12: Kopi tidak disangrai, dihilangkan kafeinnya.</li>
              <li>0901.21: Kopi disangrai, tidak dihilangkan kafeinnya.</li>
              <li>0901.22: Kopi disangrai, dihilangkan kafeinnya.</li>
              <li>0901.90: Campuran/ekstrak kopi (aplikatif untuk produk olahan).</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Dokumen Ekspor Diperlukan</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>PEB (Pemberitahuan Ekspor Barang) melalui CEISA DJBC.</li>
              <li>Commercial Invoice, Packing List, Sales Contract.</li>
              <li>Bill of Lading/Air Waybill, Polis Asuransi (CIF/CIP).</li>
              <li>COO/SKA (mis. Form D ATIGA, RCEP, atau non-preferensial).</li>
              <li>Phytosanitary Certificate untuk green bean; Fumigasi bila diperlukan.</li>
              <li>Certificate of Analysis (kadar air, cacat, cupping score).</li>
              <li>Halal (pasar muslim), Organic/RA/FT (opsional untuk premium).</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Perizinan & Legalitas Usaha</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>NIB melalui OSS (memuat KBLI budidaya/pengolahan/perdagangan kopi).</li>
              <li>NIK Bea Cukai untuk akses kepabeanan dan ekspor.</li>
              <li>PIRT/BPOM untuk produk kopi olahan siap konsumsi.</li>
              <li>Sertifikasi mutu: HACCP/ISO 22000 untuk fasilitas pengolahan.</li>
              <li>Sertifikasi organik/RA/FT sesuai segmen pasar.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Negara Tujuan Sasaran</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>AS, Jerman, Italia: pasar specialty dan roastery.</li>
              <li>Jepang, Korea: premium single origin dan ready-to-drink.</li>
              <li>Timur Tengah: permintaan kopi arabika berkembang pesat.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Model Bisnis Disarankan</h3>
            <p className="mt-3 text-zinc-800 leading-7">
              Bentuk koperasi/klaster petani untuk konsolidasi volume, QC, dan
              traceability. Jual green bean specialty ke roaster global (FOB)
              dan kembangkan roasted private label (D2C B2B melalui marketplace
              internasional). Perkuat diferensiasi GI Ijen?Raung.
            </p>
          </div>
        </div>
      </section>

      {/* Produk 2: Kakao */}
      <section id="produk2" className="mx-auto max-w-5xl px-6 py-12 border-t">
        <h2 className="text-2xl font-semibold">2) Biji Kakao Fermentasi</h2>
        <p className="mt-2 text-zinc-600">HS utama: 1801 (Cocoa beans)</p>
        <div className="mt-6 space-y-6">
          <div>
            <h3 className="text-xl font-semibold">HS Code & Klasifikasi</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>1801.00: Biji kakao utuh/pecah, mentah atau kering.</li>
              <li>1802?1806: Turunan (butter, powder, pasta, cokelat olahan).</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Dokumen Ekspor Diperlukan</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>PEB, Commercial Invoice, Packing List, Sales Contract.</li>
              <li>BL/AWB, Asuransi, COO/SKA preferensial sesuai tujuan.</li>
              <li>Phytosanitary Certificate, Fumigasi (bila diminta).</li>
              <li>Certificate of Analysis (kadar air, tingkat fermentasi, mold).</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Perizinan & Legalitas Usaha</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>NIB (OSS) dan NIK DJBC.</li>
              <li>Standar mutu: HACCP/ISO 22000 untuk pengolahan.</li>
              <li>Program keberlanjutan (RA/UTZ/Fairtrade) untuk akses premium.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Negara Tujuan Sasaran</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>Malaysia, Singapura: hub penggilingan & perdagangan kakao.</li>
              <li>Belanda, Belgia, Jerman: industri cokelat Eropa.</li>
              <li>Jepang: permintaan cokelat premium stabil.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Model Bisnis Disarankan</h3>
            <p className="mt-3 text-zinc-800 leading-7">
              Koordinasi fermentasi terstandar di tingkat kelompok tani,
              kontrak pasok ke grinder/regional trader, dan pengembangan pasta
              kakao/bubuk untuk meningkatkan nilai tambah lokal.
            </p>
          </div>
        </div>
      </section>

      {/* Produk 3: Udang */}
      <section id="produk3" className="mx-auto max-w-5xl px-6 py-12 border-t">
        <h2 className="text-2xl font-semibold">3) Udang Vannamei Beku</h2>
        <p className="mt-2 text-zinc-600">HS utama: 0306.17 (Shrimps and prawns, frozen)</p>
        <div className="mt-6 space-y-6">
          <div>
            <h3 className="text-xl font-semibold">HS Code & Klasifikasi</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>0306.17: Udang/udang putih (Litopenaeus vannamei) beku.</li>
              <li>1605.21: Udang olahan yang diawetkan (nilai tambah lanjutan).</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Dokumen Ekspor Diperlukan</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>PEB, Commercial Invoice, Packing List, Sales Contract.</li>
              <li>BL/AWB, Asuransi, COO/SKA sesuai skema preferensial.</li>
              <li>Health Certificate/Kesrawan (unit berizin & terdaftar otoritas).</li>
              <li>HACCP, BAP/ASC (opsional) untuk kepercayaan pembeli.</li>
              <li>Residue monitoring compliance untuk pasar AS/UE/Jepang.</li>
              <li>Cold chain log sheet, suhu inti produk.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Perizinan & Legalitas Usaha</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>NIB (OSS) dan NIK DJBC.</li>
              <li>Unit pengolahan bersertifikat HACCP/ISO 22000; NKV untuk unit hewani.</li>
              <li>Registrasi/approval khusus bila ekspor ke UE/AS (nomor EU/USDA).</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Negara Tujuan Sasaran</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>AS, Jepang: pasar besar udang beku, standar mutu ketat.</li>
              <li>China/Hong Kong, Korea: volume tinggi, preferensi beragam.</li>
              <li>Uni Eropa: segmen bernilai tinggi dengan kepatuhan ketat.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Model Bisnis Disarankan</h3>
            <p className="mt-3 text-zinc-800 leading-7">
              Integrasi hulu?hilir: kemitraan tambak?unit pengolahan (IQF),
              kontrak jangka panjang dengan importir/distributor ritel HORECA,
              dan sertifikasi keberlanjutan untuk premium pricing.
            </p>
          </div>
        </div>
      </section>

      {/* Produk 4: Buah Naga */}
      <section id="produk4" className="mx-auto max-w-5xl px-6 py-12 border-t">
        <h2 className="text-2xl font-semibold">4) Buah Naga Merah Segar</h2>
        <p className="mt-2 text-zinc-600">HS utama: 0810.90 (Buah segar lainnya)</p>
        <div className="mt-6 space-y-6">
          <div>
            <h3 className="text-xl font-semibold">HS Code & Klasifikasi</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>0810.90: Buah naga segar (pitahaya) diklasifikasi sebagai buah lainnya.</li>
              <li>0811.x: Buah naga beku (bila diolah frozen puree/cubes).</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Dokumen Ekspor Diperlukan</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>PEB, Invoice, Packing List, Sales Contract.</li>
              <li>AWB/BL, Asuransi.
              </li>
              <li>Phytosanitary Certificate (karantina tumbuhan).</li>
              <li>Cold treatment / pest list compliance sesuai negara tujuan.</li>
              <li>COO/SKA (Form D, RCEP, atau lainnya).</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Perizinan & Legalitas Usaha</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>NIB (OSS) dan NIK DJBC.</li>
              <li>Registrasi kebun/packing house (GAP/GHP) bila disyaratkan.</li>
              <li>Sertifikasi organik/GlobalG.A.P. (opsional) untuk premium.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Negara Tujuan Sasaran</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>Singapura, Malaysia: kedekatan logistik, permintaan buah tropis.</li>
              <li>Hong Kong, UEA: segmen ritel premium dan HORECA.</li>
              <li>Australia/NZ: memungkinkan dengan kepatuhan fitosanitari ketat.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Model Bisnis Disarankan</h3>
            <p className="mt-3 text-zinc-800 leading-7">
              Konsolidasi panen melalui packing house berstandar, kontrak dengan
              importir ritel dan e-grocery lintas negara, jalur udara untuk
              freshness atau laut reefer untuk volume.
            </p>
          </div>
        </div>
      </section>

      {/* Produk 5: Minyak Atsiri Cengkeh */}
      <section id="produk5" className="mx-auto max-w-5xl px-6 py-12 border-t">
        <h2 className="text-2xl font-semibold">5) Minyak Atsiri Cengkeh</h2>
        <p className="mt-2 text-zinc-600">HS utama: 3301.25 (Clove bud oil)</p>
        <div className="mt-6 space-y-6">
          <div>
            <h3 className="text-xl font-semibold">HS Code & Klasifikasi</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>3301.25: Minyak cengkeh (utamanya minyak bunga cengkeh).</li>
              <li>2912.11: Eugenol (turunan fraksinasi ? nilai tambah lanjutan).</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Dokumen Ekspor Diperlukan</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>PEB, Invoice, Packing List, Sales Contract.</li>
              <li>BL/AWB, Asuransi, COO/SKA.</li>
              <li>Certificate of Analysis (GC-MS, kandungan eugenol, densitas).</li>
              <li>MSDS/Keamanan bahan, kemasan UN (jika dikategorikan bahan berbahaya).</li>
              <li>Fumigasi pallet kayu (ISPM 15) bila relevan.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Perizinan & Legalitas Usaha</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>NIB (OSS) dan NIK DJBC.</li>
              <li>Izin edar BPOM jika dipasarkan sebagai bahan pangan/obat tradisional.</li>
              <li>Standar mutu: ISO 9001/22000; Halal untuk pasar muslim.</li>
              <li>Registrasi bahan parfum/kosmetik tergantung yurisdiksi (UE/AS).</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Negara Tujuan Sasaran</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>India, AS: industri flavor & fragrance besar.</li>
              <li>Perancis, Inggris, Jerman: pusat industri parfum Eropa.</li>
              <li>UAE: hub distribusi parfum/kosmetik Timur Tengah.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Model Bisnis Disarankan</h3>
            <p className="mt-3 text-zinc-800 leading-7">
              Kemitraan hulu?destilasi dengan jaminan mutu dan konsistensi batch,
              kontrak pasok ke rumah parfum/flavor dan trader kimia, serta
              pengembangan fraksinasi eugenol untuk margin lebih tinggi.
            </p>
          </div>
        </div>
      </section>

      {/* Lampiran */}
      <section id="lampiran" className="mx-auto max-w-5xl px-6 py-12 border-t">
        <h2 className="text-2xl font-semibold">Lampiran: Daftar Dokumen & Checklist Ekspor</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold">Dokumen Inti</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>PEB (CEISA), Commercial Invoice, Packing List, Sales Contract.</li>
              <li>Bill of Lading/AWB, Asuransi (CIF/CIP), COO/SKA.</li>
              <li>Phytosanitary/Health Certificate sesuai komoditas.</li>
              <li>Certificate of Analysis/Mutu; Fumigasi bila diperlukan.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Legalitas Usaha</h3>
            <ul className="mt-3 list-disc pl-5 text-zinc-800 leading-7">
              <li>NIB (OSS), NPWP, NIK Bea Cukai.</li>
              <li>PIRT/BPOM/CPKB (produk pangan/olahan), NKV (bahan asal hewan).</li>
              <li>Halal, HACCP/ISO 22000, BAP/ASC/GlobalG.A.P. (opsional).</li>
            </ul>
          </div>
        </div>
        <p className="mt-6 text-sm text-zinc-600">
          Catatan: Kode HS di atas bersifat indikatif. Penetapan akhir mengikuti
          karakteristik barang dan ketentuan negara tujuan. Pastikan validasi HS
          dan persyaratan teknis dengan forwarder/konsultan kepabeanan.
        </p>
      </section>

      <footer className="mt-16 border-t">
        <div className="mx-auto max-w-5xl px-6 py-8 text-sm text-zinc-600">
          ? {new Date().getFullYear()} Konsultan Ekspor Virtual ? Laporan ini
          disusun untuk mendukung percepatan ekspor Banyuwangi.
        </div>
      </footer>
    </div>
  );
}
