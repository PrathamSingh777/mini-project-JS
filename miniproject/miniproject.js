//  let div= document.querySelector("div");
//  let ul=document.querySelector("ul");
//  let li=document.querySelectorAll("li");

//  div.addEventListener("click" ,  
//     function(){
//         console.log("div");
//     }
//  );
//  ul.addEventListener("click" ,  
//     function(event){
//         event.stopPropagation();//it stop propagation means issse nested vali cheez ko trigger karne par uppern vali chreej trigeer nhi hogi.
//         console.log("ul");
//     }
//  );
// li.addEventListener("click" ,  
//     function(){
//         console.log("li");
//     }
//  );

 let btn= document.querySelector("button");
btn.addEventListener("click",
    function(){
        let inp =document.querySelector("input");
        let ul= document.querySelector("ul");
        let li =document.createElement("li");
        li.innerText = inp.value;
        ul.appendChild(li);
        let del= document.createElement("button");
        del.innerText="delete";
        li.appendChild(del);

    }
);

 let bttn=document.querySelectorAll(".del");
 for(b of bttn){
 b.addEventListener("click",
    function(){
        let par = b.parentElement;
        par.remove();
    }
 
 );
};
//ye delete btn vala concept newly added elements par work nhi karege kyoki ye eventlistener existing element par work karega.

let ul= document.querySelector("ul");
ul.addEventListener("click",
function(event){
    // console.log( "click");
    // console.dir(event);
    // console.dir(event.target);
    // console.dir(event.target.nodeName);

if( event.target.nodeName=="BUTTON"){
    let para =  event.target.parentElement;
    para.remove();
}
    
}
)



 



