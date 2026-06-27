import { FaqTopic, BranchLocation } from './types';

export const APP_LOGO = "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/Logo%20VietinBank.png";

export const SUPPORT_ADVISOR = {
  name: "Trần Hoàng Trung",
  title: "Chuyên viên tư vấn VietinBank",
  phone: "0973.874.232",
  message: "Cảm ơn Quý khách đã phản hồi. Quý khách có thể liên hệ Chuyên viên tư vấn Trần Hoàng Trung – số điện thoại: 0973.874.232 để hỗ trợ trực tiếp. Em sẽ cố gắng cải thiện để phục vụ Quý khách tốt hơn!"
};

export const FAQ_TOPICS: FaqTopic[] = [
  {
    id: "forgot_password",
    title: "Hướng dẫn quên mật khẩu iPay",
    icon: "KeyRound",
    description: "Lấy lại mật khẩu đăng nhập VietinBank iPay nhanh chóng ngay trên điện thoại",
    videoUrl: "https://www.youtube.com/watch?v=86r0pxPOzbs",
    steps: [
      {
        step: 1,
        text: "Ở màn hình đăng nhập, chọn 'Quên mật khẩu'.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/1.1.png"
      },
      {
        step: 2,
        text: "Nhập tên đăng nhập và số điện thoại đăng ký sau đó bấm “Tiếp tục”.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/1.2.png"
      },
      {
        step: 3,
        text: "Nhập mã OTP được gửi về tin nhắn SMS, sau đó bấm Tiếp tục.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/1.3.png"
      },
      {
        step: 4,
        text: "Xác thực khuôn mặt theo yêu cầu. Sau khi hoàn thành iPay sẽ gửi mật khẩu mới về tin nhắn (SMS). Bấm đăng nhập iPay để tiếp tục.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/1.4.png"
      },
      {
        step: 5,
        text: "Nhập mật khẩu theo yêu cầu: Mật khẩu hiện tại nhập theo mật khẩu gửi trong SMS; Mật khẩu mới là mật khẩu Quý khách cần đổi. Bấm Tiếp tục.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/1.5.png"
      },
      {
        step: 6,
        text: "Thực hiện quét khuôn mặt để xác nhận đổi mật khẩu thành công.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/1.6.png"
      }
    ]
  },
  {
    id: "close_card",
    title: "Hướng dẫn đóng thẻ",
    icon: "CreditCard",
    description: "Chủ động khóa/đóng thẻ ngân hàng không còn nhu cầu sử dụng trên VietinBank iPay",
    videoUrl: "https://www.youtube.com/watch?v=acdT3KxET40",
    steps: [
      {
        step: 1,
        text: "Đăng nhập vào App VietinBank iPay.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/2.1.png"
      },
      {
        step: 2,
        text: "Vào mục 'Danh sách thẻ' hoặc Dịch vụ thẻ.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/2.2.png"
      },
      {
        step: 3,
        text: "Xem đúng thẻ cần đóng, bấm vào phần 'Xem thêm' / Cài đặt thẻ.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/2.3.png"
      },
      {
        step: 4,
        text: "Chọn tính năng 'Đóng thẻ' trong danh sách tùy chọn.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/2.4.png"
      },
      {
        step: 5,
        text: "Nhập mã xác thực xác minh OTP gửi về số điện thoại.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/2.5.png"
      },
      {
        step: 6,
        text: "Xác nhận OTP để hoàn tất đóng thẻ an toàn.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/2.6.png"
      }
    ]
  },
  {
    id: "cccd_chip",
    title: "Xác thực CCCD gắn chip",
    icon: "ShieldCheck",
    description: "Cập nhật và xác thực dữ liệu Căn cước công dân gắn chip qua sóng NFC",
    videoUrl: "https://www.youtube.com/watch?v=9yYn3SbMT9A",
    steps: [
      {
        step: 1,
        text: "Đăng nhập ứng dụng VietinBank iPay trên điện thoại.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.1.png"
      },
      {
        step: 2,
        text: "Tại thông báo yêu cầu hoặc mục Cài đặt, click vào “Bắt đầu chụp”.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.2.png"
      },
      {
        step: 3,
        text: "Chụp rõ nét mặt trước Căn cước công dân gắn chip.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.3.png"
      },
      {
        step: 4,
        text: "Chụp rõ nét mặt sau Căn cước công dân gắn chip.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.4.png"
      },
      {
        step: 5,
        text: "Đọc hướng dẫn vị trí chip NFC và click vào nút “Đã hiểu”.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.5.png"
      },
      {
        step: 6,
        text: "Đưa gương mặt vào khung hình để xác thực khuôn mặt sinh trắc học.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.6.png"
      },
      {
        step: 7,
        text: "Đặt mặt trước CCCD áp sát ngay mặt sau lưng điện thoại để đọc chip NFC.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.7.png"
      },
      {
        step: 8,
        text: "Giữ yên thiết bị cho đến khi đọc xong 100%, sau đó bấm 'Tiếp tục' để hoàn tất.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.8.png"
      }
    ]
  },
  {
    id: "biometrics",
    title: "Hướng dẫn cập nhật sinh trắc học",
    icon: "ScanFace",
    description: "Chuẩn hóa dữ liệu khuôn mặt sinh trắc học theo Quyết định 2345/QĐ-NHNN",
    videoUrl: "https://www.youtube.com/watch?v=9yYn3SbMT9A",
    steps: [
      {
        step: 1,
        text: "Đăng nhập VietinBank iPay, chọn banner 'Cập nhật sinh trắc học' ngay trên trang chủ.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.1.png"
      },
      {
        step: 2,
        text: "Chuẩn bị CCCD gắn chip và bấm 'Bắt đầu chụp'.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.2.png"
      },
      {
        step: 3,
        text: "Chụp mặt trước CCCD trong điều kiện đủ ánh sáng, không bị lóa mờ.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.3.png"
      },
      {
        step: 4,
        text: "Chụp tiếp mặt sau CCCD gắn chip khớp vào khung hình.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.4.png"
      },
      {
        step: 5,
        text: "Nhấn 'Đã hiểu' để chuyển sang bước quét chip NFC.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.5.png"
      },
      {
        step: 6,
        text: "Thực hiện quay camera trước, quay trái/phải/nhìn thẳng để quét khuôn mặt 3D.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.6.png"
      },
      {
        step: 7,
        text: "Áp thẻ CCCD gắn chip vào mặt sau điện thoại để đối chiếu xác thực chip NFC.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.7.png"
      },
      {
        step: 8,
        text: "Kiểm tra lại toàn bộ thông tin đối chiếu, bấm 'Tiếp tục' / Lưu để cập nhật thành công.",
        image: "https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.8.png"
      }
    ]
  }
];

