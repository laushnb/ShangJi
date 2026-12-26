if(location.hostname.endsWith('.github.io')){
 const repo='https://github.com/'+location.hostname.split('.')[0]+'/'+location.pathname.split('/')[1];
 document.getElementById('download').href=repo+'/releases/latest/download/ShangJi.apk';
 for(const [key,path] of [['history','releases'],['feedback','issues/new']]){
 const el=document.getElementById(key);el.hidden=false;el.href=repo+'/'+path;
 }
}