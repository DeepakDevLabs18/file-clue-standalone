import fs from 'node:fs'
import assert from 'node:assert/strict'
const html=fs.readFileSync(new URL('index.html',import.meta.url),'utf8')
const engine=html.split('<script id="engine">')[1].split('</script>')[0]
const {inspect,formats}=Function(engine+';return {inspect,formats}')()
const read=(data,name='test.bin')=>inspect(new File([data],name))
for(const [kind,aliases,sig,min] of formats){
 const data=Buffer.alloc(min)
 data.write(sig,'hex')
 const row=await read(data,'file.'+aliases.split(' ')[0].toUpperCase())
 assert.equal(row.type,kind)
 assert.equal(row.status,'Extension matches')
 assert.equal((await read(data.slice(0,-1))).copy,undefined)
}
for(const [tag,ext] of [['WEBP','webp'],['WAVE','wav'],['AVI ','avi']]){
 assert.equal((await read('RIFF0000'+tag+'12345678','noext')).copy,'noext.'+ext)
}
for(const data of ['','unknown','PK\x03\x04','%PDF-','RIFF0000JUNK12345678'])assert.equal((await read(data)).copy,undefined)
const sample=Buffer.from(html.split("atob('")[1].split("'")[0],'base64')
assert.equal((await read(sample,'photo.txt')).copy,'photo.png')
assert.equal((await read(sample,'pic')).status,'Missing extension')
assert.equal((await read(sample,'pic.PNG')).copy,undefined)
for(const [path,kind] of [['word/document.xml','Word'],['xl/workbook.xml','Excel'],['ppt/presentation.xml','PowerPoint'],['other','ZIP']]){
 const parts=['[Content_Types].xml',path].map(name=>{
  const b=Buffer.alloc(46)
  b.writeUInt32LE(0x02014b50)
  b.writeUInt16LE(name.length,28)
  return Buffer.concat([b,Buffer.from(name)])
 })
 const end=Buffer.alloc(22)
 end.writeUInt32LE(0x06054b50)
 end.writeUInt16LE(2,8)
 end.writeUInt16LE(2,10)
 end.writeUInt32LE(Buffer.concat(parts).length,12)
 end.writeUInt32LE(4,16)
 const row=await read(Buffer.concat([Buffer.from('PK\x03\x04'),...parts,end]))
 assert.equal(row.type.split(' ')[0],kind)
 assert.equal(row.copy,undefined)
}
console.log('Passed signatures, truncated headers, aliases, RIFF, unknowns, sample, ZIP and Office index fixtures')
