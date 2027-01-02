"use strict";
/* Admin KULA — edita tudo, fotos/vídeos por ficheiro, dados em localStorage */
let adminOk=sessionStorage.getItem("kula_admin")==="1";
let adminTab="geral";
function pgAdmin(){
 if(!adminOk)return page("",'<div class="label">Admin</div><h2 style="margin-top:12px">Entrar.</h2>'
  +'<form onsubmit="return adminLogin(event)"><div class="field"><label>Senha</label>'
  +'<input name="senha" type="password" required></div>'
  +'<div class="row"><button class="btn" type="submit">Entrar</button></div>'
  +'<p class="msg" id="admin-err"></p></form>');
 const tabs=[["geral","Geral"],["cursos","Cursos"],["planos","Planos"],["paginas","Páginas e fotos"],["pedidos","Pedidos"],["clientes","Clientes"],["chat","Chat"],["definicoes","Definições"]];
 let body="";
 if(adminTab==="geral")body=admGeral();
 else if(adminTab==="cursos")body=admCursos();
 else if(adminTab==="planos")body=admPlanos();
 else if(adminTab==="paginas")body=admPaginas();
 else if(adminTab==="pedidos")body=admPedidos();
 else if(adminTab==="clientes")body=admClientes();
 else if(adminTab==="chat")body=admChat();
 else body=admDefinicoes();
 return '<div class="admin anim">'+topBar("")
  +'<div class="label">Admin</div><h2>Painel '+esc(D.nome)+'</h2>'
  +'<div class="tabs">'+tabs.map(t=>'<button class="'+(adminTab===t[0]?"on":"")+'" onclick="adminTab=\''+t[0]+'\';render()">'+t[1]+'</button>').join("")+'</div>'
  +body
  +'<div class="row" style="margin-top:36px"><button class="btn2" onclick="adminSair()">Sair do admin</button>'
  +'<a class="btn2" href="#/">Ver o site</a></div></div>';
}
function adminLogin(e){e.preventDefault();const s=new FormData(e.target).get("senha");
 if(s===D.senhaAdmin){adminOk=true;sessionStorage.setItem("kula_admin","1");render()}
 else $("#admin-err").textContent="Senha errada.";return false}
function adminSair(){adminOk=false;sessionStorage.removeItem("kula_admin");go("#/")}
function fld(label,val,onchange,type){return '<div class="field"><label>'+label+'</label><input type="'+(type||"text")+'" value="'+esc(val)+'" onchange="'+onchange+'"></div>'}
function area(label,val,onchange){return '<div class="field"><label>'+label+'</label><textarea onchange="'+onchange+'">'+esc(val)+'</textarea></div>'}
function fotoFld(label,atual,onchange){
 return '<p class="small">'+label+'</p>'+(srcFor(atual)?'<img class="thumb" src="'+srcFor(atual)+'" alt="">':"")
 +'<br><label class="filebtn">Trocar por ficheiro<input type="file" accept="image/*" hidden onchange="lerFicheiro(this,'+onchange+')"></label>';
}
function videoFld(label,atual,onchange){
 return '<p class="small">'+label+'</p>'
 +'<label class="filebtn">Trocar vídeo por ficheiro<input type="file" accept="video/*" hidden onchange="lerVideo(this,'+onchange+')"></label>';
}
function lerFicheiro(input,cb){const f=input.files[0];if(!f)return;
 const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{
  const max=1200,sc=Math.min(1,max/im.width);
  const cv=document.createElement("canvas");cv.width=Math.round(im.width*sc);cv.height=Math.round(im.height*sc);
  cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);
  cb(cv.toDataURL("image/jpeg",.86));save();render();toast("Foto guardada.")};
  im.src=r.result};r.readAsDataURL(f)}
function lerVideo(input,cb){const f=input.files[0];if(!f)return;
 if(f.size>2500000){toast("Vídeo grande demais. Usa um vídeo até 2,5 MB.");return}
 const r=new FileReader();r.onload=()=>{cb(r.result);save();render();toast("Vídeo guardado.")};r.readAsDataURL(f)}
