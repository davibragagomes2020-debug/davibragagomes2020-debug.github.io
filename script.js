const registros = [];

function calcularIMC() {
    const nome = document.getElementById('inNome').value;
    const sexo = document.getElementById('inSexo').value;
    const peso = Number(document.getElementById('inPeso').value);
    const altura = Number(document.getElementById('inAltura').value);
    const out = document.getElementById('outResultado');

    if (!nome || !peso || !altura) {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    const imc = peso / (altura * altura);
    let condicao = "";
    let pesoIdealMin = 0;
    let pesoIdealMax = 0;

    // Lógica baseada na tabela da imagem
    if (sexo === "F") {
        pesoIdealMin = 19.1 * (altura * altura);
        pesoIdealMax = 25.8 * (altura * altura);

        if (imc < 19.1) condicao = "abaixo do peso";
        else if (imc <= 25.8) condicao = "no peso normal";
        else if (imc <= 27.3) condicao = "marginalmente acima do peso";
        else if (imc <= 32.3) condicao = "acima do peso ideal";
        else condicao = "obeso";
    } else {
        pesoIdealMin = 20.7 * (altura * altura);
        pesoIdealMax = 26.4 * (altura * altura);

        if (imc < 20.7) condicao = "abaixo do peso";
        else if (imc <= 26.4) condicao = "no peso normal";
        else if (imc <= 27.8) condicao = "marginalmente acima do peso";
        else if (imc <= 31.1) condicao = "acima do peso ideal";
        else condicao = "obeso";
    }

    // Cálculo de diferença de peso
    let mensagemPeso = "";
    if (peso < pesoIdealMin) {
        mensagemPeso = `Você precisa ganhar ${(pesoIdealMin - peso).toFixed(2)}kg para atingir o peso normal.`;
    } else if (peso > pesoIdealMax) {
        mensagemPeso = `Você precisa perder ${(peso - pesoIdealMax).toFixed(2)}kg para atingir o peso normal.`;
    } else {
        mensagemPeso = "Você está na faixa de peso ideal!";
    }

    // Registrar na lista
    const pessoa = { nome, sexo, peso, altura, imc: imc.toFixed(2), condicao };
    registros.push(pessoa);

    // Exibição
    out.innerHTML = `
        <div class="card-resultado">
            <h3>Resultado para ${nome}</h3>
            <p>IMC: <strong>${imc.toFixed(2)}</strong> - Condição: <strong>${condicao}</strong></p>
            <p>${mensagemPeso}</p>
        </div>
    `;
    console.log("Lista de Registros:", registros);
}

function enviarContato() {
    const nome = document.getElementById('contatoNome').value;
    const msg = document.getElementById('contatoMsg').value;
    if (nome && msg) {
        alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.\nResumo: ${msg.substring(0, 20)}...`);
    } else {
        alert("Preencha o formulário de contato.");
    }
}