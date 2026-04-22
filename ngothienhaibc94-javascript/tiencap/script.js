function tinhTienCap() {
  let loai = document.getElementById("loai").value;
  let kenh = Number(document.getElementById("kenh").value);
  let ketNoi = Number(document.getElementById("ketNoi").value);

  let tong = 0;

  // Nhà dân
  if (loai === "nhaDan") 
    {
    tong = 4.5 + 20.5 + kenh * 7.5;
    }

  // Doanh nghiệp
  else if (loai === "doanhNghiep") 
    {
        let phiKetNoi = 0;

        if (ketNoi <= 10) 
            {
        phiKetNoi = 75;
            } 
        else 
            {
        phiKetNoi = 75 + (ketNoi - 10) * 5;
            }

        tong = 15 + phiKetNoi + kenh * 50;
    }

  document.getElementById("kq").innerHTML = "Tiền cáp: " + tong + "$";
}