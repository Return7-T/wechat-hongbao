// node scripts/test.mjs
import {strict as assert} from 'node:assert';
import {mkdtemp,rm,writeFile,readFile,copyFile,mkdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import sharp from 'sharp';
import {inspect,run} from './pack.mjs';

const dir=await mkdtemp(join(tmpdir(),'hongbao-'));
try{
  const make=(w,h,channels=4,background='#cc4400')=>sharp({create:{width:w,height:h,channels,background}}).png().toBuffer();
  const raw={width:480,height:384,channels:4};
  const mask=Buffer.alloc(480*384*4);
  const asPng=()=>sharp(mask,{raw}).png().toBuffer();
  await assert.rejects(inspect(await make(480,384,3),'bubble'),/透明通道/);
  await assert.rejects(inspect(await make(480,384),'bubble'),/完全透明/);
  await assert.rejects(inspect(await asPng(),'bubble'),/可见图案/);
  for(const y of [95,312])mask[4*480*y+3]=255;
  assert.equal((await inspect(await asPng(),'bubble')).forbiddenPixels,0);
  for(const y of [96,311]){
    mask[4*480*y+3]=1;
    await assert.rejects(inspect(await asPng(),'bubble'),/1 个非透明像素/);
    mask[4*480*y+3]=0;
  }
  await assert.rejects(inspect(await asPng(),'pendant'),/画布/);
  await assert.rejects(inspect(await asPng(),'bubble',1),/超出/);
  const config=join(dir,'plan.json'),out=join(dir,'v1');
  await writeFile(join(dir,'art.png'),await make(800,1300,3));
  await writeFile(join(dir,'top.png'),await asPng());
  await writeFile(config,JSON.stringify({cover:'art.png',bubble:[{image:'top.png',trim:false,box:[0,0,480,384]}]}));
  const r=await run(['build',config,out]);assert.equal(r.bubble.forbiddenPixels,0);assert.ok(!r.pendant);
  await assert.rejects(run(['build',config,out]),/非空/);
  await assert.rejects(inspect(await readFile(join(out,'preview.html')),'cover'));
  const src=join(dir,'frames');await mkdir(src);
  await assert.rejects(run(['frames',src,join(dir,'out.zip'),'pendant']),/24/);
  for(let i=1;i<=24;i++)await copyFile(join(dir,'top.png'),join(src,String(i+1).padStart(5,'0')+'.png'));
  await assert.rejects(run(['frames',src,join(dir,'out.zip'),'pendant']),/连续命名/);
  console.log('静态检查、Alpha 边界、错误输入、输出保护和帧序号测试通过');
} finally {await rm(dir,{recursive:true,force:true})}
