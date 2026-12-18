'use strict';
// Regenerar con node Survivors/indexar-bgm.cjs al añadir MP3 a BGM.
const fs=require('node:fs'),path=require('node:path');
const dir=path.join(__dirname,'BGM');
function title(file){
  const fd=fs.openSync(path.join(dir,file),'r'),buf=Buffer.alloc(65536);
  try { fs.readSync(fd,buf,0,buf.length,0); } finally { fs.closeSync(fd); }
  if(buf.toString('latin1',0,3)==='ID3'){
    const pos=buf.indexOf('TIT2');
    if(pos>=10){
      const len=buf.readUInt32BE(pos+4),encoding=buf[pos+10];
      const raw=buf.subarray(pos+11,pos+10+len);
      const name=raw.toString(encoding===1?'utf16le':encoding===3?'utf8':'latin1').replaceAll('\0','').trim();
      if(name)return name;
    }
  }
  return 'BGM '+file.slice(0,-4);
}
const tracks=fs.readdirSync(dir).filter(f=>/\.mp3$/i.test(f)).sort((a,b)=>a.localeCompare(b,'en',{numeric:true})).map(file=>({file,title:title(file)}));
fs.writeFileSync(path.join(__dirname,'playlist.js'),"const playlist = "+JSON.stringify(tracks,null,1)+";\n");
console.log(tracks.length,'pistas',tracks.filter(t=>/^BGM |[^\x20-\x7e]/.test(t.title)));
