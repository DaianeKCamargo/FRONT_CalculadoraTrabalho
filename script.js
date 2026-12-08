// NAME
const nameForm = document.getElementById('colaboradorForm');
const nomeColaboradorInput = document.getElementById('nomeColaboradorInput');
const verNomeColaborador = document.getElementById('nomeColaborador');
const imprimirDadosBtn = document.getElementById('imprimirDados');
const identificarEmpresaBtn = document.getElementById('identificarEmpresa');
const modalIdentificarEmpresa = document.getElementById('modalIdentificarEmpresa');
const formEmpresa = document.getElementById('formEmpresa');
const cancelarEmpresaBtn = document.getElementById('cancelarEmpresa');
const salvarEmpresaBtn = document.getElementById('salvarEmpresa');
const removerLogoEmpresaBtn = document.getElementById('removerLogoEmpresa');
const empresaLogoInput = document.getElementById('empresaLogo');
const previewLogoEmpresa = document.getElementById('previewLogoEmpresa');
const erroLogoEmpresa = document.getElementById('erroLogoEmpresa');
const dadosEmpresaContainer = document.getElementById('dadosEmpresa');
const logoEmpresaDados = document.getElementById('logoEmpresaDados');
const linhaRazaoSocial = document.getElementById('linhaRazaoSocial');
const linhaCnpjEmpresa = document.getElementById('linhaCnpjEmpresa');
const linhaEnderecoEmpresa = document.getElementById('linhaEnderecoEmpresa');
const declaracaoRecebimento = document.getElementById('declaracaoRecebimento');
const camposAssinatura = document.getElementById('camposAssinatura');
const nomeDeclaracao = document.getElementById('nomeDeclaracao');
const valorLiquidoDeclaracao = document.getElementById('valorLiquidoDeclaracao');
const razaoSocialDeclaracao = document.getElementById('razaoSocialDeclaracao');
const cnpjDeclaracao = document.getElementById('cnpjDeclaracao');
const camposEmpresa = {
    razaoSocial: document.getElementById('empresaRazaoSocial'),
    cnpj: document.getElementById('empresaCnpj'),
    rua: document.getElementById('empresaRua'),
    numero: document.getElementById('empresaNumero'),
    complemento: document.getElementById('empresaComplemento'),
    cep: document.getElementById('empresaCep'),
    cidade: document.getElementById('empresaCidade'),
    estado: document.getElementById('empresaEstado'),
};
const linhasEmpresaDados = {
    razaoSocial: document.getElementById('razaoSocialEmpresaDados'),
    cnpj: document.getElementById('cnpjEmpresaDados'),
    endereco: document.getElementById('enderecoEmpresaDados'),
};

let dadosEmpresa = {
    razaoSocial: '',
    cnpj: '',
    rua: '',
    numero: '',
    complemento: '',
    cep: '',
    cidade: '',
    estado: '',
    logo: '',
};
let logoEmpresaEmEdicao = '';
const TAMANHO_MAXIMO_LOGO = 1024 * 1024;

imprimirDadosBtn.addEventListener('click', function () {
    window.print();
});

camposEmpresa.cnpj.addEventListener('input', function () {
    camposEmpresa.cnpj.value = formatarCnpj(camposEmpresa.cnpj.value);
});

camposEmpresa.cep.addEventListener('input', function () {
    camposEmpresa.cep.value = formatarCep(camposEmpresa.cep.value);
});

identificarEmpresaBtn.addEventListener('click', abrirModalEmpresa);
cancelarEmpresaBtn.addEventListener('click', fecharModalEmpresa);
modalIdentificarEmpresa.addEventListener('click', function (evento) {
    if (evento.target === modalIdentificarEmpresa) {
        fecharModalEmpresa();
    }
});

formEmpresa.addEventListener('submit', function (evento) {
    evento.preventDefault();

    Object.keys(camposEmpresa).forEach(function (campo) {
        dadosEmpresa[campo] = camposEmpresa[campo].value.trim();
    });
    dadosEmpresa.cnpj = formatarCnpj(dadosEmpresa.cnpj);
    dadosEmpresa.cep = formatarCep(dadosEmpresa.cep);
    dadosEmpresa.logo = logoEmpresaEmEdicao;

    mostrarDadosEmpresa();
    atualizarDeclaracao();
    salvarDadosLocalmente();
    fecharModalEmpresa();
});

