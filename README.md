# Điệp Viên Hán Tự, trang tra cứu

Bản chữ của kênh Điệp Viên Hán Tự: https://dataspi.github.io/diep-vien-han-tu/

```sh
npm install
npm run dev     # xem thử
npm run build   # kiểm kiểu và build ra dist/
```

Push lên `main` là GitHub Actions tự đăng.

## Thêm một chữ

Tạo `src/content/chu/<am>-<nghia>.mdx` (VD `ma-ngua.mdx`), chép phần đầu của bài có sẵn rồi sửa. Tên file là đường dẫn của bài. Thiếu trường bắt buộc thì build báo lỗi.

- Hình chữ cổ để ở `src/assets/<tên bài>/`, phải có link nguồn.
- Trong bài, bọc chữ phồn thể bằng `<Han>馬</Han>`, giản thể bằng `<Han gian>马</Han>`.

Repo này công khai: chỉ đưa bài đã duyệt để đăng, không đưa kịch bản hay ghi chú nội bộ.
