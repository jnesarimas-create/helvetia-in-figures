// Charts: hexMapSvg,pyramidSvg,barChart,dualLineChart,donutChart.
const MODS = { h: './charts/hexmap.js', y: './charts/pyramid.js', b: './charts/bars.js' };
const OV={view:'./views/overview.js',charts:['h','b']};
const R={
  '/':{...OV,title:'Switzerland in numbers'},
  '/overview':{...OV,title:'Overview'},
  '/demographics':{view:'./views/demographics.js',charts:['y','b'],title:'Demographics'},
  '/economy':{view:'./views/economy.js',charts:['b'],title:'Economy & labour'},
  '/prices':{view:'./views/prices.js',charts:['b'],title:'Prices & wages'},
  '/energy':{view:'./views/energy.js',charts:['b'],title:'Energy & climate'},
  '/explorer':{view:'./views/explorer.js',charts:[],title:'Data explorer'},
};
async function r(){
  const p=location.hash.slice(1).split('?')[0]||'/';
  const path=R[p]?p:'/';
  const route=R[path];
  const app=document.getElementById('view-root');
  try{
    route.charts.forEach(c=>import(MODS[c]).catch(()=>{}));
    const mod=await import(route.view);
    app.innerHTML=mod.render();
    if(mod.wire)mod.wire();
  }catch(e){
    app.innerHTML=`<h1>Something went wrong</h1><p>${e.message}</p>`;
  }
  document.querySelectorAll('nav a').forEach(a=>{
    const h=a.getAttribute('href'),on=h=='#'+path||(path=='/'&&h=='#/overview');
    a.classList.toggle('active',on);
    on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
  });
  document.title=route.title+' — Helvetia in Figures';
  scrollTo(0,0);
}

addEventListener('hashchange',r);
r();