empresaLogoInput.addEventListener('change', function () {
    const arquivo = empresaLogoInput.files[0];

    if (!arquivo) {
        return;
    }

    if (!arquivo.type.startsWith('image/')) {
        erroLogoEmpresa.textContent = 'Selecione um arquivo de imagem válido.';
        erroLogoEmpresa.hidden = false;
        empresaLogoInput.value = '';
        return;
    }

    if (arquivo.size > TAMANHO_MAXIMO_LOGO) {
        erroLogoEmpresa.textContent = 'O logo deve ter no máximo 1 MB.';
        erroLogoEmpresa.hidden = false;
        empresaLogoInput.value = '';
        return;
    }

    const leitorLogo = new FileReader();
    salvarEmpresaBtn.disabled = true;
    erroLogoEmpresa.hidden = true;
    leitorLogo.onload = function () {
        if (typeof leitorLogo.result === 'string') {
            logoEmpresaEmEdicao = leitorLogo.result;
            mostrarPreviewLogo(logoEmpresaEmEdicao);
        } else {
            erroLogoEmpresa.textContent = 'Não foi possível carregar o logo.';
            erroLogoEmpresa.hidden = false;
        }

        salvarEmpresaBtn.disabled = false;
    };
    leitorLogo.onerror = function () {
        erroLogoEmpresa.textContent = 'Não foi possível ler o arquivo do logo.';
        erroLogoEmpresa.hidden = false;
        salvarEmpresaBtn.disabled = false;
    };
    leitorLogo.readAsDataURL(arquivo);
});

removerLogoEmpresaBtn.addEventListener('click', function () {
    logoEmpresaEmEdicao = '';
    empresaLogoInput.value = '';
    mostrarPreviewLogo('');
    erroLogoEmpresa.hidden = true;
});

nameForm.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const nome = nomeColaboradorInput.value.trim();

    if (!nome) {
        return;
    }

    nomeColaboradorInput.value = nome;
    verNomeColaborador.textContent = nome;
    nameForm.classList.add('concluido');
    atualizarDeclaracao();
    salvarDadosLocalmente();
});


// PASSO 1
const passo1 = document.getElementById('passo1');
const valorHora = document.getElementById('valor');
const verValorHora = document.getElementById('valorHora');

let valorHr = 0;

passo1.addEventListener("submit", function (evento) {
    evento.preventDefault();
    valorHr = parseFloat(valorHora.value);
    valorHora.disabled = true;
    verValorHora.textContent = (" R$ " + valorHr);

    passo1.classList.add("concluido");

    if (registros.length > 0 || totalMinutosTrabalhados > 0) {
        calcularTotal();
    } else {
        verValorBruto.textContent = "R$0.00";
        calcularValorLiquido();
    }

});



// ----------------------------------------------------------------------

// PASSO 2

// puxar do html para JS
const passo2 = document.getElementById('passo2');
const formEditar = document.getElementById('formEditar');
const dataE = document.getElementById('dataE');
const editDataE = document.getElementById('editDataE');
const entradaHoras = document.getElementById('hEntrada');
const editEntradaHoras = document.getElementById('editHoraE');
const dataS = document.getElementById('dataS');
const editDataS = document.getElementById('editDataS');
const saidaHoras = document.getElementById('hSaida');
const editSaidaHoras = document.getElementById('editHoraS');
const HSaidaD = document.getElementById('hSaidaD');
const editHSaidaD = document.getElementById('editSaidaD');
const HVoltaD = document.getElementById('hVoltaD');
const editHVoltaD = document.getElementById('editVoltaD');
const dados = document.getElementById('dados');
const verSomaHoras = document.getElementById('totalHoraGeral');
const verValorBruto = document.getElementById('valorBruto');
const modalEditar = document.getElementById('modalEditar');
const modalEditarAjuste = document.getElementById('modalEditarAjuste');
const formEditarAjuste = document.getElementById('formEditarAjuste');
const tituloModalAjuste = document.getElementById('tituloModalAjuste');
const valorAjusteModal = document.getElementById('valorAjusteModal');
const observacaoAjusteModal = document.getElementById('observacaoAjusteModal');
const cancelarEdicaoAjuste = document.getElementById('cancelarEdicaoAjuste');
const btnCancelarEdicao = document.getElementById('cancelarEdicao');
const resetarDadosBtn = document.getElementById('resetarDados');
const STORAGE_KEY = 'calculadoraTrabalhoDados';
const camposAjuste = {
    desconto: {
        adicionar: document.getElementById('adicionarDesconto'),
        editor: document.getElementById('editorDesconto'),
        form: document.getElementById('formDesconto'),
        valor: document.getElementById('valorDescontoInput'),
        observacao: document.getElementById('observacaoDesconto'),
        cancelar: document.getElementById('cancelarDesconto'),
        lista: document.getElementById('listaDescontos'),
    },
    acrescimo: {
        adicionar: document.getElementById('adicionarAcrescimo'),
        editor: document.getElementById('editorAcrescimo'),
        form: document.getElementById('formAcrescimo'),
        valor: document.getElementById('valorAcrescimoInput'),
        observacao: document.getElementById('observacaoAcrescimo'),
        cancelar: document.getElementById('cancelarAcrescimo'),
        lista: document.getElementById('listaAcrescimos'),
    },
};
const ajustes = {
    desconto: [],
    acrescimo: [],
};
let tipoAjusteEditando = null;
let indiceAjusteEditando = null;
const verValorDesc = document.getElementById('valorDesconto');
const verValorAcres = document.getElementById('valorSomar');
const verValorLiqui = document.getElementById('valorLiquido');

