import{r as m,j as e}from"./index-XhO9NUVK.js";import{S as h,N as w,P as j,a,b as l}from"./pagination-C0Irp8lm.js";const v=(i,r=0,s=1e3)=>{const c=document.getElementById(i);if(!c){console.error(`Section with ID ${i} not found`);return}const x=c.getBoundingClientRect().top+window.scrollY-r,u=window.scrollY,p=x-u;let n=null;const d=t=>{n===null&&(n=t);const g=t-n,o=Math.min(g/s,1);console.log(o);const f=b(o);window.scrollTo(0,u+p*f),o<1&&requestAnimationFrame(d)},b=t=>t<.5?2*t*t:-1+(4-2*t)*t;requestAnimationFrame(d)},N=()=>{const i=m.useRef(null);return m.useEffect(()=>{const r=i.current;if(r){const s=()=>{v("products",50)};return r.addEventListener("click",s),()=>{r.removeEventListener("click",s)}}},[]),e.jsxs("div",{className:"flex flex-col min-h-screen",children:[e.jsxs("section",{className:"bg-gray-100 flex items-center bg-no-repeat brightness-75 contrast-125 justify-center min-h-[100vh]",style:{backgroundImage:"url('./fond.jpg')",backgroundSize:"cover"},children:[e.jsx("div",{className:"absolute inset-0 bg-black opacity-50 z-0"}),e.jsxs("div",{className:"container mx-auto px-4 z-10 py-32 text-center",children:[e.jsx("h2",{className:"text-5xl md:text-6xl font-bold text-amber-50 mb-6 leading-tight",children:"Bienvenue chez DEO GLAMOUR"}),e.jsx("p",{className:"text-lg md:text-xl text-amber-50 mb-8 max-w-2xl mx-auto",children:"Nous proposons des produits frais et de bonne qualité"}),e.jsx("button",{ref:i,id:"product",className:"text-white m-3 bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 md:text-lg",children:"Découvrir nos produits"})]})]}),e.jsxs("section",{id:"products",className:"container mx-auto px-4 py-16",children:[e.jsx("h3",{className:"text-2xl sm:text-3xl font-semibold text-gray-800 mb-8 text-center",children:"Nos Produits"}),e.jsxs(h,{modules:[w,j],spaceBetween:20,slidesPerView:1,navigation:!0,pagination:{clickable:!0},breakpoints:{640:{slidesPerView:2},1024:{slidesPerView:2}},children:[e.jsx(a,{children:e.jsx(l,{id:"1",price:1500,quantity:1,name:"Sillure",description:"Sillures frais et de qualité supérieure pour vos plats.",image:"./sillure-chat-1500kilo.JPG",link:"/sillure-chat"})}),e.jsx(a,{children:e.jsx(l,{id:"2",price:2500,quantity:1,name:"Tilapia",description:"Tilapia frais et de qualité supérieure",image:"./tilapia-2500.JPG",link:"/tilapia"})}),e.jsx(a,{children:e.jsx(l,{id:"3",price:1500,quantity:1,name:"Crabe",description:"Crabes frais et de qualité supérieure",image:"./crabe-1500.JPG",link:"/crabe"})})]}),e.jsx("style",{children:`
            .swiper-button-prev,
            .swiper-button-next {
              width: 2.5rem;
              height: 2.5rem;
              background-color: #2563eb; /* blue-600 */
              color: white;
              border-radius: 9999px;
              display: flex;
              align-items: center;
              justify-content: center;
              box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
              transition: background-color 0.3s ease;
            }

            .swiper-button-prev:hover,
            .swiper-button-next:hover {
              background-color: #1d4ed8; /* blue-700 */
            }

            .swiper-button-prev::after,
            .swiper-button-next::after {
              font-size: 1rem;
              font-weight: bold;
            }
          `})]})]})};export{N as default};
