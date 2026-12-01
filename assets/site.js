(function(){var b=document.getElementById('mob-toggle'),d=document.getElementById('mob-drawer'),o=document.getElementById('mob-overlay'),x=document.getElementById('drawer-close');if(!b||!d)return;
function open_(){d.hidden=false;o.classList.add('on');b.setAttribute('aria-expanded','true');document.documentElement.style.overflow='hidden';}
function close_(){d.hidden=true;o.classList.remove('on');b.setAttribute('aria-expanded','false');document.documentElement.style.overflow='';}
b.addEventListener('click',function(){d.hidden?open_():close_();});
if(x)x.addEventListener('click',close_);if(o)o.addEventListener('click',close_);
document.addEventListener('keydown',function(e){if(e.key==='Escape')close_();});
window.addEventListener('resize',function(){if(window.innerWidth>900)close_();});})();
