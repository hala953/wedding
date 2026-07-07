const o=document.getElementById("open"),c=document.getElementById("cover"),k=document.getElementById("card"),m=document.getElementById("music");
o.onclick=()=>{c.style.display="none";k.classList.remove("hide");m.play().catch(()=>{});}
setInterval(()=>{const t=new Date("2026-11-08T18:00:00")-new Date();if(t<0){count.innerHTML="🎉 بدأ الحفل";return;}let d=Math.floor(t/86400000),h=Math.floor(t%86400000/36e5),mi=Math.floor(t%36e5/6e4),s=Math.floor(t%6e4/1e3);count.innerHTML=`${d} يوم ${h} ساعة ${mi} دقيقة ${s} ثانية`;},1000);
setInterval(()=>{let p=document.createElement("div");p.className="petal";p.innerHTML=Math.random()>.5?"🌹":"✨";p.style.left=Math.random()*100+"vw";p.style.animationDuration=(5+Math.random()*6)+"s";document.body.appendChild(p);setTimeout(()=>p.remove(),12000);},250);