// armazenar o valor dentro da variavel
let dtEntrada = 0;
let editDtEntrada = 0;
let horasE = 0;
let editHorasE = 0;
let dtSaida = 0;
let editDtSaida = 0;
let horasS = 0;
let editHorasS = 0;
let saidaDescanso = 0;
let editSaidaDescanso = 0;
let voltaDescanso = 0;
let editVoltaDescanso = 0;

// armazenar dentro de um array o objeto
let registros = [];
let indiceEditando = null;

// conversão para o calculo de horas
let hrsEntrada = 0;
let minutosEntrada = 0;
let hrsSaida = 0;
let minutosSaida = 0;
let hrsSaidaD = 0;
let minutosSaidaD = 0;
let hrsVoltaD = 0;
let minutosVoltaD = 0;
let dataFormatadaE = 0;
let dataFormatadaS = 0;
let totalMinEntrada = 0;
let totalMinSaida = 0;
let totalMinSDescanso = 0;
let totalMinVDescanso = 0;

// calculo de horas
let tempoDiaTrabalhado = 0;
let tempoDiaDescanso = 0;
let totalHDescanso = 0;
let totalMinDescanso = 0;
let totalDHoras = 0;
let totalDMinutos = 0;
let totalMinutosTrabalhados = 0;
let totalGHoras = 0;
let totalGMinutos = 0;
let totalHorasDecimal = 0;
let valorBruto = 0;

function calcularHorasTrabalhadas() {
    // pega os dados do formulário
    dtEntrada = dataE.value;
    horasE = entradaHoras.value;
    dtSaida = dataS.value;
    horasS = saidaHoras.value;
    saidaDescanso = HSaidaD.value;
    voltaDescanso = HVoltaD.value;

    // separa-os em array e faz conversões
    hrsEntrada = parseFloat(horasE.split(":")[0]);
    minutosEntrada = parseFloat(horasE.split(":")[1]);
    hrsSaida = parseFloat(horasS.split(":")[0]);
    minutosSaida = parseFloat(horasS.split(":")[1]);
    hrsSaidaD = parseFloat(saidaDescanso.split(":")[0]);
    minutosSaidaD = parseFloat(saidaDescanso.split(":")[1]);
    hrsVoltaD = parseFloat(voltaDescanso.split(":")[0]);
    minutosVoltaD = parseFloat(voltaDescanso.split(":")[1]);
    dataFormatadaE = dtEntrada.split("-").reverse().join("/");
    dataFormatadaS = dtSaida.split("-").reverse().join("/");

    // calculo descanso
    totalMinSDescanso = (hrsSaidaD * 60) + minutosSaidaD;
    totalMinVDescanso = (hrsVoltaD * 60) + minutosVoltaD;
    tempoDiaDescanso = totalMinVDescanso - totalMinSDescanso;
    totalHDescanso = Math.floor(tempoDiaDescanso / 60);
    totalMinDescanso = tempoDiaDescanso % 60;

    // calculo horas entrada e saida por dia
    totalMinEntrada = (hrsEntrada * 60) + minutosEntrada;
    totalMinSaida = (hrsSaida * 60) + minutosSaida;
    if (totalMinSaida >= totalMinEntrada) {
        tempoDiaTrabalhado = (totalMinSaida - totalMinEntrada) - tempoDiaDescanso;
    } else {
        tempoDiaTrabalhado = ((1440 - totalMinEntrada) + totalMinSaida) - tempoDiaDescanso;
    }
    // Math.floor arredonda para baixo o valor mostrado em float
    totalDHoras = Math.floor(tempoDiaTrabalhado / 60);
    totalDMinutos = tempoDiaTrabalhado % 60;

    // calculo total horas geral
    totalMinutosTrabalhados += tempoDiaTrabalhado;
    totalHorasDecimal = totalMinutosTrabalhados / 60;
    totalGHoras = Math.floor(totalHorasDecimal);
    totalGMinutos = totalMinutosTrabalhados % 60;
}

