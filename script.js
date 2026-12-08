const VEHICLES=[{"id": "sedan", "name": "Apex S4", "category": "Sedan", "price": 28900, "year": 2026, "miles": "12 mi", "drive": "FWD", "trans": "Automatic", "desc": "Modern sedan concept with a clean cabin, efficient everyday layout, and polished road presence.", "image": "assets/vehicles/sedan.svg"}, {"id": "suv", "name": "Summit X7", "category": "SUV", "price": 41900, "year": 2026, "miles": "18 mi", "drive": "AWD", "trans": "Automatic", "desc": "Family-oriented SUV concept with flexible space, confident styling, and all-wheel-drive capability.", "image": "assets/vehicles/suv.svg"}, {"id": "truck", "name": "Forge T9", "category": "Truck", "price": 48900, "year": 2025, "miles": "2,840 mi", "drive": "4WD", "trans": "Automatic", "desc": "Full-size truck concept with strong utility, crew-cab comfort, and a practical everyday setup.", "image": "assets/vehicles/truck.svg"}, {"id": "compact", "name": "Metro C3", "category": "Compact", "price": 21900, "year": 2025, "miles": "9,600 mi", "drive": "FWD", "trans": "Automatic", "desc": "Compact vehicle concept designed for efficient city driving and easy daily use.", "image": "assets/vehicles/compact.svg"}, {"id": "luxury", "name": "Monarch L6", "category": "Luxury", "price": 67900, "year": 2026, "miles": "35 mi", "drive": "AWD", "trans": "Automatic", "desc": "Luxury vehicle concept with refined interior presentation, premium proportions, and smooth styling.", "image": "assets/vehicles/luxury.svg"}, {"id": "hybrid", "name": "Evolve H5", "category": "Hybrid", "price": 35900, "year": 2026, "miles": "20 mi", "drive": "FWD", "trans": "e-CVT", "desc": "Hybrid crossover concept focused on everyday efficiency, comfort, and clean modern design.", "image": "assets/vehicles/hybrid.svg"}, {"id": "electric", "name": "Volt E2", "category": "Electric", "price": 45900, "year": 2026, "miles": "11 mi", "drive": "RWD", "trans": "Single-speed", "desc": "Electric vehicle concept with a minimalist cabin, modern technology presentation, and quiet operation.", "image": "assets/vehicles/electric.svg"}, {"id": "preowned", "name": "Trail Q5", "category": "Pre-Owned", "price": 32900, "year": 2023, "miles": "31,400 mi", "drive": "AWD", "trans": "Automatic", "desc": "Pre-owned SUV concept presented with mileage, drivetrain, condition, and purchase considerations clearly organized.", "image": "assets/vehicles/preowned.svg"}];
let currentFilter="All",currentSort="featured";
const $=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(n);

function render(){
  let list=VEHICLES.filter(v=>currentFilter==="All"||v.category===currentFilter);
  if(currentSort==="low") list.sort((a,b)=>a.price-b.price);
  if(currentSort==="high") list.sort((a,b)=>b.price-a.price);
  if(currentSort==="year") list.sort((a,b)=>b.year-a.year);
  $("vehicleGrid").innerHTML=list.map(v=>`
  <article class="card">
    <img src="${v.image}" alt="${v.name}">
    <div class="card-body">
      <div class="card-top"><h3>${v.name}</h3><b>${money(v.price)}*</b></div>
      <div class="cat">${v.category}</div>
      <div class="specs"><span>${v.year}</span><span>${v.miles}</span><span>${v.drive}</span></div>
      <p>${v.desc}</p>
      <button class="view" data-id="${v.id}">View Vehicle</button>
    </div>
  </article>`).join("");
}

document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
  btn.classList.add("active");
  currentFilter=btn.dataset.filter;
  render();
}));

$("sort").addEventListener("change",e=>{currentSort=e.target.value;render();});

document.addEventListener("click",e=>{
  const b=e.target.closest("[data-id]");
  if(!b) return;
  const v=VEHICLES.find(x=>x.id===b.dataset.id);
  $("mimg").src=v.image;
  $("mimg").alt=v.name;
  $("mcat").textContent=v.category;
  $("mname").textContent=v.name;
  $("mprice").textContent=money(v.price)+"*";
  $("mspecs").innerHTML=`<span>${v.year}</span><span>${v.miles}</span><span>${v.drive}</span><span>${v.trans}</span>`;
  $("mdesc").textContent=v.desc;
  $("modal").classList.add("open");
  $("overlay").classList.add("show");
});

function closeModal(){
  $("modal").classList.remove("open");
  $("overlay").classList.remove("show");
}

$("closeModal").onclick=closeModal;
$("overlay").onclick=closeModal;
$("mcontact").onclick=closeModal;

$("calcBtn").onclick=()=>{
  const price=Math.max(0,Number($("priceInput").value)||0);
  const down=Math.max(0,Number($("downInput").value)||0);
  const term=Math.max(1,Number($("termInput").value)||60);
  const base=Math.max(0,price-down)/term;
  $("paymentValue").textContent=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(base)+" / mo";
};

$("contactForm").onsubmit=e=>{
  e.preventDefault();
  alert("Demo inquiry submitted. Connect your official secure inquiry workflow before commercial use.");
};

render();
$("calcBtn").click();
