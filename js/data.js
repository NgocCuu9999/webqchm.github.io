window.MX = window.MX || {};

MX.data = {

  // Reference snapshot from https://open.er-api.com/v6/latest/USD, in units per USD.
  exchangeRates: {
    date: '2026-11-27',
    perUSD: { VND: 25812.618974, USD: 1, JPY: 159.277231, CNY: 6.674963 }
  },

  store: {
    name: 'QCMH',
    slogan: 'Linh kiện PC & góc máy',
    hotline: '0963.202.697',
    hotlineHref: 'tel:0963202697',
    email: 'hotro@qcmh.linda.com',
    hours: '8:30 – 21:00, từ thứ 2 đến Chủ nhật',
    showrooms: [
      { name: 'Showroom TP. Hồ Chí Minh', address: '12 Đường Nháp, Phường Mẫu, TP. Hồ Chí Minh', phone: '0963.202.697' },
      { name: 'Showroom Hà Nội', address: '34 Phố Ví Dụ, Phường Ngẫu Hứng, Hà Nội', phone: '0963.202.697' }
    ],
    freeShipFrom: 2000000,
    shipFee: 30000,
    expressFee: 60000
  },

  categories: [
    {
      id: 'cpu', name: 'CPU', full: 'CPU – Bộ vi xử lý', group: 'Linh kiện', silk: 'CPU1', warranty: 36,
      blurb: 'Chọn CPU theo socket của bo mạch chủ. Chơi game ưu tiên xung đơn nhân cao và bộ nhớ đệm lớn; dựng phim, render ưu tiên nhiều nhân.'
    },
    {
      id: 'mainboard', name: 'Mainboard', full: 'Mainboard – Bo mạch chủ', group: 'Linh kiện', silk: 'PCH', warranty: 36,
      blurb: 'Bo mạch chủ quyết định socket CPU, loại RAM và số khe M.2. Kiểm tra kích thước (ATX, mATX) có vừa vỏ case trước khi mua.'
    },
    {
      id: 'ram', name: 'RAM', full: 'RAM – Bộ nhớ trong', group: 'Linh kiện', silk: 'DIMM_A2', warranty: 60,
      blurb: 'Lắp RAM theo cặp để chạy kênh đôi. DDR4 và DDR5 không cắm lẫn được: hãy xem bo mạch chủ hỗ trợ loại nào.'
    },
    {
      id: 'vga', name: 'Card màn hình', full: 'VGA – Card màn hình', group: 'Linh kiện', silk: 'PCIEX16_1', warranty: 36,
      blurb: 'Xem dung lượng VRAM theo độ phân giải bạn chơi, và kiểm tra công suất nguồn cùng chiều dài card so với vỏ case.'
    },
    {
      id: 'storage', name: 'Ổ cứng', full: 'Ổ cứng SSD & HDD', group: 'Linh kiện', silk: 'M2_1', warranty: 60,
      blurb: 'SSD NVMe cho hệ điều hành và game, HDD cho kho dữ liệu dung lượng lớn. Bo mạch chủ cần có khe M.2 tương ứng chuẩn PCIe.'
    },
    {
      id: 'psu', name: 'Nguồn', full: 'Nguồn máy tính (PSU)', group: 'Linh kiện', silk: 'ATX_PWR1', warranty: 60,
      blurb: 'Chọn nguồn dư khoảng 30% so với tổng công suất máy. Chuẩn ATX 3.x có sẵn đầu 12V-2×6 cho card đời mới.'
    },
    {
      id: 'case', name: 'Vỏ case', full: 'Vỏ máy tính (Case)', group: 'Linh kiện', silk: 'F_PANEL', warranty: 12,
      blurb: 'Kiểm tra case hỗ trợ kích thước bo mạch chủ, chiều dài card màn hình và chiều cao tản nhiệt bạn định lắp.'
    },
    {
      id: 'cooler', name: 'Tản nhiệt', full: 'Tản nhiệt CPU', group: 'Linh kiện', silk: 'CPU_FAN', warranty: 24,
      blurb: 'Tản khí tháp đôi đủ cho phần lớn CPU. Tản nước AIO 360 mm hợp với CPU nhiều nhân chạy nặng trong thời gian dài.'
    },
    {
      id: 'monitor', name: 'Màn hình', full: 'Màn hình máy tính', group: 'Màn hình & gear', silk: 'DP_HDMI', warranty: 24,
      blurb: 'Tần số quét cao cho game bắn súng, tấm nền chuẩn màu cho đồ hoạ. Card màn hình cần đủ mạnh để tận dụng tần số quét.'
    },
    {
      id: 'keyboard', name: 'Bàn phím', full: 'Bàn phím', group: 'Màn hình & gear', silk: 'USB_12', warranty: 24,
      blurb: 'Bàn phím cơ khác nhau ở loại switch, số phím và kiểu kết nối. Layout TKL hoặc 75% tiết kiệm chỗ cho chuột.'
    },
    {
      id: 'mouse', name: 'Chuột', full: 'Chuột máy tính', group: 'Màn hình & gear', silk: 'USB_34', warranty: 24,
      blurb: 'Chọn chuột theo kích thước bàn tay và kiểu cầm. Chuột nhẹ dưới 65 g hợp game bắn súng.'
    },
    {
      id: 'headset', name: 'Tai nghe', full: 'Tai nghe', group: 'Màn hình & gear', silk: 'AUDIO', warranty: 24,
      blurb: 'Tai nghe không dây 2.4 GHz có độ trễ thấp, hợp chơi game. Bản có dây thường nhẹ và rẻ hơn.'
    },
    {
      id: 'desk', name: 'Bàn máy tính', full: 'Bàn máy tính', group: 'Bàn & ghế', silk: '', warranty: 12,
      blurb: 'Mặt bàn sâu từ 60 cm đặt màn hình 27 inch thoải mái. Bàn nâng hạ giúp đổi tư thế đứng, ngồi trong ngày.'
    },
    {
      id: 'chair', name: 'Ghế máy tính', full: 'Ghế máy tính', group: 'Bàn & ghế', silk: '', warranty: 12,
      blurb: 'Ghế công thái học chỉnh được tựa lưng, tay vịn và độ sâu đệm ngồi sẽ đỡ mỏi hơn khi ngồi nhiều giờ.'
    }
  ],

  products: [

    {
      id: 'cpu-i5-14400f', cat: 'cpu', brand: 'Intel', name: 'Intel Core i5-14400F', price: 3690000, old: 4190000, added: '2026-05-12', flash: true, stock: 24,
      socket: 'LGA1700', watt: 65, specs: { 'Số nhân / luồng': '10 nhân / 16 luồng', 'Socket': 'LGA1700', 'Xung nhịp tối đa': '4,7 GHz', 'Công suất cơ bản': '65 W', 'Đồ hoạ tích hợp': 'Không' }
    },
    {
      id: 'cpu-u5-245k', cat: 'cpu', brand: 'Intel', name: 'Intel Core Ultra 5 245K', price: 7490000, old: 8290000, added: '2026-07-03', stock: 15,
      socket: 'LGA1851', watt: 125, specs: { 'Số nhân / luồng': '14 nhân / 14 luồng', 'Socket': 'LGA1851', 'Xung nhịp tối đa': '5,2 GHz', 'Công suất cơ bản': '125 W', 'Đồ hoạ tích hợp': 'Intel Graphics' }
    },
    {
      id: 'cpu-u7-265k', cat: 'cpu', brand: 'Intel', name: 'Intel Core Ultra 7 265K', price: 9990000, added: '2026-07-03', stock: 11,
      socket: 'LGA1851', watt: 125, specs: { 'Số nhân / luồng': '20 nhân / 20 luồng', 'Socket': 'LGA1851', 'Xung nhịp tối đa': '5,5 GHz', 'Công suất cơ bản': '125 W', 'Đồ hoạ tích hợp': 'Intel Graphics' }
    },
    {
      id: 'cpu-u9-285k', cat: 'cpu', brand: 'Intel', name: 'Intel Core Ultra 9 285K', price: 15490000, old: 16990000, added: '2026-08-19', stock: 6,
      socket: 'LGA1851', watt: 125, specs: { 'Số nhân / luồng': '24 nhân / 24 luồng', 'Socket': 'LGA1851', 'Xung nhịp tối đa': '5,7 GHz', 'Công suất cơ bản': '125 W', 'Đồ hoạ tích hợp': 'Intel Graphics' }
    },
    {
      id: 'cpu-r5-7600', cat: 'cpu', brand: 'AMD', name: 'AMD Ryzen 5 7600', price: 4890000, added: '2026-04-22', stock: 20,
      socket: 'AM5', watt: 65, specs: { 'Số nhân / luồng': '6 nhân / 12 luồng', 'Socket': 'AM5', 'Xung nhịp tối đa': '5,1 GHz', 'Công suất thiết kế': '65 W', 'Đồ hoạ tích hợp': 'Radeon Graphics' }
    },
    {
      id: 'cpu-r5-9600x', cat: 'cpu', brand: 'AMD', name: 'AMD Ryzen 5 9600X', price: 5990000, old: 6790000, added: '2026-09-08', stock: 18,
      socket: 'AM5', watt: 65, specs: { 'Số nhân / luồng': '6 nhân / 12 luồng', 'Socket': 'AM5', 'Xung nhịp tối đa': '5,4 GHz', 'Công suất thiết kế': '65 W', 'Đồ hoạ tích hợp': 'Radeon Graphics' }
    },
    {
      id: 'cpu-r7-9700x', cat: 'cpu', brand: 'AMD', name: 'AMD Ryzen 7 9700X', price: 8490000, added: '2026-09-08', stock: 12,
      socket: 'AM5', watt: 65, specs: { 'Số nhân / luồng': '8 nhân / 16 luồng', 'Socket': 'AM5', 'Xung nhịp tối đa': '5,5 GHz', 'Công suất thiết kế': '65 W', 'Đồ hoạ tích hợp': 'Radeon Graphics' }
    },
    {
      id: 'cpu-r7-9800x3d', cat: 'cpu', brand: 'AMD', name: 'AMD Ryzen 7 9800X3D', price: 12990000, added: '2026-10-27', isNew: true, stock: 9,
      socket: 'AM5', watt: 120, specs: { 'Số nhân / luồng': '8 nhân / 16 luồng', 'Socket': 'AM5', 'Xung nhịp tối đa': '5,2 GHz', 'Bộ nhớ đệm L3': '96 MB (3D V-Cache)', 'Công suất thiết kế': '120 W' }
    },
    {
      id: 'cpu-r9-9950x3d', cat: 'cpu', brand: 'AMD', name: 'AMD Ryzen 9 9950X3D', price: 18990000, added: '2026-11-04', isNew: true, stock: 3,
      socket: 'AM5', watt: 170, specs: { 'Số nhân / luồng': '16 nhân / 32 luồng', 'Socket': 'AM5', 'Xung nhịp tối đa': '5,7 GHz', 'Bộ nhớ đệm L3': '128 MB (3D V-Cache)', 'Công suất thiết kế': '170 W' }
    },

    {
      id: 'mb-msi-b760m-e-d4', cat: 'mainboard', brand: 'MSI', name: 'MSI PRO B760M-E DDR4', price: 2390000, added: '2026-03-15', stock: 14,
      socket: 'LGA1700', ddr: 'DDR4', specs: { 'Socket': 'LGA1700', 'Chipset': 'Intel B760', 'RAM hỗ trợ': 'DDR4, 2 khe', 'Kích thước': 'Micro-ATX', 'Khe M.2': '1' }
    },
    {
      id: 'mb-asus-tuf-b760m', cat: 'mainboard', brand: 'ASUS', name: 'ASUS TUF Gaming B760M-Plus WiFi II', price: 4290000, old: 4690000, added: '2026-05-20', stock: 10,
      socket: 'LGA1700', ddr: 'DDR5', specs: { 'Socket': 'LGA1700', 'Chipset': 'Intel B760', 'RAM hỗ trợ': 'DDR5, 4 khe', 'Kích thước': 'Micro-ATX', 'Kết nối không dây': 'Wi-Fi 6, Bluetooth' }
    },
    {
      id: 'mb-msi-b860-tomahawk', cat: 'mainboard', brand: 'MSI', name: 'MSI MAG B860 Tomahawk WiFi', price: 5990000, added: '2026-10-21', isNew: true, stock: 8,
      socket: 'LGA1851', ddr: 'DDR5', specs: { 'Socket': 'LGA1851', 'Chipset': 'Intel B860', 'RAM hỗ trợ': 'DDR5, 4 khe', 'Kích thước': 'ATX', 'Kết nối không dây': 'Wi-Fi 7, Bluetooth' }
    },
    {
      id: 'mb-msi-z890-p', cat: 'mainboard', brand: 'MSI', name: 'MSI PRO Z890-P WiFi', price: 6790000, old: 7490000, added: '2026-07-11', stock: 7,
      socket: 'LGA1851', ddr: 'DDR5', specs: { 'Socket': 'LGA1851', 'Chipset': 'Intel Z890', 'RAM hỗ trợ': 'DDR5, 4 khe', 'Kích thước': 'ATX', 'Kết nối không dây': 'Wi-Fi 7, Bluetooth' }
    },
    {
      id: 'mb-gb-b650m-aorus', cat: 'mainboard', brand: 'Gigabyte', name: 'Gigabyte B650M Aorus Elite AX', price: 4490000, old: 4990000, added: '2026-04-30', stock: 13,
      socket: 'AM5', ddr: 'DDR5', specs: { 'Socket': 'AM5', 'Chipset': 'AMD B650', 'RAM hỗ trợ': 'DDR5, 4 khe', 'Kích thước': 'Micro-ATX', 'Kết nối không dây': 'Wi-Fi 6E, Bluetooth' }
    },
    {
      id: 'mb-asrock-b850m-pro', cat: 'mainboard', brand: 'ASRock', name: 'ASRock B850M Pro RS WiFi', price: 4790000, added: '2026-10-30', isNew: true, stock: 9,
      socket: 'AM5', ddr: 'DDR5', specs: { 'Socket': 'AM5', 'Chipset': 'AMD B850', 'RAM hỗ trợ': 'DDR5, 4 khe', 'Kích thước': 'Micro-ATX', 'Kết nối không dây': 'Wi-Fi 6E, Bluetooth' }
    },
    {
      id: 'mb-asus-strix-x870a', cat: 'mainboard', brand: 'ASUS', name: 'ASUS ROG Strix X870-A Gaming WiFi', price: 9490000, added: '2026-08-25', stock: 4,
      socket: 'AM5', ddr: 'DDR5', specs: { 'Socket': 'AM5', 'Chipset': 'AMD X870', 'RAM hỗ trợ': 'DDR5, 4 khe', 'Kích thước': 'ATX', 'Kết nối không dây': 'Wi-Fi 7, Bluetooth' }
    },

    {
      id: 'ram-fury-d4-16', cat: 'ram', brand: 'Kingston', name: 'Kingston Fury Beast 16GB (2×8GB) DDR4 3200', price: 1190000, added: '2026-02-18', stock: 30,
      ddr: 'DDR4', specs: { 'Dung lượng': '16 GB (2 × 8 GB)', 'Loại': 'DDR4', 'Bus': '3200 MHz', 'Độ trễ': 'CL16', 'Đèn LED': 'Không' }
    },
    {
      id: 'ram-fury-d5-16', cat: 'ram', brand: 'Kingston', name: 'Kingston Fury Beast 16GB (1×16GB) DDR5 5600', price: 1590000, old: 1790000, added: '2026-06-02', stock: 26,
      ddr: 'DDR5', specs: { 'Dung lượng': '16 GB (1 × 16 GB)', 'Loại': 'DDR5', 'Bus': '5600 MHz', 'Độ trễ': 'CL36', 'Đèn LED': 'Không' }
    },
    {
      id: 'ram-vengeance-32', cat: 'ram', brand: 'Corsair', name: 'Corsair Vengeance 32GB (2×16GB) DDR5 6000 CL30', price: 3290000, old: 3690000, added: '2026-06-17', flash: true, stock: 17,
      ddr: 'DDR5', specs: { 'Dung lượng': '32 GB (2 × 16 GB)', 'Loại': 'DDR5', 'Bus': '6000 MHz', 'Độ trễ': 'CL30', 'Đèn LED': 'Không' }
    },
    {
      id: 'ram-trident-z5-32', cat: 'ram', brand: 'G.Skill', name: 'G.Skill Trident Z5 RGB 32GB (2×16GB) DDR5 6400', price: 3890000, added: '2026-08-06', stock: 9,
      ddr: 'DDR5', specs: { 'Dung lượng': '32 GB (2 × 16 GB)', 'Loại': 'DDR5', 'Bus': '6400 MHz', 'Độ trễ': 'CL32', 'Đèn LED': 'RGB' }
    },
    {
      id: 'ram-delta-32', cat: 'ram', brand: 'TeamGroup', name: 'TeamGroup T-Force Delta RGB 32GB (2×16GB) DDR5 6000', price: 3190000, added: '2026-10-24', isNew: true, stock: 14,
      ddr: 'DDR5', specs: { 'Dung lượng': '32 GB (2 × 16 GB)', 'Loại': 'DDR5', 'Bus': '6000 MHz', 'Độ trễ': 'CL30', 'Đèn LED': 'RGB' }
    },
    {
      id: 'ram-dominator-64', cat: 'ram', brand: 'Corsair', name: 'Corsair Dominator Titanium 64GB (2×32GB) DDR5 6000', price: 7990000, added: '2026-11-02', isNew: true, stock: 5,
      ddr: 'DDR5', specs: { 'Dung lượng': '64 GB (2 × 32 GB)', 'Loại': 'DDR5', 'Bus': '6000 MHz', 'Độ trễ': 'CL30', 'Đèn LED': 'RGB' }
    },

    {
      id: 'vga-arc-b580', cat: 'vga', brand: 'ASRock', name: 'ASRock Intel Arc B580 Challenger 12GB OC', price: 7290000, old: 7990000, added: '2026-05-06', stock: 8,
      watt: 190, specs: { 'Bộ nhớ': '12 GB GDDR6', 'Nhân đồ hoạ': 'Intel Arc B580', 'Công suất': '190 W', 'Nguồn đề nghị': '600 W', 'Cổng xuất hình': 'HDMI, 3 × DisplayPort' }
    },
    {
      id: 'vga-rtx5060-dual', cat: 'vga', brand: 'ASUS', name: 'ASUS Dual GeForce RTX 5060 8GB', price: 8490000, added: '2026-10-19', isNew: true, stock: 16,
      watt: 145, specs: { 'Bộ nhớ': '8 GB GDDR7', 'Nhân đồ hoạ': 'GeForce RTX 5060', 'Công suất': '145 W', 'Nguồn đề nghị': '550 W', 'Cổng xuất hình': 'HDMI, 3 × DisplayPort' }
    },
    {
      id: 'vga-rx9060xt-pulse', cat: 'vga', brand: 'Sapphire', name: 'Sapphire Pulse Radeon RX 9060 XT 16GB', price: 10990000, added: '2026-10-28', isNew: true, stock: 12,
      watt: 160, specs: { 'Bộ nhớ': '16 GB GDDR6', 'Nhân đồ hoạ': 'Radeon RX 9060 XT', 'Công suất': '160 W', 'Nguồn đề nghị': '550 W', 'Cổng xuất hình': 'HDMI, 2 × DisplayPort' }
    },
    {
      id: 'vga-rtx5060ti-ventus', cat: 'vga', brand: 'MSI', name: 'MSI GeForce RTX 5060 Ti 16G Ventus 2X OC', price: 12990000, old: 13990000, added: '2026-08-13', flash: true, stock: 10,
      watt: 180, specs: { 'Bộ nhớ': '16 GB GDDR7', 'Nhân đồ hoạ': 'GeForce RTX 5060 Ti', 'Công suất': '180 W', 'Nguồn đề nghị': '600 W', 'Cổng xuất hình': 'HDMI, 3 × DisplayPort' }
    },
    {
      id: 'vga-rtx5070-windforce', cat: 'vga', brand: 'Gigabyte', name: 'Gigabyte GeForce RTX 5070 Windforce OC 12G', price: 16990000, old: 17990000, added: '2026-07-22', stock: 7,
      watt: 250, specs: { 'Bộ nhớ': '12 GB GDDR7', 'Nhân đồ hoạ': 'GeForce RTX 5070', 'Công suất': '250 W', 'Nguồn đề nghị': '650 W', 'Cổng xuất hình': 'HDMI, 3 × DisplayPort' }
    },
    {
      id: 'vga-rx9070xt-pulse', cat: 'vga', brand: 'Sapphire', name: 'Sapphire Pulse Radeon RX 9070 XT 16GB', price: 19990000, old: 21490000, added: '2026-06-25', stock: 6,
      watt: 304, specs: { 'Bộ nhớ': '16 GB GDDR6', 'Nhân đồ hoạ': 'Radeon RX 9070 XT', 'Công suất': '304 W', 'Nguồn đề nghị': '750 W', 'Cổng xuất hình': 'HDMI, 2 × DisplayPort' }
    },
    {
      id: 'vga-rtx5070ti-tuf', cat: 'vga', brand: 'ASUS', name: 'ASUS TUF Gaming GeForce RTX 5070 Ti 16GB', price: 25990000, added: '2026-11-06', isNew: true, stock: 5,
      watt: 300, specs: { 'Bộ nhớ': '16 GB GDDR7', 'Nhân đồ hoạ': 'GeForce RTX 5070 Ti', 'Công suất': '300 W', 'Nguồn đề nghị': '750 W', 'Cổng xuất hình': '2 × HDMI, 3 × DisplayPort' }
    },
    {
      id: 'vga-rtx5080-trio', cat: 'vga', brand: 'MSI', name: 'MSI GeForce RTX 5080 16G Gaming Trio OC', price: 36990000, added: '2026-09-15', stock: 0,
      watt: 360, specs: { 'Bộ nhớ': '16 GB GDDR7', 'Nhân đồ hoạ': 'GeForce RTX 5080', 'Công suất': '360 W', 'Nguồn đề nghị': '850 W', 'Cổng xuất hình': 'HDMI, 3 × DisplayPort' }
    },

    {
      id: 'ssd-nv3-1tb', cat: 'storage', brand: 'Kingston', name: 'SSD Kingston NV3 1TB M.2 NVMe', price: 1590000, old: 1890000, added: '2026-06-09', flash: true, stock: 40,
      specs: { 'Dung lượng': '1 TB', 'Chuẩn': 'M.2 2280, PCIe 4.0', 'Tốc độ đọc': '6.000 MB/s', 'Tốc độ ghi': '4.000 MB/s' }
    },
    {
      id: 'ssd-990evo-plus-1tb', cat: 'storage', brand: 'Samsung', name: 'SSD Samsung 990 EVO Plus 1TB M.2 NVMe', price: 2290000, added: '2026-07-18', stock: 22,
      specs: { 'Dung lượng': '1 TB', 'Chuẩn': 'M.2 2280, PCIe 4.0', 'Tốc độ đọc': '7.250 MB/s', 'Tốc độ ghi': '6.300 MB/s' }
    },
    {
      id: 'ssd-sn850x-1tb', cat: 'storage', brand: 'WD', name: 'SSD WD Black SN850X 1TB M.2 NVMe', price: 2590000, added: '2026-04-11', stock: 15,
      specs: { 'Dung lượng': '1 TB', 'Chuẩn': 'M.2 2280, PCIe 4.0', 'Tốc độ đọc': '7.300 MB/s', 'Tốc độ ghi': '6.300 MB/s' }
    },
    {
      id: 'ssd-t500-2tb', cat: 'storage', brand: 'Crucial', name: 'SSD Crucial T500 2TB M.2 NVMe', price: 3990000, added: '2026-10-22', isNew: true, stock: 11,
      specs: { 'Dung lượng': '2 TB', 'Chuẩn': 'M.2 2280, PCIe 4.0', 'Tốc độ đọc': '7.400 MB/s', 'Tốc độ ghi': '7.000 MB/s' }
    },
    {
      id: 'ssd-990pro-2tb', cat: 'storage', brand: 'Samsung', name: 'SSD Samsung 990 Pro 2TB M.2 NVMe', price: 4990000, old: 5690000, added: '2026-05-27', stock: 9,
      specs: { 'Dung lượng': '2 TB', 'Chuẩn': 'M.2 2280, PCIe 4.0', 'Tốc độ đọc': '7.450 MB/s', 'Tốc độ ghi': '6.900 MB/s' }
    },
    {
      id: 'ssd-9100pro-1tb', cat: 'storage', brand: 'Samsung', name: 'SSD Samsung 9100 Pro 1TB M.2 NVMe PCIe 5.0', price: 4490000, added: '2026-11-05', isNew: true, stock: 6,
      specs: { 'Dung lượng': '1 TB', 'Chuẩn': 'M.2 2280, PCIe 5.0', 'Tốc độ đọc': '14.700 MB/s', 'Tốc độ ghi': '13.300 MB/s' }
    },
    {
      id: 'hdd-barracuda-2tb', cat: 'storage', brand: 'Seagate', name: 'HDD Seagate BarraCuda 2TB 3.5 inch', price: 1590000, added: '2026-03-04', art: 'hdd', stock: 19, warranty: 24,
      specs: { 'Dung lượng': '2 TB', 'Chuẩn': '3.5 inch, SATA III', 'Tốc độ quay': '7.200 vòng/phút', 'Bộ nhớ đệm': '256 MB' }
    },
    {
      id: 'hdd-wd-blue-4tb', cat: 'storage', brand: 'WD', name: 'HDD WD Blue 4TB 3.5 inch', price: 2390000, added: '2026-03-04', art: 'hdd', stock: 12, warranty: 24,
      specs: { 'Dung lượng': '4 TB', 'Chuẩn': '3.5 inch, SATA III', 'Tốc độ quay': '5.400 vòng/phút', 'Bộ nhớ đệm': '256 MB' }
    },

    {
      id: 'psu-pk550d', cat: 'psu', brand: 'DeepCool', name: 'Nguồn DeepCool PK550D 550W 80 Plus Bronze', price: 990000, added: '2026-02-26', stock: 25, warranty: 36,
      capacity: 550, specs: { 'Công suất': '550 W', 'Chứng nhận': '80 Plus Bronze', 'Kiểu dây': 'Dây liền', 'Chuẩn': 'ATX' }
    },
    {
      id: 'psu-a650bn', cat: 'psu', brand: 'MSI', name: 'Nguồn MSI MAG A650BN 650W 80 Plus Bronze', price: 1290000, old: 1490000, added: '2026-04-08', stock: 21,
      capacity: 650, specs: { 'Công suất': '650 W', 'Chứng nhận': '80 Plus Bronze', 'Kiểu dây': 'Dây liền', 'Chuẩn': 'ATX' }
    },
    {
      id: 'psu-rm750e', cat: 'psu', brand: 'Corsair', name: 'Nguồn Corsair RM750e 750W 80 Plus Gold', price: 2690000, added: '2026-06-30', stock: 13,
      capacity: 750, specs: { 'Công suất': '750 W', 'Chứng nhận': '80 Plus Gold', 'Kiểu dây': 'Tháo rời hoàn toàn', 'Chuẩn': 'ATX 3.1, 12V-2×6' }
    },
    {
      id: 'psu-mwe-gold-850', cat: 'psu', brand: 'Cooler Master', name: 'Nguồn Cooler Master MWE Gold 850 V2', price: 2890000, old: 3290000, added: '2026-05-14', stock: 10,
      capacity: 850, specs: { 'Công suất': '850 W', 'Chứng nhận': '80 Plus Gold', 'Kiểu dây': 'Tháo rời hoàn toàn', 'Chuẩn': 'ATX' }
    },
    {
      id: 'psu-focus-gx850', cat: 'psu', brand: 'Seasonic', name: 'Nguồn Seasonic Focus GX-850 ATX 3.1', price: 3490000, added: '2026-10-26', isNew: true, stock: 8, warranty: 120,
      capacity: 850, specs: { 'Công suất': '850 W', 'Chứng nhận': '80 Plus Gold', 'Kiểu dây': 'Tháo rời hoàn toàn', 'Chuẩn': 'ATX 3.1, 12V-2×6' }
    },
    {
      id: 'psu-rm1000x', cat: 'psu', brand: 'Corsair', name: 'Nguồn Corsair RM1000x 1000W 80 Plus Gold', price: 4690000, added: '2026-08-01', stock: 5, warranty: 120,
      capacity: 1000, specs: { 'Công suất': '1000 W', 'Chứng nhận': '80 Plus Gold', 'Kiểu dây': 'Tháo rời hoàn toàn', 'Chuẩn': 'ATX 3.1, 12V-2×6' }
    },

    {
      id: 'case-air-903-max', cat: 'case', brand: 'Montech', name: 'Vỏ case Montech Air 903 Max', price: 1690000, old: 1890000, added: '2026-05-09', stock: 14,
      specs: { 'Kích thước': 'Mid Tower', 'Hỗ trợ mainboard': 'ATX, Micro-ATX, Mini-ITX', 'Quạt kèm theo': '4 quạt', 'Mặt hông': 'Kính cường lực' }
    },
    {
      id: 'case-ch560', cat: 'case', brand: 'DeepCool', name: 'Vỏ case DeepCool CH560', price: 1990000, old: 2290000, added: '2026-06-12', stock: 11,
      specs: { 'Kích thước': 'Mid Tower', 'Hỗ trợ mainboard': 'ATX, Micro-ATX, Mini-ITX', 'Quạt kèm theo': '4 quạt', 'Mặt hông': 'Kính cường lực' }
    },
    {
      id: 'case-4000d-airflow', cat: 'case', brand: 'Corsair', name: 'Vỏ case Corsair 4000D Airflow', price: 2290000, added: '2026-03-21', stock: 9,
      specs: { 'Kích thước': 'Mid Tower', 'Hỗ trợ mainboard': 'ATX, Micro-ATX, Mini-ITX', 'Quạt kèm theo': '2 quạt', 'Mặt hông': 'Kính cường lực' }
    },
    {
      id: 'case-h5-flow', cat: 'case', brand: 'NZXT', name: 'Vỏ case NZXT H5 Flow', price: 2390000, added: '2026-10-29', isNew: true, stock: 10,
      specs: { 'Kích thước': 'Mid Tower gọn', 'Hỗ trợ mainboard': 'ATX, Micro-ATX, Mini-ITX', 'Quạt kèm theo': '2 quạt', 'Mặt hông': 'Kính cường lực' }
    },
    {
      id: 'case-lancool-216', cat: 'case', brand: 'Lian Li', name: 'Vỏ case Lian Li Lancool 216', price: 2490000, added: '2026-07-07', stock: 7,
      specs: { 'Kích thước': 'Mid Tower', 'Hỗ trợ mainboard': 'E-ATX, ATX, Micro-ATX', 'Quạt kèm theo': '2 quạt 160 mm, 1 quạt 140 mm', 'Mặt hông': 'Kính cường lực' }
    },
    {
      id: 'case-o11-evo', cat: 'case', brand: 'Lian Li', name: 'Vỏ case Lian Li O11 Dynamic EVO', price: 4290000, added: '2026-08-28', stock: 2,
      specs: { 'Kích thước': 'Mid Tower hai khoang', 'Hỗ trợ mainboard': 'E-ATX, ATX, Micro-ATX', 'Quạt kèm theo': 'Không', 'Mặt hông': 'Kính cường lực 2 mặt' }
    },

    {
      id: 'cool-ak400', cat: 'cooler', brand: 'DeepCool', name: 'Tản nhiệt khí DeepCool AK400', price: 590000, old: 690000, added: '2026-03-28', flash: true, stock: 35,
      specs: { 'Kiểu': 'Tản khí tháp đơn', 'Quạt': '1 × 120 mm', 'Chiều cao': '155 mm', 'Socket hỗ trợ': 'LGA1851, LGA1700, AM5, AM4' }
    },
    {
      id: 'cool-pa120se', cat: 'cooler', brand: 'Thermalright', name: 'Tản nhiệt khí Thermalright Peerless Assassin 120 SE', price: 890000, added: '2026-05-02', stock: 18,
      specs: { 'Kiểu': 'Tản khí tháp đôi', 'Quạt': '2 × 120 mm', 'Chiều cao': '155 mm', 'Socket hỗ trợ': 'LGA1851, LGA1700, AM5, AM4' }
    },
    {
      id: 'cool-ak620', cat: 'cooler', brand: 'DeepCool', name: 'Tản nhiệt khí DeepCool AK620', price: 1490000, added: '2026-04-17', stock: 12,
      specs: { 'Kiểu': 'Tản khí tháp đôi', 'Quạt': '2 × 120 mm', 'Chiều cao': '160 mm', 'Socket hỗ trợ': 'LGA1851, LGA1700, AM5, AM4' }
    },
    {
      id: 'cool-lf3-360', cat: 'cooler', brand: 'Arctic', name: 'Tản nhiệt nước Arctic Liquid Freezer III 360', price: 2890000, old: 3290000, added: '2026-07-15', stock: 8, warranty: 72,
      specs: { 'Kiểu': 'Tản nước AIO', 'Radiator': '360 mm', 'Quạt': '3 × 120 mm', 'Socket hỗ trợ': 'LGA1851, LGA1700, AM5, AM4' }
    },
    {
      id: 'cool-kraken-240', cat: 'cooler', brand: 'NZXT', name: 'Tản nhiệt nước NZXT Kraken 240', price: 3190000, added: '2026-06-05', stock: 6, warranty: 72,
      specs: { 'Kiểu': 'Tản nước AIO', 'Radiator': '240 mm', 'Quạt': '2 × 120 mm', 'Màn hình': 'LCD 1,54 inch' }
    },
    {
      id: 'cool-h150i-link', cat: 'cooler', brand: 'Corsair', name: 'Tản nhiệt nước Corsair iCUE Link H150i RGB', price: 5490000, added: '2026-11-01', isNew: true, stock: 4, warranty: 72,
      specs: { 'Kiểu': 'Tản nước AIO', 'Radiator': '360 mm', 'Quạt': '3 × 120 mm RGB', 'Socket hỗ trợ': 'LGA1851, LGA1700, AM5, AM4' }
    },

    {
      id: 'mon-aoc-24g4', cat: 'monitor', brand: 'AOC', name: 'Màn hình AOC 24G4 23.8 inch FHD IPS 180Hz', price: 3290000, old: 3690000, added: '2026-06-20', flash: true, stock: 20, warranty: 36,
      specs: { 'Kích thước': '23,8 inch', 'Độ phân giải': 'Full HD 1920 × 1080', 'Tấm nền': 'IPS', 'Tần số quét': '180 Hz', 'Cổng kết nối': 'HDMI, DisplayPort' }
    },
    {
      id: 'mon-gb-g24f2', cat: 'monitor', brand: 'Gigabyte', name: 'Màn hình Gigabyte G24F 2 23.8 inch FHD IPS 165Hz', price: 3490000, added: '2026-04-25', stock: 13, warranty: 36,
      specs: { 'Kích thước': '23,8 inch', 'Độ phân giải': 'Full HD 1920 × 1080', 'Tấm nền': 'IPS', 'Tần số quét': '165 Hz (ép xung 180 Hz)', 'Cổng kết nối': '2 × HDMI, DisplayPort' }
    },
    {
      id: 'mon-asus-vg27aq3a', cat: 'monitor', brand: 'ASUS', name: 'Màn hình ASUS TUF Gaming VG27AQ3A 27 inch QHD 180Hz', price: 5990000, old: 6690000, added: '2026-07-29', stock: 9, warranty: 36,
      specs: { 'Kích thước': '27 inch', 'Độ phân giải': 'QHD 2560 × 1440', 'Tấm nền': 'IPS', 'Tần số quét': '180 Hz', 'Cổng kết nối': '2 × HDMI, DisplayPort' }
    },
    {
      id: 'mon-lg-27gr75q', cat: 'monitor', brand: 'LG', name: 'Màn hình LG UltraGear 27GR75Q-B 27 inch QHD 165Hz', price: 6490000, added: '2026-05-18', stock: 8,
      specs: { 'Kích thước': '27 inch', 'Độ phân giải': 'QHD 2560 × 1440', 'Tấm nền': 'IPS', 'Tần số quét': '165 Hz', 'Cổng kết nối': '2 × HDMI, DisplayPort' }
    },
    {
      id: 'mon-msi-274qrf', cat: 'monitor', brand: 'MSI', name: 'Màn hình MSI MAG 274QRF QD E2 27 inch QHD 180Hz', price: 7490000, added: '2026-10-23', isNew: true, stock: 7, warranty: 36,
      specs: { 'Kích thước': '27 inch', 'Độ phân giải': 'QHD 2560 × 1440', 'Tấm nền': 'Rapid IPS, Quantum Dot', 'Tần số quét': '180 Hz', 'Cổng kết nối': '2 × HDMI, DisplayPort, USB-C' }
    },
    {
      id: 'mon-dell-u2724d', cat: 'monitor', brand: 'Dell', name: 'Màn hình Dell UltraSharp U2724D 27 inch QHD 120Hz', price: 9990000, added: '2026-06-27', stock: 6, warranty: 36,
      specs: { 'Kích thước': '27 inch', 'Độ phân giải': 'QHD 2560 × 1440', 'Tấm nền': 'IPS Black', 'Tần số quét': '120 Hz', 'Cổng kết nối': 'HDMI, DisplayPort, USB-C' }
    },
    {
      id: 'mon-odyssey-g60sd', cat: 'monitor', brand: 'Samsung', name: 'Màn hình Samsung Odyssey OLED G6 G60SD 27 inch QHD 360Hz', price: 19990000, added: '2026-11-07', isNew: true, stock: 3,
      specs: { 'Kích thước': '27 inch', 'Độ phân giải': 'QHD 2560 × 1440', 'Tấm nền': 'QD-OLED', 'Tần số quét': '360 Hz', 'Cổng kết nối': '2 × HDMI, DisplayPort' }
    },

    {
      id: 'kb-dareu-ek87', cat: 'keyboard', brand: 'DareU', name: 'Bàn phím cơ DareU EK87', price: 590000, old: 690000, added: '2026-02-12', stock: 28,
      specs: { 'Layout': 'TKL 87 phím', 'Kết nối': 'Có dây USB', 'Switch': 'DareU D-Switch', 'Đèn LED': 'Đa màu' }
    },
    {
      id: 'kb-akko-3098b', cat: 'keyboard', brand: 'Akko', name: 'Bàn phím cơ Akko 3098B Multi-modes', price: 1790000, added: '2026-05-23', stock: 12,
      specs: { 'Layout': '98 phím', 'Kết nối': 'USB-C, Bluetooth, 2.4 GHz', 'Switch': 'Akko CS, thay nóng được', 'Đèn LED': 'RGB' }
    },
    {
      id: 'kb-corsair-k70-core', cat: 'keyboard', brand: 'Corsair', name: 'Bàn phím cơ Corsair K70 Core RGB', price: 2190000, added: '2026-10-25', isNew: true, stock: 10,
      specs: { 'Layout': 'Full-size', 'Kết nối': 'Có dây USB', 'Switch': 'Corsair MLX Red', 'Đèn LED': 'RGB' }
    },
    {
      id: 'kb-keychron-k8-pro', cat: 'keyboard', brand: 'Keychron', name: 'Bàn phím cơ Keychron K8 Pro', price: 2390000, added: '2026-07-01', stock: 9,
      specs: { 'Layout': 'TKL 87 phím', 'Kết nối': 'USB-C, Bluetooth', 'Switch': 'Thay nóng được, hỗ trợ QMK/VIA', 'Đèn LED': 'RGB' }
    },
    {
      id: 'kb-gpro-x-tkl', cat: 'keyboard', brand: 'Logitech', name: 'Bàn phím cơ Logitech G Pro X TKL Lightspeed', price: 4290000, old: 4890000, added: '2026-08-09', stock: 6,
      specs: { 'Layout': 'TKL', 'Kết nối': 'Lightspeed 2.4 GHz, Bluetooth, USB-C', 'Switch': 'Logitech GX', 'Đèn LED': 'RGB' }
    },
    {
      id: 'kb-blackwidow-v4-75', cat: 'keyboard', brand: 'Razer', name: 'Bàn phím cơ Razer BlackWidow V4 75%', price: 4490000, added: '2026-11-03', isNew: true, stock: 5,
      specs: { 'Layout': '75%', 'Kết nối': 'Có dây USB-C', 'Switch': 'Razer Orange, thay nóng được', 'Đèn LED': 'RGB' }
    },

    {
      id: 'mouse-g102', cat: 'mouse', brand: 'Logitech', name: 'Chuột Logitech G102 Lightsync', price: 390000, old: 450000, added: '2026-01-30', flash: true, stock: 50,
      specs: { 'Kết nối': 'Có dây USB', 'Cảm biến': '8.000 DPI', 'Trọng lượng': '85 g', 'Đèn LED': 'RGB' }
    },
    {
      id: 'mouse-rival-3', cat: 'mouse', brand: 'SteelSeries', name: 'Chuột SteelSeries Rival 3', price: 690000, added: '2026-03-11', stock: 22,
      specs: { 'Kết nối': 'Có dây USB', 'Cảm biến': '8.500 CPI', 'Trọng lượng': '77 g', 'Đèn LED': 'RGB' }
    },
    {
      id: 'mouse-deathadder-v3', cat: 'mouse', brand: 'Razer', name: 'Chuột Razer DeathAdder V3', price: 1690000, added: '2026-06-14', stock: 14,
      specs: { 'Kết nối': 'Có dây USB', 'Cảm biến': 'Focus Pro 30K', 'Trọng lượng': '59 g', 'Đèn LED': 'Không' }
    },
    {
      id: 'mouse-g502x-ls', cat: 'mouse', brand: 'Logitech', name: 'Chuột Logitech G502 X Lightspeed', price: 2890000, added: '2026-05-30', stock: 10,
      specs: { 'Kết nối': 'Lightspeed 2.4 GHz', 'Cảm biến': 'HERO 25K', 'Trọng lượng': '102 g', 'Đèn LED': 'Không' }
    },
    {
      id: 'mouse-superlight-2', cat: 'mouse', brand: 'Logitech', name: 'Chuột Logitech G Pro X Superlight 2', price: 3290000, old: 3690000, added: '2026-08-21', stock: 8,
      specs: { 'Kết nối': 'Lightspeed 2.4 GHz', 'Cảm biến': 'HERO 2', 'Trọng lượng': '60 g', 'Đèn LED': 'Không' }
    },
    {
      id: 'mouse-viper-v3-pro', cat: 'mouse', brand: 'Razer', name: 'Chuột Razer Viper V3 Pro', price: 3990000, added: '2026-10-31', isNew: true, stock: 6,
      specs: { 'Kết nối': 'HyperSpeed 2.4 GHz', 'Cảm biến': 'Focus Pro 35K', 'Trọng lượng': '54 g', 'Đèn LED': 'Không' }
    },

    {
      id: 'hs-blackshark-v2x', cat: 'headset', brand: 'Razer', name: 'Tai nghe Razer BlackShark V2 X', price: 990000, added: '2026-04-03', stock: 19,
      specs: { 'Kết nối': 'Có dây 3.5 mm', 'Màng loa': '50 mm', 'Micro': 'Cardioid', 'Trọng lượng': '240 g' }
    },
    {
      id: 'hs-hs55', cat: 'headset', brand: 'Corsair', name: 'Tai nghe Corsair HS55 Stereo', price: 1090000, added: '2026-10-20', isNew: true, stock: 15,
      specs: { 'Kết nối': 'Có dây 3.5 mm', 'Màng loa': '50 mm', 'Micro': 'Gập để tắt tiếng', 'Trọng lượng': '273 g' }
    },
    {
      id: 'hs-cloud-2', cat: 'headset', brand: 'HyperX', name: 'Tai nghe HyperX Cloud II', price: 1790000, old: 2190000, added: '2026-03-19', flash: true, stock: 17,
      specs: { 'Kết nối': 'USB, 3.5 mm', 'Màng loa': '53 mm', 'Âm thanh': 'Giả lập 7.1', 'Micro': 'Tháo rời' }
    },
    {
      id: 'hs-arctis-nova-7', cat: 'headset', brand: 'SteelSeries', name: 'Tai nghe SteelSeries Arctis Nova 7', price: 4290000, old: 4790000, added: '2026-07-25', stock: 7,
      specs: { 'Kết nối': '2.4 GHz, Bluetooth', 'Màng loa': '40 mm', 'Micro': 'Thu gọn vào củ tai', 'Thời lượng pin': 'Khoảng 38 giờ' }
    },
    {
      id: 'hs-gpro-x2', cat: 'headset', brand: 'Logitech', name: 'Tai nghe Logitech G Pro X 2 Lightspeed', price: 5490000, added: '2026-09-02', stock: 0,
      specs: { 'Kết nối': 'Lightspeed 2.4 GHz, Bluetooth, 3.5 mm', 'Màng loa': '50 mm graphene', 'Micro': 'Tháo rời', 'Thời lượng pin': 'Khoảng 50 giờ' }
    },

    {
      id: 'desk-z120', cat: 'desk', brand: 'QCMH', name: 'Bàn gaming chân chữ Z QCMH Z120', price: 1490000, old: 1790000, added: '2026-05-05', flash: true, stock: 16,
      specs: { 'Mặt bàn': '120 × 60 cm', 'Chiều cao': '75 cm', 'Chất liệu': 'Gỗ MDF phủ vân carbon, khung thép', 'Tải trọng': '80 kg' }
    },
    {
      id: 'desk-plain-120', cat: 'desk', brand: 'QCMH', name: 'Bàn gỗ cao su QCMH Plain 120', price: 1990000, added: '2026-10-18', isNew: true, stock: 12,
      specs: { 'Mặt bàn': '120 × 60 cm', 'Chiều cao': '74 cm', 'Chất liệu': 'Gỗ cao su ghép, chân thép sơn tĩnh điện', 'Tải trọng': '100 kg' }
    },
    {
      id: 'desk-corner-160', cat: 'desk', brand: 'QCMH', name: 'Bàn góc chữ L QCMH Corner 160', price: 2890000, added: '2026-06-22', stock: 7,
      specs: { 'Mặt bàn': '160 × 120 cm (chữ L)', 'Chiều cao': '75 cm', 'Chất liệu': 'Gỗ MDF chống ẩm, khung thép', 'Tải trọng': '100 kg' }
    },
    {
      id: 'desk-lift-140', cat: 'desk', brand: 'QCMH', name: 'Bàn nâng hạ điện QCMH Lift 140', price: 6990000, old: 8490000, added: '2026-08-15', stock: 9, warranty: 24,
      specs: { 'Mặt bàn': '140 × 70 cm', 'Chiều cao': '72 – 118 cm', 'Động cơ': '2 động cơ, nhớ 4 vị trí', 'Tải trọng': '100 kg' }
    },
    {
      id: 'desk-flexispot-e7', cat: 'desk', brand: 'FlexiSpot', name: 'Khung bàn nâng hạ FlexiSpot E7', price: 9990000, added: '2026-09-10', stock: 4, warranty: 60,
      specs: { 'Mặt bàn phù hợp': '120 – 200 cm', 'Chiều cao': '58 – 123 cm', 'Động cơ': '2 động cơ, nhớ 4 vị trí', 'Tải trọng': '125 kg' }
    },

    {
      id: 'chair-mesh-s', cat: 'chair', brand: 'QCMH', name: 'Ghế lưới văn phòng QCMH Mesh S', price: 1290000, added: '2026-10-17', isNew: true, stock: 20,
      specs: { 'Kiểu ghế': 'Lưới lưng trung', 'Tay vịn': 'Cố định', 'Ngả lưng': 'Đến 115°', 'Tải trọng': '110 kg' }
    },
    {
      id: 'chair-racer-g2', cat: 'chair', brand: 'QCMH', name: 'Ghế gaming QCMH Racer G2', price: 2590000, added: '2026-04-14', stock: 11,
      specs: { 'Kiểu ghế': 'Gaming bọc da PU', 'Tay vịn': '2D', 'Ngả lưng': 'Đến 160°', 'Tải trọng': '120 kg' }
    },
    {
      id: 'chair-sihoo-m57', cat: 'chair', brand: 'Sihoo', name: 'Ghế công thái học Sihoo M57', price: 3290000, old: 3690000, added: '2026-06-28', stock: 9, warranty: 24,
      specs: { 'Kiểu ghế': 'Công thái học lưng lưới', 'Tay vịn': '3D', 'Ngả lưng': 'Đến 126°', 'Tải trọng': '150 kg' }
    },
    {
      id: 'chair-ergo-m1', cat: 'chair', brand: 'QCMH', name: 'Ghế công thái học QCMH Ergo M1', price: 3490000, old: 4290000, added: '2026-07-20', flash: true, stock: 13, warranty: 24,
      specs: { 'Kiểu ghế': 'Công thái học lưng lưới', 'Tay vịn': '4D', 'Ngả lưng': 'Đến 135°, khoá 4 nấc', 'Tải trọng': '130 kg' }
    },
    {
      id: 'chair-tc100', cat: 'chair', brand: 'Corsair', name: 'Ghế gaming Corsair TC100 Relaxed', price: 5490000, added: '2026-05-16', stock: 5, warranty: 24,
      specs: { 'Kiểu ghế': 'Gaming bọc vải', 'Tay vịn': '2D', 'Ngả lưng': 'Đến 160°', 'Tải trọng': '120 kg' }
    },
    {
      id: 'chair-titan-evo', cat: 'chair', brand: 'Secretlab', name: 'Ghế gaming Secretlab Titan Evo Regular', price: 13990000, added: '2026-11-08', isNew: true, stock: 2, warranty: 36,
      specs: { 'Kiểu ghế': 'Gaming, tựa lưng tích hợp', 'Tay vịn': '4D từ tính', 'Ngả lưng': 'Đến 165°', 'Tải trọng': '100 kg' }
    }
  ],

  vouchers: [
    { code: 'QCMH100', title: 'Giảm 100.000 ₫', desc: 'Cho đơn hàng từ 3.000.000 ₫', type: 'fixed', value: 100000, min: 3000000 },
    {
      code: 'LINHKIEN5', title: 'Giảm 5% linh kiện', desc: 'Tối đa 500.000 ₫, đơn từ 5.000.000 ₫', type: 'percent', value: 5, max: 500000, min: 5000000,
      cats: ['cpu', 'mainboard', 'ram', 'vga', 'storage', 'psu', 'case', 'cooler']
    },
    {
      code: 'GOCMAY10', title: 'Giảm 10% bàn & ghế', desc: 'Tối đa 400.000 ₫, đơn từ 1.500.000 ₫', type: 'percent', value: 10, max: 400000, min: 1500000,
      cats: ['desk', 'chair']
    },
    { code: 'FREESHIP', title: 'Miễn phí giao hàng', desc: 'Giao tiêu chuẩn, đơn từ 500.000 ₫', type: 'ship', value: 0, min: 500000 }
  ],

  guides: [
    {
      id: 'chon-nguon', title: 'Chọn nguồn bao nhiêu watt là đủ?', date: '2026-11-05', cat: 'psu',
      summary: 'Cộng công suất CPU và card màn hình, thêm phần còn lại của máy, rồi chừa dư khoảng 30%.',
      body: [
        'Hai linh kiện ăn điện nhiều nhất là CPU và card màn hình. Lấy công suất của hai món này cộng lại, thêm khoảng 100 W cho bo mạch chủ, RAM, ổ cứng và quạt, bạn có con số tiêu thụ khi máy chạy nặng.',
        'Nguồn hoạt động êm và bền nhất khi tải ở mức 50 – 70%. Vì vậy hãy chọn nguồn có công suất cao hơn con số vừa tính khoảng 30%. Ví dụ máy tiêu thụ 500 W thì nguồn 650 – 750 W là hợp lý.'
      ],
      tips: ['Card đời mới dùng đầu 12V-2×6: ưu tiên nguồn chuẩn ATX 3.x để không phải dùng cáp chuyển.', 'Chứng nhận 80 Plus Gold tiết kiệm điện hơn Bronze khi máy bật nhiều giờ mỗi ngày.', 'Trang Build PC của QCMH tự ước tính công suất và báo khi nguồn bạn chọn bị thiếu.']
    },
    {
      id: 'chon-bus-ram', title: 'DDR5 6000 hay 6400: chọn bus RAM nào?', date: '2026-10-29', cat: 'ram',
      summary: 'Với Ryzen đời 7000 và 9000, bộ 6000 MHz CL30 là điểm cân bằng giữa hiệu năng và độ ổn định.',
      body: [
        'Bus cao hơn không phải lúc nào cũng nhanh hơn. Trên nền tảng AM5, bộ kit DDR5 6000 MHz CL30 thường chạy ổn định ngay khi bật EXPO, còn các bộ bus cao hơn có thể cần chỉnh tay.',
        'Nền tảng Intel LGA1851 chịu bus cao tốt hơn, nên bộ 6400 MHz trở lên có ý nghĩa nếu bo mạch chủ của bạn hỗ trợ. Dù chọn bus nào, hãy lắp 2 thanh để chạy kênh đôi.'
      ],
      tips: ['Sau khi lắp, vào BIOS bật XMP hoặc EXPO, nếu không RAM chỉ chạy ở bus mặc định.', 'Chơi game và làm việc văn phòng: 32 GB là đủ dùng lâu dài.', 'Dựng phim 4K, chạy máy ảo: cân nhắc 64 GB.']
    },
    {
      id: 'am5-hay-lga1851', title: 'AM5 hay LGA1851: chọn nền tảng nào cho bộ máy mới?', date: '2026-10-21', cat: 'cpu',
      summary: 'Hai nền tảng đều dùng DDR5. Khác biệt nằm ở dòng CPU bạn nhắm tới và kế hoạch nâng cấp sau này.',
      body: [
        'Socket quyết định bạn lắp được CPU nào. AM5 dùng cho AMD Ryzen 7000 và 9000, trong đó các mẫu X3D có bộ nhớ đệm lớn rất mạnh khi chơi game. LGA1851 dùng cho Intel Core Ultra 200S, mạnh ở các tác vụ đa nhân.',
        'Cả hai đều chỉ dùng RAM DDR5, nên phần RAM bạn mua hôm nay vẫn dùng lại được khi đổi CPU cùng socket.'
      ],
      tips: ['Chủ yếu chơi game: xem các mẫu Ryzen X3D trên AM5.', 'Dựng phim, render, lập trình biên dịch nhiều: xem Core Ultra 7, Ultra 9 hoặc Ryzen 9.', 'Ngân sách thấp: LGA1700 với Core i5 đời 14 và bo mạch DDR4 vẫn là lựa chọn tiết kiệm.']
    },
    {
      id: 'vram-8gb', title: 'Card 8 GB còn đủ chơi game Full HD?', date: '2026-10-12', cat: 'vga',
      summary: 'Đủ cho phần lớn game ở Full HD, nhưng một số tựa mới cần hạ chất lượng texture.',
      body: [
        'Ở độ phân giải Full HD, card 8 GB vẫn chạy tốt đa số game eSports và game ra mắt vài năm gần đây. Với các tựa game mới có texture nặng, bạn có thể phải hạ một nấc thiết lập để tránh giật.',
        'Nếu bạn định chơi ở QHD hoặc muốn dùng card trong nhiều năm, bản 12 GB hoặc 16 GB sẽ đỡ phải hạ thiết lập về sau.'
      ],
      tips: ['Full HD, game eSports: card 8 GB là đủ.', 'QHD hoặc bật ray tracing: nên từ 12 GB.', 'Làm đồ hoạ 3D, chạy mô hình AI trên máy: ưu tiên 16 GB.']
    },
    {
      id: 'ban-nang-ha', title: 'Bàn nâng hạ: cần xem gì trước khi mua?', date: '2026-10-03', cat: 'desk',
      summary: 'Xem số động cơ, dải chiều cao, tải trọng và độ rung khi nâng lên mức cao nhất.',
      body: [
        'Bàn 2 động cơ nâng êm và chịu tải tốt hơn bàn 1 động cơ, đáng tiền nếu bạn đặt cả thùng máy lên mặt bàn. Dải chiều cao cần đủ thấp khi ngồi và đủ cao khi đứng: hãy đo chiều cao khuỷu tay của bạn ở cả hai tư thế.',
        'Mặt bàn sâu 70 cm trở lên giúp đặt màn hình 27 inch ở khoảng cách dễ chịu cho mắt.'
      ],
      tips: ['Tính tổng cân nặng màn hình, thùng máy, tay treo: nên dưới 70% tải trọng của bàn.', 'Bộ điều khiển có nhớ vị trí giúp đổi tư thế chỉ bằng 1 lần bấm.', 'Chừa dây nguồn và dây màn hình đủ dài cho lúc bàn ở mức cao nhất.']
    },
    {
      id: 'chinh-ghe', title: 'Chỉnh ghế công thái học đúng tư thế trong 5 bước', date: '2026-09-24', cat: 'chair',
      summary: 'Chỉnh theo thứ tự từ dưới lên: chiều cao, độ sâu đệm, tựa lưng, tay vịn, rồi tới tựa đầu.',
      body: [
        'Ghế tốt vẫn gây mỏi nếu chỉnh sai. Hãy chỉnh theo thứ tự từ dưới lên, mỗi bước chỉ mất vài giây.'
      ],
      steps: ['Chiều cao: hai bàn chân đặt phẳng trên sàn, đầu gối gập khoảng 90°.', 'Độ sâu đệm ngồi: chừa 2 – 3 ngón tay giữa mép đệm và khoeo chân.', 'Tựa lưng: phần đỡ thắt lưng nằm đúng chỗ cong của lưng dưới.', 'Tay vịn: ngang mặt bàn, vai thả lỏng, khuỷu tay gập khoảng 90°.', 'Tựa đầu: chạm nhẹ gáy khi bạn ngả người ra sau.']
    }
  ],

  faqs: [
    { q: 'Bao lâu thì nhận được hàng?', a: 'Đơn nội thành TP. Hồ Chí Minh và Hà Nội: giao hoả tốc trong 2 – 4 giờ, giao tiêu chuẩn trong ngày hoặc ngày hôm sau. Các tỉnh thành khác: 2 – 4 ngày làm việc.' },
    { q: 'Có được kiểm tra hàng trước khi thanh toán không?', a: 'Có. Bạn được mở hộp kiểm tra ngoại quan, tem và số serial cùng nhân viên giao hàng trước khi thanh toán.' },
    { q: 'Mua đủ bộ PC có được lắp ráp không?', a: 'Có. Khi mua đủ CPU, bo mạch chủ, RAM, nguồn và vỏ case tại QCMH, kỹ thuật viên lắp ráp, đi dây và cài hệ điều hành bản dùng thử miễn phí.' },
    { q: 'QCMH có hỗ trợ trả góp không?', a: 'Có. Trả góp 0% lãi suất qua thẻ tín dụng cho đơn từ 3.000.000 ₫, kỳ hạn 3, 6 hoặc 12 tháng. Chọn “Trả góp qua thẻ” ở bước thanh toán, nhân viên sẽ gọi lại để hướng dẫn.' },
    { q: 'Đổi trả thế nào nếu sản phẩm lỗi?', a: 'Trong 7 ngày đầu, sản phẩm lỗi do nhà sản xuất được đổi mới cùng loại. Sau 7 ngày, sản phẩm được bảo hành theo thời hạn ghi trên trang sản phẩm.' },
    { q: 'Có xuất hoá đơn VAT cho công ty không?', a: 'Có. Hãy ghi thông tin xuất hoá đơn vào ô ghi chú khi đặt hàng. Hoá đơn điện tử được gửi qua email trong 24 giờ sau khi giao hàng.' }
  ],

  provinces: ['An Giang', 'Bắc Ninh', 'Cà Mau', 'Cao Bằng', 'Cần Thơ', 'Đà Nẵng', 'Đắk Lắk', 'Điện Biên', 'Đồng Nai', 'Đồng Tháp', 'Gia Lai', 'Hà Nội', 'Hà Tĩnh', 'Hải Phòng', 'TP. Hồ Chí Minh', 'Huế', 'Hưng Yên', 'Khánh Hòa', 'Lai Châu', 'Lạng Sơn', 'Lào Cai', 'Lâm Đồng', 'Nghệ An', 'Ninh Bình', 'Phú Thọ', 'Quảng Ngãi', 'Quảng Ninh', 'Quảng Trị', 'Sơn La', 'Tây Ninh', 'Thái Nguyên', 'Thanh Hóa', 'Tuyên Quang', 'Vĩnh Long'],

  // ================================================================
  //  DỮ LIỆU DEMO cho trang Tra cứu đơn hàng
  //  Tự nạp vào localStorage ở lần mở web đầu tiên (js/app.js, seedDemo).
  //  Tài khoản demo: demo@qcmh.vn (hoặc 0909 123 456) / mật khẩu demo123
  //    MX261125-QC01  đơn của tài khoản demo (đặt khi đã đăng nhập)
  //    MX261128-QC02  đơn của tài khoản demo (đặt bằng SĐT, chưa đăng nhập)
  //    MX261120-QC03  đơn của khách khác: chỉ tra được bằng mã, thông tin bị che
  //  Muốn nạp lại: F12 → Application → Local Storage → Clear, rồi tải lại trang.
  // ================================================================
  demo: {
    users: [
      { id: 'u-demo', name: 'Nguyễn Văn Demo', phone: '0909123456', email: 'demo@qcmh.vn', province: 'TP. Hồ Chí Minh',
        address: '25 Nguyễn Thị Minh Khai, phường Bến Thành', salt: 'demo-qcmh',
        pass: 'sha256:0b800d53bffae7da351bcf9b492a00c0cfcfbec80095dd214a85d1d788abea7f', created: '2026-11-20T09:00:00.000Z' }
    ],
    orders: [
      {
        code: 'MX261125-QC01', userId: 'u-demo', date: '2026-11-25T03:15:00.000Z', status: 'Đang giao hàng',
        items: [
          { id: 'cpu-i5-14400f', name: 'Intel Core i5-14400F', price: 3690000, qty: 1 },
          { id: 'vga-arc-b580', name: 'ASRock Intel Arc B580 Challenger 12GB OC', price: 7290000, qty: 1 }
        ],
        subtotal: 10980000, discount: 549000, voucher: 'LINHKIEN5', ship: 0,
        shipLabel: 'Giao tiêu chuẩn', payLabel: 'Chuyển khoản ngân hàng', total: 10431000,
        customer: { name: 'Nguyễn Văn Demo', phone: '0909 123 456', email: 'demo@qcmh.vn', province: 'TP. Hồ Chí Minh',
          address: '25 Nguyễn Thị Minh Khai, phường Bến Thành', note: '' }
      },
      {
        code: 'MX261128-QC02', userId: '', date: '2026-11-28T11:40:00.000Z', status: 'Đã tiếp nhận',
        items: [
          { id: 'mon-aoc-24g4', name: 'Màn hình AOC 24G4 23.8 inch FHD IPS 180Hz', price: 3290000, qty: 1 },
          { id: 'mouse-g102', name: 'Chuột Logitech G102 Lightsync', price: 390000, qty: 1 }
        ],
        subtotal: 3680000, discount: 100000, voucher: 'QCMH100', ship: 0,
        shipLabel: 'Giao tiêu chuẩn', payLabel: 'Thanh toán khi nhận hàng', total: 3580000,
        customer: { name: 'Nguyễn Văn Demo', phone: '0909 123 456', email: '', province: 'TP. Hồ Chí Minh',
          address: '25 Nguyễn Thị Minh Khai, phường Bến Thành', note: 'Gọi trước khi giao' }
      },
      {
        code: 'MX261120-QC03', userId: '', date: '2026-11-20T07:05:00.000Z', status: 'Đã giao thành công',
        items: [
          { id: 'chair-mesh-s', name: 'Ghế lưới văn phòng QCMH Mesh S', price: 1290000, qty: 1 },
          { id: 'desk-z120', name: 'Bàn gaming chân chữ Z QCMH Z120', price: 1490000, qty: 1 }
        ],
        subtotal: 2780000, discount: 278000, voucher: 'GOCMAY10', ship: 0,
        shipLabel: 'Nhận tại showroom', payLabel: 'Thanh toán khi nhận hàng', total: 2502000,
        customer: { name: 'Trần Thị Mai', phone: '0938 765 432', email: 'mai.tran@example.com', province: 'Bình Dương',
          address: '', note: '' }
      }
    ]
  }
};