function abrirModalEdicao(indice) {
    const registro = registros[indice];
    indiceEditando = indice;
    const dataEntrada = registro.dataEntrada.split("/").reverse().join("-");
    const dataSaida = registro.dataSaida.split("/").reverse().join("-");

    editDataE.value = dataEntrada;
    editEntradaHoras.value = registro.horasEntrada;
    editDataS.value = dataSaida;
    editSaidaHoras.value = registro.horasSaida;
    editHSaidaD.value = registro.saidaDescanso;
    editHVoltaD.value = registro.voltaDescanso;
    modalEditar.style.display = 'flex';
}

function fecharModalEdicao() {
    indiceEditando = null;
    modalEditar.style.display = 'none';
    formEditar.reset();
}

function formatarCnpj(valor) {
    const digitos = valor.replace(/\D/g, '').slice(0, 14);

    if (digitos.length <= 2) {
        return digitos;
    }
    if (digitos.length <= 5) {
        return digitos.slice(0, 2) + '.' + digitos.slice(2);
    }
    if (digitos.length <= 8) {
        return digitos.slice(0, 2) + '.' + digitos.slice(2, 5) + '.' + digitos.slice(5);
    }
    if (digitos.length <= 12) {
        return digitos.slice(0, 2) + '.' + digitos.slice(2, 5) + '.' +
            digitos.slice(5, 8) + '/' + digitos.slice(8);
    }

    return digitos.slice(0, 2) + '.' + digitos.slice(2, 5) + '.' +
        digitos.slice(5, 8) + '/' + digitos.slice(8, 12) + '-' + digitos.slice(12);
}

function formatarCep(valor) {
    const digitos = valor.replace(/\D/g, '').slice(0, 8);

    if (digitos.length <= 5) {
        return digitos;
    }

    return digitos.slice(0, 5) + '-' + digitos.slice(5);
}

function abrirModalEmpresa() {
    formEmpresa.reset();
    Object.keys(camposEmpresa).forEach(function (campo) {
        camposEmpresa[campo].value = dadosEmpresa[campo];
    });

    logoEmpresaEmEdicao = dadosEmpresa.logo;
    mostrarPreviewLogo(logoEmpresaEmEdicao);
    erroLogoEmpresa.hidden = true;
    salvarEmpresaBtn.disabled = false;
    modalIdentificarEmpresa.style.display = 'flex';
}

function fecharModalEmpresa() {
    modalIdentificarEmpresa.style.display = 'none';
    formEmpresa.reset();
    logoEmpresaEmEdicao = dadosEmpresa.logo;
    mostrarPreviewLogo(logoEmpresaEmEdicao);
    erroLogoEmpresa.hidden = true;
    salvarEmpresaBtn.disabled = false;
}

function mostrarPreviewLogo(logo) {
    if (logo) {
        previewLogoEmpresa.src = logo;
        previewLogoEmpresa.hidden = false;
    } else {
        previewLogoEmpresa.removeAttribute('src');
        previewLogoEmpresa.hidden = true;
    }
}

