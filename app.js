const grid=document.getElementById('fileGrid');
const search=document.getElementById('search');
const tabs=[...document.querySelectorAll('.tab')];
const count=document.getElementById('visibleCount');
const title=document.getElementById('listTitle');
const empty=document.getElementById('emptyState');
let filter='all';

function render(){
  grid.innerHTML=DOWNLOAD_FILES.map(function(f){
    const audio=f.cat==='audio';
    const url=encodeURI(f.file);
    const badge=audio?'MP3 录音':'Word 文档';
    const btn=audio?'下载录音':'下载文档';
    const searchText=encodeURIComponent((f.title+' '+f.file+' '+(audio?'录音':'数学资料')).toLowerCase());
    return '<article class=file-card data-category='+f.cat+' data-search='+searchText+'>'+
      '<div class=card-top><div class=file-icon>'+f.icon+'</div>'+
      '<div class=file-meta><h3 class=file-title>'+f.title+'</h3>'+
      '<span class=file-name>'+f.file+'</span></div></div>'+
      '<span class=badge>'+badge+'</span>'+
      '<a class=download-btn href='+url+' download='+encodeURI(f.file)+'>⬇ '+btn+'</a></article>';
  }).join('');
}

function apply(){
  const kw=search.value.trim().toLowerCase();
  let shown=0;
  grid.querySelectorAll('.file-card').forEach(function(card){
    const matchCategory=filter==='all'||card.dataset.category===filter;
    const matchKeyword=!kw||card.dataset.search.includes(kw);
    const visible=matchCategory&&matchKeyword;
    card.style.display=visible?'flex':'none';
    if(visible) shown++;
  });
  count.textContent='显示 '+shown+' / '+DOWNLOAD_FILES.length+' 个';
  empty.style.display=shown?'none':'block';
  title.textContent=filter==='all'?'全部文件':filter==='doc'?'数学练习资料':'录音文件';
}

tabs.forEach(function(tab){
  tab.addEventListener('click',function(){
    tabs.forEach(function(item){item.classList.remove('active');});
    tab.classList.add('active');
    filter=tab.dataset.filter;
    apply();
  });
});
search.addEventListener('input',apply);
render();
