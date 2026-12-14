/* Antara tool pages: one look only. The tour window stays dark, everything else is light. */
(function(){
  var d=document.documentElement, inFrame=false;
  try{localStorage.removeItem('antara-theme')}catch(e){}
  try{inFrame=window.self!==window.top}catch(e){inFrame=true}
  d.setAttribute('data-theme', inFrame?'dark':'light');
})();
