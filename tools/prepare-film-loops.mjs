import fs from 'node:fs/promises';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const root=path.resolve(import.meta.dirname,'..');
const source=process.argv[2];
const names=['Chou de Voltaire_Nina Staehli.mp4','Culture_Clash_Nina_Staehli -.mp4','ENIGMA_CODE_Nina Staehli.mp4','EXIT_RIGHT_Nina Staehli.mp4','FACE_YOSHI_Nina Staehli.mp4','hablame - Nina Staehli.mp4','homeless_Nina Staehli.mp4','Last Supper_Nina Staehli.mp4','2016_LOST_LOST_Nina_Staehli -.mp4','occupy_orf_Nina Staehli.mp4','THE_TOWER_Nina Staehli.mp4','2020 Yoshi Moshi Movie World Tour Nina Staehli.mp4'];
const entries=[];
for(let i=0;i<names.length;i++){
  const variants={};
  for(const width of [480,960]){
    const src=`media/film-loop-${String(i+1).padStart(2,'0')}-${width}.mp4`;
    execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',path.join(source,names[i]),'-map','0:v:0','-an','-sn','-dn','-map_metadata','-1','-vf',`scale=${width}:-2:flags=lanczos,fps=24`,'-c:v','libx264','-preset','slow','-crf','27','-pix_fmt','yuv420p','-movflags','+faststart',path.join(root,'public',src)]);
    variants[width]={src,bytes:(await fs.stat(path.join(root,'public',src))).size};
  }
  entries.push({source:names[i],...variants});
}
console.log(JSON.stringify(entries));
