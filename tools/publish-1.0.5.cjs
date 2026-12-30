// One-time, base-checked installer for the reviewed desktop 1.0.5 update.
const fs=require('fs'),path=require('path'),z=require('zlib'),crypto=require('crypto');
const payload='G38GICwKY2NW+GdmF6fGivnS/Ncw6JiqTSt/afBGhSYXBS/D5zfEACoRLkhu7ebQlC+U8hBxYzrxIrmROix9dcRUT1/+8/ctbdnpAwaCdc/7rdtGYRwVWGnYPjY2utnwCEQ6D/EmH2KeB0AF+D2JaZ6qdNuAB8T2kuWFt7cXo7QXJfcLZbzbo4dKUhHB+EI49FWsYoL+94P6imNxuKzL8Mkyhr4Mbaes+HgC82JrhoYYD4gOGuwMQhLseY09+7ZB7tAeGj2+Q9pyNnjx7R7G37pRF8bewlY9o6yjUD+OtpjcxjTVaqT5qW1okv7QXzMZdsiDUdLY+iO1G9FxaPCKF0eYHJh+aMjg+jL86A5VZ2omBGuyfYZRTidm1/EAZhN/qkHu+PEYpllaVIhkmOu3bQaWz7e8RkoUh60/rAO2D3t0st60Px1ET8SsVBGC6eKvAOg855uh9VoxSuzRsKy5LaHJksuU4Lqo0J2Zjd7xXjSMagHh50VhLnRkl7glO4V0dZicaELV8q8RMjXHlr3xYhvZo8J9c20SC3j8jAr9HJNUfwZY7XkbTlzL7QaCtgnHAzBGSMyTDkM/XgVX02e9fDxm/w30o43JqeFcjihE07+lJuXFBEKhZmIplEUJhwkuzs1FZZ1weO5H8raZOmZWEFXBDUwoFFczOfN835Zn/TLljq274pzmfTREzOiZkLIb9njTHlHQrAzfFwLSSuVM6PD5W/+YYFc5fKebXLFywiz1JVvpUeNz4qoJZthnIffM88kI3eqVXrYQsA654gyzZmUn2AdrUixO/h6/UWrw7WtitjgnNC1idzmx6daNOOplhP9IOyv+0tE1f1DayulX/kUIBELyX1/k1bhrQrbp/V1WsfuHwVIjc8ZDwn6gCMdFOS42XYYO9yOp9QjbxWdS1spJFqIpeFXx5LCmsvTl8/PPrViarMnusszJoz5egaDARjnl9rW4pki+7yqw//VpE6UGxxdLGYkK0FTRDVI2iS5+delpJ5TVNPik0a1oM2snrXoAGV40N8eVnlQgZTKylRU6/o0/jK8TRm+TJfaLfcYJ7S4UyQusnd1+vXCi6XEjr+NNS78haYKTE2LqhDjalxOKEeQjXF1yci7mXcSvWqzZWk4rN4co/91UlqdLajyqxLKNssX0Gi8wQtelr3i2toq9CmItWGi3GLRBJ8zEmckDqj8GXeeYCxrLT4ShoKh2jRcjBsGQrB1kr5T38oejGJolz6qtj/nm5/UC';
const update=JSON.parse(z.brotliDecompressSync(Buffer.from(payload,'base64')).toString('utf8'));
const allowed=new Set(["CHANGELOG_1.0.5.md", "assets/www/ui.js", "desktop/package.json"]);
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const prepared=[];
for(const [name,u] of Object.entries(update)){
 if(!allowed.has(name))throw Error('Unexpected path: '+name);
 let result;
 if(u.new!==undefined){if(fs.existsSync(name))throw Error('New file already exists: '+name);result=Buffer.from(u.new)}
 else{let b=fs.readFileSync(name);if(hash(b)!==u.base)throw Error('Base changed; refusing overwrite: '+name);
  for(const [a,end,text] of [...u.edits].reverse())b=Buffer.concat([b.subarray(0,a),Buffer.from(text),b.subarray(end)]);
  result=b;
 }
 if(hash(result)!==u.result)throw Error('Result mismatch: '+name);
 prepared.push([name,result]);
}
for(const [name,data] of prepared){fs.mkdirSync(path.dirname(name),{recursive:true});fs.writeFileSync(name,data)}
console.log('Applied '+prepared.length+' verified files for desktop 1.0.5');
