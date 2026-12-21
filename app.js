document.getElementById("year").textContent=new Date().getFullYear();
const container=document.getElementById("articles");
container.innerHTML=articles.map(a=>`<article class="article"><div class="visual">EBUR<br>NEWS</div><div class="body"><span class="tag">${a.categorie}</span><h3>${a.titre}</h3><p>${a.resume}</p><div class="meta">${a.date} · ${a.auteur}</div></div></article>`).join("");