function mostrarDadosEmpresa() {
    const enderecoPartes = [];
    const ruaNumero = [dadosEmpresa.rua, dadosEmpresa.numero].filter(Boolean).join(', ');
    const cidadeEstado = [dadosEmpresa.cidade, dadosEmpresa.estado].filter(Boolean).join(' - ');

    if (ruaNumero) {
        enderecoPartes.push(ruaNumero);
    }
    if (dadosEmpresa.complemento) {
        enderecoPartes.push(dadosEmpresa.complemento);
    }
    if (dadosEmpresa.cep) {
        enderecoPartes.push('CEP: ' + dadosEmpresa.cep);
    }
    if (cidadeEstado) {
        enderecoPartes.push(cidadeEstado);
    }

    const valores = {
        razaoSocial: dadosEmpresa.razaoSocial,
        cnpj: dadosEmpresa.cnpj,
        endereco: enderecoPartes.join(' - '),
    };

    Object.keys(valores).forEach(function (campo) {
        linhasEmpresaDados[campo].textContent = valores[campo];
        linhasEmpresaDados[campo].parentElement.hidden = !valores[campo];
    });

    if (dadosEmpresa.logo) {
        logoEmpresaDados.src = dadosEmpresa.logo;
        logoEmpresaDados.hidden = false;
    } else {
        logoEmpresaDados.removeAttribute('src');
        logoEmpresaDados.hidden = true;
    }

    dadosEmpresaContainer.hidden = !(
        dadosEmpresa.logo || valores.razaoSocial || valores.cnpj || valores.endereco
    );
}

function atualizarDeclaracao() {
    nomeDeclaracao.textContent = verNomeColaborador.textContent || '________________________';
    valorLiquidoDeclaracao.textContent = verValorLiqui.textContent || '________________';
    razaoSocialDeclaracao.textContent = dadosEmpresa.razaoSocial || '________________________';
    cnpjDeclaracao.textContent = dadosEmpresa.cnpj || '________________';
    declaracaoRecebimento.hidden = false;
    camposAssinatura.hidden = false;
}

function salvarDadosLocalmente() {
    const dadosParaSalvar = {
        nomeColaborador: verNomeColaborador.textContent,
        empresa: dadosEmpresa,
        valorHr,
        registros,
        descontos: ajustes.desconto,
        acrescimos: ajustes.acrescimo,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(dadosParaSalvar));
}

function limparDados() {
    registros = [];
    valorHr = 0;
    valorBruto = 0;
    totalMinutosTrabalhados = 0;
    totalHorasDecimal = 0;
    ajustes.desconto.length = 0;
    ajustes.acrescimo.length = 0;
    fecharModalEdicaoAjuste();

    dadosEmpresa = {
        razaoSocial: '',
        cnpj: '',
        rua: '',
        numero: '',
        complemento: '',
        cep: '',
        cidade: '',
        estado: '',
        logo: '',
    };
    formEmpresa.reset();
    modalIdentificarEmpresa.style.display = 'none';
    logoEmpresaEmEdicao = '';
    mostrarPreviewLogo('');
    erroLogoEmpresa.hidden = true;
    salvarEmpresaBtn.disabled = false;
    mostrarDadosEmpresa();

    nameForm.reset();
    nameForm.classList.remove('concluido');
    verNomeColaborador.textContent = '';
    valorHora.value = '';
    valorHora.disabled = false;
    verValorHora.textContent = '';
    passo1.classList.remove('concluido');

    Object.keys(camposAjuste).forEach(function (tipo) {
        camposAjuste[tipo].form.reset();
        camposAjuste[tipo].editor.hidden = true;
        camposAjuste[tipo].adicionar.setAttribute('aria-expanded', 'false');
    });
    renderizarAjustes();
    dados.innerHTML = '';
    verSomaHoras.textContent = '0h0min';
    verValorBruto.textContent = 'R$0';
    calcularValorLiquido();
    localStorage.removeItem(STORAGE_KEY);
}

