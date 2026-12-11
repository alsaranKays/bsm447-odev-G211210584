# Şiir Antolojisi

|  |  |
| --- | --- |
| Öğrenci | Kays Alsaran · G211210584 |
| Üniversite | Sakarya Üniversitesi · Bilgisayar Mühendisliği |
| Ders | BSM447 · Mobil Uygulama Geliştirme |
| Ödev | K06 · Şiir Antolojisi |
| Varyant | A · Emily Dickinson |
| Ek kural | 10 · Sekme Rozeti |

## Uygulama

- **Liste** PoetryDB’den Emily Dickinson şiirlerini alır. Başlıkta büyük/küçük harfe duyarsız arama yapar. Şiir kartlarında dize sayısını gösterir ve 14 dizeye kadar **Kısa**, daha uzun şiirlerde **Uzun** rozeti kullanır. **Rastgele şiir** mevcut arama sonuçları arasından (arama boşken bütün şiirlerden) seçim yapar.
- **Detay** başlığı, yazarı, dize sayısını ve özgün İngilizce şiirin tamamını gösterir. Kaydırılabilir şiir metninin altında kaydetme ve çıkarma düğmesi bulunur.
- **Kaydedilenler** kayıtları gösterir ve başlığa göre arama yapar. Karttan Detay’a gidilebilir veya şiir doğrudan çıkarılabilir. Sekmenin rozeti güncel kayıt sayısını gösterir ve uygulama yeniden açıldığında geri yüklenir.

Veri çalışma anında [PoetryDB · Emily Dickinson](https://poetrydb.org/author/Emily%20Dickinson) adresinden `fetch` ile gelir. Bağlantı hatasında veya PoetryDB boş yanıt verdiğinde **Tekrar dene** düğmesi yeni bir istek başlatır.

Uygulama JavaScript, React Native, Expo SDK 58, React Navigation Native Stack ve Bottom Tabs kullanır. `FlatList` şiirleri listeler, `TextInput` aramayı alır. `useState` kullanıcı arayüzünün durumunu, `useEffect` ağ isteğini ve başlangıçtaki kayıt okumasını yönetir.

## Kalıcı veri

Context sağlayıcısı kayıt listesini ve güncelleme işlevini paylaşır. Kayıt listesi AsyncStorage’da `@bsm447_saved_poems` anahtarında JSON olarak saklanır. Başlangıçta bu anahtardan geri yüklenir. Şiir kimliği, yazar, başlık ve dizelerin birlikte kodlanmasıyla belirlenir. Aynı şiir ikinci kez eklenemez. Kayıt değişince `tabBarBadge` doğrudan ortak listenin uzunluğunu gösterir.

## Kurulum ve çalıştırma

Node.js 22 LTS (en az 22.13) veya 24 LTS (en az 24.3) ve Expo SDK 58 ile uyumlu bir Expo Go sürümü kullanın. Telefon ve bilgisayarı aynı ağa bağlayın.

```bash
npm ci
npx expo start
```

Android’de QR kodu uygun Expo Go sürümüyle okutun. Bilgisayarda web önizlemesini açmak için `npm run web` çalıştırın. iPhone kullanıyorsanız Expo Go sürümünüzü [Expo’nun uyumluluk sayfasından](https://docs.expo.dev/troubleshooting/expo-go-version-mismatch/) kontrol edin.

Yerel kontroller

```bash
npx expo-doctor
npx expo install --check
npx expo lint
npx tsc --noEmit
npm test
npx expo export --platform android
```

## Android APK

**[Şiir Antolojisi 1.0.0 — Android APK indir](https://github.com/alsaranKays/bsm447-odev-G211210584/releases/download/v1.0.0/Siir-Antolojisi-G211210584.apk)**

APK, Expo EAS Build ile `preview` profilinde başarıyla üretildi. [GitHub sürüm sayfası](https://github.com/alsaranKays/bsm447-odev-G211210584/releases/tag/v1.0.0) · [EAS derleme kaydı](https://expo.dev/accounts/kays2004/projects/bsm447-siirantolojisi/builds/c551bcb7-a27f-4331-8619-e09b6506247f).

APK dosyasını Android telefonunuza indirip açarak kurabilirsiniz. Dosya SHA-256: `d341b8742a8b86100ab1f12e96ee772b59dbc87f44dafb663b088430e26c42e6`.

Yeni bir APK üretmek için `eas.json` içindeki `preview` profilini kullanın. EAS hesabıyla giriş yaptıktan sonra şu komutu çalıştırın.

```bash
npx eas-cli@latest build -p android --profile preview
```

## Ekran görüntüleri ve uygulama turu

Görüntüler, Expo web sürümünün canlı PoetryDB verisiyle çalıştığı 390 × 844 piksel mobil görünümden alındı.

| Liste | Detay | Kaydedilenler |
| --- | --- | --- |
| ![Şiir listesi, arama ve Kısa/Uzun rozetleri](docs/liste.png) | ![Emily Dickinson şiirinin başlığı, dizeleri ve kayıt düğmesi](docs/detay.png) | ![İki kayıt ve Kaydedilenler sekme rozeti](docs/kaydedilenler.png) |

[Uygulama turunu izle veya indir](docs/uygulama-turu.webm) · Bir dakikadan kısa ekran kaydı üç ekranı, aramayı, rastgele şiiri ve kayıt rozeti güncellemelerini gösterir.

## Proje yapısı

| Dosya veya klasör | İçerik |
| --- | --- |
| `App.js` | Kök Native Stack ve alt sekmeler |
| `screens/` | Liste, Detay ve Kaydedilenler |
| `poems.js` | PoetryDB isteği, veri doğrulama ve kimlik |
| `FavoritesContext.js` | Ortak kaydedilen şiir listesi ve AsyncStorage |
| `PoemCard.js`, `theme.js` | Şiir kartları, rozetler ve ortak stiller |
| `assets/` | Uygulama, açılış ve sekme simgeleri |
| `app.json`, `eas.json` | Expo ayarları ve Android APK profili |

[Sınav hazırlığı ve canlı kod alıştırmaları](SINAV_HAZIRLIK.md)
