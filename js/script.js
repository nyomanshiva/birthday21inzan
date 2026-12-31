const $=id=>document.getElementById(id);
$("pinTitle").textContent="Untuk "+config.name+", Cintaku";
$("heroName").textContent=config.name;
$("dateText").textContent=config.date+" · The most special day";
$("heroGreeting").textContent="Happy Birthday! "+config.name+" yang paling istimewa 🌸";
$("letterText").textContent=config.letter;
$("signature").textContent=config.signature;
let pin="";
function dots(){ $("dots").replaceChildren(...Array.from(config.pin,(_,i)=>{let e=document.createElement("i");e.className="dot"+(i<pin.length?" filled":"");return e})); }
function key(k){
 if(k==="×")pin=pin.slice(0,-1);
 else if(k==="↵"){
  if(pin===config.pin){$("gate").hidden=true;$("main").hidden=false;$("musicToggle").hidden=false;startAudio();flowers();return}
  $("error").textContent="Kode salah, coba lagi 🌸";pin="";
 }else if(pin.length<config.pin.length){pin+=k;$("error").textContent=""}
 dots();
}
for(const k of ["1","2","3","4","5","6","7","8","9","×","0","↵"]){let b=document.createElement("button");b.textContent=k;b.onclick=()=>key(k);$("keys").append(b)}
$("giftButton").onclick=()=>{$("giftStage").hidden=true;$("pinStage").hidden=false;dots()};
document.addEventListener("keydown",e=>{if($("pinStage").hidden||$("gate").hidden)return;if(/^\d$/.test(e.key))key(e.key);else if(e.key==="Backspace"){e.preventDefault();key("×")}else if(e.key==="Enter")key("↵")});
const blossoms=["🌸","🌺","🌼","🌷","🌻","🪻"];

for(let i=0;i<20;i++){let s=document.createElement("span");s.className="petal";s.textContent=blossoms[i%6];s.style.cssText="left:"+Math.random()*100+"%;font-size:"+(12+Math.random()*20)+"px;animation-duration:"+(16+Math.random()*20)+"s;animation-delay:-"+Math.random()*30+"s";$("petals").append(s)}
function confetti(){for(let i=0;i<55;i++){let e=document.createElement("i");e.className="confetti";e.style.cssText="left:50%;top:35%;width:7px;height:9px;background:"+["#ff91ba","#ffd369","#c8b5ff","#a4e5ce"][i%4]+";--dx:"+(Math.random()*600-300)+"px";document.body.append(e);setTimeout(()=>e.remove(),1900)}}
let candleStep = 0;
function resetNumberCandles() {
  candleStep = 0;
  $("candle2").classList.remove("extinguished");
  $("candle1").classList.remove("extinguished");
  $("resetCandles").hidden = true;
  $("candleHint").textContent = "Ketuk lilin 2 dulu, lalu lilin 1! 🎂";
}
$("candle2").onclick = () => {
  if (candleStep !== 0) return;
  candleStep = 1;
  $("candle2").classList.add("extinguished");
  $("candleHint").textContent = "Sekarang ketuk lilin 1! ✨";
};
$("candle1").onclick = () => {
  if (candleStep === 0) {
    $("candleHint").textContent = "Ketuk lilin 2 terlebih dahulu ya! 🎂";
    return;
  }
  if (candleStep !== 1) return;
  candleStep = 2;
  $("candle1").classList.add("extinguished");
  $("candleHint").textContent = "Make a wish! ✨";
  $("resetCandles").hidden = false;
  confetti();
};
$("resetCandles").onclick = resetNumberCandles;
$("scrollBtn").onclick=()=>$("letter").scrollIntoView();
const blooms=[["🌷",28,80,"Kamu tumbuh indah dengan caramu sendiri."],
              ["🌹",70,42,"Terima kasih sudah menjadi kisah dari hidupku."],
              ["🌻",140,23,"Senyummu seperti bunga matahari, selalu menghadap cahaya dan menghangatkan sekitarnya."],
              ["💐",208,43,"Bersamamu, hari biasa terasa istimewa."],
              ["🌺",252,82,"Semoga kebahagiaan selalu menemukanmu."]];
blooms.forEach(([icon,x,y,msg],i)=>{let line=document.createElementNS("http://www.w3.org/2000/svg","path");line.setAttribute("d","M140 195 Q"+x+" 120 "+x+" "+y);$("stems").append(line);let b=document.createElement("button");b.className="flower";b.textContent=icon;b.style.left=x/280*100+"%";b.style.top=y/245*100+"%";b.onclick=()=>{document.querySelectorAll(".flower").forEach(f=>f.classList.remove("active"));b.classList.add("active");$("flowerMessage").textContent=msg};$("bouquet").append(b)});
const events=[["🌸 Pertemuan","Pertemuan yang Tak Pernah Direncanakan","Sebuah pertemuan sederhana menjadi awal cerita kita."],
              ["💬 Malam-Malam Panjang","Percakapan yang Tak Pernah Terasa Cukup","Obrolan sampai larut malam yang selalu ingin kuulangi."],
              ["💗 Getar Pertama","Saat Rasa Itu Diam-diam Tumbuh","Aku mulai menyadari betapa istimewanya dirimu."],
              ["✨ Hari Ini","Merayakan Dirimu","Hari ini milikmu. Semoga selalu penuh bahagia."]];
