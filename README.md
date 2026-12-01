# QCMH – Website bán linh kiện PC và bàn ghế máy tính

Website mẫu viết bằng **HTML, CSS và JavaScript thuần**. Không cần database, không cần cài đặt, không cần server.

## Cách chạy

Mở file `index.html` (hoặc `pages/index.html`) bằng trình duyệt (bấm đúp vào file). Vậy là xong.

Nếu dùng VS Code, có thể cài tiện ích **Live Server** rồi bấm "Go Live" để trang tự tải lại mỗi khi sửa code.

## Cấu trúc thư mục

```
webcuoiki/
├── index.html          Điều hướng nhanh vào pages/index.html
├── pages/              Thư mục chứa tất cả giao diện trang web (HTML)
│   ├── index.html      Trang chủ: banner, flash sale, sơ đồ bo mạch, hàng mới, bàn ghế
│   ├── products.html   Danh sách sản phẩm: lọc, sắp xếp, phân trang
│   ├── product.html    Chi tiết sản phẩm: thông số, mô tả, bảo hành, đánh giá
│   ├── cart.html       Giỏ hàng: đổi số lượng, mã giảm giá
│   ├── checkout.html   Thanh toán: form nhận hàng, cách giao, cách trả tiền
│   ├── orders.html     Đơn hàng đã đặt, tra cứu theo mã đơn hoặc số điện thoại
│   ├── wishlist.html   Sản phẩm yêu thích
│   ├── compare.html    So sánh tối đa 4 sản phẩm cùng danh mục
│   ├── account.html    Tài khoản: đăng ký, đăng nhập, thông tin nhận hàng, đổi mật khẩu
│   ├── deals.html      Khuyến mãi: mã giảm giá, flash sale, hàng đang giảm
│   ├── build-pc.html   Build PC: chọn linh kiện, kiểm tra tương thích
│   ├── warranty.html   Bảo hành, đổi trả, giao hàng, tra cứu bảo hành
│   ├── contact.html    Liên hệ, showroom, câu hỏi thường gặp
│   └── news.html       Tin tức và hướng dẫn chọn linh kiện
├── img/                Ảnh sản phẩm (san-pham/) và banner (banner/), kèm danh sách tên file
├── css/
│   └── style.css       Toàn bộ giao diện (có mục lục ở đầu file)
├── js/
│   ├── data.js         DỮ LIỆU: cửa hàng, danh mục, 91 sản phẩm, mã giảm giá, bài viết
│   ├── app.js          Phần dùng chung: header, footer, giỏ hàng, thẻ sản phẩm, thông báo
│   └── pages/          Mỗi trang một file xử lý riêng
│       ├── home.js  products.js  product.js  cart.js  checkout.js
│       ├── orders.js  deals.js  build.js  compare.js  account.js
│       └── pages.js (yêu thích, bảo hành, liên hệ, tin tức)
```

## Dữ liệu demo tra cứu đơn hàng

Lần đầu mở web, 3 đơn hàng mẫu và 1 tài khoản demo được tự nạp vào trình duyệt (khai báo ở `js/data.js`, mục `demo`).

| Thử gì | Cách làm |
|---|---|
| Tra cứu khi chưa đăng nhập | Vào **Tra cứu đơn hàng**, nhập `MX261120-QC03` (hoặc `MX261125-QC01`, `MX261128-QC02`) → thấy đơn, tên và số điện thoại bị che |
| Xem tất cả đơn của mình | Đăng nhập `demo@qcmh.vn` (hoặc `0909 123 456`), mật khẩu `demo123` → thấy 2 đơn QC01, QC02; không thấy QC03 của khách khác |

Muốn nạp lại dữ liệu demo: F12 → Application → Local Storage → Clear, rồi tải lại trang.

## Thay database bằng gì?

| Dữ liệu | Nằm ở đâu |
|---|---|
| Sản phẩm, danh mục, mã giảm giá, bài viết | File `js/data.js` (một đối tượng JavaScript) |
| Giỏ hàng, yêu thích, bảng so sánh, đơn hàng, đánh giá, tin nhắn liên hệ, tài khoản | `localStorage` của trình duyệt |

Các khoá `localStorage` đều bắt đầu bằng `mx_`: `mx_cart`, `mx_wish`, `mx_compare`, `mx_recent`, `mx_orders`, `mx_reviews`, `mx_voucher`, `mx_build`, `mx_customer`, `mx_messages`, `mx_newsletter`, `mx_users`, `mx_session`. Muốn xoá sạch để thử lại từ đầu: mở DevTools (F12) → Application → Local Storage → Clear.

## Sửa nội dung

Tất cả sửa trong `js/data.js`:

- **Đổi tên cửa hàng, hotline, địa chỉ:** sửa khối `store`. Tên trên logo nằm trong `js/app.js` (tìm `QCMH`).
- **Thêm sản phẩm:** chép một dòng trong mảng `products`, đổi `id` (không trùng), `cat` (mã danh mục), `name`, `price`, `specs`.
- **Giảm giá:** thêm `old: <giá gốc>`. Web tự tính phần trăm.
- **Gắn nhãn Mới:** thêm `isNew: true`. **Đưa vào Flash sale:** thêm `flash: true`.
- **Dùng ảnh thật:** chép ảnh vào `img/san-pham/` với tên đúng mã sản phẩm (ví dụ `cpu-r7-9800x3d.jpg`), banner vào `img/banner/`. Danh sách đủ 97 tên file ở `img/DANH-SACH-ANH.csv`, cách làm ở `img/HUONG-DAN-ANH.txt`. Web nhận `.jpg`, `.png`, `.webp`; chưa có ảnh thì dùng hình vẽ sẵn.
- **Mã giảm giá:** sửa mảng `vouchers`.
- **Banner trang chủ:** sửa trực tiếp trong `index.html`, khối `BANNER QUẢNG CÁO`.
- **Màu sắc:** sửa các biến ở đầu `css/style.css` (`--board`, `--gold`, `--copper`…).

