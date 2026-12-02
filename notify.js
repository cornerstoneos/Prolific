// Founder push alert via ntfy (free). Sends only the form type: no client details.
(function(){
  var T='https://ntfy.sh/prolific-79bfddb9e59bf5c7';
  var L={booking:'New booking',  'unit-order':'New unit order', inquiry:'New inquiry', 'pm-account':'New PM account request'};
  window.prolificPing=function(kind){
    try{ fetch(T,{method:'POST',keepalive:true,body:(L[kind]||'New form')+': check /admin or Netlify Forms',headers:{'Title':'Prolific','Tags':'bell'}}).catch(function(){}); }catch(e){}
  };
  document.addEventListener('submit',function(e){
    var f=e.target; if(f && f.getAttribute('data-netlify')==='true' && f.name!=='booking') window.prolificPing(f.name);
  },true);
})();
