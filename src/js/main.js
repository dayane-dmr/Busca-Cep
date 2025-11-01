const cep = document.querySelector("#cep");
const btnBuscar = document.querySelector("#buscar"); 
const cepError = document.querySelector("#cep-error");

const showData = (result) => {
    for (const campo in result) {
        if (document.querySelector('#' + campo)) {
            document.querySelector('#' + campo).value = result[campo];
        }
    }
}

cep.addEventListener('input', (e) => {
    let value = e.target.value;
    value = value.replace(/\D/g, '');

    if (value.length > 5) {
        value = value.replace(/^(\d{5})(\d)/, '$1-$2');
    }

    e.target.value = value;
});

function getCleanCep() {
    return cep.value.replace('-', '');
}

function buscarCep() {
    const cepLimpo = getCleanCep();

    if (!cepLimpo || cepLimpo.length !== 8) {
        cepError.textContent = "CEP inválido. Digite 8 números.";
        cep.classList.add("error");
        return;
    }

    const options = { method: 'GET', mode: 'cors', cache: 'default' };

    fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`, options)
        .then(response => response.json())
        .then(data => {
            if (data.erro) {
                cepError.textContent = "CEP não encontrado.";
                cep.classList.add("error");
            } else {
                showData(data);
                cepError.textContent = ""; 
                cep.classList.remove("error");
            }
        })
        .catch(e => {
            cepError.textContent = "Erro ao buscar CEP.";
            cep.classList.add("error");
        });
}

cep.addEventListener('input', () => {
    cepError.textContent = "";
    cep.classList.remove("error");
});

cep.addEventListener("blur", buscarCep);

cep.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        buscarCep();
    }
});

btnBuscar?.addEventListener("click", (e) => {
    e.preventDefault();
    buscarCep();
});