function setD(k,v){D[k]=v;save();toast("Guardado.")}
function admGeral(){
 return '<div class="card"><h3>Marca e contacto</h3>'
 +fld("Nome do site",D.nome,"setD('nome',this.value)")
 +fld("Frase do início",D.fraseHero,"setD('fraseHero',this.value)")
 +fld("Botão do início",D.btnHero,"setD('btnHero',this.value)")
 +fld("WhatsApp (só números, com indicativo)",D.whatsapp,"setD('whatsapp',this.value)","tel")
 +fld("Email",D.email,"setD('email',this.value)","email")
 +fld("Cidade",D.cidade,"setD('cidade',this.value)")
 +fld("Morada",D.morada,"setD('morada',this.value)")
 +fld("Taxa de inscrição (MT)",D.taxa,"setD('taxa',Number(this.value)||0)","number")
 +fotoFld("Foto do início (hero)",D.heroImg,"v=>D.heroImg=v")
 +videoFld("Vídeo do início",D.videoInicio,"v=>D.videoInicio=v")
 +'</div>';
}
function admCursos(){
 let h='<div class="row"><button class="btn" onclick="addCurso()">Adicionar curso</button></div>';
 D.cursos.forEach((c,i)=>{
  h+='<div class="card"><h3>'+esc(c.nome)+'</h3>'
  +fld("Nome",c.nome,"D.cursos["+i+"].nome=this.value;save()")
  +fld("Número de aulas",c.aulas,"D.cursos["+i+"].aulas=Number(this.value)||0;save()","number")
  +fld("Preço avulso (MT)",c.precoAvulso,"D.cursos["+i+"].precoAvulso=Number(this.value)||0;save()","number")
  +area("Descrição",c.desc,"D.cursos["+i+"].desc=this.value;save()")
  +area("Módulos (um por linha)",(c.modulos||[]).join("\n"),"D.cursos["+i+"].modulos=this.value.split('\\n').filter(Boolean);save()")
  +fotoFld("Foto na lista de cursos",c.img,"v=>D.cursos["+i+"].img=v")
  +fotoFld("Foto na página do curso",c.detImg,"v=>D.cursos["+i+"].detImg=v")
  +'<div class="row"><button class="btn2 danger" onclick="delCurso('+i+')">Apagar curso</button></div></div>';
 });
 return h;
}
function addCurso(){const id="curso"+Date.now().toString().slice(-5);
 D.cursos.push({id:id,nome:"Novo curso",aulas:10,img:"curso-negocios",detImg:"det-negocios",precoAvulso:899,desc:"Descreve o curso.",modulos:["Primeiro módulo"]});
 save();render();toast("Curso adicionado.")}
function delCurso(i){if(!confirm("Apagar este curso?"))return;D.cursos.splice(i,1);save();render()}
function admPlanos(){
 let h='<div class="row"><button class="btn" onclick="addPlano()">Adicionar plano</button></div>'
 +'<p class="small">O plano do meio aparece em destaque escuro, como na prévia.</p>';
 D.planos.forEach((p,i)=>{
  h+='<div class="card"><h3>'+esc(p.nome)+'</h3>'
  +fld("Etiqueta",p.tag,"D.planos["+i+"].tag=this.value;save()")
  +fld("Nome",p.nome,"D.planos["+i+"].nome=this.value;save()")
  +fld("Preço por mês (MT)",p.preco,"D.planos["+i+"].preco=Number(this.value)||0;save()","number")
  +area("Vantagens (uma por linha)",(p.feat||[]).join("\n"),"D.planos["+i+"].feat=this.value.split('\\n').filter(Boolean);save()")
  +fotoFld("Foto do plano",p.img,"v=>D.planos["+i+"].img=v")
  +'<div class="row"><button class="btn2 danger" onclick="delPlano('+i+')">Apagar plano</button></div></div>';
 });
 return h;
}
function addPlano(){D.planos.push({id:"plano"+Date.now().toString().slice(-5),tag:"Novo",nome:"Novo plano",preco:499,img:"plano-essencial",feat:["Aulas gravadas","Certificado"]});
 save();render();toast("Plano adicionado.")}