## Chức năng chính

- Tìm kiếm không phân biệt dấu, có gợi ý ngay khi gõ.
- Lọc theo danh mục, thương hiệu, khoảng giá, tình trạng. Bộ lọc nằm trên URL nên gửi link được và bấm Back không mất.
- Sơ đồ bo mạch chủ ở trang chủ: bấm vào khe cắm để xem đúng loại linh kiện.
- Giỏ hàng có hoàn tác khi xoá nhầm. 4 mã giảm giá mẫu: `QCMH100`, `LINHKIEN5`, `GOCMAY10`, `FREESHIP`.
- Build PC kiểm tra socket CPU với mainboard, chuẩn RAM, công suất nguồn. Cấu hình lưu trên URL để chia sẻ.
- Đặt hàng xong xem lại ở trang Đơn hàng, và tra thời hạn bảo hành từng món ở trang Bảo hành.
- So sánh: bấm nút hai mũi tên trên thẻ sản phẩm để đưa tối đa 4 sản phẩm cùng danh mục vào bảng. Bảng đánh dấu dòng khác nhau, có lọc "chỉ hiện dòng khác nhau", và danh sách nằm trên URL nên gửi link được.
- Tài khoản: đăng ký, đăng nhập bằng email hoặc số điện thoại, sửa thông tin nhận hàng, đổi mật khẩu, đăng xuất, xoá tài khoản. Đăng nhập rồi thì trang thanh toán tự điền thông tin.
- Trang chi tiết có mục "Bạn đã xem gần đây".
- Giao diện co giãn cho điện thoại, máy tính bảng, máy tính.

## Đã áp dụng skill `web-design-guidelines` thế nào

Skill này là bộ quy tắc Web Interface Guidelines của Vercel. Website được viết theo các quy tắc đó và đã rà lại bằng công cụ tự động trên 14 trang ở 3 cỡ màn hình.

| Nhóm quy tắc | Cách áp dụng trong website |
|---|---|
| Accessibility | Liên kết "Bỏ qua, tới nội dung chính"; nút chỉ có biểu tượng đều có `aria-label`; thứ bậc tiêu đề h1 → h2 → h3 không nhảy cấp; thông báo dùng `aria-live` |
| Focus | Viền focus rõ bằng `:focus-visible`; `scroll-padding-top` để header dính không che phần tử đang focus |
| Forms | Mọi ô nhập có `label`, `name`, `autocomplete`, đúng `type` và `inputmode`; lỗi hiện ngay dưới ô và focus vào ô lỗi đầu tiên; placeholder kết thúc bằng `…`; cảnh báo khi rời trang lúc form điền dở |
| Animation | Chỉ chuyển động `opacity` và `transform`; tôn trọng `prefers-reduced-motion`; banner tự chạy có nút tạm dừng |
| Typography | Dấu `…`, ngoặc kép cong, `tabular-nums` cho giá tiền, `text-wrap: balance` cho tiêu đề, khoảng trắng không ngắt giữa số và đơn vị |
| Content | Tên dài tự cắt 2 dòng; mọi danh sách đều có trạng thái trống (giỏ trống, không có kết quả…) |
| Navigation & State | Bộ lọc, tab, phân trang, cấu hình Build PC, bảng so sánh đều nằm trên URL; xoá thì có hộp xác nhận hoặc nút hoàn tác |
| Touch & Layout | `touch-action: manipulation`, `overscroll-behavior: contain` trong hộp thoại, `env(safe-area-inset-*)` cho thanh cố định ở đáy |
| Locale | Tiền và ngày dùng `Intl.NumberFormat`, `Intl.DateTimeFormat` với `vi-VN`; tên thương hiệu có `translate="no"` |
| Performance | `content-visibility: auto` cho phần dưới màn hình đầu; danh sách dài được phân trang; `preconnect` tới máy chủ font |

Hai chỗ cố ý làm khác quy tắc gốc, vì quy tắc viết cho tiếng Anh:

- Tiêu đề và nút viết hoa chữ đầu câu theo chính tả tiếng Việt, không viết hoa từng từ kiểu Title Case.
- Chưa có chế độ tối, nên chỉ khai báo `color-scheme: light`.

## Lưu ý

- **Tài khoản là tài khoản mẫu.** Người dùng và mật khẩu (đã băm SHA-256) chỉ lưu trong `localStorage` của trình duyệt đang mở, nên đổi máy hoặc đổi trình duyệt là không còn. Website thật cần máy chủ và database để kiểm tra đăng nhập. Không có chức năng khôi phục mật khẩu qua email.
- Giá, tồn kho, địa chỉ, số điện thoại là **dữ liệu minh hoạ**. Tên sản phẩm và thông số chính lấy theo sản phẩm thật trên thị trường.
- Hình sản phẩm là hình vẽ SVG theo danh mục, chưa phải ảnh thật.
- Font Archivo tải từ Google Fonts. Không có mạng thì web tự dùng font có sẵn của máy.
- Đặt hàng không phát sinh thanh toán thật.
