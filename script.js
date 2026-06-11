
function gerarTabuada() {
    let tabuada = document.querySelector(".numero").value;

    let texto = "";

    for (let i = 1; i <= 10; i++) {
        texto += tabuada + " x " + i + " = " + tabuada * i + "<br>";
    }

    

    let resultado = document.querySelector(".resultado");

    resultado.innerHTML = texto;

}
