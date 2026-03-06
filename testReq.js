const http=require('http');
http.get('http://localhost:3000/weather?city=Jakarta',res=>{
  console.log('status',res.statusCode);
  let d='';
  res.on('data',c=>d+=c);
  res.on('end',()=>console.log('body',d));
}).on('error',e=>console.error('req error',e));