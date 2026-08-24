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
