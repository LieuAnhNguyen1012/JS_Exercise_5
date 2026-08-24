// BÀI 1: TÍNH TUYỂN SINH
function tinhDiemKhuVuc(khuVuc) {
  if (khuVuc === "A") {
    return 2;
  }

  if (khuVuc === "B") {
    return 1;
  }

  if (khuVuc === "C") {
    return 0.5;
  }

  return 0;
}

function tinhDiemDoiTuong(doiTuong) {
  if (doiTuong === 1) {
    return 2.5;
  }

  if (doiTuong === 2) {
    return 1.5;
  }

  if (doiTuong === 3) {
    return 1;
  }

  return 0;
}

document.getElementById("btnTinhTuyenSinh").onclick = function (event) {
  event.preventDefault();

  var diemChuanInput = document.getElementById("txtDiemChuan").value;
  var diemMon1Input = document.getElementById("txtDiemMon1").value;
  var diemMon2Input = document.getElementById("txtDiemMon2").value;
  var diemMon3Input = document.getElementById("txtDiemMon3").value;
  var khuVucInput = document.getElementById("txtKhuVuc").value;
  var doiTuongInput = document.getElementById("txtDoiTuong").value;

  var ketQuaElement = document.getElementById("txtKetQuaTuyenSinh");

  if (
    diemChuanInput === "" ||
    diemMon1Input === "" ||
    diemMon2Input === "" ||
    diemMon3Input === "" ||
    khuVucInput.trim() === "" ||
    doiTuongInput === ""
  ) {
    ketQuaElement.innerHTML = "Vui lòng nhập đầy đủ thông tin.";
    return;
  }

  var diemChuan = Number(diemChuanInput);
  var diemMon1 = Number(diemMon1Input);
  var diemMon2 = Number(diemMon2Input);
  var diemMon3 = Number(diemMon3Input);

  var khuVuc = khuVucInput.trim().toUpperCase();
  var doiTuong = Number(doiTuongInput);

  if (
    diemChuan < 0 ||
    diemChuan > 30 ||
    diemMon1 < 0 ||
    diemMon1 > 10 ||
    diemMon2 < 0 ||
    diemMon2 > 10 ||
    diemMon3 < 0 ||
    diemMon3 > 10
  ) {
    ketQuaElement.innerHTML = "Điểm nhập vào không hợp lệ.";
    return;
  }

  if (!["A", "B", "C", "X"].includes(khuVuc)) {
    ketQuaElement.innerHTML = "Khu vực chỉ nhận A, B, C hoặc X.";
    return;
  }

  if (![0, 1, 2, 3].includes(doiTuong)) {
    ketQuaElement.innerHTML = "Đối tượng chỉ nhận 0, 1, 2 hoặc 3.";
    return;
  }

  var diemUuTienKhuVuc = tinhDiemKhuVuc(khuVuc);
  var diemUuTienDoiTuong = tinhDiemDoiTuong(doiTuong);

  var tongDiem =
    diemMon1 + diemMon2 + diemMon3 + diemUuTienKhuVuc + diemUuTienDoiTuong;

  var coMonBiDiemKhong = diemMon1 === 0 || diemMon2 === 0 || diemMon3 === 0;

  var ketQua;

  if (coMonBiDiemKhong) {
    ketQua = "Rớt vì có môn bị điểm 0";
  } else if (tongDiem >= diemChuan) {
    ketQua = "Đậu";
  } else {
    ketQua = "Rớt";
  }

  console.log("Tổng điểm:", tongDiem);
  console.log("Kết quả:", ketQua);

  ketQuaElement.innerHTML = "Kết quả: " + ketQua + " | Tổng điểm: " + tongDiem;
};

// BÀI 2: TÍNH TIỀN ĐIỆN
function tinhTienDienTheoBac(soKw) {
  var tongTien = 0;

  if (soKw <= 50) {
    tongTien = soKw * 500;
  } else if (soKw <= 100) {
    tongTien = 50 * 500 + (soKw - 50) * 650;
  } else if (soKw <= 200) {
    tongTien = 50 * 500 + 50 * 650 + (soKw - 100) * 850;
  } else if (soKw <= 350) {
    tongTien = 50 * 500 + 50 * 650 + 100 * 850 + (soKw - 200) * 1100;
  } else {
    tongTien =
      50 * 500 + 50 * 650 + 100 * 850 + 150 * 1100 + (soKw - 350) * 1300;
  }

  return tongTien;
}

