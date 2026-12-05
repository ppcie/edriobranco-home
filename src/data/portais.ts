
/* ==================================================
   EDRIOBRANCO — Cadastro dos portais
   Versão inicial: v0.10
   ================================================== */


/* 01 — TIPOS DE IDENTIFICAÇÃO */

export type PortalId =
    | 'mat'
    | 'sci'
    | 'lab'
    | 'pericia'
    | 'blog';


/* 02 — ESTADOS DE DISPONIBILIDADE */

export type PortalStatus =
    | 'disponivel'
    | 'desenvolvimento'
    | 'planejado';


/* 03 — ESTRUTURA DE DADOS */

interface PortalBase {

    id: PortalId;

    sigla: string;

    nome: string;

    descricao: string;

    destaque: boolean;

}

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


/* 04 — CADASTRO DOS PORTAIS */

export const portais: Portal[] = [

    // MAT — Matemática Comentada

    {
        id: 'mat',

        sigla: 'MAT',

        nome: 'Matemática Comentada',

        descricao:
            'Resolução comentada de questões, conceitos, simulações e aplicações.',

        status: 'disponivel',

        url: 'https://mat.edriobranco.com/',

        destaque: true
    },


    // SCI — Segurança Contra Incêndio

    {
        id: 'sci',

        sigla: 'SCI',

        nome: 'Segurança Contra Incêndio',

        descricao:
            'Conteúdo técnico, normativo e didático.',

        status: 'planejado',

        url: null,

        destaque: false
    },


    // LAB — Laboratórios Virtuais

    {
        id: 'lab',

        sigla: 'LAB',

        nome: 'Laboratórios Virtuais',

        descricao:
            'Simuladores, calculadoras e experimentos interativos.',

        status: 'planejado',

        url: null,

        destaque: false
    },


    // PERÍCIA — Perícia de Incêndio

    {
        id: 'pericia',

        sigla: 'PERÍCIA',

        nome: 'Perícia de Incêndio',

        descricao:
            'Conceitos, metodologia e estudos de caso.',

        status: 'planejado',

        url: null,

        destaque: false
    },


    // BLOG — Artigos e publicações

    {
        id: 'blog',

        sigla: 'BLOG',

        nome: 'Artigos e publicações',

        descricao:
            'Textos técnicos, reflexões e divulgação científica.',

        status: 'planejado',

        url: null,

        destaque: false
    }

];
