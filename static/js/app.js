// Procurar o HTML e o elemento com a id de id="buscar" e esperar um click no botão
document.querySelector("#buscar").addEventListener("click", async () => {
  // Encontrar a lista <ul id='lista'> do html
  const lista = document.querySelector("#lista");
  // Encontrar o elemento que mostra mensagem ao usuario
  const aviso = document.querySelector("#aviso");

  // apagar os alunos que foram exibidos em uma consulta anterior
  lista.replaceChildren();

  // propriedade textContent alterar o texto visivel no html
  aviso.textContent = "Consultando...";

  try {
    // fetch faz um pedido GET para a rota /api/alunos
    const resposta = await fetch("/api/alunos");

    // json() transformar a resposta JSON em dados
    const alunos = await resposta.json();

    if (!resposta.ok) throw new Error(alunos.erro);

    for (const aluno of alunos) {
      // Cria um elemento <li> para esse aluno
      const item = document.createElement("li");
      // coloca o id e o nome do aluno dentro do <li>
      item.textContent = `${aluno.aluno_id} - ${aluno.nome}`;
      // add <li> a lista <ul> do HTML
      lista.append(item);
    }
    aviso.textContent = `${alunos.length} aluno(s) exibido(s)`;
  } catch (erro) {
    aviso.textContent = `Falha: ${erro.message}`;
  }
});

// Formulario e POST
document.querySelector('#cadastro').addEventListener('submit', async (evento) => {

    evento.preventDefault(); // Impede que a pagina recarregue / envie via GET
    const formulario = evento.currentTarget;
    const aviso = document.querySelector("#cadastro-aviso");

    // Correção: .value em minúsculo
    const nome = document.querySelector("#nome").value.trim();
    const email = document.querySelector("#email").value.trim();
    const telefone = document.querySelector("#telefone").value.trim();
    
    const aluno = { nome: nome, email: email, telefone: telefone };
    if (aviso) aviso.textContent = "Cadastrando...";

    try {
        const resposta = await fetch("/api/alunos", {
            method: "POST",
            headers: { "Content-Type": "application/json" }, // Correção: headers (não headres)
            body: JSON.stringify(aluno),
        });

        const dados = await resposta.json();
        if (!resposta.ok) throw new Error(dados.erro);

        if (aviso) aviso.textContent = `Aluno ${dados.nome} cadastrado com ID ${dados.aluno_id}.`;
        formulario.reset();
        
        // Atualiza a lista de alunos automaticamente após cadastrar
        document.querySelector("#buscar").click();

    } catch (erro) {
        // Correção: uso de crases ` ` para exibir a mensagem corretamente
        if (aviso) aviso.textContent = `Falha: ${erro.message}`;
    }
});