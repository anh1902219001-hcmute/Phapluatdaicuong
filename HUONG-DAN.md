# UTE LEGAL QUEST: cài đặt và cập nhật

## Cách 1: lấy file APK (không cần cài Android Studio)
1. Tạo tài khoản GitHub và một repository mới.
2. Giải nén, tải **toàn bộ** nội dung lên repository, gồm cả thư mục `.github` (thư mục ẩn). Nên dùng GitHub Desktop.
3. Mở tab **Actions**, chọn **Build APK**, chờ chạy xong.
4. Tải mục **UTE-LEGAL-QUEST-apk**, giải nén được `app-debug.apk`.
5. Chép sang điện thoại, mở file, cho phép "Cài ứng dụng không rõ nguồn gốc" rồi cài.

## Cách 2: build trên máy tính
Cần Node 22, JDK 21, Android Studio. Trong thư mục dự án:

    npm install
    npx cap add android
    npx capacitor-assets generate --android
    npx cap sync android
    npx cap open android

Trong Android Studio chọn Build > Build APK(s).

## Cách 3: cài dạng PWA (Android, Windows, máy tính)
1. Đưa nội dung thư mục `www` lên một máy chủ HTTPS (GitHub Pages, Netlify...). Mở file trực tiếp từ máy sẽ không cài được.
2. Mở địa chỉ bằng Chrome hoặc Edge, chọn **Cài đặt ứng dụng** (hoặc menu > Thêm vào màn hình chính).

## Cập nhật
- APK: sửa `www/`, đẩy lên GitHub, tải APK mới và cài đè. Không gỡ bản cũ, vì gỡ sẽ mất tiến độ. Muốn cài đè trên bản build ở máy tính, hãy chép `debug.keystore` vào thư mục `.android` của bạn trước khi build. Với cách 2, lần sau chỉ cần `npx cap sync android`.
- PWA: sửa file trong `www`, đổi giá trị `VERSION` trong `service-worker.js`, tải lên lại. Người dùng bấm "Có bản mới, cập nhật".

## Lưu ý
- Tiến độ lưu trên từng máy, không đồng bộ (chưa có backend). APK và bản web lưu riêng.
- APK này là bản **debug** để dùng thử. `debug.keystore` dùng mật khẩu công khai: không dùng để phát hành lên Google Play.
