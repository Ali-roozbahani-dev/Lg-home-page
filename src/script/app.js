// burger menu
const close_nav_menu = document.querySelector('.close-nav-menu');
const toogle_menu = document.querySelector('.toogle-menu');
const row_1_head_xs = document.querySelector('.row-1-head-xs');
// close under menu
const close_under = document.querySelectorAll('.close-under');
const under_menu = document.querySelectorAll('.under-menu');
console.log(under_menu)
const li_navbar = document.querySelectorAll('.li-navbar');
//under products 
const products_li = document.querySelectorAll('.products');
const A_products_li = Array.from(products_li);
const under_products = document.querySelectorAll('.under-products');
const A_under_products = Array.from(under_products);

A_products_li.forEach((li)=>{
    const under = A_under_products[A_products_li.indexOf(li)].cloneNode(true);
    under.classList.add('top-under-products');    
    li.appendChild(under);      
})

close_under.forEach((btn)=>{
    btn.addEventListener('click',()=>{
        under_menu.forEach((x)=>{            
            x.classList.add('d-none')
        })        
    })
})
li_navbar.forEach((li)=>{
    li.addEventListener('mouseover',()=>{
        under_menu.forEach((x)=>{            
            x.classList.remove('d-none')
        })
    })
})


close_nav_menu.addEventListener('click' , ()=>{
    
    const close_btn = Array.from(close_nav_menu.children); 
    toogle_menu.classList.toggle('hidden');
    row_1_head_xs.classList.toggle('d-none');
    close_btn.forEach((x)=>{        
        x.classList.toggle('d-none')
    })
    
})