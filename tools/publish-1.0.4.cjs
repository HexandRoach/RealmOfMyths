// One-time, base-checked installer for the reviewed desktop 1.0.4 update.
const fs=require('fs'),path=require('path'),z=require('zlib'),crypto=require('crypto');
const payload='G/0RIKwKMpWNvKAvqEIstjkpCecsv1v0bwX5vjqb1pZPzjeIQipMywEvS57nlyv/dKVUAkU2EF2hoqf6N0ND/kbmDdlIJUQ2lzDlB+OPFxkTnGrSRAJ5xCSVcmxm/7eW5kX9/aGZ4rTCARpHRkaYgjC7/88cLYSQ9rbEe8K0EshXpacKbAzZKF3hc4tsioeJladiqYwXXf12VoC/pw/+5ZKXsowOrt/g5LdLA7y/9WLmrt/lrRyzd869O1GQxjmuSuikt5NE9Fn91/TRx8BnPyNz/bwDmo3geEnrNv1fWbbrxOT1EmcY6x0rIGTLR/23bZ0nrrYpe1GcTuJ6Pfgrkk/6hJZvc9SAON4K9g01vDJ1VuaOX+zw2BUoB/qo87hQZG3y7nqtk0Qt9YlbPJEk6u029o160gLrfvvoQvmugI16DP7s3a5lEEV0JAoIc74DKfaT314Ul0fuH+aNqWw/+u6G5HXNvNOCfDmZB+UkyCSmZDgbuKAbH3EPdRlHkT7LKDLtZdK/iDLXKiXoiPOSHTNAbelBPBFW6+KTY7ZDQALbKXCF1eLTdalFq2W3JLQ+0svazWi59hJrbFFT9hhTgN1pZpqTCwb40QGDc/XF9s5crMaz9v9EmUTzpMfOM6eWtUiYE0K4pLoVyyimBZh606UBa9mUrupqM2BK9FZ6Qz4AveuXBNc//xRKEe/Eanj9kaddjTvA4R1RX1sfEFeTuscOLsaxwMY81u7/LLhVIm9Z+Rf9fkLMLY/RODwp/GT/LeUh1ZuJegGL9e443SLxwAOPmj7Im3OjCl8uqmUdVgXr71JRT99407s7/pHaBzyePODbm1cUvPI7Yk8DinDxqLCeqXFIjghQVc7cYewTRYdqnfXN5OSNQ9FSlY5RIqDQmCbZF0VnKjp0Os+C8Y2JivLrO8HUx+8JuuUjE3Bctmu7zNTVuKfIOzELvvI9q3iBXuXXWds9rJ2xz8ycHz2aubMX7xraGzLKcegpinJIKu+CBSccVTRqHMM9/pq8j0RGuF7ByyeOFlMvSoVNJogTV2zDKuPyNS5ndLmlrdNCzaGmKCTBLVfF3PUut+tsc1wukZ4VLbzgc2TJCYNs9rN1OFekm/lZ7cpS8SM7leMc11RjhWG+7Cz44vlvVbw59U7/R9iCrUafi4/+ikI7PehGI7X4/tjssvOEhLgdCYSieHDdT/9+7sTS40GpByNzbQwqowex8ZFBLbMQVV+tvaoCIY044dJGvq3bkArSFlE6n6YS+Mq88z6rF02NtRvnAShDwel9WuGD6zHf5+kF7UTTg0hiTdpAn8pEZNvGU0bbZ9QgID9Oy+6H4GobD3FBPdEgUblhvDijRAFBgm4RdV9/nUC0Q5xl+ZBrF9Q4S1yfPn02eK1wyL3Wwjf8WZjHy+aFt/5QO8loRo7+rZZO86bWEuygViMcg19AUiQ2wju/IJmcj9z+XsJbUt+6q5UuV5e6HyGqNNXRZCWtd5tbVKy2YuwnxBlIwgdZ4guuogE8kfiisHA90qn1yX2q/el6JWdE72ilOIpWp7jKE8ryopprVbwR7Y0nFREsvu8L/oERoYp52dbKAYlth91mFj5O3NPQxiSlxg4LtVSg1scTTpIJMpcmtnMV96F4UqU19ZNVJi7EBI94dPD2vyaAlGyCzccU1TfMG6ZEnafj33DufefOaCRd37J95skI4uq/iiV934KHDF+v5VHB/VrVuq8J3nZXzSQ4zJGNlIjkOv1PxSrNIVWFusFAqhHRLfrDIxKwriWJIOtAOC4YENlmiM/DJuH9Sgt5VWvolGCdPaXy6M36/Larcf1Yh3KTZ/KgL4icEzqunVOQSt47It4lu99+uZ/4MdRw76+o/OZrnBb1UWnYbJxK20gKC+FA1ppLGgiDptDFDLcikrsPYxU92MOFzBm5A8O5szGo0R4ZpLdhJENHRFaxpussAWKcSUQWLkgMHXpwThzx+93PUmmk41tOkGhftz35h7AJws2EVHulqdEgximf/UHLEBFygojhf0NDMyM6eH+3sQAyQSQ0MFkjArk/OjW5qMlVdzLVSres1QxGbD/kzR+S1WLdQlDDgVP3asFUC4HXotCEZSmSDq4by6cHIpBfNCggOXE4WW2OjxdykefqgfMjKxA22lGZOCJIHydf1Sn2OoL5DzOA54yU0EbK9mTZ/nh2TNg6tt9Y2SBediHMCBpPT/FWCsR1cuUsz5DBHhQQo5+5ooJePRMRm2L6zvhKSIsjp7A2qBXJTvsZZQyBBtbRD8MDHVyLND8nLCdFtwK5VgiCKD/TAvYQAhLFG6aBT9xIQPXZNU4qCEXSxTxQwNlLDRpSsQe3ijMOcSajlAAoASwrkIDKBCpYaSmdG1w05peMEBE6JH8xPrkzf7+gePr+fTxhyig5qMzTzEzzmo3s27GTCgc5xOi5kdVUJVFltiMGoZdSEGpjIdGn/VmtaeE8wYj5TtwKE1zDvYdYEGsJoOCgEI1fFiymINw/ub1EIIHuShTMdCUiROmrcvLrfkQG/18Xlppjy37x4DWyosatS70kFlBcRrglJNXLAPsaeQ0njuXeyszY8S/mMTnw2DzBbgtCKK3GOzlXSle53Go03XoOt5wTGi+4JNWu2OMlM01yd7A1V62tvpHqHUp7/ObG2tMlNYo6sW2jbTG9xxQYoetyT1G2top3K4i1YKHdevCz9aN3';
const update=JSON.parse(z.brotliDecompressSync(Buffer.from(payload,'base64')).toString('utf8'));
const allowed=new Set(["CHANGELOG_1.0.4.md", "assets/www/core.js", "assets/www/social.js", "assets/www/ui.js", "desktop/package.json"]);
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
console.log('Applied '+prepared.length+' verified files for desktop 1.0.4');
