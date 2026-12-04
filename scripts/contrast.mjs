const L=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const r=(a,b)=>{const[x,y]=[L(a),L(b)].sort((p,q)=>q-p);return(x+.05)/(y+.05)};
const bg='#FBF8F1',fill='#E2DCCF';let bad=0;
for(const[n,f,b,min]of[['text/bg','#1F1D1A',bg,4.5],['muted/bg','#5E5A52',bg,4.5],['accent/bg','#1F4E8C',bg,4.5],['text/fill','#1F1D1A',fill,4.5],['muted/fill','#5E5A52',fill,4.5],['bg/text(btn)',bg,'#1F1D1A',4.5],['paper/navy','#FBF8F1','#14325C',4.5],['navy-muted/navy','#C9D3E3','#14325C',4.5],['amber/navy (shape)','#D9A441','#14325C',3]]){const v=r(f,b);console.log(n,v.toFixed(2));if(v<min)bad=1}
process.exit(bad)