events.forEach(([title,sub,body])=>{let el=document.createElement("article");el.className="event";let card=document.createElement("div");card.className="glass";let h=document.createElement("h3");h.textContent=title;let p=document.createElement("p");p.textContent=sub;let q=document.createElement("p");q.textContent=body;card.append(h,p,q);el.append(card);$("timeline").append(el)});
let photos=config.photos.slice();while(photos.length<4)photos.push(null);
function gallery(){ $("gallery").replaceChildren();photos.forEach((src,i)=>{let b=document.createElement("button");b.className="photo";let cover=document.createElement("div");cover.className="cover";cover.textContent="📷 Ketuk untuk membuka";let open=false;b.onclick=()=>{open=!open;cover.replaceChildren();if(open&&src){let img=new Image();img.src=src;img.alt="Kenangan "+(i+1);cover.append(img)}else cover.textContent=open?"Belum ada foto":"📷 Ketuk untuk membuka"};let cap=document.createElement("span");cap.className="caption";cap.textContent="Kenangan "+(i+1);b.append(cover,cap);$("gallery").append(b)})}
gallery();$("addPhotos").onclick=()=>$("photoInput").click();$("photoInput").onchange=e=>{photos=[...photos.filter(Boolean),...Array.from(e.target.files,f=>URL.createObjectURL(f))];gallery()};
const reasons=["Aku bersyukur untuk setiap lelucon konyol yang kamu ceritakan, setiap tawa yang kita bagi, setiap momen bersamamu.",
              "Kamu membuat hari yang berat terasa lebih ringan.",
              "Aku suka caramu melihat dunia dengan penuh rasa ingin tahu.",
              "Terima kasih sudah menjadi tempatku bercerita.",
              "Senyummu selalu membawa kehangatan.",
              "Bersamamu aku belajar untuk lebih sabar.",
              "Hal-hal kecil terasa berarti ketika kita bersama.",
              "Aku bersyukur bisa merayakan hari istimewamu."];
for(let i=0;i<9;i++){let s=document.createElement("i");s.className="slip";s.style.background=["#f3a1be","#b5e2db","#f7d88b","#c9b9ec"][i%4];$("jar").append(s)}
let noteIndex=-1;$("shake").onclick=()=>{noteIndex=(noteIndex+1)%reasons.length;$("note").replaceChildren(document.createTextNode("✨"));let p=document.createElement("p");p.textContent="“"+reasons[noteIndex]+"”";let small=document.createElement("small");small.textContent="CATATAN "+(noteIndex+1)+" DARI "+reasons.length;$("note").append(p,small);$("jar").animate([{transform:"rotate(0)"},{transform:"rotate(-12deg)"},{transform:"rotate(12deg)"},{transform:"rotate(0)"}],{duration:450})};
const audio=$("audio");let songs=config.songs.slice(),idx=0;
function renderTracks(){ $("tracks").replaceChildren();songs.forEach((s,i)=>{let b=document.createElement("button");b.className="track"+(i===idx?" selected":"");b.textContent=(i+1)+".  "+s.title;b.onclick=()=>loadTrack(i,true);$("tracks").append(b)})}
function loadTrack(i,autoplay=false){if(!songs.length)return;idx=(i+songs.length)%songs.length;audio.src=songs[idx].src;$("trackName").textContent=songs[idx].title;renderTracks();if(autoplay)startAudio()}
function startAudio(){if(!songs.length){$("musicInput").click();return}if(!audio.src)loadTrack(idx);audio.play().catch(()=>{$("trackName").textContent="Audio tidak dapat diputar"})}
function toggle(){if(audio.paused)startAudio();else audio.pause()}
$("play").onclick=toggle;$("musicToggle").onclick=toggle;$("prev").onclick=()=>loadTrack(idx-1,true);$("next").onclick=()=>loadTrack(idx+1,true);
audio.onplay=()=>{$("disc").classList.add("playing");$("play").textContent="⏸"};audio.onpause=()=>{$("disc").classList.remove("playing");$("play").textContent="▶"};audio.onended=()=>loadTrack(idx+1,true);audio.ontimeupdate=()=>{$("seek").value=audio.duration?audio.currentTime/audio.duration*100:0};$("seek").oninput=()=>{if(Number.isFinite(audio.duration))audio.currentTime=Number($("seek").value)/100*audio.duration};
$("addMusic").onclick=()=>$("musicInput").click();$("musicInput").onchange=e=>{let files=Array.from(e.target.files);if(!files.length)return;let first=songs.length;songs.push(...files.map(f=>({title:f.name.replace(/\.[^.]+$/,""),src:URL.createObjectURL(f)})));loadTrack(first,true)};
if(songs.length)loadTrack(0);



