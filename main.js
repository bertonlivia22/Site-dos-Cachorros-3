// fetch("https://dog.ceo/api/breads/image/random")
//     .then((response) => response.json())
//     .then((data) => console.log(data))
//     .catch((error) => console.log("erro ao buscar os dados", error));


 async function CarregarUsuarios(){
    try{
        let response = await fetch('https://dog.ceo/api/breeds/image/random')
        let data = await response.json()
        let img = document.getElementById("dogImageContainer")
        img.src = data.message;
    }  catch(error){
        console.error("erro ao buscar os dados:", error);
    }
}


const img = document.getElementById("dogImageContainer");
const botao = document.getElementById("btn-dog");

let intervaloId = null;

async function carregarImagem() {
  try {
    const response = await fetch("https://dog.ceo/api/breeds/image/random");
    const data = await response.json();

    img.src = data.message;
    img.classList.add("visible");

  } catch (error) {
    console.error("Erro ao carregar imagem:", error);
  }
}

botao.addEventListener("click", () => {
  if (intervaloId === null) {
    // Começa a trocar imagens a cada 3 segundos
    carregarImagem(); // carrega na hora ao clicar
    intervaloId = setInterval(carregarImagem, 3000);
    botao.textContent = "Parar";
  } else {
    // Para o ciclo
    clearInterval(intervaloId);
    intervaloId = null;
    botao.textContent = "Iniciar";
    img.classList.remove("visible");
  }
});