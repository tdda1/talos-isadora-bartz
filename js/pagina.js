/* Tema e movimento das seções. Cada peça sai só da posição da rolagem: a volta é igual à ida, e parada a página não gasta nada. */
(function(){
  var raiz=document.documentElement, botao=document.querySelector('.tema');
  function rotulo(){ botao.textContent=raiz.dataset.tema==='escuro'?'Tema claro':'Tema escuro'; }
  if(botao){ botao.hidden=false; rotulo(); botao.addEventListener('click',function(){ raiz.dataset.tema=raiz.dataset.tema==='escuro'?'claro':'escuro'; rotulo(); try{ localStorage.setItem('isadora-tema',raiz.dataset.tema); }catch(e){} }); }
  if(!raiz.classList.contains('anima')) return;

  var pecas=[].slice.call(document.querySelectorAll('[data-mov]')).map(function(n){ return {n:n,tipo:n.dataset.mov}; });
  var retrato=document.querySelector('.retrato'), frases=[].slice.call(retrato.querySelectorAll('h2 span')), H=0, W=0, r={}, pede=0;
  function lim(v){ return v<0?0:v>1?1:v; }
  function macio(a,b,v){ v=lim((v-a)/(b-a)); return v*v*(3-2*v); }
  function solta(v){ v=1-lim(v); return 1-v*v*v; }
  function topo(n){ return n.getBoundingClientRect().top+scrollY; }
  function mede(){ H=innerHeight; W=raiz.clientWidth;
    pecas.forEach(function(q){ var c=q.n.parentNode; q.y=topo(c); q.h=c.offsetHeight;
      if(/esq|dir/.test(q.tipo)){ /* a letra anda só no espaço livre da própria linha: nunca é cortada pela borda da tela */
        var t=q.n.style.transform, s=getComputedStyle(c), g=document.createRange(), cx, tx; q.n.style.transform='none'; g.selectNodeContents(q.n);
        cx=c.getBoundingClientRect(); tx=g.getBoundingClientRect(); q.n.style.transform=t;
        var a=tx.left-cx.left-parseFloat(s.paddingLeft), d=cx.right-parseFloat(s.paddingRight)-tx.right; q.livre=Math.abs(a)>Math.abs(d)?-a:d; } });
    r.y=topo(retrato); r.h=frases[0].parentNode.offsetHeight; r.d=retrato.offsetHeight-retrato.firstElementChild.offsetHeight; pinta(); }
  function poe(n,t,o){ if(n._t!==t){ n._t=t; n.style.transform=t; } if(o!==undefined&&n._o!==o){ n._o=o; n.style.opacity=o; } }
  function pinta(){ pede=0; var y=scrollY;
    pecas.forEach(function(q){ var e=(y+H-q.y)/H, k; if(q.tipo!=='abre'&&(e<-.3||y>q.y+q.h+H*.3)) return;
      if(q.tipo==='fundo'){ k=lim((y+H-q.y)/(H+q.h)); poe(q.n,'translate3d(0,'+((k-.5)*7).toFixed(2)+'%,0) scale(1.09)'); }
      else if(q.tipo==='esq'||q.tipo==='dir'){ k=1-solta(e/.62); poe(q.n,'translate3d('+(k*q.livre).toFixed(1)+'px,0,0)'); }
      else if(q.tipo==='longe-esq'||q.tipo==='longe-dir'){ k=1-solta((e-.05)/.68); poe(q.n,'translate3d('+(k*q.livre).toFixed(1)+'px,0,0)'); }
      else if(q.tipo==='sobe'){ k=1-solta((e-.06)/.34); poe(q.n,'translate3d(0,'+(k*112).toFixed(2)+'%,0)'); }
      else if(q.tipo==='abre'){ k=macio(0,.74,(y-r.y)/r.d); var s=W<900?2.15:1.75; poe(q.n,'scale('+(s-(s-1)*k).toFixed(4)+')'); } });
    var p=(y-r.y)/r.d;
    if(p>-1&&p<2) frases.forEach(function(n,i){ /* uma frase empurra a outra para fora da janela do título, sempre com a cor cheia */
      var ent=i?macio([0,.28,.62][i],[0,.38,.72][i],p):1, sai=i<2?macio([.28,.62][i],[.38,.72][i],p):0;
      poe(n,'translate3d(0,'+((1-ent-sai)*r.h).toFixed(1)+'px,0)'); }); }
  function rola(){ if(!pede) pede=requestAnimationFrame(pinta); }
  addEventListener('scroll',rola,{passive:true});
  var larg=innerWidth, alt=innerHeight;
  addEventListener('resize',function(){ if(innerWidth!==larg||Math.abs(innerHeight-alt)>1){ larg=innerWidth; alt=innerHeight; mede(); } });
  mede(); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(mede); addEventListener('load',mede);
})();
