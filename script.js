// ===========================
// MENU MOBILE
// ===========================

const menu = document.querySelector("nav");
const menuBtn = document.querySelector(".menu-btn");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        menu.classList.toggle("active");
    });
}

// ===========================
// HEADER AO ROLAR
// ===========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
        header.classList.add("scroll");
    } else {
        header.classList.remove("scroll");
    }
});

// ===========================
// SCROLL SUAVE
// ===========================

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const id = this.getAttribute("href");
        const section = document.querySelector(id);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth"
            });

            menu.classList.remove("active");
        }

    });

});

// ===========================
// ANIMAÇÃO AO APARECER
// ===========================

const elementos = document.querySelectorAll(
    ".hero,.sobre,.card,.beneficios-grid div,.grid img,.depoimento,.contato"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.2
});

elementos.forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
});

// ===========================
// BOTÃO VOLTAR AO TOPO
// ===========================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.className = "topButton";

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {
        topButton.classList.add("visible");
    } else {
        topButton.classList.remove("visible");
    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ===========================
// MODAL DE RESERVA
// ===========================

const reservar = document.querySelectorAll(".btn,.btn-header");

const modal = document.createElement("div");

modal.className = "modal";

modal.innerHTML = `
<div class="modal-content">

    <span class="fechar">&times;</span>

    <h2>Reservar Mesa</h2>

    <form id="formReserva">

        <input
            id="nome"
            type="text"
            placeholder="Nome"
            required
        >

        <input
            id="telefoneCliente"
            type="tel"
            placeholder="Telefone"
            required
        >

        <input
            id="data"
            type="date"
            required
        >

        <input
            id="hora"
            type="time"
            required
        >

        <input
            id="pessoas"
            type="number"
            min="1"
            placeholder="Quantidade de pessoas"
            required
        >

        <textarea
            id="observacoes"
            placeholder="Observações (opcional)"
            rows="4"
        ></textarea>

        <button type="submit">
            Confirmar Reserva
        </button>

    </form>

</div>
`;

document.body.appendChild(modal);


reservar.forEach(botao => {

    botao.addEventListener("click", (e) => {

        e.preventDefault();

        modal.classList.add("open");

    });

});


modal.querySelector(".fechar").addEventListener("click", () => {

    modal.classList.remove("open");

});

window.addEventListener("click", (e) => {

    if (e.target === modal) {
        modal.classList.remove("open");
    }

});



const form = document.getElementById("formReserva");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    
    const telefone = "5512992025492";

    const nome = document.getElementById("nome").value;
    const telefoneCliente = document.getElementById("telefoneCliente").value;
    const dataOriginal = document.getElementById("data").value;
    const hora = document.getElementById("hora").value;
    const pessoas = document.getElementById("pessoas").value;
    const observacoes = document.getElementById("observacoes").value;

    // Formata a data para DD/MM/AAAA
    const partes = dataOriginal.split("-");
    const data = `${partes[2]}/${partes[1]}/${partes[0]}`;

    const mensagem =
`🍽️ *NOVA RESERVA*

👤 Nome: ${nome}

📞 Telefone: ${telefoneCliente}

📅 Data: ${data}

🕒 Horário: ${hora}

👥 Pessoas: ${pessoas}

📝 Observações:
${observacoes || "Nenhuma"}

Obrigado!`;

    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank");

    modal.classList.remove("open");

    form.reset();

});