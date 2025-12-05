const cliente = {
  nome: document.querySelector("#nome"),
  rua: document.querySelector("#cpf"),
  formulario: document.querySelector("#form-cliente")
}

const endereco = {
  cep: document.querySelector("#cep"),
  logradouro: document.querySelector("#logradouro"),
  numero: document.querySelector("#numero"),
  complemento: document.querySelector("#complemento"),
  bairro: document.querySelector("#bairro"),
  cidade: document.querySelector("#cidade"),
  uf: document.querySelector("#uf"),
}

cliente.formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  console.log(cliente.nome)
  console.log(cliente.cpf)
})

async function consultaCEP(cep) {
  const url = await fetch(`http://viacep.com.br/ws/${cep}/json/`);
  const resposta = await url.json();
  let cepUsuario = {
    logradouro: resposta.logradouro,
    bairro: resposta.bairro,
    cidade: resposta.localidade,
    estado: resposta.estado,
    uf: resposta.uf,
    regiao: resposta.regiao,
  };

  console.log(dadoDoCep)
  return(dadoDoCep)
}


consultaCEP(cep)