function carregarDadosLocalmente() {
    const dadosSalvos = localStorage.getItem(STORAGE_KEY);

    if (!dadosSalvos) {
        return;
    }

    try {
        const dados = JSON.parse(dadosSalvos);

        if (typeof dados.nomeColaborador === 'string' && dados.nomeColaborador) {
            nomeColaboradorInput.value = dados.nomeColaborador;
            verNomeColaborador.textContent = dados.nomeColaborador;
            nameForm.classList.add('concluido');
        }

        if (dados.empresa && typeof dados.empresa === 'object') {
            const empresaSalva = dados.empresa;
            dadosEmpresa = {
                razaoSocial: typeof empresaSalva.razaoSocial === 'string' ? empresaSalva.razaoSocial : '',
                cnpj: typeof empresaSalva.cnpj === 'string' ? formatarCnpj(empresaSalva.cnpj) : '',
                rua: typeof empresaSalva.rua === 'string' ? empresaSalva.rua : '',
                numero: typeof empresaSalva.numero === 'string' ? empresaSalva.numero : '',
                complemento: typeof empresaSalva.complemento === 'string' ? empresaSalva.complemento : '',
                cep: typeof empresaSalva.cep === 'string' ? formatarCep(empresaSalva.cep) : '',
                cidade: typeof empresaSalva.cidade === 'string' ? empresaSalva.cidade : '',
                estado: typeof empresaSalva.estado === 'string' ? empresaSalva.estado : '',
                logo: typeof empresaSalva.logo === 'string' && empresaSalva.logo.startsWith('data:image/')
                    ? empresaSalva.logo
                    : '',
            };
        }

        if (Array.isArray(dados.descontos)) {
            ajustes.desconto = dados.descontos
                .filter(function (ajuste) {
                    return ajuste && Number.isFinite(Number(ajuste.valor)) && Number(ajuste.valor) >= 0;
                })
                .map(function (ajuste) {
                    return {
                        valor: Number(ajuste.valor),
                        observacao: typeof ajuste.observacao === 'string' ? ajuste.observacao : '',
                    };
                });
        }

        if (Array.isArray(dados.acrescimos)) {
            ajustes.acrescimo = dados.acrescimos
                .filter(function (ajuste) {
                    return ajuste && Number.isFinite(Number(ajuste.valor)) && Number(ajuste.valor) >= 0;
                })
                .map(function (ajuste) {
                    return {
                        valor: Number(ajuste.valor),
                        observacao: typeof ajuste.observacao === 'string' ? ajuste.observacao : '',
                    };
                });
        }

        if (dados.valorHr) {
            valorHr = Number(dados.valorHr);
            valorHora.value = valorHr;
            valorHora.disabled = true;
            verValorHora.textContent = ' R$ ' + valorHr;
            passo1.classList.add('concluido');
        }

        if (Array.isArray(dados.registros)) {
            registros = dados.registros;
            mostrarRegistros();
            calcularTotal();
        }
    } catch (erro) {
        console.error('Erro ao carregar os dados salvos:', erro);
    }
}

function excluirRegistro(indice) {
    registros.splice(indice, 1);
    mostrarRegistros();
    calcularTotal();
}

function abrirModalEdicaoAjuste(tipo, indice) {
    const ajuste = ajustes[tipo][indice];
    tipoAjusteEditando = tipo;
    indiceAjusteEditando = indice;
    tituloModalAjuste.textContent = tipo === 'desconto' ? 'Editar desconto' : 'Editar acréscimo';
    valorAjusteModal.value = ajuste.valor;
    observacaoAjusteModal.value = ajuste.observacao;
    modalEditarAjuste.style.display = 'flex';
}

function fecharModalEdicaoAjuste() {
    tipoAjusteEditando = null;
    indiceAjusteEditando = null;
    modalEditarAjuste.style.display = 'none';
    formEditarAjuste.reset();
}

function fecharFormularioAjuste(tipo) {
    const campos = camposAjuste[tipo];
    campos.form.reset();
    campos.editor.hidden = true;
    campos.adicionar.setAttribute('aria-expanded', 'false');
}

