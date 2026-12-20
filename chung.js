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
/* tên tuần: "Tuần 17" hoặc tên riêng (vd. tuần kiểm tra không đánh số) */
const tenTuan=w=>w.ten?esc(w.ten):"Tuần "+esc(w.so);
/* nội dung một mục lịch: chữ (có thể là link), người phụ trách, dòng phụ */
function noiDungMuc(m,goc){
  const nd=m.lien_ket?`<a class="h" href="${esc((goc||"")+m.lien_ket)}">${esc(m.noi_dung)}</a>`:`<span class="h">${esc(m.noi_dung)}</span>`;
  const ng=(m.nguoi||[]).length?`<span class="nguoi">${m.nguoi.map(n=>`<b class="${/Hương/.test(n)?"huong":""}">${esc(n)}</b>`).join("")}</span>`:"";
  const x=[m.thanh_phan,m.dia_diem].filter(Boolean).map(esc).join(" · ");
  return nd+ng+(x?`<span class="x">${x}</span>`:"");
}
/* xếp theo ngày; cùng ngày giữ đúng thứ tự trong file */
const xepMuc=ds=>(ds||[]).slice().sort((a,b)=>ngay(a.ngay)-ngay(b.ngay));
/* bảng lịch một tuần: Ngày (gộp ô theo ngày) | Buổi | Công việc | Phụ trách | Ghi chú */
function bangTuan(w,goc){
  const muc=xepMuc(w.muc),t=homNay();
  if(!muc.length)return '<p class="empty">Tuần này chưa có mục nào.</p>';
  let rows="";
  muc.forEach((m,i)=>{
    const d=ngay(m.ngay),dau=i===0||muc[i-1].ngay!==m.ngay,n=muc.filter(x=>x.ngay===m.ngay).length;
    const nd=m.lien_ket?`<a href="${esc((goc||"")+m.lien_ket)}">${esc(m.noi_dung)}</a>`:esc(m.noi_dung);
    const ng=(m.nguoi||[]).map(x=>`<b class="${/Hương/.test(x)?"huong":""}">${esc(x)}</b>`).join("");
    const gc=[m.thanh_phan,m.dia_diem].filter(Boolean).map(esc).join(" · ");
    rows+=`<tr class="${d<t?"qua":""}${dau?" dau":""}">${dau?`<th scope="row" rowspan="${n}"><span>${THU[d.getDay()]}</span>${dm(d)}</th>`:""}<td class="b">${esc(m.gio||"")}</td><td class="nd">${nd}</td><td><span class="nguoi">${ng}</span></td><td class="gc">${gc}</td></tr>`;
  });
  return `<div class="bang-wrap"><table class="bang"><thead><tr><th>Ngày</th><th>Buổi</th><th>Công việc</th><th>Phụ trách</th><th>Ghi chú</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
