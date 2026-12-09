// Dados centrais da empresa. O conteúdo fica em src/content (editável pelo
// painel em /admin); este módulo apenas o adapta para as páginas, o SEO e o schema.
import { getCollection, getEntry } from 'astro:content';
import geral from '../content/configuracoes/geral.json';

const digits = (s: string) => s.replace(/\D/g, '');

export const site = {
  name: geral.nome,
  legalName: geral.razaoSocial,
  tagline: geral.slogan,
  description: geral.descricao,
  url: 'https://www.ursat.com.br',
  locale: 'pt_BR',
  foundingYear: geral.anoFundacao,
  cnpj: geral.cnpj,

  contact: {
    phone: geral.contato.telefone,
    phoneHref: `+${digits(geral.contato.telefone)}`,
    whatsapp: digits(geral.contato.whatsapp),
    email: geral.contato.email,
  },

  address: {
    street: geral.endereco.rua,
    district: geral.endereco.bairro,
    city: geral.endereco.cidade,
    state: geral.endereco.estado,
    postalCode: geral.endereco.cep,
    country: 'BR',
    geo: { lat: Number(geral.endereco.latitude), lng: Number(geral.endereco.longitude) },
  },

  areaServed: geral.areasAtendidas,

  hours: geral.horarios.map((h) => ({ days: h.dias, opens: h.abre, closes: h.fecha, label: h.texto })),

  social: geral.redesSociais as Record<string, string>,

  images: {
    logo: geral.imagens.logo || '/favicon.svg',
    schemaLogo: geral.imagens.logoSchema || '/logo.png',
    share: geral.imagens.compartilhamento || '/og-image.png',
  },

  cta: geral.chamada,
};

export const nav = [
  { href: '/', label: 'Início' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/contato', label: 'Contato' },
] as const;

export type Service = {
  id: string;
  icon: 'home' | 'key' | 'camera' | 'shield' | 'network' | 'wrench';
  title: string;
  short: string;
  description: string;
  items: string[];
};

export const stats = geral.numeros.map((n) => ({ value: n.valor, label: n.rotulo }));

export async function getServices(): Promise<Service[]> {
  const entries = await getCollection('servicos');
  return entries
    .sort((a, b) => a.data.ordem - b.data.ordem || a.data.titulo.localeCompare(b.data.titulo))
    .map((e) => ({
      id: e.id,
      icon: e.data.icone as Service['icon'],
      title: e.data.titulo,
      short: e.data.resumo,
      description: e.data.descricao,
      items: e.data.itens,
    }));
}

export async function getFaqs() {
  const inicio = await getEntry('inicio', 'inicio');
  return (inicio?.data.faq.perguntas ?? []).map((f) => ({ q: f.pergunta, a: f.resposta }));
}
