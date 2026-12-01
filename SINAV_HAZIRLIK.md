# BSM447 · Şiir Antolojisi sınav hazırlığı

## Uygulamayı bir dakikada anlatma

Liste açılınca PoetryDB’den Emily Dickinson şiirlerini çeker. Arama başlığa göre listeyi süzer. Bir karta veya rastgele şiir düğmesine basınca seçilen şiir parametreyle Detay ekranına gider. Kaydetme ve çıkarma işlemleri ortak React durumunu günceller. Kaydedilenler listesi ve sekme rozeti bu durumu okur. AsyncStorage, uygulama yeniden açıldığında aynı kayıtları geri yükler.

## Dosyalar ve işlevler

| Dosya | Sınavda açıklanacak iş |
| --- | --- |
| `index.js` | `registerRootComponent(App)` Expo’nun uygulamayı başlatmasını sağlar. |
| `App.js` | `App` sağlayıcıyı ve navigasyon ağacını kurar. `MainTabs` iki sekmeyi gösterir ve `tabBarBadge` seçeneğine kayıt sayısını verir. |
| `poems.js` | `fetchPoems` HTTP yanıtını kontrol eder ve JSON’u çözer. `normalizePoems` alanları doğrular, sayı biçimini düzenler ve kimlik üretir. |
| `screens/ListScreen.js` | `loadPoems` yükleme sonucunu duruma yazar. `openPoem` seçilen şiiri açar. `openRandomPoem` tam listeden rastgele bir öğe seçer. |
| `screens/DetailScreen.js` | `DetailScreen` şiiri `route.params.poem` üzerinden okur, dizeleri tek tek gösterir ve kayıt düğmesinin durumunu hesaplar. |
| `screens/SavedScreen.js` | `SavedScreen` Context’teki kayıtları listeler. Kart aynı Detay ekranını açar. Çıkarma düğmesi `changeSavedPoem(poem, false)` çağırır. |
| `FavoritesContext.js` | `loadSavedPoems` kayıtları geri yükler. `changeSavedPoem` ekleme veya çıkarmayı uygular. `persist` yazmaları sıraya koyar. `retryLoading` okuma işlemini yeniden başlatır. |
| `PoemCard.js`, `theme.js` | Liste ve Kaydedilenler aynı kartı kullanır. `PoemMetadata` 14 dize ve altı için Kısa, daha fazlası için Uzun yazar. Renkler ve ortak stiller tek yerde tutulur. |

## API, state ve arama

- **Fetch API** · `fetch(POETRY_API, { signal })` HTTP isteğini yapar. HTTP durumunu `response.ok` ile kontrol ederiz, çünkü sunucu 404 döndüğünde `fetch` geçerli bir HTTP yanıtı verir. `response.json()` sonucunda dizi, başlık, yazar, dize sayısı ve dize metinleri kontrol edilir. Başlık, yazar ve dizeler birlikte kimliği oluşturur. Farklı metne sahip aynı başlıklı iki şiir ayrı kalır. `linecount` API’nin dize sayısıdır ve `lines` içindeki boş satırlar da Detay’da korunur.
- **useEffect** · Liste ilk açıldığında ve `attempt` değiştiğinde istek yapılır. Temizleme işlevi zamanlayıcıyı kaldırır ve isteği iptal eder. 15 saniyelik zaman aşımı, yanıt gelmezse tekrar deneme düğmesinin görünmesini sağlar. Kayıt sağlayıcısındaki ayrı efekt, başlangıçta AsyncStorage’ı okur.
- **useState** · Liste bileşeni şiirleri, arama metnini, istek durumunu ve deneme sayısını saklar. `TextInput` değeri `search`, değişiklik işleyicisi `setSearch` olur. Sonuçlar her çizimde `trim()`, `toLowerCase()` ve `includes()` ile hesaplanır. Örneğin `  HOPE  ` ile `hope` aynı başlıkları bulur.
- **FlatList** · `data` gösterilecek şiirleri alır. `renderItem` her şiir için kart oluşturur. `keyExtractor` filtreleme ve sıralama sırasında değişmeyen `item.id` değerini döndürür. `ListEmptyComponent` sonuç vermeyen aramayı bildirir. Boş API yanıtında `retryLoading` işlevine bağlı **Tekrar dene** düğmesi görünür.
- **Rastgele seçim** · `Math.random()` 0 ile 1 arasında, 1 hariç, sayı verir. `Math.floor(Math.random() * poems.length)` bunu geçerli bir dizi indeksine dönüştürür. Seçim tam şiir listesinden yapılır.

