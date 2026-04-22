function tinhthue()
{
    let ten = document.getElementById("ten").value;
    let thunhap = Number(document.getElementById("thunhap").value);
    let nguoiphuthuoc = Number(document.getElementById("nguoi").value)

    let thunhapchiuthue = thunhap - 4 - nguoiphuthuoc*1.6;
    let thue = 0;
    
    if(thunhapchiuthue<=60)
        {
            thue = thunhapchiuthue*0.05;
        }
            else if(thunhapchiuthue<=120)
                    {
                        thue = thunhapchiuthue*0.1;
                    }
            else if(thunhapchiuthue<=210)
                    {
                        thue = thunhapchiuthue*0.15;
                    }
            else if(thunhapchiuthue<=384)
                    {
                        thue = thunhapchiuthue*0.2;
                    }
            else if(thunhapchiuthue<=624)
                    {
                        thue = thunhapchiuthue*0.25;
                    }
            else if(thunhapchiuthue<=960)
                    {
                        thue = thunhapchiuthue*0.3;
                    }
    else
        {
            thue = thunhapchiuthue*0.35;
        }
    
    document.getElementById("kq").innerHTML = "Tên:" + ten + "<br>Thuế phải trả:" + thue + "triệu";
}