document.getElementById("btnTinhTienDien").onclick = function (event) {
  event.preventDefault();

  var tenKhachHang = document.getElementById("txtTenKhachHang").value.trim();

  var soKwInput = document.getElementById("txtSoKw").value;
  var soKw = Number(soKwInput);

  var ketQuaElement = document.getElementById("txtKetQuaTienDien");

  if (tenKhachHang === "") {
    ketQuaElement.innerHTML = "Vui lòng nhập tên khách hàng.";
    return;
  }

  if (soKwInput === "" || isNaN(soKw) || soKw < 0) {
    ketQuaElement.innerHTML = "Số điện tiêu thụ không hợp lệ.";
    return;
  }

  var tongTien = tinhTienDienTheoBac(soKw);

  var tienDienDaDinhDang = new Intl.NumberFormat("vi-VN").format(tongTien);

  console.log("Khách hàng:", tenKhachHang);
  console.log("Số điện tiêu thụ:", soKw);
  console.log("Tiền điện:", tongTien);

  ketQuaElement.innerHTML =
    "Khách hàng: " +
    tenKhachHang +
    " | Tiền điện: " +
    tienDienDaDinhDang +
    " VNĐ";
};

// BÀI 3: TÍNH THUẾ THU NHẬP CÁ NHÂN
function tinhThueTheoBac(thuNhapChiuThue) {
  var tienThue = 0;

  if (thuNhapChiuThue <= 0) {
    tienThue = 0;
  } else if (thuNhapChiuThue <= 60000000) {
    tienThue = thuNhapChiuThue * 0.05;
  } else if (thuNhapChiuThue <= 120000000) {
    tienThue = 60000000 * 0.05 + (thuNhapChiuThue - 60000000) * 0.1;
  } else if (thuNhapChiuThue <= 210000000) {
    tienThue =
      60000000 * 0.05 + 60000000 * 0.1 + (thuNhapChiuThue - 120000000) * 0.15;
  } else if (thuNhapChiuThue <= 384000000) {
    tienThue =
      60000000 * 0.05 +
      60000000 * 0.1 +
      90000000 * 0.15 +
      (thuNhapChiuThue - 210000000) * 0.2;
  } else if (thuNhapChiuThue <= 624000000) {
    tienThue =
      60000000 * 0.05 +
      60000000 * 0.1 +
      90000000 * 0.15 +
      174000000 * 0.2 +
      (thuNhapChiuThue - 384000000) * 0.25;
  } else if (thuNhapChiuThue <= 960000000) {
    tienThue =
      60000000 * 0.05 +
      60000000 * 0.1 +
      90000000 * 0.15 +
      174000000 * 0.2 +
      240000000 * 0.25 +
      (thuNhapChiuThue - 624000000) * 0.3;
  } else {
    tienThue =
      60000000 * 0.05 +
      60000000 * 0.1 +
      90000000 * 0.15 +
      174000000 * 0.2 +
      240000000 * 0.25 +
      336000000 * 0.3 +
      (thuNhapChiuThue - 960000000) * 0.35;
  }

  return tienThue;
}

document.getElementById("btnTinhThueThuNhap").onclick = function (event) {
  event.preventDefault();

  var hoTen = document.getElementById("txtHoTenThue").value.trim();

  var tongThuNhapInput = document.getElementById("txtTongThuNhapNam").value;

  var soNguoiPhuThuocInput =
    document.getElementById("txtSoNguoiPhuThuoc").value;

  var tongThuNhap = Number(tongThuNhapInput);
  var soNguoiPhuThuoc = Number(soNguoiPhuThuocInput);

  var ketQuaElement = document.getElementById("txtKetQuaThueThuNhap");

  if (hoTen === "") {
    ketQuaElement.innerHTML = "Vui lòng nhập họ tên.";
    return;
  }

  if (tongThuNhapInput === "" || isNaN(tongThuNhap) || tongThuNhap < 0) {
    ketQuaElement.innerHTML = "Tổng thu nhập không hợp lệ.";
    return;
  }

  if (
    soNguoiPhuThuocInput === "" ||
    isNaN(soNguoiPhuThuoc) ||
    soNguoiPhuThuoc < 0 ||
    !Number.isInteger(soNguoiPhuThuoc)
  ) {
    ketQuaElement.innerHTML = "Số người phụ thuộc không hợp lệ.";
    return;
  }

  var thuNhapChiuThue = tongThuNhap - 4000000 - soNguoiPhuThuoc * 1600000;

  if (thuNhapChiuThue < 0) {
    thuNhapChiuThue = 0;
  }

  var tienThue = tinhThueTheoBac(thuNhapChiuThue);

  var thuNhapDaDinhDang = new Intl.NumberFormat("vi-VN").format(
    thuNhapChiuThue,
  );

  var tienThueDaDinhDang = new Intl.NumberFormat("vi-VN").format(
    Math.round(tienThue),
  );

  console.log("Họ tên:", hoTen);
  console.log("Thu nhập chịu thuế:", thuNhapChiuThue);
  console.log("Thuế phải trả:", tienThue);

  ketQuaElement.innerHTML =
    "Họ tên: " +
    hoTen +
    " | Thu nhập chịu thuế: " +
    thuNhapDaDinhDang +
    " VNĐ | Thuế phải trả: " +
    tienThueDaDinhDang +
    " VNĐ";
};

