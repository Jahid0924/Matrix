let container = document.querySelector(".container")
let matrixA = document.querySelector(".matrixA")
let matrixB = document.querySelector(".matrixB")
let buttonA = document.querySelector(".btn")
let buttonB = document.querySelector(".btn2")
let orderA = document.getElementById("O.A");
let orderBR = document.getElementById("O.B.R");
let orderBC = document.getElementById("O.B.C");
let resultbutton = document.querySelector(".result-btn");
let resultMatrix = document.querySelector(".Result");
let sign = document.querySelector(".sign");
let m, n, p, q,r;
//  order of A m x n
//  order of B n x p

let A = [[0,0,0],[0,0,0],[0,0,0]];
let B = [[0,0,0],[0,0,0],[0,0,0]];
let C = [[0,0,0],[0,0,0],[0,0,0]];
let rA,cA,rB,cB,rC,cC;
rA = 3;
cA = 3;
rB= 3;
cB = 3;
rC =3;
cC = 3;

//Creation of Matrix A

orderA.addEventListener("change", function () {
    m = parseInt(orderA.value[0]);
    n = parseInt(orderA.value[2]);
    orderBR.innerHTML = n;
    matrixA.style.opacity = 1;
    sign.style.opacity = 1;
    // let arr = new Array(m);

    // for (let row = 0; row < m; row++) {
    //     arr[row] = new Array(n);
    //     for (let col = 0; col < n; col++) {
    //         arr[row][col] = 0; // you can set default value here
    //     }
    // }

    // console.log(arr);
    // // console.log(m, n);
    // console.log(arr.length // )


     for (let i = 0; i < m; i++) {
        let div = document.createElement("div");
         div.classList.add("myDiv"); 
        div.id ="matA";
        div.style.margin = "5px";
        div.style.padding = "5px";

        // Add inputs inside each div
        for (let j = 0; j < n; j++) {
          let input = document.createElement("input");
          input.type = "text";
          input.placeholder = `Div ${i+1} - Input ${j+1}`;
          input.classList.add("inpA");
          div.appendChild(input);
        }

        matrixA.appendChild(div);
      }
   
      if(rA != m){
         A.splice( -(rA-m));
         
       }

       if (rA != n ){
        A.forEach(row => row.splice(-(rA-n)));
        }
      //  console.log(A)
    });


  
//Creation of Matrix B


orderBC.addEventListener("change", function () {
        p = n;
        q =parseInt(orderBC.value);
        matrixB.style.opacity = 1;
          for (let bi = 0; bi < p; bi++) {
        let div = document.createElement("div");
         div.classList.add("myDiv"); 
         div.id = "matB"
        
        div.style.margin = "5px";
        div.style.padding = "5px";

        // Add inputs inside each div
        for (let bj = 0; bj < q; bj++) {
          let input = document.createElement("input");
          input.type = "text";
          input.classList.add("inpB");

          input.placeholder = `Div ${bi+1} - Input ${bj+1}`;
          div.appendChild(input);
        }

        matrixB.appendChild(div);
      }
      if(rB != p){
         B.splice( -(rB-p));
       }

       if (cB != q ){
        B.forEach(row => row.splice(-(cB-q)));
        }
      //  console.log(B)
    });

buttonA.addEventListener("click", ()=> {
   let dynamicDivA = document.querySelectorAll("#matA");

     console.log(dynamicDivA[0].children[0].innerHTML)
    for(let elem=0; elem<m;elem++ ){
      dynamicDivA[elem].remove()
    }
   
   

}
) 
buttonB.addEventListener("click", ()=> {
   let dynamicDivB = document.querySelectorAll("#matB");
    console.log(dynamicDivB)
    for(let elem=0; elem<p;elem++ ){
      dynamicDivB[elem].remove()
    }
}
) 


//Creation of Result Matrix 

resultbutton.addEventListener("click", () => {
       let i,j,k,ei,ej,ele,eleb;
      resultMatrix.style.opacity = 1;

       if(rC != m){
         C.splice( -(rC-m));
       }

       if (cC != q ){
        C.forEach(row => row.splice(-(cC-q)));
        }
       
          for (let row = 0; row < m; row++) {
        let div = document.createElement("div");
         div.classList.add("myDiv"); 
        div.id = "ResultMat"
        div.style.margin = "5px";
        div.style.padding = "5px";

        // Add inputs inside each div
        for (let column = 0; column < q; column++) {
          let input = document.createElement("input");
          input.classList.add("inputC");
          input.type = "text";
          input.placeholder = `Div ${row+1} - Input ${column+1}`;
          div.appendChild(input);
        }

        resultMatrix.appendChild(div);
      }

      
      let Binput = document.querySelectorAll(".inpB");

      let Bval = []
      for(eleb =0; eleb<Binput.length; eleb++){
        Bval[eleb] = parseInt(Binput[eleb].value)
      }
      for(ei=0; ei<n;ei++){
        for(ej =0; ej<q; ej++){
            B[ei][ej] = Bval[((q * ei)+ ej)];
        }
      }


      let Ainput = document.querySelectorAll(".inpA");

      let Aval = []
      for(ele =0; ele<Ainput.length; ele++){
        Aval[ele] = parseInt(Ainput[ele].value)
      }
      for(ei=0; ei<m;ei++){
        for(ej =0; ej<n; ej++){
            A[ei][ej] = Aval[((n * ei)+ ej)];
        }
      }
      console.log("A",A);
      console.log("B",B);
      // //Multiplication
      let Cinput = document.querySelectorAll(".inputC");

      for(i =0; i<m; i++){
         for(j =0; j<q; j++){
          
            for(k=0; k<n; k++){
              C[i][j] += A[i][k] * B[k][j]
            }
            Cinput[(i*q)+j].value = C[i][j];
        }
      }
      // console.log("Result:",Cinput)
      // console.log("C:", C);
})