function delPlano(i){if(!confirm("Apagar este plano?"))return;D.planos.splice(i,1);save();render()}
function admPaginas(){
 const T=D.textos;
 return '<div class="card"><h3>Textos</h3>'
 +fld("Nota dos cursos",T.cursosNota,"D.textos.cursosNota=this.value;save()")
 +fld("Nota dos planos",T.planosNota,"D.textos.planosNota=this.value;save()")
 +area("Como funciona",T.como,"D.textos.como=this.value;save()")
 +area("Certificado",T.certificado,"D.textos.certificado=this.value;save()")
 +area("Mentor",T.mentor,"D.textos.mentor=this.value;save()")
 +area("Contacto",T.contacto,"D.textos.contacto=this.value;save()")
 +area("Perguntas (pergunta | resposta, uma por linha)",T.faq.map(q=>q[0]+" | "+q[1]).join("\n"),
   "D.textos.faq=this.value.split('\\n').filter(Boolean).map(l=>{const p=l.split('|');return[p[0].trim(),(p[1]||'').trim()]});save()")
 +'</div><div class="card"><h3>Fotos das páginas</h3>'
 +fotoFld("Entrar",D.entrarImg,"v=>D.entrarImg=v")
 +fotoFld("Como funciona",D.comoImg,"v=>D.comoImg=v")
 +fotoFld("Mentor",D.mentorImg,"v=>D.mentorImg=v")
 +fotoFld("Certificado",D.certificadoImg,"v=>D.certificadoImg=v")
 +fotoFld("Contacto",D.contactoImg,"v=>D.contactoImg=v")
 +fotoFld("Inscrição",D.inscricaoImg,"v=>D.inscricaoImg=v")
 +fotoFld("A minha área",D.contaImg,"v=>D.contaImg=v")
 +fotoFld("Perguntas",D.faqImg,"v=>D.faqImg=v")
 +videoFld("Vídeo do Como funciona",D.videoComo,"v=>D.videoComo=v")
 +'</div>';
}
function admPedidos(){
 if(!D.pedidos.length)return '<div class="card"><h3>Pedidos</h3><p class="small">Ainda sem pedidos.</p></div>';
 return '<div class="card"><h3>Pedidos</h3><div class="list">'
 +D.pedidos.map((p,i)=>'<div class="li" style="display:block"><b>'+esc(p.id)+'</b> · '+esc(p.nome)+' · '+esc(p.tel)
  +'<br><span class="small">'+p.itens.map(x=>esc(x.nome)).join(", ")+' — '+fmt(p.total)+' MT ('+esc(p.pag)+') · '+esc(p.data)+'</span>'
  +'<br><select onchange="D.pedidos['+i+'].estado=this.value;save();toast(\'Estado guardado.\')" style="margin-top:8px;padding:7px;border:1px solid #000;background:#fff">'
  +["Novo","Pago","Acesso aberto","Cancelado"].map(s=>'<option '+(p.estado===s?"selected":"")+'>'+s+'</option>').join("")+'</select></div>').join("")
 +'</div></div>';
}
function admClientes(){
 if(!D.clientes.length)return '<div class="card"><h3>Clientes</h3><p class="small">Ainda sem clientes.</p></div>';
 return '<div class="card"><h3>Clientes</h3><div class="list">'
 +D.clientes.map(c=>'<div class="li"><span><b>'+esc(c.nome)+'</b><br><span class="small">'+esc(c.tel)+(c.email?" · "+esc(c.email):"")+'</span></span></div>').join("")
 +'</div></div>';
}
function admChat(){
 const log=chat.length?chat.map(m=>'<div class="bub '+m.de+'">'+esc(m.txt)+'</div>').join(""):'<p class="small">Sem mensagens.</p>';
 return '<div class="card"><h3>Mensagens do chat</h3><div class="chatlog" style="min-height:0">'+log+'</div>'
 +'<form class="chatform" onsubmit="return adminResponder(event)"><input id="adm-chat-in" placeholder="Responder ao aluno" autocomplete="off">'
 +'<button class="btn" type="submit">Responder</button></form></div>';
}
function adminResponder(e){e.preventDefault();const v=$("#adm-chat-in").value.trim();if(!v)return false;
 chat.push({de:"bot",txt:v});localStorage.setItem("kula_chat",JSON.stringify(chat));render();return false}
function admDefinicoes(){
 return '<div class="card"><h3>Senha do admin</h3>'
 +'<form onsubmit="return mudarSenha(event)"><div class="field"><label>Nova senha</label><input name="nova" type="password" required></div>'
 +'<div class="row"><button class="btn" type="submit">Mudar senha</button></div></form></div>'
 +'<div class="card"><h3>Repor o site</h3><p class="small">Apaga as alterações guardadas neste telemóvel e volta ao desenho original.</p>'
 +'<div class="row"><button class="btn2 danger" onclick="reporSite()">Repor tudo</button></div></div>';
}
function mudarSenha(e){e.preventDefault();D.senhaAdmin=new FormData(e.target).get("nova");save();toast("Senha mudada.");return false}
function reporSite(){if(!confirm("Repor o site ao original?"))return;
 localStorage.removeItem("kula_data_v1");localStorage.removeItem("kula_cart");localStorage.removeItem("kula_chat");
 location.reload()}
