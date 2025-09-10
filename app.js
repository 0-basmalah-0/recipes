let prosec=document.getElementById("recipes")
function getdata(url){
    prosec.innerHTML="";
    let r = new XMLHttpRequest();
    r.open("GET", url,true);
    r.onload=()=>{
        if (r.readyState==4&&r.status==200){
            let data = JSON.parse(r.responseText);
            let recipe = data.recipes;
            recipe.map((p)=>{

                ////////// text short
///checking if its array combine it with space to make it a single string join("")
  let fullText = Array.isArray(p.ingredients) 
        ? p.ingredients.join(" ") 
        : p.ingredients;
   let shortText = fullText.split(" ").slice(0, 10).join(" ") + "...";
////split  make the string words,n2smoh lklmat
////slice take first 10 words
////join("") make it again astring and add ...
////////////////////
/////////////////////////////////////////////////
//// if arr make each item as li result arr of strings 
//// join("") make items without separator
  let listItems = Array.isArray(p.instructions)
        ? p.instructions.map(step=>`<li>${step}</li>`).join("")
        : p.instructions;
    //// if arr put all li in ol
 let instructionsText =Array.isArray(p.instructions)
 ? `<ol>${listItems}</ol>`
 :listItems ;
///data-full has the complete paragraph 
///data-short has the short paragraph

                prosec.innerHTML+=
                `
                <div class="recipe">
                    <img src="${p.image}">
                    <h2>${p.name}</h2>

 <p class="desc" data-full="${fullText}" data-short="${shortText}">${shortText}</p>

     <div classs="ins">${instructionsText}</div>


                    <h4 class="rating">PrepTime: <span>${p.prepTimeMinutes} mins</span></h4>
                    <button> <i class="fa-solid fa-cart-shopping"></i> add </button>
                </div>
                `
            })//map
//////////////////////////////////////////////////////////
    let descs = document.querySelectorAll(".desc");
    descs.forEach((d)=>{
        //// click isnot in a btn its on the paragraoh itsself
        d.addEventListener("click", ()=>{
/// if the shown is the short : make the full appear
/// if itsnot then the opposite happens 
            if(d.innerText === d.dataset.short){
                d.innerText = d.dataset.full;  
            } else {
                d.innerText = d.dataset.short;  
            }
        })
    })
        }//if
    }//onload
    r.send();
}
getdata("https://dummyjson.com/recipes");


let cali='https://dummyjson.com/recipes/tags';
let caSe = document.getElementById("tags");
function getca(){
    let cr = new XMLHttpRequest();
    cr.open("GET", cali, true);
    cr.onload=()=>{
        if (cr.readyState==4&&cr.status==200){
            let dat=JSON.parse(cr.response);
            dat.map((c)=>{
                caSe.innerHTML+=`
                <span class="tag" onclick="getdata('https://dummyjson.com/recipes/tag/${c}')">${c}</span>
                `
            })
            
        }
        
    }
    cr.send();
}
getca();


let searin=document.querySelector("form input");
searin.addEventListener("input", ()=>{
    let newli=`https://dummyjson.com/recipes/search?q=${searin.value}`
    getdata(newli);
})


// task recipe