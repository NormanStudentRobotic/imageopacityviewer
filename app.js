(function(){
  const fileInput = document.getElementById('fileInput');
  const layersEl = document.getElementById('layers');
  const stage = document.getElementById('stage');
  const clearAllBtn = document.getElementById('clearAll');

  /** Layer state **/
  let layers = []; // {id, name, src, opacity:1, hidden:false, blend:'normal'}
  const uid = () => Math.random().toString(36).slice(2,9);

  const BLENDS = [
    'normal','multiply','screen','overlay','darken','lighten',
    'color-dodge','color-burn','hard-light','soft-light',
    'difference','exclusion','hue','saturation','color','luminosity'
  ];

  function addImages(files){
    [...files].forEach(file=>{
      if(!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (e)=>{
        const id = uid();
        const name = file.name;
        const src = e.target.result;
        layers.push({id, name, src, opacity:1, hidden:false, blend:'normal'});
        render();
      };
      reader.readAsDataURL(file);
    });
  }

  function move(id, dir){
    const i = layers.findIndex(l=>l.id===id);
    if(i<0) return;
    const j = dir==='up' ? Math.min(layers.length-1, i+1) : Math.max(0, i-1);
    if(i===j) return;
    const [it] = layers.splice(i,1);
    layers.splice(j,0,it);
    render();
  }

  function removeLayer(id){
    layers = layers.filter(l=>l.id!==id);
    render();
  }

  function toggleHide(id){
    const L = layers.find(l=>l.id===id);
    if(!L) return; L.hidden = !L.hidden; render();
  }

  function setOpacity(id, value){
    const L = layers.find(l=>l.id===id);
    if(!L) return; L.opacity = value; render(false);
  }

  function setBlend(id, value){
    const L = layers.find(l=>l.id===id);
    if(!L) return; L.blend = value; render(false);
  }

  function render(rebuildControls = true){
    // Render images
    stage.innerHTML = '';
    layers.forEach((l, idx)=>{
      const img = document.createElement('img');
      img.className = 'layer-img';
      img.src = l.src;
      img.alt = l.name;
      img.style.zIndex = String(100 + idx);
      img.style.opacity = l.hidden ? 0 : l.opacity;
      img.style.mixBlendMode = l.blend || 'normal';
      stage.appendChild(img);
    });

    // Render controls
    if(!rebuildControls) return;
    layersEl.innerHTML='';
    layers.slice().reverse().forEach(l => {
      const row = document.createElement('div');
      row.className = 'layer-row';
      row.dataset.id = l.id;
      row.innerHTML = `
        <div class="layer-title" title="${l.name}">${l.name}</div>
        <div class="row-controls">
          <button class="icon-btn" title="Naik (ke atas)">↑</button>
          <button class="icon-btn" title="Turun (ke bawah)">↓</button>
          <button class="icon-btn" title="Tampilkan/Sembunyikan">${l.hidden ? '🙈' : '👁'}</button>
          <button class="icon-btn" title="Hapus">✕</button>
        </div>
        <div class="opacity">
          <span>Opacity</span>
          <input type="range" min="0" max="1" step="0.01" value="${l.opacity}" />
          <span>${Math.round(l.opacity*100)}%</span>
        </div>
        <div class="blend">
          <span>Blend</span>
          <select>${BLENDS.map(b=>`<option value="${b}" ${b===l.blend?'selected':''}>${b}</option>`).join('')}</select>
        </div>`;

      const [btnUp, btnDown, btnEye, btnDel] = row.querySelectorAll('.icon-btn');
      const slider = row.querySelector('input[type="range"]');
      const pct = row.querySelector('.opacity span:last-child');
      const select = row.querySelector('select');

      btnUp.addEventListener('click', ()=>move(l.id,'up'));
      btnDown.addEventListener('click', ()=>move(l.id,'down'));
      btnEye.addEventListener('click', ()=>toggleHide(l.id));
      btnDel.addEventListener('click', ()=>removeLayer(l.id));
      slider.addEventListener('input', (e)=>{ setOpacity(l.id, parseFloat(e.target.value)); pct.textContent = Math.round(e.target.value*100)+'%'; });
      select.addEventListener('change', (e)=> setBlend(l.id, e.target.value));

      layersEl.appendChild(row);
    });
  }

  // Events
  fileInput.addEventListener('change', (e)=> addImages(e.target.files));
  clearAllBtn.addEventListener('click', ()=>{
    if(layers.length===0) return;
    if(confirm('Hapus semua layer?')){ layers = []; render(); }
  });

  // Drag & Drop
  stage.addEventListener('dragover', (e)=>{ e.preventDefault(); stage.style.outline='2px dashed #3a4150'; });
  stage.addEventListener('dragleave', ()=>{ stage.style.outline='none'; });
  stage.addEventListener('drop', (e)=>{
    e.preventDefault(); stage.style.outline='none';
    const files = e.dataTransfer.files; if(files && files.length) addImages(files);
  });

  function showEmpty(){
    if(layers.length>0) return;
    const ph = document.createElement('div');
    ph.style.position='absolute'; ph.style.inset='0'; ph.style.display='grid'; ph.style.placeItems='center'; ph.style.color='var(--muted)'; ph.style.fontSize='15px'; ph.innerHTML='Drop gambar ke sini atau klik <b>Tambah Gambar</b>';
    stage.appendChild(ph);
  }
  showEmpty();
})();