function renderizarAjustes() {
    Object.keys(camposAjuste).forEach(function (tipo) {
        const lista = camposAjuste[tipo].lista;
        lista.innerHTML = '';
        lista.parentElement.hidden = ajustes[tipo].length === 0;

        ajustes[tipo].forEach(function (ajuste, indice) {
            const item = document.createElement('div');
            item.className = 'itemAjuste';

            const detalhes = document.createElement('p');
            const valor = document.createElement('strong');
            const valorFormatado = Number(ajuste.valor).toLocaleString('pt-BR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            });
            valor.textContent = `R$ ${valorFormatado}`;
            detalhes.appendChild(valor);

            if (ajuste.observacao) {
                const observacao = document.createElement('span');
                observacao.textContent = ` observações: ${ajuste.observacao}`;
                detalhes.appendChild(observacao);
            }

            const acoes = document.createElement('div');
            acoes.className = 'acoesAjuste';

            const botaoEditar = document.createElement('button');
            botaoEditar.type = 'button';
            botaoEditar.textContent = 'Editar';
            botaoEditar.addEventListener('click', function () {
                abrirModalEdicaoAjuste(tipo, indice);
            });

            const botaoExcluir = document.createElement('button');
            botaoExcluir.type = 'button';
            botaoExcluir.textContent = 'Excluir';
            botaoExcluir.addEventListener('click', function () {
                ajustes[tipo].splice(indice, 1);
                renderizarAjustes();
                calcularValorLiquido();
                salvarDadosLocalmente();
            });

            acoes.append(botaoEditar, botaoExcluir);
            item.append(detalhes, acoes);
            lista.appendChild(item);
        });
    });
}

function configurarEditorAjuste(tipo) {
    const campos = camposAjuste[tipo];

    campos.adicionar.addEventListener('click', function () {
        campos.form.reset();
        campos.editor.hidden = false;
        campos.adicionar.setAttribute('aria-expanded', 'true');
    });

    campos.cancelar.addEventListener('click', function () {
        fecharFormularioAjuste(tipo);
    });

    campos.form.addEventListener('submit', function (evento) {
        evento.preventDefault();

        const valor = Number(campos.valor.value);

        if (campos.valor.value === '' || !Number.isFinite(valor) || valor < 0) {
            return;
        }

        const ajuste = {
            valor,
            observacao: campos.observacao.value.trim(),
        };
        ajustes[tipo].push(ajuste);

        fecharFormularioAjuste(tipo);
        renderizarAjustes();
        calcularValorLiquido();
        salvarDadosLocalmente();
    });
}

function editarRegistro(indice) {
    abrirModalEdicao(indice);
}

resetarDadosBtn.addEventListener('click', function () {
    limparDados();
});

formEditar.addEventListener("submit", function (evento) {
    evento.preventDefault();

    if (indiceEditando === null) {
        return;
    }

    const dtEntradaEditada = editDataE.value;
    const horasEEditada = editEntradaHoras.value;
    const dtSaidaEditada = editDataS.value;
    const horasSEditada = editSaidaHoras.value;
    const saidaDescansoEditado = editHSaidaD.value;
    const voltaDescansoEditado = editHVoltaD.value;

    const registroAtualizado = {
        dataEntrada: dtEntradaEditada.split("-").reverse().join("/"),
        horasEntrada: horasEEditada,
        dataSaida: dtSaidaEditada.split("-").reverse().join("/"),
        horasSaida: horasSEditada,
        saidaDescanso: saidaDescansoEditado,
        voltaDescanso: voltaDescansoEditado,
    };

    const totalMinInicio = (parseFloat(horasEEditada.split(":")[0]) * 60) + parseFloat(horasEEditada.split(":")[1]);
    const totalMinFim = (parseFloat(horasSEditada.split(":")[0]) * 60) + parseFloat(horasSEditada.split(":")[1]);
    const totalMinInicioDescanso = (parseFloat(saidaDescansoEditado.split(":")[0]) * 60) + parseFloat(saidaDescansoEditado.split(":")[1]);
    const totalMinFimDescanso = (parseFloat(voltaDescansoEditado.split(":")[0]) * 60) + parseFloat(voltaDescansoEditado.split(":")[1]);
    const descansoTotal = totalMinFimDescanso - totalMinInicioDescanso;

    let tempoTrabalhado = 0;

    if (totalMinFim >= totalMinInicio) {
        tempoTrabalhado = (totalMinFim - totalMinInicio) - descansoTotal;
    } else {
        tempoTrabalhado = ((1440 - totalMinInicio) + totalMinFim) - descansoTotal;
    }

    registroAtualizado.tempoDescanso = `${Math.floor(descansoTotal / 60)}h ${descansoTotal % 60}min`;
    registroAtualizado.tempoTrabalhado = `${Math.floor(tempoTrabalhado / 60)}h ${tempoTrabalhado % 60}min`;
    registroAtualizado.totalMinutos = tempoTrabalhado;

    registros[indiceEditando] = { ...registros[indiceEditando], ...registroAtualizado };

    mostrarRegistros();
    calcularTotal();
    fecharModalEdicao();
});

btnCancelarEdicao.addEventListener('click', fecharModalEdicao);
modalEditar.addEventListener('click', function (evento) {
    if (evento.target === modalEditar) {
        fecharModalEdicao();
    }
});

function mostrarRegistros() {
    dados.innerHTML = "";

    registros.forEach(function (registro, indice) {
        dados.innerHTML += `
            <tr> 
                <td>${registro.dataEntrada}</td>
                <td>${registro.horasEntrada}</td>
                <td>${registro.dataSaida}</td>
                <td>${registro.horasSaida}</td>
                <td>${registro.saidaDescanso}</td>
                <td>${registro.voltaDescanso}</td>
                <td>${registro.tempoDescanso}</td>
                <td>${registro.tempoTrabalhado}</td>
                <td>
                    <button onclick="excluirRegistro(${indice})"> Excluir </button>
                    <button onclick="editarRegistro(${indice})"> Editar </button>
                </td>
            </tr>
        `;
    });
}

function calcularTotal() {
    let totalMinutos = 0;
    registros.forEach(function (registro) {
        totalMinutos += Number(registro.totalMinutos || 0);
    });

    let horas = Math.floor(totalMinutos / 60);
    let minutos = totalMinutos % 60;
    totalMinutosTrabalhados = totalMinutos;
    totalHorasDecimal = totalMinutos / 60;

    verSomaHoras.textContent = (horas + "h" + minutos + "min");
    valorBruto = valorHr > 0 ? valorHr * totalHorasDecimal : 0;
    verValorBruto.textContent = ("R$" + valorBruto.toFixed(2));
    calcularValorLiquido();
}

passo2.addEventListener("submit", function (evento) {
    evento.preventDefault();

    if (!valorHr || !dataE.value || !dataS.value || !entradaHoras.value || !saidaHoras.value || !HSaidaD.value || !HVoltaD.value) {
        return;
    }

    calcularHorasTrabalhadas();

    // cria um objeto
    let registro = {
        dataEntrada: dataFormatadaE,
        horasEntrada: horasE,
        dataSaida: dataFormatadaS,
        horasSaida: horasS,
        saidaDescanso: saidaDescanso,
        voltaDescanso: voltaDescanso,
        tempoDescanso: `${totalHDescanso}h ${totalMinDescanso}min`,
        tempoTrabalhado: `${totalDHoras}h ${totalDMinutos}min`,
        totalMinutos: tempoDiaTrabalhado
    }

    if (indiceEditando !== null) {
        registros[indiceEditando] = registro;
        indiceEditando = null;
    } else {
        registros.push(registro);
    }

    mostrarRegistros();
    calcularTotal();
    salvarDadosLocalmente();
    passo2.reset();
    calcularValorLiquido();
});

// ---------------------------------------------------------------------------
// PASSO 3

let valorDesconto = 0.0;
let valorAcrescimo = 0.0;
let valorLiquido = 0.0;

function calcularValorLiquido() {
    valorDesconto = ajustes.desconto.reduce(function (total, ajuste) {
        return total + Number(ajuste.valor);
    }, 0);
    valorAcrescimo = ajustes.acrescimo.reduce(function (total, ajuste) {
        return total + Number(ajuste.valor);
    }, 0);

    valorLiquido = (valorBruto - valorDesconto) + valorAcrescimo;

    verValorDesc.textContent = ("R$" + valorDesconto.toFixed(2));
    verValorAcres.textContent = ("R$" + valorAcrescimo.toFixed(2));
    verValorLiqui.textContent = ("R$" + valorLiquido.toFixed(2));
    atualizarDeclaracao();
}

Object.keys(camposAjuste).forEach(function (tipo) {
    configurarEditorAjuste(tipo);
});

formEditarAjuste.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const valor = Number(valorAjusteModal.value);

    if (tipoAjusteEditando === null || indiceAjusteEditando === null ||
        valorAjusteModal.value === '' || !Number.isFinite(valor) || valor < 0) {
        return;
    }

    ajustes[tipoAjusteEditando][indiceAjusteEditando] = {
        valor,
        observacao: observacaoAjusteModal.value.trim(),
    };

    fecharModalEdicaoAjuste();
    renderizarAjustes();
    calcularValorLiquido();
    salvarDadosLocalmente();
});

cancelarEdicaoAjuste.addEventListener('click', fecharModalEdicaoAjuste);
modalEditarAjuste.addEventListener('click', function (evento) {
    if (evento.target === modalEditarAjuste) {
        fecharModalEdicaoAjuste();
    }
});

carregarDadosLocalmente();
mostrarDadosEmpresa();
renderizarAjustes();
calcularValorLiquido();

