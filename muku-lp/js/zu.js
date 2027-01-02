(function(){
if(!document.getElementById('zu'))return;
function zu(W){
var ba=W.querySelector('.a-ba'),bt=[].slice.call(W.querySelectorAll('.a-kirikae button'));
var N='http://www.w3.org/2000/svg',SU='#24221E',KIN='#8F7D4C',ZOU='#F2EFE6',USU='#7C7970',JI='#A8A18C',SHIRO='#FFFFFF';
var cl=function(t){return Math.max(0,Math.min(1,t))},ease=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},
    mix=function(a,b,t){return a+(b-a)*t},kan=function(T,a,b){return ease(cl((T-a)/(b-a)))},nao=function(T,a,b){return cl((T-a)/(b-a))},
    r1=function(v){return Math.round(v*10)/10},r3=function(v){return Math.round(v*1000)/1000};
function el(p,n,a,t){var e=document.createElementNS(N,n);for(var k in a)e.setAttribute(k,a[k]);if(t!=null)e.textContent=t;p.appendChild(e);return e}
function se(e,a){for(var k in a)e.setAttribute(k,a[k])}
var ASHI={usagi_yoko:[174,230,24,208,38,22,62,208,44,22],usagi_naname:[168,229,18,210,39,19,57,210,43,19],neko_yoko:[179,276,46,246,52,30,98,246,60,30],neko_naname:[172,276,41,247,56,29,97,247,57,29],tanuki_yoko:[172,249,59,228,48,21,107,228,55,21],tanuki_naname:[166,248,60,228,46,20,106,228,49,20],pengin_yoko:[163,218,35,195,49,23,84,195,68,23],pengin_naname:[146,216,10,194,62,22,72,194,64,22],uma_yoko:[182,282,45,252,51,30,96,252,55,30],uma_naname:[168,280,46,249,52,31,98,249,57,31],kuma_yoko:[168,282,26,260,56,22,82,260,62,22],kuma_naname:[166,286,34,264,56,22,90,264,59,22]};

var HITO=[
 {na:'スタッフ',d:'usagi',h:230,x:[-122,174],m:['いい接客を','しなきゃ'],n:['早く出して、','ミスなく'],p:['また来たいと','思ってもらう'],k:['デザートメニューを渡す'],t:[]},
 {na:'店長',d:'neko',h:276,x:[-59,110],m:['何をゴールに','すればいい？'],n:['新人、困って','ないかな'],p:['デザートで','月の売上を','_10万円_増やす'],ps:['デザートで月の売上を','_10万円_増やす'],k:['食事が終わる','頃に勧める'],t:['デザート','~1日_22個_']},
 {na:'料理長',d:'tanuki',h:249,x:[-59,114],f:13,m:['仕込み、','足りるかな'],n:['原価、また','上がってる'],p:['最後のお客様まで','切らさない'],k:['二番手と','仕込む量を','決める'],t:[]},
 {na:'マネージャー',d:'pengin',h:218,x:[-59,110],m:['もっと見て','あげたいのに'],n:['会議と臨店で','しか見られない'],p:['待たせずに、','人件費率_30%_'],k:['混む日の','応援を決める'],t:['@店長','「混む日は','勧められない」']},
 {na:'ディレクター',d:'uma',h:282,x:[-59,110],te:1,m:['全店の予算、','届くかな'],n:['報告と現場、','合ってるかな'],p:['常連を増やして','売上予算を達成'],k:['全店のメニュー','デザインを','見直す'],t:['@お客様','「デザートも','あったんだ」']},
 {na:'経営者',d:'kuma',h:282,x:[-59,114],f:13,te:3,m:['数字は見た。','現場は？'],n:['次の店長、','誰に任せる'],p:['お店を任せられる','人を育てる'],k:['本部の報告と'],t:['現場の言葉を','見比べる']}];
var KAO={usagi:68,neko:95,tanuki:93,pengin:111,uma:69,kuma:98};
var S=1.2,OWARI=7,ban_=0;
function oki(pc){return pc?{VW:1000,VH:566,bai:.5,muki:'yoko',ki:0,u:[268,386,504,652,784,896],obi:[254,278],taira:53,hanare:12,
  kuroS:[121,22],kuroE:[706,940],kinS:[346,22],kinE:1000,maru:[121,266,13],musu:266,ten:258,tome:[270,298],
  hata:[22,8,190,60],sao:[22,278,278],ban:[985,246,.55],kyaku:[34,141,170,105],kyaji:[119,132,'middle'],fk:[31,297,1.2],
  fuda:[38,102],ya:[119,100,77],kinya:[216,38,234],kao:[18,1]}
 :{VW:350,VH:912,bai:.21,muki:'naname',ki:36,u:[280,368,496,584,692,800],obi:[14,34],taira:30,hanare:10,
  kuroS:[164,60],kuroE:[626,826],kinS:[344,60],kinE:876,maru:[24,164,12],musu:24,ten:18,tome:[28,52],
  hata:[24,4,186,58],sao:[24,144,64],ban:[34,906,.36],kyaku:[44,88,104,64],kyaji:[156,122,'start'],fk:[42,156,1.2],
  fuda:[156,84],ya:[176,82,69],kinya:[214,33,230],kao:[19,2]}}
function tsukuru(pc){
 var L=oki(pc),VW=L.VW,VH=L.VH,id='a-v3'+(++ban_),B0=L.obi[0],B1=L.obi[1],u=L.u;
 var wk=document.createElement('div');wk.className='a-waku';
 function sv(c){var s=document.createElementNS(N,'svg');se(s,{viewBox:'0 0 '+VW+' '+VH,'aria-hidden':'true','class':c});wk.appendChild(s);return s}
 var D=sv('a-shita'),U=sv('a-ue');
 var F=el(el(D,'defs',{}),'filter',{id:id,filterUnits:'userSpaceOnUse',x:-10,y:-10,width:VW+20,height:VH+20,'color-interpolation-filters':'sRGB'});
 el(F,'feTurbulence',{type:'fractalNoise',baseFrequency:.02,numOctaves:1,seed:3,result:'o'});
 el(F,'feDisplacementMap',{'in':'SourceGraphic',in2:'o',scale:2.4,xChannelSelector:'R',yChannelSelector:'G',result:'d1'});
 el(F,'feTurbulence',{type:'fractalNoise',baseFrequency:.85,numOctaves:1,seed:8,result:'z'});
 el(F,'feDisplacementMap',{'in':'d1',in2:'z',scale:1.8,xChannelSelector:'R',yChannelSelector:'G',result:'d2'});
 el(F,'feColorMatrix',{'in':'z',type:'matrix',values:'0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -6 4.9',result:'a'});
 el(F,'feComposite',{'in':'d2',in2:'a',operator:'in'});
 var F2=el(D.querySelector('defs'),'filter',{id:id+'b',filterUnits:'userSpaceOnUse',x:-10,y:-10,width:VW+20,height:VH+20,'color-interpolation-filters':'sRGB'});
 el(F2,'feTurbulence',{type:'fractalNoise',baseFrequency:.85,numOctaves:1,seed:8,result:'z'});el(F2,'feColorMatrix',{'in':'z',type:'matrix',values:'0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -6 4.9',result:'a'});el(F2,'feComposite',{'in':'SourceGraphic',in2:'a',operator:'in'});
 var H=el(D,'g',{filter:'url(#'+id+'b)'}),G=el(D,'g',{filter:'url(#'+id+')'}),maru={'stroke-linecap':'round','stroke-linejoin':'round',fill:'none'};
 function xy(p,w){return pc?[p,w]:[w,p]}
 function sen(e,p1,w1,p2,w2){var a=xy(p1,w1),b=xy(p2,w2);se(e,{x1:r1(a[0]),y1:r1(a[1]),x2:r1(b[0]),y2:r1(b[1])})}
 function ten(e,p,w){var a=xy(p,w);se(e,{cx:r1(a[0]),cy:r1(a[1])})}
 function li(p,c,w){var e=el(p,'line',maru);se(e,{stroke:c,'stroke-width':w});return e}
 function tx(p,x,y,s,o){o=o||{};return el(p,'text',{x:x,y:y,'text-anchor':o.a||'start','font-size':o.s||14,'font-weight':o.b?700:400,fill:o.c||SU},s)}
 var HAKA=[];
 function moji(p,x,y,q,o,w){var e=tx(p,x,y,'',o),n=0,ma=0;q.split(/([_~])/).forEach(function(b){if(b==='~'){ma=4;return}if(b==='_'){if(moji.a==null)moji.a=n;else{HAKA.push([e,el(p,'line',{stroke:KIN,'stroke-width':w,'stroke-linecap':'round'}),moji.a,n-1,y+4.5]);moji.a=null}return}if(!b)return;el(e,'tspan',ma&&n?{dx:ma}:{},b);n+=b.length;ma=0});return e}
 function fuki(p,x,y,k,w){el(p,'path',{transform:'translate('+x+' '+y+') scale('+k+')',d:'M3 0H9A3 3 0 0 1 12 3V6A3 3 0 0 1 9 9H5.5L2 12V8.8A3 3 0 0 1 0 6V3A3 3 0 0 1 3 0Z',fill:SHIRO,stroke:SU,'stroke-width':w||1.4,'stroke-linejoin':'round'})}
 var h=L.hata,hx=h[0],hy=h[1],hw=h[2],hh=h[3];
 var hd='M'+hx+' '+hy+'C'+(hx+hw*.3)+' '+(hy-4)+' '+(hx+hw*.6)+' '+(hy+5)+' '+(hx+hw)+' '+hy+'V'+(hy+hh)+'C'+(hx+hw*.6)+' '+(hy+hh+5)+' '+(hx+hw*.3)+' '+(hy+hh-4)+' '+hx+' '+(hy+hh)+'Z';
 var sao=el(G,'line',{x1:L.sao[0],y1:hy-4,x2:L.sao[0],stroke:SU,'stroke-linecap':'round'});
 var gb=el(H,'path',{fill:KIN,'stroke-linejoin':'round'}),kb=el(H,'path',{fill:SU,'stroke-linejoin':'round'});
 el(G,'path',{d:hd,fill:SHIRO,stroke:SU,'stroke-width':1.6,'stroke-linejoin':'round'});
 var hk=el(G,'path',{d:hd,fill:SU,stroke:SU,'stroke-width':2});
 function fuda(c,c2){var g=el(U,'g',{});tx(g,hx+12,hy+20,'お店のゴール',{s:13,c:c});tx(g,hx+hw-10,hy+20,'見本',{s:13,c:c2,a:'end'});tx(g,hx+12,hy+46,'リピート率を上げる',{s:pc?18:17,b:1,c:c});return g}
 var fm=fuda(SU,USU),fa=fuda(SHIRO,'#D5D1C1');
 function ya(p,x1,y1,x2,y2,c){var g=el(p,'g',{}),m={stroke:c,'stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round',fill:'none'},v=x1===x2,h=y2>y1?-5:6;el(g,'path',m).setAttribute('d','M'+x1+' '+y1+'L'+x2+' '+y2+(v?'M'+(x2-5)+' '+(y2+h)+'L'+x2+' '+y2+'L'+(x2+5)+' '+(y2+h):'M'+(x2-6)+' '+(y2-5)+'L'+x2+' '+y2+'L'+(x2-6)+' '+(y2+5)));return g}
 el(U,'image',{href:'img/zu/okyakusama.webp',x:L.kyaku[0],y:L.kyaku[1],width:L.kyaku[2],height:L.kyaku[3]});
 var man=el(U,'g',{}),fq=L.fuda;el(man,'rect',{x:fq[0],y:fq[1],width:162,height:25,rx:12.5,fill:SHIRO,stroke:SU,'stroke-width':1.5});tx(man,fq[0]+81,fq[1]+17.3,'お客様の満足度を上げる',{s:13,b:1,a:'middle'});var mya=ya(U,L.ya[0],L.ya[1]-3,L.ya[0],L.ya[2],SU);
 var ri=el(U,'g',{}),ky_=L.kinya,ky1=pc?28:13,kx1=ky_[2]+8;ya(ri,ky_[0],ky1,ky_[2],ky1,KIN);tx(ri,kx1,ky1+5,'客数',{s:pc?14:13});tx(ri,kx1,ky1+(pc?24:23),'＋客単価',{s:pc?14:13});
 if(pc){ya(ri,312,38,330,38,KIN);moji(ri,338,43,'利益率_10%_',{b:1},3)}else{ya(ri,kx1+22,42,kx1+22,51,KIN);moji(ri,kx1,67.5,'利益率_10%_',{s:14,b:1},3)}
 var kt=li(G,SU,3);kt.setAttribute('stroke-dasharray','1 8');var kt2=li(G,SU,3);kt2.setAttribute('stroke-dasharray','1 14');var gt=li(H,KIN,4);
 var mr=el(H,'circle',{fill:SU});
 var bn=el(G,'g',{transform:'translate('+L.ban[0]+' '+L.ban[1]+') scale('+L.ban[2]+')'}),bw_=pc?4.5:6;
 [['M-22 0L-14 -34M22 0L14 -34'],['M-33 -88H33V-30H-33Z',0,SHIRO],['M-20 -40V-52M-6 -40V-62M8 -40V-56M21 -40V-74',9]].forEach(function(q){var e=el(bn,'path',maru);se(e,{stroke:KIN,'stroke-width':q[1]||bw_,d:q[0]});if(q[2])e.setAttribute('fill',q[2])});
 fuki(U,L.fk[0],L.fk[1],L.fk[2],1.3);tx(U,pc?50:61,pc?309:168,'現場の言葉',{s:pc?16:15,b:1});
 if(pc){tx(U,985,168,'経営の',{s:16,b:1,a:'middle'});tx(U,985,187,'数字',{s:16,b:1,a:'middle'})}else tx(U,56,897,'経営の数字',{s:15,b:1});
 var ka=el(U,'g',{});if(pc){tx(ka,729,222,'人づてに',{s:13,a:'middle'});tx(ka,729,239,'聞く',{s:13,a:'middle'})}else tx(ka,50,644,'人づてに聞く',{s:13});
 var iu=el(U,'g',{}),ib=pc?[26,322,104,62]:[150,150,192,26],iq={fill:SHIRO,stroke:SU,'stroke-width':1.3,'stroke-linejoin':'round'};
 (function(){var x=ib[0],y=ib[1],w=ib[2],q=ib[3],r=9,p=pc?'M'+(x+r)+' '+y+'H'+(x+18)+'L'+(x+20)+' '+(y-8)+'L'+(x+30)+' '+y+'H'+(x+w-r):'M'+(x+r)+' '+y+'H'+(x+w-r);
  p+='a'+r+' '+r+' 0 0 1 '+r+' '+r+'V'+(y+q-r)+'a'+r+' '+r+' 0 0 1 -'+r+' '+r+'H'+(x+r)+'a'+r+' '+r+' 0 0 1 -'+r+' -'+r+(pc?'V'+(y+r):'V'+(y+17)+'L'+(x-9)+' '+(y+11)+'L'+x+' '+(y+9))+'a'+r+' '+r+' 0 0 1 '+r+' -'+r+'Z';se(el(iu,'path',iq),{d:p})})();
 (pc?['お客様','「デザートも','　あったんだ」']:['お客様「デザートもあったんだ」']).forEach(function(q,j){tx(iu,ib[0]+(pc?9:6),ib[1]+(pc?20+j*18:17.6),q,{s:13})});
 var mi=el(U,'g',{});tx(mi,pc?152:108,pc?305:219,'1人ずつのゴール',{b:1});
 function fuda_k(p,x,y){el(p,'rect',{x:x,y:y,width:32,height:18,rx:9,fill:SU});tx(p,x+16,y+13.2,'今週',{s:12,b:1,c:SHIRO,a:'middle'})}
 var yo=el(U,'g',{});fuda_k(yo,pc?154:108,pc?402:226);tx(yo,pc?193:147,pc?416:239.5,'自分で決めて、毎週振り返る',{s:13});
 function dou(par,d){var g=el(par,'g',{}),k=d.d+'_'+L.muki,j=ASHI[k],cx=(j[2]+j[6]+j[8])/2,o={g:g};
  o.a=el(g,'image',{href:'img/zu/'+k+'_ashi_a.webp',x:j[2]-cx,y:j[3]-3-j[1],width:j[4],height:j[5]});
  o.b=el(g,'image',{href:'img/zu/'+k+'_ashi_b.webp',x:j[6]-cx,y:j[7]-3-j[1],width:j[8],height:j[9]});
  el(g,'image',{href:'img/zu/'+k+'_karada.webp',x:-cx,y:-j[1],width:j[0],height:j[1]});
  o.pa=[j[2]+j[4]/2-cx,j[3]-3-j[1]];o.pb=[j[6]+j[8]/2-cx,j[7]-3-j[1]];return o}
 function pose(o,s,f){se(o.g,{transform:'scale('+(-L.bai)+' '+L.bai+') translate(0 '+r1(-9*Math.abs(s)*f)+')'});
  o.a.setAttribute('transform','rotate('+r1(24*s*f)+' '+o.pa[0]+' '+o.pa[1]+')');o.b.setAttribute('transform','rotate('+r1(-24*s*f)+' '+o.pb[0]+' '+o.pb[1]+')')}


 var hr=el(U,'g',{});var ht=el(U,'g',{});[[hr,pc?226:108,pc?43:211,[['直接話せる範囲（よくある例）',1]]],[ht,pc?436:108,pc?43:195,[['チームでいつでも共有',1]]]].forEach(function(w){var kh=L.kao[0],hr=w[0],x=w[1],y=w[2];w[3].forEach(function(q){var kz=['usagi','neko','tanuki'];kz.forEach(function(n,z){var ih=Math.min(kh-1,(kh-.5)*96/KAO[n]),wi=KAO[n]/96*ih;[0,1].forEach(function(){el(hr,'image',{href:'img/zu/kao_'+n+'.webp',x:r1(x+z*(kh+L.kao[1])+kh/2-wi/2),y:r1(y-14+kh-1-ih),width:r1(wi),height:r1(ih)})})});x+=(kz.length-1)*(kh+L.kao[1]);tx(hr,x+kh+5,y,q[0],{s:13,b:w[0]===ht});x+=kh+5+q[0].length*13+16})});
 var A=HITO.map(function(d,i){
  var o={},g=o.g=el(U,'g',{transform:pc?'translate('+u[i]+' 0)':'translate(0 '+(u[i]-L.ki)+')'}),bx=pc?d.x[0]:104,bw=pc?d.x[1]:238,by=pc?316:21,hj=pc?d.p:d.ps||[d.p.join('')],fh=pc?72:hj.length*19+9,ky=pc?430:by+fh+3,mx=pc?bx:ky+13,e,y;
  o.mae=el(g,'g',{});
  if(!pc)o.ne=el(g,'line',{x1:bx,x2:bx,y1:mx,y2:mx,stroke:SU,'stroke-width':2,'stroke-linecap':'round'});
  o.d=el(g,'g',{transform:pc?'translate(0 246)':'translate(78 62)'});o.do_=dou(o.d,d);
  var ny=pc?r1(246-d.h*L.bai-8):15;if(pc)tx(g,0,ny,d.na,{a:'middle'});else tx(g,bx+4,ny,d.na);
  o.te=[];o.gk=el(g,'g',{});o.gx=pc?-(d.te||0)*(L.kao[0]+L.kao[1])/2:0;if(i){var kn=i<3?3:i+1,kh_=L.kao[0],kw=kh_+L.kao[1],kx=pc?-kn*kw/2+1:342-kn*kw+2,kt_y=pc?ny-17-kh_:ny-14;
   for(var q=0;q<kn;q++){var dd=HITO[q].d,ih=Math.min(kh_-1,(kh_-.5)*96/KAO[dd]),wi=KAO[dd]/96*ih,ge=el(o.gk,'g',{}),cx=kx+q*kw+kh_/2;[0,1].forEach(function(){el(ge,'image',{href:'img/zu/kao_'+dd+'.webp',x:r1(cx-wi/2),y:r1(kt_y+kh_-1-ih),width:r1(wi),height:r1(ih)})});
    if(q<(d.te||0)){o.te.push(ge)}}}
  o.m=el(g,'g',{});[d.m,d.n].forEach(function(m,z){var ms=pc?m:[m.join('')],mw=pc?106:ms[0].length*13+20,mh=pc?46:26,mX=pc?-mw/2:bx+14+z*8,mY=pc?320+z*52:22+z*30,g2=el(o.m,'g',{transform:'rotate('+((i+z)%2?1.2:-1.2)+' '+(mX+mw/2)+' '+(mY+mh/2)+')'});
   e=el(g2,'rect',{x:mX,y:mY,width:mw,height:mh,rx:13});se(e,{fill:SHIRO,stroke:USU,'stroke-width':1.2,'stroke-dasharray':'2.4 2.6','class':'kumo'});
   if(!z)[[pc?-8:-5,pc?-6:mh-6,3.2],[pc?-3:-12,pc?-13:mh-1,2]].forEach(function(q){var c=el(g2,'circle',{cx:pc?q[0]:mX+q[0],cy:mY+q[1],r:q[2]});se(c,{fill:SHIRO,stroke:USU,'stroke-width':1.1})});
   ms.forEach(function(q,j){tx(g2,mX+(pc?9:11),mY+(pc?19+j*18:17.8),q,{s:13,c:'#5F5C54'})})});
  o.f=el(g,'g',{});o.nu=el(o.f,'path',{fill:ZOU,d:'M'+bx+' '+by+'c'+bw*.3+' -2 '+bw*.6+' 3 '+bw+' 0v'+fh+'c'+(-bw*.4)+' 3 '+(-bw*.7)+' -2 '+(-bw)+' 0Z'});
  o.sa=el(g,'line',{x1:bx,x2:bx,stroke:SU,'stroke-width':2,'stroke-linecap':'round'});o.y=[pc?L.musu:by-1,pc?by+fh+6:mx+4];o.j=el(o.f,'g',{});
  hj.forEach(function(q,j){y=pc?by+fh/2+5-(hj.length-1)*9.5+j*19:by+19+j*19;moji(o.j,pc?(i?bx+bw/2:bx+10):bx+12,y,q,{b:1,a:pc&&i?'middle':'start',s:pc&&d.f||14},3)});
  var ko=d.t.length&&d.t[0][0]==='@',al=pc?d.k.concat(d.t):[d.k.join('')].concat(d.t.length?[d.t.join('')]:[]),nt=ko?(pc?d.t.length:1):0;if(ko)al=pc?d.t.concat(d.k):[al[1],al[0]];var kh=pc?al.length*18+34:al.length*20+6;
  o.k=el(g,'g',{});el(o.k,'rect',{x:bx+8,y:ky,width:bw-8,height:kh,rx:3,fill:SHIRO,stroke:USU,'stroke-width':1.2,'class':'kami'});fuda_k(o.k,bx+(pc?14:13),ky+(pc?7+(nt?nt*18+1:0):4+nt*20));
  al.forEach(function(q,j){var f=q[0]==='@',x=pc?bx+15+(f?17:0):bx+51,y=pc?ky+(nt&&j<nt?20:41)+j*18:ky+18+j*20;if(f){q=q.slice(1);fuki(o.k,pc?bx+15:bx+22,y-11,1.1,1.2)}moji(o.k,x,y,q,{s:!pc&&q.length>13?12.6:13},1.4)});
  o.hi=el(g,'circle',{fill:'none',stroke:SU,'stroke-width':1.5});ten(o.hi,mx,L.musu);o.n=el(g,'circle',{fill:SU,stroke:SHIRO,'stroke-width':1.5});ten(o.n,mx,L.musu);o.bx=bx;return o});
 function kei(v,f1,f2){return 'M'+v.map(function(p){var q=xy(p,f1(p));return r1(q[0])+' '+r1(q[1])}).join('L')+'L'+v.slice().reverse().map(function(p){var q=xy(p,f2(p));return r1(q[0])+' '+r1(q[1])}).join('L')+'Z'}
 function op(e,v){e.setAttribute('opacity',r3(v))}
 wk.hakaru=function(){HAKA.forEach(function(q){if(q[0].getNumberOfChars()>q[3])se(q[1],{x1:r1(q[0].getStartPositionOfChar(q[2]).x+1),x2:r1(q[0].getEndPositionOfChar(q[3]).x-1),y1:q[4],y2:q[4]})});};
 wk.kaku=function(T){
  var t=T-S,a=kan(t,0,1.1),of=L.hanare*(1-a),kz=mix(L.kuroS[0],L.kuroS[1],a),ke=mix(L.kuroE[0],L.kuroE[1],a),gz=mix(L.kinS[0],L.kinS[1],a),hz=kan(t,1.5,1.9),i;
  var wb=(B1-B0)/2,gap=(pc?12:10)*(1-a),ks=L.kinS[1],kE=L.kinE;
  ke=mix(L.kuroE[0],kE,a);
  function sakai(){return B0+wb}
  var kv=[kz,ke],gv=[gz,kE];
  kb.setAttribute('d',kei(kv,function(){return B0},sakai));gb.setAttribute('d',kei(gv,function(p){return sakai(p)+gap},function(){return B1+gap}));
  var kc=(B0+sakai(L.maru[pc?0:1]))/2,mq_=xy(L.maru[pc?0:1],kc);se(mr,{cx:r1(mq_[0]),cy:r1(mq_[1]),r:r1(mix(L.maru[2],Math.max(1,(sakai(L.maru[pc?0:1])-B0)/2-.5),a))});
  var tc=(B0+sakai(ke))/2,tm=[sakai(gz)+gap-6,B1+gap+6];
  op(kt,.8*(1-kan(t,.3,.8)));sen(kt,Math.min(ke+8,u[4]),tc,u[4],tc);sen(kt2,u[4]+(pc?14:10),tc,u[5],tc);op(kt2,.8*(1-kan(t,.5,.9)));sen(gt,L.kinS[0],tm[0],L.kinS[0],tm[1]);op(gt,1-kan(t,0,.4));
  se(sao,{y2:r1(mix(L.sao[1],L.sao[2],a)),'stroke-width':r1(mix(2,4.5,hz))});op(hk,hz);op(fa,hz);op(fm,1-hz);
  op(ka,1-kan(t,0,.5));op(hr,1-kan(t,.9,1.1));op(ht,kan(t,1.1,1.3));
  op(mya,kan(t,1.2,1.5));op(ri,kan(t,1.8,2.1));op(iu,kan(t,2,2.3));op(mi,kan(t,2.2,2.5));op(yo,kan(t,3.9,4.2));
  for(i=0;i<6;i++){var o=A[i],n=2.3+.3*i,e=kan(t,n+.1,n+.45),z=kan(t,n+.3,n+.55),c=kan(t,4.2+.25*i,4.5+.25*i),d=nao(t,n,n+.5),w=nao(t,n+.4,n+.95);
   pose(o.do_,d>0&&d<1?Math.sin(d*Math.PI*2)*(1-d*.3):0,.7);op(o.mae,1-kan(t,.3,.8));op(o.m,1-kan(t,n,n+.2));var kk=i===4?.5:.9;o.gk.setAttribute('transform','translate('+r1(o.gx*(1-kan(t,kk-.2,kk)))+' 0)');o.te.forEach(function(q,j){var v=kan(t,kk-j*.08,kk+.25-j*.08);op(q,v)});
   o.nu.setAttribute('transform','translate('+o.bx+' 0) scale('+r3(Math.max(.001,e))+' 1) translate('+(-o.bx)+' 0)');op(o.f,e>0?1:0);op(o.j,kan(t,n+.25,n+.5));
   op(o.sa,e>0?1:0);se(o.sa,{y1:o.y[0],y2:r1(mix(o.y[0],o.y[1],kan(t,n,n+.3)))});
   if(o.ne){op(o.ne,z>0?1:0);se(o.ne,{x1:o.bx,x2:r1(mix(o.bx,L.musu,z))})}
   se(o.n,{r:r1(3.5*mix(.5,1,z)),opacity:r3(z)});se(o.hi,{r:r1(3.5+w*10),opacity:w>0&&w<1?r3(1-w):0});
   op(o.k,c);o.k.setAttribute('transform','translate(0 '+r1(-6*(1-c))+')')}
 };
 return wk}
var gen=matchMedia('(prefers-reduced-motion:reduce)').matches,mq=matchMedia('(min-width:900px)'),Z=null,T=0,r=0,mae=0,sunda=false,ima=-1;
function osu(k){if(k===ima)return;ima=k;bt.forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.t===k))})}
function kaku(){Z.kaku(T);osu(T>=S?1:0)}
function narabe(){ba.textContent='';Z=tsukuru(mq.matches);ba.appendChild(Z);Z.hakaru();kaku()}
function tomeru(){if(r){cancelAnimationFrame(r);r=0}}
function loop(n){r=0;T=Math.min(OWARI,T+Math.max(0,Math.min(.1,(n-mae)/1000)));mae=n;kaku();if(T<OWARI)r=requestAnimationFrame(loop)}
function nagasu(t){tomeru();T=t;mae=performance.now();r=requestAnimationFrame(loop)}
T=gen?OWARI:0;narabe();
window.__zu=function(t){sunda=true;tomeru();T=t;kaku()};
bt.forEach(function(b){b.onclick=function(){var k=+b.dataset.t;sunda=true;
 if(gen){T=k?OWARI:0;kaku();return}
 if(k){nagasu(S);return}
 tomeru();osu(0);Z.style.opacity=0;setTimeout(function(){T=0;kaku();Z.style.opacity=1},200)}});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){Z.hakaru();kaku()});
if(mq.addEventListener)mq.addEventListener('change',narabe);else if(mq.addListener)mq.addListener(narabe);
if(gen)return;
if('IntersectionObserver' in window)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();setTimeout(function(){if(!sunda)nagasu(0)},500)}},{threshold:.4}).observe(ba);
else window.__zu(OWARI);
}
zu(document.getElementById('zu'));
})();
