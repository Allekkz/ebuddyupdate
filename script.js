function enviar() {
  const input = document.getElementById("input");
  const tittle = document.getElementById("tittle");
  const chat = document.getElementById("chat");

  if (input.value !== "") {
    if (chat.classList.contains("hidden") && tittle.classList.contains("flex")) {
      tittle.classList.toggle("hidden");
      chat.classList.toggle("hidden");
    }

    const msg = input.value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    let resposta;

    switch (true) {
      case msg.includes("ola"):
        resposta = `Olá amigo, estou aqui para te ajudar. <br>
        O que você precisa hoje?<br>
        <div class="flex flex-row space-x-1 mt-2">
        <button class="p-2 text-sm cursor-pointer rounded-md bg-neutral-600 hover:bg-neutral-500" onclick="sendButton('refeitorio')">Refeitório</button>
        <button class="p-2 text-sm cursor-pointer rounded-md bg-neutral-600 hover:bg-neutral-500" onclick="window.open('https://baixar-boleto.unincor.br/')">Boleto</button>
        <button class="p-2 text-sm cursor-pointer rounded-md bg-neutral-600 hover:bg-neutral-500" onclick="sendButton('eventos')">Eventos</button>
        </div>    
        `;
        break;
      case msg.includes("tchau"):
        resposta = "Até logo, amigo!";
        break;
      case msg.includes("dejavu"):
        resposta = "reiniciando a página";
        setTimeout(() => {
          location.reload();
        }, 3000);
        break;
      case msg.includes("say my name"):
        resposta = "Heisenberg!";
        break;
      case msg.includes(("quem e voce")) || msg.includes(("o que e voce")):
        resposta = `Sou um <strong>assistente virtual</strong> criado pra te ajudar com infos do campus e facilitar sua vida por aqui 😄<br>
Fui feito por um aluno da Unincor, o Alex Campos.<br><br>

Quer saber mais ou trocar uma ideia com ele? Dá uma olhada nos links abaixo:<br>
        <div class="flex flex-row space-x-1 mt-2">
                <button onclick="window.open('https://www.linkedin.com/in/alexpfcampos/', '_blank')" class="p-2 text-sm bg-neutral-200 text-black rounded-full cursor-pointer hover:bg-neutral-400"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-linkedin-icon lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg><button>
                        <button onclick="window.open('https://www.instagram.com/alex.campos51/profilecard/?igsh=aDV3a2lnNTVucmxi', '_blank')" class="p-2 text-sm bg-neutral-200 text-black rounded-full cursor-pointer hover:bg-neutral-400"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-instagram-icon lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg><button>
        <button onclick="window.open('https://github.com/Allekkz/', '_blank')" class="p-2 text-sm bg-neutral-200 text-black rounded-full cursor-pointer hover:bg-neutral-400"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-github-icon lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg><button>
        </div>
        `;
        break;
      case msg.includes("seu") && msg.includes("codigo"):
        resposta = `Fui desenvolvido em <strong>JavaScript</strong>, usando várias funções e condições pra entender o que você escreve 😎<br>
A lógica principal é feita com <code>if</code>, <code>switch case</code> e umas funções que cuidam do chat.<br><br>
Tipo assim:
        <pre><code class="language-javascript rounded-md mt-2">
if (campoInput !== "") {
      switch(true):
      case msg.includes("olá"):
          resposta = "Olá amigo :)"
        break;
  }
        </pre>
        `;
        break;
      case msg.includes("refeitorio"):
        resposta = `
          🍽️ Refeitório da UninCor — vem matar a fome com estilo 😋<br>

          Aqui o cardápio muda direto, mas geralmente você encontra:<br>

          🥟 Salgados: coxinha quentinha, empada, tortinha salgada, esfiha, enroladinho, e às vezes uns bolinhos caseiros top.<br>

          🍰 Doces: brigadeiro, bolo de pote, pudim, brownie e umas sobremesas simples que sempre salvam. <br>

          ☕ Extras: café, suco, refri e aquele lanche rápido pra corrida entre as aulas. <br>

          Se quiser saber o que tem hoje, só dar um pulo lá porque o pessoal sempre varia o cardápio 😄 <br>
          `;
        break;
      case msg.includes("boleto"):
        window.open('https://baixar-boleto.unincor.br/')
        resposta = "Aqui está o nosso site de boletos, apenas digite seu cpf no campo que irá aparecer!";
        break;
      // Salas || uninmaps:
      case msg.includes("sala") && msg.includes("201"):
        resposta = "É bem tranquilo. Ao entrar na faculdade, vire à esquerda, em direção a sala de estudos. Depois é só seguir reto e você encontrará a sala 201";
        break;
      // Eventos de acordo com o mês:
      case msg.includes("evento") || msg.includes("eventos"):
        const month = new Date().getMonth();
        const eventos = {
          0: "🎉 Janeiro: Volta às aulas, recepção dos calouros e atividades de integração.",
          1: "📚 Fevereiro: Aulas em andamento e oficinas de apoio acadêmico.",
          2: "🎭 Março: Semana Cultural + atividades temáticas no campus.",
          3: "🌱 Abril: Ações sociais, projetos ambientais e campanhas de doação.",
          4: "🎓 Maio: Evento acadêmico, palestras e semanas temáticas.",
          5: "🏆 Junho: Competições internas e preparação para provas.",
          6: "🎶 Julho: Recesso + atividades leves no campus.",
          7: "🤝 Agosto: Semana de acolhimento + projetos estudantis.",
          8: "📖 Setembro: Semana da Educação + eventos científicos.",
          9: "🩺 Outubro: Campanhas de saúde e ações de conscientização.",
          10: "🧪 Novembro: Semana Acadêmica + Feira de Ciências.",
          11: `🎄 Dezembro: Encerramento das atividades e eventos especiais de fim de ano. <br>
                Só não se esqueça do SEPEX, as atividades deverão ser entregues na primeira semana deste mês.
          `
        };
        resposta = `
    📅 *Eventos do mês*<br><br>
    Estamos em <strong>${new Date().toLocaleString('pt-BR', { month: 'long' })}</strong>!<br><br>
    ${eventos[month]}
  `;
        break;
      case msg.includes("newMessege"):
        resposta = "x";
        break;
      /* Adicionar mais mensagens aqui: */

      default:
        resposta = "Não entendi sua pergunta. Por favor, tente novamente"
    }

    let userMessage = document.createElement("div");
    userMessage.innerHTML = `<div class="flex justify-end">
                <p class="bg-neutral-700 p-2 rounded-xl break-words max-w-50 sm:max-w-100">${input.value}</p>
            </div>`;
    chat.appendChild(userMessage);

    // Animação digitando:
    let loadingMessage = document.createElement("div");
    loadingMessage.innerHTML = `<div>
                <p class="break-words italic max-w-50 sm:max-w-100">Digitando</p>
            </div>`
    chat.appendChild(loadingMessage);

    // Mensagem do bot no chat depois de 1.5 segundos:
    setTimeout(() => {
      chat.removeChild(loadingMessage);
      let botMessage = document.createElement("div");
      botMessage.innerHTML = `            <div>
                <p class="break-words max-w-50 sm:max-w-100">${resposta}</p>
            </div>`;
      chat.appendChild(botMessage);
      hljs.highlightAll();
      chat.scrollTop = chat.scrollHeight;
    }, 1500)

    // Limpa input, scroll automático para baixo e verifica botão de enviar:
    input.value = "";
    chat.scrollTop = chat.scrollHeight;
    verify();
  }
}

// Enviar usando ENTER:
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    document.getElementById("send").click();
  }
})

// Botão desativado caso input vazio:
function verify() {
  const input = document.getElementById("input");
  const send = document.getElementById("send");

  let verifyMsg = input.value;
  if (verifyMsg.length > 0) {
    send.classList.remove("bg-neutral-600");
    send.classList.add("bg-neutral-400");
    send.classList.add("hover:bg-neutral-300");
    send.classList.add("cursor-pointer");
    send.classList.remove("text-white");
    send.classList.add("text-black");
  }
  else {
    send.classList.remove("bg-neutral-400");
    send.classList.remove("hover:bg-neutral-300");
    send.classList.remove("cursor-pointer");
    send.classList.remove("text-black");
    send.classList.add("text-white");
    send.classList.add("bg-neutral-600");
  }
}

// Envia mensagens a partir de botões configurados para isso:
function sendButton(parm) {
  const input = document.getElementById("input");
  input.value = parm;
  enviar();

}
