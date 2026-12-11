
const formulario = document.getElementById("formContato");

if (formulario) {
    formulario.addEventListener("submit", function(event) {
        event.preventDefault();

        const nome = document.getElementById("nome").value;
        const telefone = document.getElementById("telefone").value;
        const assunto = document.getElementById("assunto").value;
        const mensagem = document.getElementById("mensagem").value;

        const texto =
`Olá! Gostaria de solicitar um orçamento para a ESMARTY.

*Nome:* ${nome}
*Telefone:* ${telefone}
*Serviço:* ${assunto}

*Mensagem:*
${mensagem}`;

        const numero = "5531994196699";

        const url = "https://wa.me/" + numero +
            "?text=" + encodeURIComponent(texto);

        window.open(url, "_blank");
    });
}

