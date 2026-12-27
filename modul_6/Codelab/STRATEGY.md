# Strategi Vibe Coding Modul 6 (OpenCode)

**Alur:** Pahami → Spesifikasi → Implementasi satu bagian → Audit → Uji

**Aturan main**
- Satu prompt, satu tujuan. Jangan minta semua codelab sekaligus.
- Template aslab tetap jadi dasar.
- Baca diff sebelum menerima perubahan.
- Catat hasil tiap langkah untuk refleksi.

---

## Prompt 0: Siapkan proyek
```text
Siapkan proyek Expo baru di folder modul_6/Codelab (expo-router, TypeScript).
Pasang dengan `npx expo install`: expo-notifications expo-device expo-constants expo-clipboard.
Salin template dari https://github.com/cookedRay03/asset.praktikumMobile.2024/tree/main/module6
tanpa mengubah isinya:
- code1.ts -> lib/codelab1.ts
- code2.ts -> lib/codelab2.ts
- code3.ts -> lib/notificationService.ts
- code4.tsx -> app/local.tsx
- code5.tsx -> app/push.tsx
- code6.tsx -> app/_layout.tsx
Buat app/index.tsx berisi menu ke /local dan /push.
Jangan isi bagian kosong (___ atau ???). Itu tugas saya.
```

## Codelab 1: Notifikasi terjadwal

**1A. Pahami**
```text
Baca lib/codelab1.ts. Jelaskan struktur content dan trigger, dan bedanya
trigger sekali jalan dengan trigger berulang. Cek dokumentasi Expo sesuai
versi SDK di package.json. Jangan ubah kode.
```
**1B. Implementasi**
```text
Di function scheduleFiveSecondNotification (lib/codelab1.ts), lengkapi HANYA
bagian trigger agar jadi alarm harian pada jam tertentu.
Jangan ubah content, nama function, atau file lain.
Jelaskan alasan tiap property sebelum menulis kode. Jika ada property di
template yang tidak sesuai dokumentasi, beri tahu saya.
```
**1C. Audit**
```text
Jalankan npx tsc --noEmit. Cek tipe trigger, property waktu, dan pengulangan
terhadap type definition expo-notifications yang terpasang. Laporkan saja.
```
**1D. Uji**
```text
Tambahkan satu tombol sementara di app/local.tsx untuk memanggil function
Codelab 1, lengkap dengan permintaan izin notifikasi. Beri tahu cara mengujinya
tanpa menunggu sehari.
```

## Codelab 2: Batalkan notifikasi

**2A. Pahami**
```text
Baca lib/codelab2.ts. Jelaskan alur notificationId dari penjadwalan sampai
pembatalan. Apa yang terjadi jika ID tidak disimpan? Jangan ubah kode.
```
**2B. Implementasi**
```text
Lengkapi HANYA pemanggilan API di completeMissionAndCancelAlert.
Batalkan notifikasi tertentu saja, bukan semua. Jangan ubah penjadwalan atau UI.
Jelaskan fungsi API-nya dulu.
```
**2C. Uji**
```text
Tambahkan tombol sementara Start Mission dan Complete Mission di app/local.tsx.
Beri saya langkah uji dengan waktu trigger diperpendek.
```

## Codelab 3: Routing dari payload

**3A. Analisis**
```text
Baca app/_layout.tsx. Jelaskan alur Notification -> Response -> Payload ->
screen -> Router untuk foreground, background, dan cold start. Modul meminta
function routeToMissionScreen: apakah sudah ada di template? Jangan ubah kode.
```
**3B. Spesifikasi** (isi dulu dengan kata-katamu)
```text
Ini spesifikasi saya untuk routeToMissionScreen:
- Input: ...
- Jika payload punya screen: ...
- Jika screen kosong: ...
- Jika screen tidak dikenal: ...
- Berlaku saat: ...
Cari celah atau kasus yang terlewat. Jangan tulis kode.
```
**3C. Implementasi**
```text
Buat routeToMissionScreen di app/_layout.tsx sesuai spesifikasi di atas.
Pakai function itu di jalur cold start dan response listener. Pertahankan
struktur template dan cleanup listener.
```
**3D. Code review**
```text
Review perubahan tadi: API yang deprecated, routing ganda saat cold start,
route yang tidak ada, dan kebocoran listener. Laporkan temuan dulu.
```
**3E. Uji pemahaman**
```text
Beri saya 5 pertanyaan seperti aslab tentang routeToMissionScreen, satu per
satu. Nilai jawaban saya. Jangan beri jawaban sebelum saya mencoba.
```

## Jika error
```text
Error: [tempel pesan lengkap]
Langkah: [apa yang saya lakukan]
Perangkat: [Expo Go / development build, versi Android]
Jelaskan penyebabnya dulu, lalu usulkan perbaikan terkecil.
```

## Matriks uji Codelab 3
| Kondisi | Payload | Harapan | Hasil |
|---|---|---|---|
| Foreground | `{"screen":"/push"}` | Layar Push | |
| Background | `{"screen":"/local"}` | Layar Local | |
| Cold start | `{"screen":"/push"}` | Layar Push | |
| Tanpa screen | `{}` | Beranda | |
| Screen salah | `{"screen":"/xyz"}` | Beranda | |

Uji dengan notifikasi lokal (ubah `data` sementara). Cold start di Expo Go bisa tidak akurat; pakai development build jika hasilnya aneh.

---

# VIBE CODING REFLECTION

**1. Strategi**
Draf, sesuaikan dengan yang benar-benar kamu lakukan:
> Saya memakai OpenCode bertahap: memahami kode, menulis spesifikasi, meminta implementasi satu bagian, mengaudit, lalu menguji di perangkat.

**2. Prompt utama**
> ...

**3. Evaluasi** (dokumentasi, `tsc`, hasil uji)
> ...

**4. Debugging** (kesalahan AI, cara menemukan, cara memperbaiki)
> ...

**5. Pemahaman `routeToMissionScreen`** (bahasamu sendiri)
> ...