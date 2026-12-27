const fs=require('fs');
fs.mkdirSync('www',{recursive:true});
fs.copyFileSync('node_modules/three/build/three.min.js','www/three.min.js');
fs.copyFileSync('node_modules/three/examples/js/objects/Reflector.js','www/Reflector.js');
const html=fs.readFileSync('index.html','utf8')
  .replace(/https:\/\/cdnjs[^"]+three\.min\.js/,'three.min.js')
  .replace(/https:\/\/cdn\.jsdelivr[^"]+Reflector\.js/,'Reflector.js');
fs.writeFileSync('www/index.html',html);
