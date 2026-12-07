
/* ==================================================
   EDRIOBRANCO — Cadastro dos portais
   Versão: v0.11
   ================================================== */


/* 01 — IDENTIFICADOR DOS PORTAIS */

export type PortalId = string;


/* 02 — BIBLIOTECA DE ÍCONES */

export type PortalIconName =
    | 'mat'
    | 'sci'
    | 'lab'
    | 'pericia'
    | 'blog'
    | 'generico';


/* 03 — ESTADOS DE DISPONIBILIDADE */

export type PortalStatus =
    | 'disponivel'
    | 'desenvolvimento'
    | 'planejado';


/* 04 — ESTRUTURA BASE DOS PORTAIS */

interface PortalBase {

    id: PortalId;

    icone: PortalIconName;

    sigla: string;

    nome: string;

    descricao: string;

}


/* 05 — CONTROLE DE DISPONIBILIDADE */

export type Portal = PortalBase & (

    | {
        status: 'disponivel';
        url: string;
    }

    | {
        status: 'desenvolvimento' | 'planejado';
        url: null;
    }

);


/* 06 — CADASTRO DOS PORTAIS */

export const portais: Portal[] = [

    // MAT — Matemática Comentada

    {
        id: 'mat',

        icone: 'mat',

        sigla: 'MAT',

        nome: 'Matemática Comentada',

        descricao:
            'Resolução comentada de questões, conceitos, simulações e aplicações.',

        status: 'disponivel',

        url: 'https://mat.edriobranco.com/'
    },


    // SCI — Segurança Contra Incêndio

    {
        id: 'sci',

        icone: 'sci',

        sigla: 'SCI',

        nome: 'Segurança Contra Incêndio',

        descricao:
            'Conteúdo técnico, normativo e didático.',

        status: 'disponivel',

        url: 'https://sci.edriobranco.com/'
    },


    // LAB — Laboratórios Virtuais

    {
        id: 'lab',

        icone: 'lab',

        sigla: 'LAB',

        nome: 'Laboratórios Virtuais',

        descricao:
            'Simuladores, calculadoras e experimentos interativos.',

        status: 'planejado',

        url: null
    },


    // PERÍCIA — Perícia de Incêndio

    {
        id: 'pericia',

        icone: 'pericia',

        sigla: 'PERÍCIA',

        nome: 'Perícia de Incêndio',

        descricao:
            'Conceitos, metodologia e estudos de caso.',

        status: 'planejado',

        url: null
    },


    // BLOG — Artigos e publicações

    {
        id: 'blog',

        icone: 'blog',

        sigla: 'BLOG',

        nome: 'Artigos e publicações',

        descricao:
            'Textos técnicos, reflexões e divulgação científica.',

        status: 'planejado',

        url: null
    }


    // PORTAIS TEMPORÁRIOS — TESTE DE ESCALABILIDADE

    /*{
        id: 'engenharia-civil',
        icone: 'generico',
        sigla: 'ENG',
        nome: 'Engenharia Civil',
        descricao:
            'Fundamentos, projetos, estruturas e aplicações da engenharia civil.',
        status: 'planejado',
        url: null
    },

    {
        id: 'esp32',
        icone: 'generico',
        sigla: 'ESP32',
        nome: 'Microcontroladores ESP32',
        descricao:
            'Programação, automação, sensores e sistemas embarcados.',
        status: 'planejado',
        url: null
    },

    {
        id: 'eletronica',
        icone: 'generico',
        sigla: 'ELETRÔNICA',
        nome: 'Eletrônica Aplicada',
        descricao:
            'Circuitos analógicos, digitais, componentes e experimentos.',
        status: 'planejado',
        url: null
    },

    {
        id: 'iot',
        icone: 'generico',
        sigla: 'IoT',
        nome: 'Internet das Coisas',
        descricao:
            'Dispositivos conectados, monitoramento e automação inteligente.',
        status: 'planejado',
        url: null
    }*/





];
