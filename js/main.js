(function(){
var q=document.getElementById("tq");
if(q){var T=[["NOX delivered an exceptional website for our brand. Professional, creative and on time!","Arman Rezaei","CEO, TechBrand"],["Their branding gave us a sharper identity and the launch was flawless.","Sara Ahmadi","Founder, Lumen Studio"],["A calm, focused team that ships work we are proud to show.","Reza Karimi","Marketing Lead, Orbit"]],i=0,d=document.querySelectorAll(".dots i");
function show(){q.textContent=T[i][0];document.getElementById("tn").textContent=T[i][1];document.getElementById("tr").textContent=T[i][2];d.forEach(function(x,k){x.className=k===i?"on":""})}
document.querySelectorAll(".ctl button").forEach(function(b){b.onclick=function(){i=(i+ +b.dataset.d+T.length)%T.length;show()}});}
var f=document.getElementById("cf"),m=document.getElementById("msg");
if(f){f.onsubmit=function(e){e.preventDefault();var n=f.n.value.trim(),em=f.e.value.trim(),ms=f.m.value.trim();
if(!n||!ms||!/^\S+@\S+\.\S+$/.test(em)){m.textContent="Enter your name, a valid email and a message.";return}
location.href="mailto:hello@nox.agency?subject="+encodeURIComponent("Project enquiry from "+n)+"&body="+encodeURIComponent(ms+"\n\n"+n+" <"+em+">");
m.textContent="Opening your email app to send the message."};}
})();