## Navigasyon, kayıt ve sekme rozeti

- **React Navigation** · Kök Native Stack’te `MainTabs` ve `Detay` var. `MainTabs` içindeki Bottom Tab Navigator, `Liste` ile `Kaydedilenler` ekranlarını gösterir. Detay üst yığında açılır. Geri dönüldüğünde aynı sekmeye ve aramaya dönülür.
- **route.params** · `navigation.navigate('Detay', { poem })` ile seçilen nesne gönderilir. Detay ekranındaki `const { poem } = route.params` o nesneyi alır. Aynı ekran iki sekmeden de açılır.
- **Context API** · `FavoritesProvider` ortak listenin sahibidir. `useFavorites` içindeki `useContext(FavoritesContext)` ekranlara ve sekmelere aynı listeyi verir. Şiirin durumunu kimliğine bakarak doğrulayan `changeSavedPoem`, zaten kaydedilmiş bir şiiri yeniden eklemez ve ardışık dokunuşları en güncel listeyle işler.
- **AsyncStorage** · `getItem('@bsm447_saved_poems')` ile önceki kayıt okunur. `JSON.parse` diziyi geri oluşturur. `setItem` her yeni listeyi `JSON.stringify` ile saklar. Yazma işlemleri sırayla tamamlanır. Geçerli bir okuma tamamlandıktan sonra sekmeler gösterilir. Yazma hatasında son listeyi tekrar saklama düğmesi görünür.
- **tabBarBadge** · Rozetin değeri `savedPoems.length` üzerinden hesaplanır. Ekleme veya çıkarma sonrasında ve uygulama açılışında kayıtlar geri yüklenince aynı sayı sekmede görünür.

## Canlı değişiklik alıştırmaları

Her alıştırmada 2 dakika 30 saniye süre tut. Önce ilgili dosyayı aç, tek davranışı değiştir, sonra telefonda dene.

1. **Aramayı temizle.** `ListScreen` içinde `TextInput` yanına bir düğme ekle. `setSearch('')` ile aramayı sıfırla.
2. **Başlıkları tek satırda göster.** `PoemCard` başlık metnine `numberOfLines={1}` ekle. Uzun başlıklı bir şiirle dene.
3. **Listeyi ters çevir.** Bir `useState` ve düğme ekle. `[...filteredPoems].reverse()` ile kopyayı çevir. Aramadan sonra da sıralamayı kontrol et.
4. **Başlığı navigasyona taşı.** `Stack.Screen` için `options` işlevinden `route.params.poem.title` değerini al. İki sekmeden de Detay’ı aç.
5. **Beğeni sayacı ekle.** Detay ekranında yerel `useState` kullan. Düğmenin işleyicisinde `setLikes((count) => count + 1)` çağır.
6. **Kaydedilme sırasını değiştir.** Kaydedilenler’i en yeni kayıt üstte olacak biçimde göster. Saklanan diziyi doğrudan değiştirmeden iki kayıtla dene.
7. **Hata metnini değiştir.** Bağlantıyı kapat, Liste’yi yeniden başlat ve kendi hata metnini gör. Bağlantıyı açıp **Tekrar dene** ile yükle.
8. **Kayıt tarihini ekle.** Tarihi ekleme anında ISO metni olarak sakla. Eski kayıtlarda tarih olmayabileceğini ve mevcut normalleştiricinin hangi alanları geri yüklediğini kontrol et.

Sunum provasını bir şiir kaydedip uygulamayı tamamen kapatarak bitir. Açılışta rozeti ve kayıt listesini kontrol et. Kaydı kaldır, kapatıp aç ve son durumu tekrar gözlemle.
