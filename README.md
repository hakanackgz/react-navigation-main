# React Navigation Örneği

React Native ile iç içe navigasyon yapısını gösteren örnek uygulama.

![Uygulama ekrani](docs/ekran.png)

## Navigasyon Yapısı

```
Drawer (sağdan açılır)
├── ANASAYFA → Bottom Tabs
│   ├── Anasayfa → Native Stack (Home1 → Home2 → Home3)
│   ├── Kullanıcı (rozetli sekme)
│   ├── Ürün
│   └── Profilim (parametre ile id / name alır)
├── ÜRÜNLER
├── PROFİL
└── KULLANICILAR
```

## Kullanılan Teknolojiler

- React Native (CLI)
- React Navigation 7: Drawer, Bottom Tabs, Native Stack
- react-native-gesture-handler, react-native-reanimated
- iconsax-react-nativejs (ikonlar)

## Öğrenilen Konular

- `NavigationContainer` ve iç içe navigatörler
- `useNavigation` / `useRoute` hookları
- Sayfalar arası parametre gönderme (`navigate(PROFILE, { id, name })`)
- İç içe navigatörde alt ekrana gitme (`navigate(HOME, { screen: 'Home2' })`)
- `goBack`, `push`, `popToTop`, `canGoBack`
- Tab ve Drawer stillendirme, ikonlar ve rozet (badge)
- Ekran isimlerini sabitlerde tutma (`src/constants/screens.js`)

## Not

Orijinal projede Tab/Drawer içindeki Kullanıcı ekranında `push` ve `popToTop` (sadece Stack'te bulunur) çağrıldığında uygulama çöküyordu; bu projede bu durum kontrol edilerek düzeltildi.

## Çalıştırma

```bash
npm install
npx react-native start
npx react-native run-android
```