export const SAVINGS_TERMS = [
  { months: 1, label: "1 Tháng", defaultRate: 3.0 },
  { months: 2, label: "2 Tháng", defaultRate: 3.0 },
  { months: 3, label: "3 Tháng", defaultRate: 3.3 },
  { months: 6, label: "6 Tháng", defaultRate: 4.3 },
  { months: 9, label: "9 Tháng", defaultRate: 4.3 },
  { months: 12, label: "12 Tháng", defaultRate: 5.0 },
  { months: 18, label: "18 Tháng", defaultRate: 5.0 },
  { months: 24, label: "24 Tháng", defaultRate: 5.3 },
  { months: 36, label: "36 Tháng", defaultRate: 5.3 }
];

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    id: 1,
    name: "Trụ sở chính CN Bắc Phú Thọ",
    address: "Số 3769 đường Hùng Vương, Khu 1, Phường Vân Phú, Phú Thọ",
    phone: "0210.3970001",
    hours: "Thứ 2 đến thứ 6: 07:30 - 11:30 & 13:00 - 16:30 | Thứ 7 & CN: Nghỉ giao dịch",
    iframeSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1857.7846301743398!2d105.34349832652241!3d21.36747892312532!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3134924582a965d3%3A0x1d0abdf50c3cf7a7!2zTmfDom4gaMOgbmcgVGjGsMahbmcgTWFpIGhbmcgTeG6o2kgQ-G7lSBQaOG6p24gQ8O0bmcgVGjGsMahbmcgVmnhu4d0IE5hbSBC4bqvYyBQaMO6IFRo4buN!5e0!3m2!1svi!2s!4v1781584247164!5m2!1svi!2s"
  },
  {
    id: 2,
    name: "PGD Phong Châu - CN Bắc Phú Thọ",
    address: "Khu 9, Xã Lâm Thao, Phú Thọ",
    phone: "0210.3970001",
    hours: "Thứ 2 đến thứ 6: 07:30 - 11:30 & 13:00 - 16:30 | Thứ 7 & CN: Nghỉ giao dịch",
    iframeSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d475684.4200053823!2d104.7161865234375!3d21.339269333668994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x313491e0b40bc9b9%3A0xfa2e41f5465e7c9!2zQ8O0bmcgVGjGsMahbmcgVmnhu4d0IE5hbSAtIFBHRCBQaG9uZyBDaMOidQ!5e0!3m2!1svi!2s!4v1781584685740!5m2!1svi!2s"
  },
  {
    id: 3,
    name: "PGD Tam Nông - CN Bắc Phú Thọ",
    address: "Khu 24, Xã Vạn Xuân, Phú Thọ",
    phone: "0210.3970001",
    hours: "Thứ 2 đến thứ 6: 07:30 - 11:30 & 13:00 - 16:30 | Thứ 7 & CN: Nghỉ giao dịch",
    iframeSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d237934.68131945547!2d105.01252453234414!3d21.28217656649342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31348f0064e188a7%3A0xbdf062d2a79ff0b7!2zVGnhu4d0aW5iYW5rIC0gUEdEIFRhbSBOw7RuZw!5e0!3m2!1svi!2s!4v1781593135548!5m2!1svi!2s"
  },
  {
    id: 4,
    name: "PGD Bãi Bằng - CN Bắc Phú Thọ",
    address: "Số 220 Khu Đường Nam, Xã Phù Ninh, Phú Thọ",
    phone: "0210.3970001",
    hours: "Thứ 2 đến thứ 6: 07:30 - 11:30 & 13:00 - 16:30 | Thứ 7 & CN: Nghỉ giao dịch",
    iframeSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59432.8848387123!2d105.26901319158715!3d21.407407714907443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x313493e01fee00bf%3A0x3257d9a3cbbf9ada!2sVietinBank!5e0!3m2!1svi!2s!4v1781593208853!5m2!1svi!2s"
  },
  {
    id: 5,
    name: "PGD Vân Cơ - CN Bắc Phú Thọ",
    address: "Số 2989 đường Hùng Vương, Phường Nông Trang, Phú Thọ",
    phone: "0210.3970001",
    hours: "Thứ 2 đến thứ 6: 07:30 - 11:30 & 13:00 - 16:30 | Thứ 7 & CN: Nghỉ giao dịch",
    iframeSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d475682.34555091604!2d104.78828430175783!3d21.339908902769686!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3134928687faeb61%3A0x3d23067589c5863c!2sVietinbank%20-%20Atm!5e0!3m2!1svi!2s!4v1781593305579!5m2!1svi!2s"
  },
  {
    id: 6,
    name: "PGD Văn Lang - CN Bắc Phú Thọ",
    address: "Số 2375 đường Hùng Vương, Khu 8, Phường Nông Trang, Phú Thọ",
    phone: "0210.3970001",
    hours: "Thứ 2 đến thứ 6: 07:30 - 11:30 & 13:00 - 16:30 | Thứ 7 & CN: Nghỉ giao dịch",
    iframeSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d475721.7515959704!2d104.80270385742189!3d21.327756612981435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31348d61a58e0c07%3A0x6d783b954769fa5c!2zUEdEIFbEg24gTGFuZw!5e0!3m2!1svi!2s!4v1781593339491!5m2!1svi!2s"
  },
  {
    id: 7,
    name: "PGD Thanh Sơn - CN Bắc Phú Thọ",
    address: "Số 64, phố Hoàng Sơn, Xã Thanh Sơn, Phú Thọ",
    phone: "0210.3970001",
    hours: "Thứ 2 đến thứ 6: 07:30 - 11:30 & 13:00 - 16:30 | Thứ 7 & CN: Nghỉ giao dịch",
    iframeSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d476091.0741268814!2d104.60357666015624!3d21.21353996963236!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31348653c0ab0a0f%3A0xecafd51cffc5e24c!2zMTU5IFFMMzIsIFFRb1c4cyIFBow7ogVGjhu40!5e0!3m2!1svi!2s!4v1781593373690!5m2!1svi!2s"
  }
];
