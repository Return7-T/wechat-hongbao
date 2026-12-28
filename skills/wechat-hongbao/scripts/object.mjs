// Separate one transparent master into exact, registered views.
// Coordinates are sampled from the official November 2026 PSD smart objects.
import sharp from 'sharp';
const W=1053,H=1746,raw={width:W,height:H,channels:4};
const png=(buf,shape=raw)=>sharp(buf,{raw:shape}).png().toBuffer();
const crop=async (b,r)=>sharp(b).extract(r).png().toBuffer();
const fail=(c,s)=>{if(!c)throw Error(s)};
export async function splitObject(src,plan,cover,encode){
  const orig=sharp(src,{limitInputPixels:60000000});
  const m=await orig.metadata();
  fail(m.hasAlpha&&m.format==='png'&&(m.pages||1)===1,'物件母图需为带透明通道的单帧 PNG');
  const a=await orig.clone().extractChannel('alpha').raw().toBuffer();
  const b=[m.width,m.height,-1,-1];let clear=0;
  for(let i=0;i<a.length;i++){
    if(a[i]===0)clear++;
    if(a[i]<40)continue;
    const x=i%m.width,y=Math.floor(i/m.width);
    b[0]=Math.min(b[0],x);b[2]=Math.max(b[2],x);b[1]=Math.min(b[1],y);b[3]=Math.max(b[3],y);
  }
  fail(clear>0&&b[2]>=0,'需透明底完整物件，不能是全空图或扁平背景');
  const [left,top,width,height]=plan.box||[16,6,1021,1734];
  fail([left,top,width,height].every(Number.isInteger)&&left>=0&&top>=0&&width>0&&height>0&&left+width<=W&&top+height<=H,'母图定位框越界');
  const bw=b[2]-b[0]+1,bh=b[3]-b[1]+1;
  const stretch=width*bh/(height*bw);
  fail(stretch>.78&&stretch<1.23,'轮廓比例离目标太远，容易挤变形。请调整原画或定位框');
  const obj=await orig.extract({left:b[0],top:b[1],width:bw,height:bh}).resize(width,height,{fit:'fill'}).toColourspace('srgb').png().toBuffer();
  const master=await sharp({create:{...raw,background:'#00000000'}}).composite([{input:obj,left,top}]).png().toBuffer();
  const under=plan.matte||'#b31b12';
  const base=await sharp(master).extract({left:48,top:114,width:957,height:1278}).flatten({background:under}).png().toBuffer();
  // Optional text backing, without adding any UI or labels to the file.
  const shade=Number(plan.textShade??0);
  fail(shade>=0&&shade<=0.75,'textShade 应在 0 至 0.75 之间');
  let backing=base;
  if(shade>0){
    const support=Buffer.alloc(957*1278*4);
    for(let y=100;y<653;y++)for(let x=32;x<925;x++){
      const q=Math.pow((x-478)/446,4)+Math.pow((y-375)/263,4);
      const i=(957*y+x)*4;
      support[i]=45;support[i+1]=8;support[i+2]=2;
      support[i+3]=Math.round(255*shade*Math.max(0,1-q)**2);
    }
    backing=await sharp(base).composite([{input:support,raw:{width:957,height:1278,channels:4}}]).png().toBuffer();
  }
  const main=await cover(backing);
  const layer=await sharp(master).ensureAlpha().raw().toBuffer();
  // Leave the centre open. Retain a thin overlap inside the body at both seams,
  // and stay just outside the bounding box of the coin and the waist overlay.
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const side=Math.min(x,W-1-x);
    const smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
    // Feather the two edge strips into the fixed app waist colour.
    const edge=smooth((144-side)/46);
    const feather=Math.max(edge,smooth((y-1626)/60));
    const opacity=y<158?1:y<1220?(side<80?1:0):feather;
    const i=(y*W+x)*4;
    if(!opacity)layer.fill(0,i,i+4);
    else layer[i+3]=Math.round(layer[i+3]*opacity);
  }
  const pendant=await encode(await png(layer));
  // Chat PSD background at (15,60), hanger at (243,0). Their local x offset is 228.
  const mini=await sharp(master).resize(230,382,{fit:'fill'}).png().toBuffer();
  const bx=236,by=1;
  const bb=await sharp({create:{width:480,height:384,channels:4,background:'#00000000'}}).composite([{input:mini,left:bx,top:by}]).png().toBuffer();
  const bubbleData=await sharp(bb).ensureAlpha().raw().toBuffer();
  bubbleData.fill(0,96*480*4,312*480*4);
  const bubble=await encode(await png(bubbleData,{width:480,height:384,channels:4}));
  const band=await crop(bb,{left:0,top:60,width:480,height:264});
  const strip=await sharp({create:{width:720,height:264,channels:3,background:under}}).composite([{input:band,left:228,top:0}]).jpeg({quality:95,mozjpeg:true}).toBuffer();
  return {cover:main,pendant,bubble,strip};
}
