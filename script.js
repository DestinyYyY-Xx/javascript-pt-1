

function calcularIMC() {
    let altura = document.getElementById("altura").value
    let peso = document.getElementById("peso").value
    
    altura = parseInt(altura)
    peso = parseInt(peso)

    let imc = peso / altura**2
    
    console.log(imc)

    if (imc < 18.5) {
        document.getElementById("classificacao-imc").textContent += ("abaixo do peso")
    } 
    else if (imc >= 18.5 && imc <= 24.5){
        document.getElementById("classificacao-imc").textContent += ("peso normal")
    }
    else if(imc >= 25 && imc <=29.9){
        document.getElementById("classificacao-imc").textContent += ("excesso de peso")
    }
    else if (imc >= 30 && imc <= 34.9){
        document.getElementById("classificacao-imc").textContent += ("obesidade classe 1")
    }
    else if(imc >= 35 && imc <= 39.9){
        document.getElementById("classificacao-imc").textContent += ("obesidade classe 2")
    }
    else{
        document.getElementById("classificacao-imc").textContent += ("obesidade classe 3")
    }

        document.getElementById("resultado-imc").textContent += imc

   
}