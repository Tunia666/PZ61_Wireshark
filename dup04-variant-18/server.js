'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const DATA = require('./data.json');
const PORT = 30731;
function send(res,code,type,body){
  res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  res.end(body);
}
function json(res,code,obj){send(res,code,'application/json; charset=utf-8',JSON.stringify(obj));}
function file(res,p,type){fs.readFile(p,(e,buf)=>e?json(res,404,{error:'Файл не найден'}):send(res,200,type,buf));}
http.createServer((req,res)=>{
  const pathname=new URL(req.url,'http://localhost').pathname;
  if(req.method!=='GET')return json(res,405,{error:'Метод не поддерживается'});
  if(pathname==='/'){res.writeHead(302,{Location:'/v/18/'});return res.end();}
  let m=pathname.match(/^\/api\/(\d{2})\/(items|error)$/);
  if(m){if(!DATA[m[1]])return json(res,404,{error:'Вариант не найден'});
    if(m[2]==='error')return json(res,500,{error:'Тестовая ошибка сервера'});
    return json(res,200,{items:DATA[m[1]].items});}
  if(pathname==='/styles.css')return file(res,path.join(__dirname,'styles.css'),'text/css; charset=utf-8');
  m=pathname.match(/^\/v\/(\d{2})\/(index\.html|app\.js)?$/);
  if(m&&DATA[m[1]]){const f=m[2]||'index.html';
    return file(res,path.join(__dirname,'variants',m[1],f),
      f.endsWith('.js')?'text/javascript; charset=utf-8':'text/html; charset=utf-8');}
  return json(res,404,{error:'Маршрут не найден'});
}).listen(PORT,'127.0.0.1',()=>console.log('Сервер: http://localhost:'+PORT));
