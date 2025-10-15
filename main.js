document.addEventListener('DOMContentLoaded', ()=>{
  const menuBtn = document.getElementById('menuBtn');
  const sidebar = document.querySelector('.sidebar');
  menuBtn && menuBtn.addEventListener('click', ()=> sidebar.classList.toggle('hidden'));

  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a=>{ if(a.getAttribute('href')===path) a.classList.add('active') });

  const key = 'stockmaster_pro_v1';
  let state = JSON.parse(localStorage.getItem(key) || 'null');
  if(!state){
    state = {
      materials: [
        {id:1,sku:'MAT001',name:'Cemento Portland 50kg',categoryId:1,categoryName:'Cementos',qty:120,supplierId:1,supplierName:'Construmax'},
        {id:2,sku:'MAT002',name:'Varilla corrugada 3/8"',categoryId:2,categoryName:'Metales',qty:250,supplierId:2,supplierName:'Aceros del Norte'},
        {id:3,sku:'MAT003',name:'Arena fina (m3)',categoryId:3,categoryName:'Agregados',qty:30,supplierId:3,supplierName:'Gravas y Arenas S.A.'},
        {id:4,sku:'MAT004',name:'Grava 3/4" (m3)',categoryId:3,categoryName:'Agregados',qty:20,supplierId:3,supplierName:'Gravas y Arenas S.A.'},
        {id:5,sku:'MAT005',name:'Bloque concreto 15x20x40',categoryId:4,categoryName:'Mampostería',qty:800,supplierId:2,supplierName:'Aceros del Norte'},
        {id:6,sku:'MAT006',name:'Ladrillo macizo',categoryId:4,categoryName:'Mampostería',qty:1200,supplierId:4,supplierName:'Ladrillos Unidos'},
        {id:7,sku:'MAT007',name:'Tubería PVC 1/2"',categoryId:5,categoryName:'Hidrosanitario',qty:150,supplierId:5,supplierName:'Tuberías del Valle'},
        {id:8,sku:'MAT008',name:'Cable eléctrico #12 (m)',categoryId:6,categoryName:'Eléctrico',qty:500,supplierId:6,supplierName:'ElectroSupply'},
        {id:9,sku:'MAT009',name:'Pintura acrílica 1 galón',categoryId:7,categoryName:'Acabados',qty:50,supplierId:7,supplierName:'Pinturas S.A.'},
        {id:10,sku:'MAT010',name:'Brocha 2"',categoryId:8,categoryName:'Herramientas',qty:200,supplierId:7,supplierName:'Pinturas S.A.'}
      ],
      categories: [
        {id:1,name:'Cementos'},{id:2,name:'Metales'},{id:3,name:'Agregados'},{id:4,name:'Mampostería'},{id:5,name:'Hidrosanitario'},
        {id:6,name:'Eléctrico'},{id:7,name:'Acabados'},{id:8,name:'Herramientas'}
      ],
      suppliers: [
        {id:1,name:'Construmax',contact:'ventas@construmax.com',phone:'3001112222'},
        {id:2,name:'Aceros del Norte',contact:'contacto@acerosnorte.com',phone:'3002223333'},
        {id:3,name:'Gravas y Arenas S.A.',contact:'info@gravas.com',phone:'3003334444'},
        {id:4,name:'Ladrillos Unidos',contact:'ventas@ladrillos.com',phone:'3004445555'},
        {id:5,name:'Tuberías del Valle',contact:'contacto@tuberias.com',phone:'3005556666'},
        {id:6,name:'ElectroSupply',contact:'ventas@electrosupply.com',phone:'3006667777'},
        {id:7,name:'Pinturas S.A.',contact:'info@pinturas.com',phone:'3007778888'}
      ],
      entries: [
        {date:'2025-10-01T08:30:00',sku:'MAT001',name:'Cemento Portland 50kg',qty:50,provider:'Construmax'},
        {date:'2025-10-02T10:00:00',sku:'MAT002',name:'Varilla corrugada 3/8\"',qty:100,provider:'Aceros del Norte'},
        {date:'2025-10-07T09:00:00',sku:'MAT009',name:'Pintura acrílica 1 galón',qty:20,provider:'Pinturas S.A.'}
      ],
      exits: [
        {date:'2025-10-05T09:15:00',sku:'MAT006',name:'Ladrillo macizo',qty:200,note:'Obra Centro 2'},
        {date:'2025-10-06T11:40:00',sku:'MAT005',name:'Bloque concreto 15x20x40',qty:150,note:'Obra Norte'},
        {date:'2025-10-08T14:20:00',sku:'MAT001',name:'Cemento Portland 50kg',qty:30,note:'Obra Sur'}
      ],
      history: [
        {date:'2025-10-01T08:30:00',type:'ENTRY',sku:'MAT001',qty:50,user:'Admin'},
        {date:'2025-10-02T10:00:00',type:'ENTRY',sku:'MAT002',qty:100,user:'Admin'},
        {date:'2025-10-05T09:15:00',type:'EXIT',sku:'MAT006',qty:200,user:'Admin'},
        {date:'2025-10-06T11:40:00',type:'EXIT',sku:'MAT005',qty:150,user:'Admin'}
      ],
      users: [
        {id:1,name:'Administrador',email:'admin@stockmaster.com',role:'Admin'},
        {id:2,name:'Bodega',email:'bodega@stockmaster.com',role:'Operario'},
        {id:3,name:'Supervisor',email:'supervisor@stockmaster.com',role:'Supervisor'}
      ]
    };
    localStorage.setItem(key, JSON.stringify(state));
  }
  window.StockMaster = {
    save: ()=> localStorage.setItem(key, JSON.stringify(state)),
    state,
    addMaterial(m){ m.id=Date.now(); state.materials.push(m); state.history.push({date:new Date().toISOString(),type:'CREATE',sku:m.sku,qty:m.qty,user:'Admin'}); this.save(); },
    editMaterial(id,data){ const m=state.materials.find(x=>x.id==id); if(m){ Object.assign(m,data); state.history.push({date:new Date().toISOString(),type:'EDIT',sku:m.sku,qty:m.qty,user:'Admin'}); this.save(); } },
    deleteMaterial(id){ state.materials = state.materials.filter(x=> x.id!=id); state.history.push({date:new Date().toISOString(),type:'DELETE',sku:id,user:'Admin'}); this.save(); },
    addSupplier(s){ s.id=Date.now(); state.suppliers.push(s); this.save(); },
    addCategory(c){ c.id=Date.now(); state.categories.push(c); this.save(); },
    addEntry(e){ state.entries.push(e); const m = state.materials.find(x=> x.sku===e.sku); if(m) m.qty += e.qty; state.history.push({date:new Date().toISOString(),type:'ENTRY',sku:e.sku,qty:e.qty,user:'Admin'}); this.save(); },
    addExit(e){ state.exits.push(e); const m = state.materials.find(x=> x.sku===e.sku); if(m) m.qty = Math.max(0,m.qty - e.qty); state.history.push({date:new Date().toISOString(),type:'EXIT',sku:e.sku,qty:e.qty,user:'Admin'}); this.save(); },
    getState(){ return state; }
  };
  window.addEventListener('beforeunload', ()=> localStorage.setItem(key, JSON.stringify(state)));
});