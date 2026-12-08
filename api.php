<?php
// FrescoYa sin base de datos: cuentas en data/usuarios.json y compras en data/pedidos.txt
session_start(); header('Content-Type: application/json; charset=utf-8');
function out($x){ echo json_encode($x,JSON_UNESCAPED_UNICODE); exit; }
$dir=__DIR__.'/data'; if(!is_dir($dir)) @mkdir($dir,0777,true);
$uf=$dir.'/usuarios.json'; $pf=$dir.'/pedidos.txt';
function load($f){ return is_file($f)?(json_decode(file_get_contents($f),true)?:[]):[]; }
function save($f,$d){ file_put_contents($f,json_encode($d,JSON_UNESCAPED_UNICODE|JSON_PRETTY_PRINT),LOCK_EX); }
function idx($users){ $e=$_SESSION['email']??null; foreach($users as $i=>$u) if($u['email']===$e) return $i; return null; }
function view($users){
  $i=idx($users); if($i===null) return null;
  $u=$users[$i]; unset($u['pass']); $u['admin']=($i===0)?1:0; // el primer registro es administrador
  if($u['admin']){
    $t=[]; foreach($users as $w) foreach($w['pedidos'] as $p) $t[]=['folio'=>$p['id'],'total'=>$p['total'],'fecha'=>$p['fecha'],'nombre'=>$w['nombre'],'email'=>$w['email']];
    $u['todos']=array_reverse($t); $u['clientes']=count($users);
  }
  return $u;
}
$d=json_decode(file_get_contents('php://input'),true)?:[]; $a=$_GET['a']??''; $users=load($uf);

if($a=='ping'||$a=='') out(['ok'=>true,'mensaje'=>'PHP funciona','usuarios'=>count($users),'archivo_pedidos'=>is_file($pf)?'existe':'aun no hay compras']);
if($a=='register'){
  $e=strtolower(trim($d['email']??'')); $n=trim($d['nombre']??''); $p=$d['pass']??'';
  if(!filter_var($e,FILTER_VALIDATE_EMAIL)||$n===''||strlen($p)<6) out(['error'=>'Datos inválidos.']);
  foreach($users as $u) if($u['email']===$e) out(['error'=>'Ese correo ya está registrado.']);
  $users[]=['nombre'=>$n,'email'=>$e,'tel'=>trim($d['tel']??''),'dir'=>trim($d['dir']??''),'pass'=>password_hash($p,PASSWORD_DEFAULT),'fecha'=>date('d/m/Y'),'pedidos'=>[]];
  save($uf,$users); $_SESSION['email']=$e; out(['user'=>view($users)]);
}
if($a=='login'){
  $e=strtolower(trim($d['email']??''));
  foreach($users as $u) if($u['email']===$e && password_verify($d['pass']??'',$u['pass'])){ $_SESSION['email']=$e; out(['user'=>view($users)]); }
  out(['error'=>'Correo o contraseña incorrectos.']);
}
if($a=='logout'){ session_destroy(); out(['ok'=>1]); }
if($a=='me') out(['user'=>view($users)]);
if($a=='order'){
  $i=idx($users); if($i===null) out(['error'=>'Inicia sesión primero.']);
  $items=[]; $t=0; $txt='';
  foreach(($d['items']??[]) as $it){ $q=max(1,(int)$it['q']); $p=max(0,(float)$it['p']); $n=substr($it['n'],0,60); $t+=$q*$p; $items[]=['n'=>$n,'q'=>$q,'p'=>$p]; $txt.=sprintf("- %d x %s @ $%.2f = $%.2f\n",$q,$n,$p,$q*$p); }
  if(!$items) out(['error'=>'Carrito vacío.']);
  $id='FY-'.random_int(100000,999999); $f=date('d/m/Y H:i');
  $u=$users[$i]; $users[$i]['pedidos'][]=['id'=>$id,'fecha'=>$f,'items'=>$items,'total'=>$t]; save($uf,$users);
  file_put_contents($pf,"==== PEDIDO $id ====\nFecha: $f\nCliente: {$u['nombre']} ({$u['email']})\nTel: {$u['tel']}\nDirección: {$u['dir']}\n$txt"."TOTAL: $".number_format($t,2)."\n\n",FILE_APPEND|LOCK_EX);
  out(['user'=>view($users)]);
}
out(['error'=>'Acción no válida.']);