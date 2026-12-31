/* Plantillas de la carta para año nuevo 2027, con gatitos.
 * Uso: Carta2027.open({ plantilla, drinks, onClose, onPublish })
 *   plantilla  'cotillon' (predeterminada) o 'tejados'
 *   drinks     [{ name, note, ings, img }]
 *   onPublish  opcional: sin él no aparece el botón de publicar
 */
window.Carta2027 = (function () {
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Encuadre: qué parte de cada foto (apaisada) queda al centro
const POS = {
  'whisky-sour': '50% 50%',
  'espresso-martini': '53% 50%',
  'negroni': '50% 70%',
  'pisco-sour': '36% 50%',
  'french-75': '96% 50%',
  'gin-tonic': '52% 50%',
  'destornillador': '42% 50%',
  'tequila-sunrise': '53% 50%',
  'piscola': '52% 50%',
  'rusty-nail': '62% 50%',
  'spritz-rosato': '42% 50%',
  'malibu-sunrise': '46% 50%',
  'garibaldi': '50% 50%',
  'spritz-st-germain': '52% 50%',
  'black-russian': '62% 50%'
};
const COLORS = ['#FFC928', '#FF8DB4', '#4FC79C', '#7DBDFF'];

// silueta de cabeza de gato en caja 0-100
const HEAD='M5 52C4 36 4 20 7 8C8 2 13 2 17 6L34 19C44 15.5 56 15.5 66 19L83 6C87 2 92 2 93 8C96 20 96 36 95 52C95 80 76 97 50 97C24 97 5 80 5 52Z';
const segs=[[5,52,4,36,4,20,7,8],[7,8,8,2,13,2,17,6],[17,6,22,10,28,14,34,19],[34,19,44,15.5,56,15.5,66,19],[66,19,72,14,78,10,83,6],[83,6,87,2,92,2,93,8],[93,8,96,20,96,36,95,52],[95,52,95,80,76,97,50,97],[50,97,24,97,5,80,5,52]];
const poly='polygon('+segs.flatMap(s=>[...Array(8)].map((_,k)=>{const t=k/8,u=1-t,f=o=>u*u*u*s[o]+3*u*u*t*s[2+o]+3*u*t*t*s[4+o]+t*t*t*s[6+o];return f(0).toFixed(1)+'% '+f(1).toFixed(1)+'%'})).join(',')+')';
// gato sentado de espaldas, caja 100x140
const SIT=(c,flip)=>`<g${flip?' transform="translate(100 0) scale(-1 1)"':''}><path d="M76 124C98 128 108 108 98 92C94 85 99 78 105 81" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"></path><path d="M50 46C31 50 20 84 18 112C17 131 30 138 50 138C70 138 83 131 82 112C80 84 69 50 50 46Z" fill="${c}"></path><path d="M27 40C25 27 26 15 29 7C30 4 33 4 35 6L44 16C48 15 52 15 56 16L65 6C67 4 70 4 71 7C74 15 75 27 73 40C71 53 62 59 50 59C38 59 29 53 27 40Z" fill="${c}"></path></g>`;
const WALK=c=>`<path d="M21 36C10 34 6 22 11 10" fill="none" stroke="${c}" stroke-width="5.5" stroke-linecap="round"></path><path d="M18 40C18 29 28 28 40 29C52 30 60 26 68 27C74 28 75 40 70 46C62 51 30 51 22 48C19 46 18 43 18 40Z" fill="${c}"></path><path d="M25 44L20 62M34 46L38 62M60 46L56 62M68 42L74 61" stroke="${c}" stroke-width="6.5" stroke-linecap="round"></path><path d="M66 22C65 15 66 8 68 4C69 2 71 3 72 4L77 9H83L88 4C89 3 91 2 92 4C94 8 95 15 94 22C93 30 87 34 80 34C73 34 67 30 66 22Z" fill="${c}"></path>`;
const burst=(x,y,r,c,n=12,w=2.5,a=.42)=>{let l='',dots='';for(let i=0;i<n;i++){const t=i/n*2*Math.PI+.13,k=i%2?1:.78,C=Math.cos(t),Z=Math.sin(t);l+=`M${(x+C*r*a).toFixed(1)} ${(y+Z*r*a).toFixed(1)}L${(x+C*r*k).toFixed(1)} ${(y+Z*r*k).toFixed(1)}`;dots+=`<circle cx="${(x+C*r*(k+.15)).toFixed(1)}" cy="${(y+Z*r*(k+.15)).toFixed(1)}" r="${w*.8}" fill="${c}"></circle>`}return `<path d="${l}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"></path>${dots}`};
const ico=(d)=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"></path></svg>`;
const NEXT='M5 12h14M13 6l6 6-6 6',PREV='M19 12H5M11 6l-6 6 6 6',GRID='M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z';

const anims=(from)=>['fwd0','fwd1','back0','back1'].map(k=>`.g27 .${k}{animation:g27-${k} .42s cubic-bezier(.2,.8,.2,1)}@keyframes g27-${k}{from{${from(k[0]=='f'?1:-1)}}}`).join('\n');
const reset='margin:0;border:0;font:inherit;cursor:pointer;';

/* ───────── Tejados a medianoche ───────── */
const tejados=(()=>{const N='#0B1030',W='#FFC95E',T='#F4F2EC',R='#04061A';
const btn=`${reset}min-height:54px;padding:0 22px;border-radius:14px;font-weight:700;font-size:17px;display:flex;align-items:center;justify-content:center;gap:10px;`;
const win=(x,y,on)=>`<rect x="${x}" y="${y}" width="13" height="19" rx="6.5 " fill="${on?W:'#1C2769'}"></rect>`.replace('6.5 ','6.5');
let sky='';[[20,300,64],[92,268,72],[306,280,84]].forEach(([x,y,w],b)=>{sky+=`<path d="M${x} 440V${y}h${w}V440z" fill="#2C3A94"></path>`;for(let r=0;r<4;r++)for(let c=0;c<Math.floor((w-14)/22);c++)sky+=win(x+12+c*22,y+16+r*32,(r*3+c*2+b)%4==0)});
const cover=v=>`<section style="flex:1;display:flex;flex-direction:column;min-height:0">
<div style="padding:44px 28px 0;display:flex;flex-direction:column;gap:6px;position:relative">
<p style="margin:0;font-size:17px;color:#C3CAEE">Rayito's Bar, carta de año nuevo</p>
<h1 style="margin:0;font-family:'Yeseva One',Georgia,serif;font-weight:400;font-size:128px;line-height:.92;letter-spacing:-.03em;color:${W}">2027</h1>
</div>
<div style="flex:1;min-height:250px;position:relative">
<svg viewBox="0 0 390 440" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible">
<path d="M0 440V322C90 296 300 296 390 322V440Z" fill="#1A2463"></path><g class="b1">${burst(86,120,66,'#FF7E6B',16,3)}</g><g class="b2">${burst(262,92,84,W,20,3)}</g><g class="b3">${burst(196,206,42,'#8FD3FF',12,2.6)}</g><g class="b2">${burst(350,210,30,'#FF7E6B',10,2.4)}</g>
${sky}
<path d="M0 440V392L120 352L250 380L390 340V440Z" fill="${R}"></path><path d="M330 372V318h30v46z" fill="${R}"></path><path d="M325 312h40v9h-40z" fill="${R}"></path>
<g transform="translate(36 262) scale(.8)">${SIT(R)}</g><g transform="translate(120 277) scale(.6)">${SIT(R)}</g><g transform="translate(206 246) scale(.95)">${SIT(R,1)}</g>
</svg></div>
<div style="background:${R};padding:14px 24px 28px;display:flex;flex-direction:column;gap:12px">
<button type="button" data-act="begin" style="${btn}background:${W};color:#1B1200">Ver trago por trago ${ico(NEXT)}</button>
<button type="button" data-act="showAll" style="${btn}background:#1A2257;color:${T}">Ver los ${v.total} tragos juntos</button>
</div></section>`;
const one=v=>`<section style="flex:1;display:flex;flex-direction:column;min-height:0">
<div style="display:flex;justify-content:space-between;align-items:center;padding:14px 20px 10px">
<button type="button" data-act="home" style="${reset}min-height:44px;background:transparent;color:${T};padding:0;font-family:'Yeseva One',Georgia,serif;font-size:19px">Rayito's Bar <span style="color:${W}">2027</span></button>
<button type="button" data-act="showAll" style="${reset}min-height:44px;padding:0 14px;border-radius:12px;background:#1A2257;color:${T};font-weight:600;font-size:15px;display:flex;align-items:center;gap:8px">${ico(GRID)} Ver todos</button></div>
<div style="flex:1;min-height:220px;position:relative;margin:0 34px">
<div class="${v.anim}" style="position:absolute;inset:0;box-sizing:border-box;border:9px solid #26307A;border-bottom:0;border-radius:200px 200px 0 0;overflow:hidden;background:${W}"><img src="${esc(v.d.img)}" alt="${esc(v.d.name)}" style="width:100%;height:100%;object-fit:cover;object-position:${v.d.pos};display:block"></div>
<svg viewBox="0 0 110 140" aria-hidden="true" style="position:absolute;right:-22px;bottom:0;height:132px;width:104px">${SIT(R)}</svg>
</div>
<div style="height:14px;background:#26307A;margin:0 16px;border-radius:3px"></div>
<div class="${v.anim}" style="padding:20px 28px 0;min-height:118px;box-sizing:border-box;display:flex;flex-direction:column;gap:6px">
<h2 style="margin:0;font-family:'Yeseva One',Georgia,serif;font-weight:400;font-size:40px;line-height:1.02;letter-spacing:-.01em;color:${T}">${esc(v.d.name)}</h2>
${v.d.note ? `<p style="margin:0;font-size:16px;color:${W}">${esc(v.d.note)}</p>` : ''}
<p style="margin:0;font-size:18px;line-height:1.4;color:#C3CAEE;text-wrap:pretty">${esc(v.d.ings)}</p></div>
<div style="margin-top:14px;height:58px;background:#2C3A94;flex:none"></div>
<div style="background:${R};padding:16px 20px 24px;position:relative">
<svg viewBox="0 0 100 66" data-cat aria-hidden="true" style="position:absolute;bottom:100%;left:${v.catLeft};width:72px;height:47.5px;transition:left .6s cubic-bezier(.4,0,.2,1)">${WALK(R)}</svg>
<svg viewBox="0 0 60 60" aria-hidden="true" style="position:absolute;bottom:calc(100% + 8px);right:14px;width:44px;height:44px">${burst(30,30,24,W,12,2.6)}</svg>
<div style="display:flex;align-items:center;gap:12px">
<button type="button" data-act="prev" aria-label="Trago anterior" style="${btn}width:58px;padding:0;background:#1A2257;color:${T}">${ico(PREV)}</button>
<p style="margin:0;flex:1;text-align:center;font-size:17px;color:#C3CAEE">${v.num} de ${v.total}</p>
<button type="button" data-act="next" style="${btn}background:${W};color:#1B1200">${v.nextLabel} ${ico(NEXT)}</button></div></div></section>`;
const all=v=>`<section style="flex:1;display:flex;flex-direction:column;min-height:0;overflow-y:auto">
<div style="background:#2C3A94;padding:26px 24px 0;display:flex;align-items:flex-end;justify-content:space-between"><h1 style="margin:0 0 18px;font-family:'Yeseva One',Georgia,serif;font-weight:400;font-size:38px;line-height:1;color:${T}">Los ${v.total}<br>de esta noche</h1>
<svg viewBox="0 0 220 140" aria-hidden="true" style="width:150px;height:95px;flex:none;display:block">${SIT(R)}<g transform="translate(112 38) scale(.73)">${SIT(R,1)}</g></svg></div>
<div style="background:${R};flex:1 0 auto;padding:22px 18px 28px;display:flex;flex-direction:column;gap:24px">
<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px 12px">
${v.drinks.map(x => `<button type="button" data-go="${x.num - 1}" style="${reset}background:transparent;padding:0;color:${T};text-align:center;display:flex;flex-direction:column;gap:8px">
<span style="display:block;position:relative;width:100%;aspect-ratio:4/5;box-sizing:border-box;border:4px solid #26307A;border-bottom-width:9px;border-radius:60px 60px 3px 3px;overflow:hidden;background:${W}"><img src="${esc(x.img)}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:${x.pos};display:block">${x.cat ? `<svg viewBox="0 0 110 140" aria-hidden="true" style="position:absolute;right:2px;bottom:0;width:36px;height:46px">${SIT(R)}</svg>` : ''}</span>
<span style="font-size:15px;font-weight:600;line-height:1.2">${esc(x.name)}</span></button>`).join('')}</div>
<button type="button" data-act="begin" style="${btn}background:${W};color:#1B1200">Ver trago por trago ${ico(NEXT)}</button></div></section>`;
return{fonts:'family=Yeseva+One&family=Figtree:wght@400;600;700',css:`${anims(d=>`opacity:0;transform:translateX(${d*26}px)`)}
.g27 :is(.b1,.b2,.b3){transform-box:fill-box;transform-origin:center;animation:g27-pop 1.1s cubic-bezier(.1,.8,.3,1)}.g27 .b2{animation-duration:1.7s}.g27 .b3{animation-duration:2.2s}@keyframes g27-pop{from{transform:scale(.1);opacity:0}}`,
html:v=>`<div style="width:100%;height:100%;min-height:600px;background:${N};display:flex;justify-content:center"><main style="width:100%;max-width:480px;height:100%;display:flex;flex-direction:column;font-family:Figtree,system-ui,sans-serif;color:${T};background:${N};overflow:hidden">
${v.view === 'portada' ? cover(v) : v.view === 'trago' ? one(v) : all(v)}
</main></div>`}})();

const cotillon=(()=>{const I='#1C1238',P='#FF8DB4';
const btn=`${reset}min-height:58px;padding:0 24px;border-radius:29px;font-weight:700;font-size:18px;display:flex;align-items:center;justify-content:center;gap:10px;`;
const F=`font-family:'Bagel Fat One','Arial Black',sans-serif;font-weight:400;`;
const hat=(a,b)=>`<path d="M50 6L84 84C62 94 38 94 16 84Z" fill="${a}"></path><path d="M40.500 28L64 38L70.500 53L31 50ZM24 66L76 66L84 84C78 87 72 89 66 90Z" fill="${b}"></path><circle cx="50" cy="9" r="9" fill="#FFFFFF"></circle>`;
let conf='';const cc=['#FFC928','#FFFFFF','#4B2BD6','#1FA97C'];for(let k=0;k<34;k++){const x=(k*73+19)%390,y=(k*131+11)%470,r=(k*47)%180;if(x>52&&x<338&&y>30&&y<190)continue;conf+=k%3?`<rect x="${x}" y="${y}" width="${k%2?14:9}" height="6" rx="2" transform="rotate(${r} ${x} ${y})" fill="${cc[k%4]}"></rect>`:`<circle cx="${x}" cy="${y}" r="4.500" fill="${cc[k%4]}"></circle>`}
const whisk=(w)=>`<path d="M14 58L-7 53M14 66L-8 67M15 74L-5 81M86 58L107 53M86 66L108 67M85 74L105 81" stroke="${I}" stroke-width="${w}" stroke-linecap="round" fill="none"></path>`;
const cover=v=>`<section style="flex:1;display:flex;flex-direction:column;min-height:0;position:relative;background:${P}">
<svg viewBox="0 0 390 470" preserveAspectRatio="xMidYMin slice" aria-hidden="true" style="position:absolute;top:0;left:0;width:100%;height:56%">${conf}</svg>
<div style="padding:40px 26px 0;position:relative;text-align:center"><h1 style="margin:0;${F}font-size:52px;line-height:.95;color:${I}">Feliz 2027<br>gatuno</h1><p style="margin:12px 0 0;display:inline-block;background:${P};padding:2px 10px;border-radius:12px;font-size:18px;font-weight:600">Carta de Rayito's Bar</p></div>
<div style="flex:1;min-height:260px;position:relative;margin-top:-8px"><svg viewBox="0 0 390 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible">
<g class="wob"><g transform="translate(115 0) scale(1.6 1.7)">${hat('#4B2BD6','#FFC928')}</g>
<g transform="translate(15 88) scale(3.6)"><path d="${HEAD}" fill="${I}"></path><path d="M12 34C11 25 11 18 13 13L27 24C20 27 15 30 12 34ZM88 34C89 25 89 18 87 13L73 24C80 27 85 30 88 34Z" fill="#FF6F9F"></path>
<path d="M18 53C24 43 38 43 43 54C37 62 24 62 18 53ZM57 54C62 43 76 43 82 53C76 62 63 62 57 54Z" fill="#FFC928"></path><g class="blink"><ellipse cx="31" cy="53.500" rx="3.200" ry="6.500" fill="${I}"></ellipse><ellipse cx="69" cy="53.500" rx="3.200" ry="6.500" fill="${I}"></ellipse></g>
<path d="M45 66H55L50 71.500Z" fill="#FF6F9F" stroke="#FF6F9F" stroke-width="2" stroke-linejoin="round"></path><path d="M50 72V75C48 80 41 80 39 76M50 75C52 80 59 80 61 76" fill="none" stroke="#FFFFFF" stroke-width="1.700" stroke-linecap="round"></path><path d="M30 71L8 67M30 76L8 78M70 71L92 67M70 76L92 78" stroke="#FFFFFF" stroke-width="1.200" stroke-linecap="round"></path></g>
</g></svg></div>
<div style="background:${I};padding:20px 24px 28px;display:flex;flex-direction:column;gap:12px;position:relative">
<button type="button" data-act="begin" style="${btn}background:#FFC928;color:${I}">Ver trago por trago ${ico(NEXT)}</button>
<button type="button" data-act="showAll" style="${btn}background:#3A2A6B;color:#fff">Ver los ${v.total} tragos juntos</button></div></section>`;
const one=v=>`<section style="flex:1;display:flex;flex-direction:column;min-height:0;background:${v.bg};transition:background .35s">
<div style="display:flex;justify-content:space-between;align-items:center;padding:14px 20px 0">
<button type="button" data-act="home" style="${reset}min-height:44px;background:transparent;color:${I};padding:0;${F}font-size:20px">Rayito's Bar</button>
<button type="button" data-act="showAll" style="${reset}min-height:44px;padding:0 16px;border-radius:22px;background:${I};color:#fff;font-weight:600;font-size:15px;display:flex;align-items:center;gap:8px">${ico(GRID)} Ver todos</button></div>
<div style="flex:1;min-height:250px;display:flex;align-items:center;justify-content:center;padding:54px 0 10px;box-sizing:border-box">
<div class="${v.anim}" style="position:relative;width:min(332px,42vh,84vw);aspect-ratio:1">
<svg viewBox="0 0 100 100" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"><g transform="translate(33 -24) rotate(4 17 40) scale(.34 .5)">${hat(I,v.hatc)}</g><path d="${HEAD}" fill="${I}" stroke="${I}" stroke-width="5" stroke-linejoin="round"></path></svg>
<img src="${esc(v.d.img)}" alt="${esc(v.d.name)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${v.d.pos};clip-path:${poly}">
<svg viewBox="0 0 100 100" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible">${whisk(1.8)}<g fill="${I}"><path d="M11 95V90C11 79 33 79 33 90V95C33 104 11 104 11 95ZM67 95V90C67 79 89 79 89 90V95C89 104 67 104 67 95Z"></path></g><path d="M18.500 91V99M25.500 91V99M74.500 91V99M81.500 91V99" stroke="${v.bg}" stroke-width="1.600" stroke-linecap="round"></path></svg></div></div>
<div class="${v.anim}" style="padding:12px 24px 0;min-height:142px;box-sizing:border-box;text-align:center;display:flex;flex-direction:column;gap:8px;color:${I}">
<h2 style="margin:0;${F}font-size:44px;line-height:.98">${esc(v.d.name)}</h2>
${v.d.note ? `<p style="margin:0;font-size:17px;font-weight:700">${esc(v.d.note)}</p>` : ''}
<p style="margin:0;font-size:19px;line-height:1.35;font-weight:500;text-wrap:balance">${esc(v.d.ings)}</p></div>
<div style="display:flex;align-items:center;gap:12px;padding:16px 20px 26px">
<button type="button" data-act="prev" aria-label="Trago anterior" style="${btn}width:58px;padding:0;background:#fff;color:${I}">${ico(PREV)}</button>
<p style="margin:0;flex:1;text-align:center;font-size:18px;font-weight:700;color:${I}">${v.num} de ${v.total}</p>
<button type="button" data-act="next" style="${btn}background:${I};color:#fff">${v.nextLabel} ${ico(NEXT)}</button></div></section>`;
const all=v=>`<section style="flex:1;display:flex;flex-direction:column;min-height:0;overflow-y:auto;background:${I}">
<div style="padding:28px 20px 20px;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:12px"><h1 style="margin:0;${F}font-size:40px;line-height:.95">Todos los<br>tragos</h1><svg viewBox="-8 -30 116 130" aria-hidden="true" style="width:92px;height:103px;flex:none"><g transform="translate(31 -28) scale(.38 .5)">${hat('#FFC928','#4FC79C')}</g><path d="${HEAD}" fill="${P}"></path><path d="M24 55C28 49 36 49 40 55M60 55C64 49 72 49 76 55M50 71C47 78 40 78 38 73M50 71C53 78 60 78 62 73" fill="none" stroke="${I}" stroke-width="3.500" stroke-linecap="round"></path><path d="M45 64H55L50 70Z" fill="${I}"></path></svg></div>
<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0">
${v.drinks.map(x => `<button type="button" data-go="${x.num - 1}" style="${reset}background:${x.bg};color:${I};padding:22px 12px 20px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;${x.span}">
<span style="display:block;position:relative;width:124px;height:124px"><svg viewBox="0 0 100 100" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"><path d="${HEAD}" fill="${I}" stroke="${I}" stroke-width="6" stroke-linejoin="round"></path>${whisk(2.4)}</svg><img src="${esc(x.img)}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${x.pos};clip-path:${poly}"></span>
<span style="${F}font-size:21px;line-height:1.05">${esc(x.name)}</span><span style="font-size:15px;line-height:1.3;font-weight:500;text-wrap:balance">${esc(x.ings)}</span></button>`).join('')}</div>
<div style="padding:22px 20px 28px"><button type="button" data-act="begin" style="${btn}width:100%;background:#FFC928;color:${I}">Ver trago por trago ${ico(NEXT)}</button></div></section>`;
return{fonts:'family=Bagel+Fat+One&family=Outfit:wght@400;500;600;700',css:`${anims(d=>`opacity:0;transform:translateX(${d*60}px) rotate(${d*7}deg)`)}
.g27 .wob{transform-box:fill-box;transform-origin:50% 100%;animation:g27-wob 3.6s ease-in-out infinite}@keyframes g27-wob{50%{transform:rotate(2.500deg)}}
.g27 .blink{transform-box:fill-box;transform-origin:center;animation:g27-blink 4.5s infinite}@keyframes g27-blink{0%,94%,100%{transform:none}97%{transform:scaleY(.1)}}`.replace('2.500','2.5'),
html:v=>`<div style="width:100%;height:100%;min-height:600px;background:${I};display:flex;justify-content:center"><main style="width:100%;max-width:480px;height:100%;display:flex;flex-direction:column;font-family:Outfit,system-ui,sans-serif;color:${I};overflow:hidden">
${v.view === 'portada' ? cover(v) : v.view === 'trago' ? one(v) : all(v)}
</main></div>`}})();


const PLANTILLAS = { cotillon, tejados };
let root = null, state = null, opts = null, lastCat = null;

function values() {
  const total = opts.drinks.length, { view, i, dir, n } = state, p = total > 1 ? i / (total - 1) : 0;
  const drinks = opts.drinks.map((d, k) => ({
    ...d, num: k + 1,
    pos: POS[(d.img || '').split('/').pop().replace(/\.\w+$/, '')] || '50% 50%',
    cat: [1, 5, 6, 11, 12].includes(k % 15),
    bg: COLORS[[0, 1, 2, 3, 1, 0, 3, 2][k % 8]],
    span: k === total - 1 && total % 2 ? 'grid-column:1 / -1' : ''
  }));
  return {
    view, total, num: i + 1, drinks, d: drinks[i] || {},
    nextLabel: i === total - 1 ? 'Ver todos' : 'Siguiente',
    anim: (dir > 0 ? 'fwd' : 'back') + (n % 2),
    bg: COLORS[i % 4], hatc: COLORS[(i + 1) % 4],
    catLeft: `calc(${p * 100}% - ${Math.round(p * 118 - 8)}px)`
  };
}

function draw() {
  const v = values(), box = root.querySelector('.g27-body');
  const had = document.activeElement && box.contains(document.activeElement) && document.activeElement.dataset.act;
  box.innerHTML = v.total ? PLANTILLAS[opts.plantilla].html(v)
    : '<p style="color:#fff;font:18px system-ui,sans-serif;text-align:center;padding:40vh 24px 0;margin:0">No hay cócteles disponibles.</p>';
  if (had) { const b = box.querySelector(`[data-act="${had}"]`); if (b) b.focus({ preventScroll: true }); }
  // el gato camina desde donde estaba
  const cat = box.querySelector('[data-cat]');
  if (cat && lastCat) { cat.style.left = lastCat; cat.getBoundingClientRect(); cat.style.left = v.catLeft; }
  lastCat = cat ? v.catLeft : null;
}

function set(s) { state = { ...state, ...s }; draw(); }
function go(i) {
  if (i < 0) return set({ view: 'portada' });
  if (i >= opts.drinks.length) return set({ view: 'todos' });
  set({ view: 'trago', i, dir: i >= state.i ? 1 : -1, n: state.n + 1 });
}
const ACTS = {
  begin: () => go(0), next: () => go(state.i + 1), prev: () => go(state.i - 1),
  showAll: () => set({ view: 'todos' }), home: () => set({ view: 'portada' }),
  close: () => { const cb = opts.onClose; close(); if (cb) cb(); },
  publish: () => { const cb = opts.onPublish; close(); if (cb) cb(); }
};

function onKey(e) {
  if (e.key === 'Escape' && opts.onClose) return ACTS.close();
  if (!opts.drinks.length || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
  const d = e.key === 'ArrowRight' ? 1 : -1;
  if (state.view === 'trago') go(state.i + d);
  else if (state.view === 'portada' && d > 0) go(0);
  else if (state.view === 'todos' && d < 0) go(opts.drinks.length - 1);
}

function close() {
  document.removeEventListener('keydown', onKey);
  if (root) root.remove();
  root = null;
}

function open(o) {
  close();
  opts = { ...o, plantilla: PLANTILLAS[o.plantilla] ? o.plantilla : 'cotillon' };
  state = { view: 'portada', i: 0, dir: 1, n: 0 };
  lastCat = null;
  const t = PLANTILLAS[opts.plantilla], href = `https://fonts.googleapis.com/css2?${t.fonts}&display=swap`;
  if (!document.querySelector(`link[href="${href}"]`)) {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l);
  }
  root = document.createElement('div');
  root.className = 'g27';
  const tool = 'min-height:44px;padding:0 18px;border:0;border-radius:22px;font:700 15px system-ui,sans-serif;cursor:pointer;';
  root.innerHTML = `<style>
.g27{position:fixed;inset:0;z-index:520;overflow:auto;background:#0B1030;display:flex;flex-direction:column}
.g27-body{flex:1;min-height:0}
.g27 button{-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.g27 button:focus-visible{outline:3px solid currentColor;outline-offset:3px}
${t.css}
@media (prefers-reduced-motion:reduce){.g27 *{animation:none!important;transition:none!important}}
</style>${opts.onPublish || opts.onClose ? `<div style="flex:none;display:flex;justify-content:center;gap:10px;padding:8px;background:#181A20">${opts.onClose ? `<button type="button" data-act="close" style="${tool}background:#33363D;color:#fff">Cerrar</button>` : ''}${opts.onPublish ? `<button type="button" data-act="publish" style="${tool}background:#C86400;color:#fff">Publicar carta</button>` : ''}</div>` : ''}<div class="g27-body"></div>`;
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-act],[data-go]');
    if (!b) return;
    if (b.dataset.go) go(+b.dataset.go); else ACTS[b.dataset.act]();
  });
  let x = 0, y = 0;
  root.addEventListener('touchstart', e => { x = e.changedTouches[0].clientX; y = e.changedTouches[0].clientY; }, { passive: true });
  root.addEventListener('touchend', e => {
    if (state.view !== 'trago') return;
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(state.i + (dx < 0 ? 1 : -1));
  }, { passive: true });
  document.body.appendChild(root);
  document.addEventListener('keydown', onKey);
  draw();
}

return { open, close };
})();
