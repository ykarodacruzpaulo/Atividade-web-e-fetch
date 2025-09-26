const formInputs = document.querySelectorAll("input");

async function buscarEndereco(cep) {
    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
        if (!response.ok) throw new Error("Erro na requisição do ViaCEP");

        const data = await response.json();

        if (data.erro) {
            alert("CEP não encontrado!");
            return;
        }

        document.getElementById("logradouro").value = data.logradouro;
        document.getElementById("bairro").value = data.bairro;
        document.getElementById("cidade").value = data.localidade;
        document.getElementById("estado").value = data.uf;

        salvarDados();
    } catch (error) {
        console.error("Erro ao buscar endereço: , error");
    }
}

function salvarDados() {
    let dados = {};
    formInputs.forEach(input => {
        dados[input.id] = input.value;
    });
    localStorage.setItem("formCadastro", JSON.stringify(dados));
}

function restaurarDados() {
    const dadosSalvos = localStorage.getItem("formCadastro");
    if(dadosSalvos) {
        const dados = JSON.parse(dadosSalvos);
        formInputs.forEach(input => {
            if (dados[input.id]){
                input.value = dados[input.id];
            }
        });
    }
}

formInputs.forEach(input =>{
    input.addEventListener("input", salvarDados);
});

document.getElementById("cep").addEventListener("blur", (e) => {
    const cep = e.target.value.replace(/\D/g,"");
    if(cep.length === 8){
        buscarEndereco(cep);
    }
});

document.addEventListener("DOMContentLoaded", restaurarDados);