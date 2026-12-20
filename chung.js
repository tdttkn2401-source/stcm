/* Hàm dùng chung: đọc dữ liệu, định dạng ngày */
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const THU=["Chủ nhật","Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy"];
/* "2026-12-21" -> Date (giờ địa phương) */
const ngay=s=>{const [y,m,d]=String(s).split("-").map(Number);return new Date(y,m-1,d)};
const dm=d=>String(d.getDate()).padStart(2,"0")+"/"+String(d.getMonth()+1).padStart(2,"0");
const dmy=d=>dm(d)+"/"+d.getFullYear();
const homNay=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
/* đọc file JSON trong thư mục du-lieu, luôn lấy bản mới nhất */
async function docDuLieu(ten,goc){
  const r=await fetch((goc||"")+"du-lieu/"+ten,{cache:"no-cache"});
  if(!r.ok)throw new Error(ten+": "+r.status);
  return r.json();
}
/* tuần đang diễn ra; nếu không có thì tuần sắp tới gần nhất; nếu không có thì tuần cuối */
function chonTuan(ds){
  const t=homNay();
  return ds.find(w=>ngay(w.tu)<=t&&t<=ngay(w.den))||ds.find(w=>ngay(w.tu)>t)||ds[ds.length-1];
}
