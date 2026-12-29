const express=require('express'),app=express(),http=require('http').createServer(app);
const io=require('socket.io')(http);
app.get('/',(q,r)=>r.sendFile(__dirname+'/index.html'));
app.get('/sw.js',(q,r)=>r.sendFile(__dirname+'/sw.js'));
const rooms={};
io.on('connection',s=>{
  s.on('join',code=>{
    if(s.room)return;
    const r=rooms[code]||(rooms[code]={ids:[],won:false});
    if(r.ids.length>=2)return s.emit('full');
    r.ids.push(s.id);s.room=code;s.join(code);
    if(r.ids.length===2){r.won=false;r.ids.forEach((id,i)=>io.to(id).emit('start',i));}
  });
  for(const ev of ['state','signal'])s.on(ev,d=>s.room&&s.to(s.room).emit(ev,d));
  s.on('finish',()=>{const r=rooms[s.room];if(r&&!r.won){r.won=true;io.to(s.room).emit('winner',s.id);}});
  s.on('disconnect',()=>{const r=rooms[s.room];if(!r)return;r.ids=r.ids.filter(i=>i!==s.id);s.to(s.room).emit('left');if(!r.ids.length)delete rooms[s.room];});
});
http.listen(process.env.PORT||3000);
