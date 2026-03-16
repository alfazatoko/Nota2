
const { jsPDF } = window.jspdf;

let items=[]
let total=0

let riwayat=JSON.parse(localStorage.getItem("riwayatNota"))||[]

document.getElementById("trx").innerText="TRX"+Date.now()

document.getElementById("tanggal").innerText=
new Date().toLocaleString("id-ID")

// FORMAT ANGKA INDONESIA
function formatUang(x){
return Number(x).toLocaleString("id-ID")
}

// INPUT FORMAT ANGKA
document.getElementById("harga").addEventListener("input",function(){
let val=this.value.replace(/\./g,"")
if(val) this.value=formatUang(val)
})

// LOGO UPLOAD
document.getElementById("logoUpload").addEventListener("change",function(){

let file=this.files[0]

let reader=new FileReader()

reader.onload=function(e){

localStorage.setItem("logoToko",e.target.result)

document.getElementById("logoPreview").src=e.target.result

}

reader.readAsDataURL(file)

})

let logoSaved=localStorage.getItem("logoToko")

if(logoSaved){
document.getElementById("logoPreview").src=logoSaved
}

// TAMBAH BARANG
function tambah(){

let barang=document.getElementById("barang").value

let harga=document.getElementById("harga").value.replace(/\./g,"")

let qty=document.getElementById("qty").value

let jumlah=harga*qty

items.push({barang,harga,qty,total:jumlah})

let tabel=document.getElementById("tabel")

let row=tabel.insertRow()

row.insertCell(0).innerText=barang
row.insertCell(1).innerText=formatUang(harga)
row.insertCell(2).innerText=qty
row.insertCell(3).innerText=formatUang(jumlah)

row.insertCell(4).innerHTML=
"<button onclick='hapus(this)'>X</button>"

total+=Number(jumlah)

document.getElementById("total").innerText=formatUang(total)

}

// HAPUS ITEM
function hapus(btn){

let row=btn.parentNode.parentNode

row.remove()

}

// PRINT
function printNota(){
window.print()
}

// SHARE PDF
function sharePDF(){

let doc=new jsPDF()

let y=20

let logo=localStorage.getItem("logoToko")

if(logo){
doc.addImage(logo,"PNG",80,10,40,20)
y=40
}

doc.setFontSize(16)
doc.text("NOTA PENJUALAN",20,y)

y+=10

doc.setFontSize(10)

doc.text("No: "+document.getElementById("trx").innerText,20,y)

y+=6

doc.text("Tanggal: "+new Date().toLocaleString("id-ID"),20,y)

y+=10

items.forEach(i=>{

doc.text(i.barang,20,y)
doc.text("Qty:"+i.qty,120,y)
doc.text("Rp "+formatUang(i.total),160,y)

y+=6

})

y+=10

doc.setFontSize(14)
doc.text("TOTAL : Rp "+formatUang(total),20,y)

doc.save("nota-penjualan.pdf")

}

// SIMPAN RIWAYAT
function simpan(){

let trx={

no:document.getElementById("trx").innerText,

tanggal:new Date().toLocaleString("id-ID"),

items:items,

total:total

}

riwayat.push(trx)

localStorage.setItem("riwayatNota",JSON.stringify(riwayat))

tampilRiwayat()

}

// TAMPIL RIWAYAT
function tampilRiwayat(){

let div=document.getElementById("riwayat")

div.innerHTML=""

riwayat.forEach(t=>{

let html=`<div class="itemRiwayat">

<b>${t.no}</b><br>
${t.tanggal}<br>

`

t.items.forEach(i=>{

html+=`
${i.barang} | ${i.qty} x Rp ${formatUang(i.harga)} = Rp ${formatUang(i.total)}<br>
`

})

html+=`<b>Total: Rp ${formatUang(t.total)}</b></div>`

div.innerHTML+=html

})

}

tampilRiwayat()
