// Coleções de conteúdo editável (também editadas pelo painel em /admin).
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const icone = z.enum(['home', 'key', 'camera', 'shield', 'network', 'wrench', 'users', 'target', 'award']);
const hero = z.object({ sobretitulo: z.string(), titulo: z.string(), texto: z.string() });
const chamada = z.object({ titulo: z.string().optional(), texto: z.string().optional() }).optional();
const page = (file: string) => glob({ pattern: file, base: './src/content/paginas' });

const servicos = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/servicos' }),
  schema: z.object({
    ordem: z.number().default(99),
    titulo: z.string(),
    icone,
    resumo: z.string(),
    descricao: z.string(),
    itens: z.array(z.string()).default([]),
  }),
});

const inicio = defineCollection({
  loader: page('inicio.md'),
  schema: z.object({
    seoDescricao: z.string(),
    hero: hero.extend({
      destaque: z.string().optional(),
      botaoPrincipal: z.string(),
      botaoSecundario: z.string(),
      selos: z.array(z.string()).default([]),
      painel: z.array(z.object({ icone, titulo: z.string(), status: z.string() })).default([]),
    }),
    servicos: z.object({ sobretitulo: z.string(), titulo: z.string(), texto: z.string(), linkTexto: z.string() }),
    diferenciais: z.object({
      sobretitulo: z.string(),
      titulo: z.string(),
      texto: z.string(),
      itens: z.array(z.string()).default([]),
      botao: z.string(),
    }),
    processo: z.object({
      sobretitulo: z.string(),
      titulo: z.string(),
      etapas: z.array(z.object({ titulo: z.string(), texto: z.string() })).default([]),
    }),
    faq: z.object({
      sobretitulo: z.string(),
      titulo: z.string(),
      perguntas: z.array(z.object({ pergunta: z.string(), resposta: z.string() })).default([]),
    }),
  }),
});

const sobre = defineCollection({
  loader: page('sobre.md'),
  schema: z.object({
    seoTitulo: z.string(),
    seoDescricao: z.string(),
    hero,
    historia: z.object({ sobretitulo: z.string(), titulo: z.string() }),
    missao: z.string(),
    visao: z.string(),
    valores: z.object({
      sobretitulo: z.string(),
      titulo: z.string(),
      itens: z.array(z.object({ icone, titulo: z.string(), texto: z.string() })).default([]),
    }),
    chamada,
  }),
});

const paginaServicos = defineCollection({
  loader: page('servicos.md'),
  schema: z.object({ seoTitulo: z.string(), seoDescricao: z.string(), hero, botaoOrcamento: z.string(), chamada }),
});

const contato = defineCollection({
  loader: page('contato.md'),
  schema: z.object({
    seoTitulo: z.string(),
    seoDescricao: z.string(),
    hero,
    canaisTitulo: z.string(),
    formulario: z.object({
      titulo: z.string(),
      placeholderMensagem: z.string(),
      botao: z.string(),
      aviso: z.string(),
      saudacao: z.string(),
    }),
  }),
});

export const collections = { servicos, inicio, sobre, paginaServicos, contato };