// BÀI 4: TÍNH TIỀN CÁP
function tinhTienCapNhaDan(soKenhCaoCap) {
  var phiHoaDon = 4.5;
  var phiDichVu = 20.5;
  var phiKenhCaoCap = soKenhCaoCap * 7.5;

  return phiHoaDon + phiDichVu + phiKenhCaoCap;
}

function tinhPhiKetNoiDoanhNghiep(soKetNoi) {
  var phiKetNoi = 75;

  if (soKetNoi > 10) {
    phiKetNoi = 75 + (soKetNoi - 10) * 5;
  }

  return phiKetNoi;
}

function tinhTienCapDoanhNghiep(soKetNoi, soKenhCaoCap) {
  var phiHoaDon = 15;

  var phiKetNoi = tinhPhiKetNoiDoanhNghiep(soKetNoi);

  var phiKenhCaoCap = soKenhCaoCap * 50;

  return phiHoaDon + phiKetNoi + phiKenhCaoCap;
}

function capNhatONhapKetNoi() {
  var loaiKhachHang = document.getElementById("slLoaiKhachHangCap").value;

  var nhomKetNoi = document.getElementById("connectionGroupCap");

  var soKetNoiInput = document.getElementById("txtSoKetNoiCap");

  if (loaiKhachHang === "doanh-nghiep") {
    nhomKetNoi.classList.remove("cable-hidden");
    soKetNoiInput.disabled = false;
  } else {
    nhomKetNoi.classList.add("cable-hidden");
    soKetNoiInput.disabled = true;
    soKetNoiInput.value = "";
  }
}

document.getElementById("slLoaiKhachHangCap").onchange = function () {
  capNhatONhapKetNoi();
};

document.getElementById("btnTinhTienCap").onclick = function (event) {
  event.preventDefault();

  var maKhachHang = document.getElementById("txtMaKhachHangCap").value.trim();

  var loaiKhachHang = document.getElementById("slLoaiKhachHangCap").value;

  var soKetNoiInput = document.getElementById("txtSoKetNoiCap").value;

  var soKenhInput = document.getElementById("txtSoKenhCaoCap").value;

  var soKetNoi = Number(soKetNoiInput);
  var soKenhCaoCap = Number(soKenhInput);

  var ketQuaElement = document.getElementById("txtKetQuaTienCap");

  if (maKhachHang === "") {
    ketQuaElement.innerHTML = "Vui lòng nhập mã khách hàng.";
    return;
  }

  if (loaiKhachHang === "") {
    ketQuaElement.innerHTML = "Vui lòng chọn loại khách hàng.";
    return;
  }

  if (
    soKenhInput === "" ||
    isNaN(soKenhCaoCap) ||
    soKenhCaoCap < 0 ||
    !Number.isInteger(soKenhCaoCap)
  ) {
    ketQuaElement.innerHTML = "Số kênh cao cấp không hợp lệ.";
    return;
  }

  if (
    loaiKhachHang === "doanh-nghiep" &&
    (soKetNoiInput === "" ||
      isNaN(soKetNoi) ||
      soKetNoi <= 0 ||
      !Number.isInteger(soKetNoi))
  ) {
    ketQuaElement.innerHTML = "Số kết nối không hợp lệ.";
    return;
  }

  var tongTien = 0;
  var tenLoaiKhachHang = "";

  if (loaiKhachHang === "nha-dan") {
    tongTien = tinhTienCapNhaDan(soKenhCaoCap);

    tenLoaiKhachHang = "Nhà dân";
  } else {
    tongTien = tinhTienCapDoanhNghiep(soKetNoi, soKenhCaoCap);

    tenLoaiKhachHang = "Doanh nghiệp";
  }

  var tienCapDaDinhDang = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(tongTien);

  console.log("Mã khách hàng:", maKhachHang);
  console.log("Loại khách hàng:", tenLoaiKhachHang);
  console.log("Tổng tiền cáp:", tongTien);

  ketQuaElement.innerHTML =
    "Mã khách hàng: " +
    maKhachHang +
    " | Loại: " +
    tenLoaiKhachHang +
    " | Tiền cáp: " +
    tienCapDaDinhDang;
};

// Ẩn ô số kết nối khi vừa tải trang
capNhatONhapKetNoi();

// NÚT TRỞ VỀ ĐẦU TRANG

var backToTopButton = document.getElementById("back-to-top-button");

if (backToTopButton) {
  backToTopButton.style.display = "none";

  window.onscroll = function () {
    if (window.scrollY > 300) {
      backToTopButton.style.display = "block";
    } else {
      backToTopButton.style.display = "none";
    }
  };

  backToTopButton.onclick = function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
}
