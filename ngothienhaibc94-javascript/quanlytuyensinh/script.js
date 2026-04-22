document.getElementById("demo").innerHTML = "Xin chào"

function tinhdiem()
{
    let diemchuan = Number(document.getElementById("diemchuan").value);
    let mon1 =  Number(document.getElementById("mon1").value);
    let mon2 =  Number(document.getElementById("mon2").value);
    let mon3 =  Number(document.getElementById("mon3").value);

    let khuvuc = document.getElementById("khuvuc").value
    let doituong = Number(document.getElementById("doituong").value);

    //điểm khu vực
    let diemKV = 0;
    if(khuvuc==="A")
    {
        diemKV = 2;
    }
        else if(khuvuc==="B")
        {
            diemKV = 1;
        }
        else if(khuvuc==="C")
        {
            diemKV = 0.5;
        }
    else
    { 
        diemKV = 0;
    }

    //điểm đối tượng
    let diemDT = 0;
    if(doituong === 1)
    {
        diemDT = 2.5;
    }
        else if(doituong=== 2)
        {
            diemDT = 1.5;
        }
        else if(doituong === 3)
        {
            diemDT = 1;
        }
    else
    { 
        diemDT = 0;
    }

    //tính tổng điểm
    let tongdiem = mon1 + mon2 + mon3 + diemKV + diemDT;

    //đậu hay rớt
    let ketqua="";
    if(mon1 === 0 ||mon2 === 0 ||mon3 === 0 )
        {
            ketqua="Rớt";
        }
        else if(tongdiem >= diemchuan)
                    {
                        ketqua="Đậu";
                    }
    else
        {
            ketqua="Rớt";
        }

    //In điểm
   document.getElementById("kq").textContent = "Tổng:" + tongdiem + "-" + ketqua;
}