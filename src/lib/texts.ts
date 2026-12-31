import { cta, navLinks, propertyTypes, serviceGroups, steps, type Localised } from './content'
import { formWords, lostWords } from './form-words'
import { areas, commitments } from './page-content'

/** Every fixed sentence of the public pages. The admin area (Textos) can replace each one; these are the originals. */
export type Text = Localised & { label: string }

const fixed = {
  // Página inicial
  'home.seguranca-electronica-e-electricidade-em-matola': { label: 'Título da página inicial no Google', pt: 'Segurança electrónica e electricidade em Matola e Maputo', en: 'Electronic security and electrical work in Matola and Maputo' },
  'home.cctv-alarmes-cercas-electricas-portoes-automaticos': { label: 'Descrição no Google', pt: 'CCTV, alarmes, cercas eléctricas, portões automáticos, electricidade e energia solar para casas, lojas, condomínios e empresas. Preços indicativos no site.', en: 'CCTV, alarms, electric fences, automatic gates, electrical work and solar power for homes, shops, condominiums and companies. Indicative prices on the site.' },
  'home.uma-instalacao-so-esta-pronta-quando': { label: 'Frase em destaque', pt: 'Uma instalação só está pronta quando o quadro não aquece, a câmara grava e o portão abre à primeira.', en: 'An installation is only ready when the panel stays cool, the camera records and the gate opens first time.' },
  'home.ver-servicos': { label: 'Segundo botão da entrada, quando o primeiro pede orçamento', pt: 'Ver serviços', en: 'See services' },
  'home.de-garantia-com-o-nosso-material': { label: 'Ponto 1 da entrada, segunda linha', pt: 'de garantia com o nosso material', en: 'warranty with our materials' },
  'home.ponto-2': { label: 'Ponto 2 da entrada', pt: 'Testes consigo', en: 'Tested with you' },
  'home.ponto-2-texto': { label: 'Ponto 2 da entrada, segunda linha', pt: 'antes do último pagamento', en: 'before the last payment' },
  'home.ponto-3': { label: 'Ponto 3 da entrada', pt: 'Material novo', en: 'New equipment' },
  'home.ponto-3-texto': { label: 'Ponto 3 da entrada, segunda linha', pt: 'de marcas conhecidas', en: 'from known brands' },
  'home.12-meses': { label: 'Ponto 1 da entrada', pt: '12 meses', en: '12 months' },
  'home.da-camara-no-muro-ao-quadro': { label: 'Texto', pt: 'Da câmara no muro ao quadro eléctrico, para casas, lojas e empresas. Cada cartão mostra a faixa de preço.', en: 'From the camera on the wall to the electrical panel, for homes, shops and companies. Each card shows the price range.' },
  'home.precos-antes-da-visita': { label: 'Título', pt: 'Preços antes da visita', en: 'Prices before the visit' },
  'home.valores-indicativos-em-meticais-para-saber': { label: 'Texto', pt: 'Valores indicativos em meticais, para saber com o que contar. O preço final vem no orçamento, depois do levantamento.', en: 'Indicative prices in meticais, so you know what to expect. The final price comes in the quote, after the survey.' },
  'home.ver-a-tabela-completa': { label: 'Botão ou ligação', pt: 'Ver a tabela completa', en: 'See the full price list' },
  'home.fazemos-os-testes-finais-consigo-no': { label: 'Texto', pt: 'Fazemos os testes finais consigo no local, antes de receber a última parte do pagamento.', en: 'We run the final tests with you on site, before we take the last part of the payment.' },
  'home.da-visita-a-instalacao-testada': { label: 'Título', pt: 'Da visita à instalação testada', en: 'From the visit to the tested installation' },
  'home.o-que-dizem-os-clientes': { label: 'Título', pt: 'O que dizem os clientes', en: 'What clients say' },
  'home.perguntas-sobre-orcamento-garantia-e-pagamento': { label: 'Título', pt: 'Perguntas sobre orçamento, garantia e pagamento', en: 'Questions about quotes, warranty and payment' },
  'home.ler-os-termos-completos': { label: 'Botão ou ligação', pt: 'Ler os termos completos', en: 'Read the full terms' },
  'home.peca-o-orcamento-da-sua-instalacao': { label: 'Título', pt: 'Peça o orçamento da sua instalação', en: 'Request a quote for your installation' },
  'home.diga-nos-onde-e-e-o': { label: 'Texto', pt: 'Diga-nos onde é e o que precisa. Respondemos pelo WhatsApp ou por telefone.', en: 'Tell us where it is and what you need. We answer on WhatsApp or by phone.' },
  // Produtos
  'products.produtos-de-seguranca-e-electricidade': { label: 'Título no Google', pt: 'Produtos de segurança e electricidade', en: 'Security and electrical products' },
  'products.camaras-cercas-electricas-motores-de-portao': { label: 'Descrição no Google', pt: 'Câmaras, cercas eléctricas, motores de portão, alarmes, controlo de acesso e energia de reserva, com preços em meticais e instalação em Matola e Maputo.', en: 'Cameras, electric fences, gate motors, alarms, access control and backup power, with prices in meticais and installation in Matola and Maputo.' },
  'products.precos-indicativos-em-meticais-o-valor': { label: 'Texto de abertura', pt: 'Preços indicativos em meticais. O valor final vem no orçamento, com as quantidades e as medidas do seu local.', en: 'Indicative prices in meticais. The final price comes in the quote, with the quantities and measurements of your site.' },
  'products.estamos-a-actualizar-a-lista-peca': { label: 'Texto', pt: 'Estamos a actualizar a lista. Peça um orçamento e dizemos o que temos disponível.', en: 'We are updating the list. Request a quote and we will say what is available.' },
  // Página de cada produto
  'product.produtos': { label: 'Texto', pt: 'Produtos', en: 'Products' },
  'product.o-que-esta-incluido': { label: 'Título', pt: 'O que está incluído', en: 'What is included' },
  'product.marca': { label: 'Texto', pt: 'Marca', en: 'Brand' },
  'product.ver-o-servico': { label: 'Botão ou ligação', pt: 'Ver o serviço', en: 'See the service' },
  // Serviços
  'services.servicos-de-seguranca-electronica-e-electricidade': { label: 'Título no Google', pt: 'Serviços de segurança electrónica e electricidade', en: 'Electronic security and electrical services' },
  'services.cctv-alarmes-cerca-electrica-portoes-automaticos': { label: 'Descrição no Google', pt: 'CCTV, alarmes, cerca eléctrica, portões automáticos, controlo de acesso, instalações eléctricas, solar e UPS em Maputo e Matola, com preços indicativos.', en: 'CCTV, alarms, electric fences, automatic gates, access control, electrical installations, solar and UPS in Maputo and Matola, with indicative prices.' },
  'services.para-casas-condominios-lojas-escritorios-armazens': { label: 'Texto de abertura', pt: 'Para casas, condomínios, lojas, escritórios, armazéns e instituições em Matola e Maputo. Cada cartão mostra a faixa de preço indicativa.', en: 'For homes, condominiums, shops, offices, warehouses and institutions in Matola and Maputo. Each card shows the indicative price range.' },
  'services.nao-sabe-que-servico-escolher': { label: 'Título pequeno', pt: 'Não sabe que serviço escolher?', en: 'Not sure which service to choose?' },
  'services.envie-uma-fotografia-do-quadro-do': { label: 'Texto', pt: 'Envie uma fotografia do quadro, do muro ou do portão e diga o que quer proteger ou ligar.', en: 'Send a photo of the panel, the wall or the gate and say what you want to protect or power.' },
  'services.enviar-fotografia': { label: 'Botão ou ligação', pt: 'Enviar fotografia', en: 'Send a photo' },
  // Página de cada serviço
  'service.o-que-o-servico-inclui': { label: 'Título', pt: 'O que o serviço inclui', en: 'What the service includes' },
  'service.a-lista-final-fica-escrita-no': { label: 'Texto', pt: 'A lista final fica escrita no orçamento, depois de vermos o local.', en: 'The final list is written in the quote, after we see the site.' },
  'service.precos': { label: 'Título', pt: 'Preços', en: 'Prices' },
  'service.valores-indicativos-em-meticais-o-orcamento': { label: 'Texto', pt: 'Valores indicativos em meticais. O orçamento final depende das medidas, das quantidades e do material.', en: 'Indicative prices in meticais. The final quote depends on measurements, quantities and materials.' },
  'service.este-servico-nao-tem-tabela-damos': { label: 'Texto', pt: 'Este serviço não tem tabela. Damos o preço depois de ver o local.', en: 'This service has no price list. We give the price after seeing the site.' },
  'service.ver-todos-os-precos': { label: 'Botão ou ligação', pt: 'Ver todos os preços', en: 'See all prices' },
  'service.produtos-deste-servico': { label: 'Título', pt: 'Produtos deste serviço', en: 'Products for this service' },
  'service.pedir-orcamento-para-este-servico': { label: 'Título', pt: 'Pedir orçamento para este serviço', en: 'Request a quote for this service' },
  'service.outros-servicos': { label: 'Título', pt: 'Outros serviços', en: 'Other services' },
  'service.zona': { label: 'Depois do nome do serviço, no título do Google', pt: 'em Matola e Maputo', en: 'in Matola and Maputo' },
  // Preços
  'prices.pacotes-e-precos-indicativos': { label: 'Título da página, também no Google', pt: 'Pacotes e preços indicativos', en: 'Packages and indicative prices' },
  'prices.faixas-de-preco-em-meticais-para': { label: 'Descrição no Google', pt: 'Faixas de preço em meticais para CCTV, cercas eléctricas, portões automáticos, alarmes e instalações eléctricas em casas, condomínios e empresas.', en: 'Price ranges in meticais for CCTV, electric fences, automatic gates, alarms and electrical installations in homes, condominiums and companies.' },
  'prices.valores-em-meticais-mzn-para-planear': { label: 'Texto de abertura', pt: 'Valores em meticais (MZN) para planear a obra. O orçamento final depende do número de pontos, das medidas, do material e do estado do local.', en: 'Prices in meticais (MZN) to plan the job. The final quote depends on the number of points, the measurements, the materials and the state of the site.' },
  'prices.pedir-este-orcamento': { label: 'Botão ou ligação', pt: 'Pedir este orçamento', en: 'Request this quote' },
  // Instalações
  'projects.instalacoes-por-tipo-de-espaco': { label: 'Título da página, também no Google', pt: 'Instalações por tipo de espaço', en: 'Installations by type of place' },
  'projects.o-que-a-elohim-instala-em': { label: 'Descrição no Google', pt: 'O que a Elohim instala em casas, lojas, escritórios, condomínios, armazéns e instituições em Matola e Maputo, com preços indicativos.', en: 'What Elohim installs in homes, shops, offices, condominiums, warehouses and institutions in Matola and Maputo, with indicative prices.' },
  'projects.uma-casa-uma-loja-e-um': { label: 'Texto de abertura', pt: 'Uma casa, uma loja e um armazém não precisam do mesmo. Veja o que costumamos propor para cada um e o preço de partida.', en: 'A house, a shop and a warehouse do not need the same things. See what we usually propose for each one and the starting price.' },
  'projects.obras-da-elohim': { label: 'Título', pt: 'Obras da Elohim', en: 'Elohim jobs' },
  // Sobre
  'about.sobre-a-empresa': { label: 'Título no Google', pt: 'Sobre a empresa', en: 'About the company' },
  'about.a-elohim-instala-e-mantem-electricidade': { label: 'Descrição no Google', pt: 'A Elohim instala e mantém electricidade e segurança electrónica em casas, lojas, escritórios e condomínios em Matola e Maputo.', en: 'Elohim installs and maintains electrical systems and electronic security in homes, shops, offices and condominiums in Matola and Maputo.' },
  'about.uma-equipa-para-a-electricidade-e': { label: 'Título', pt: 'Uma equipa para a electricidade e a segurança', en: 'One team for electrical work and security' },
  'about.a-elohim-security-electric-instala-e': { label: 'Texto de abertura', pt: 'A Elohim Security & Electric instala e mantém quadros, câmaras, cercas, portões e alarmes em Matola e Maputo. Quem liga o alarme também sabe o que se passa no quadro.', en: 'Elohim Security & Electric installs and maintains panels, cameras, fences, gates and alarms in Matola and Maputo. Whoever wires the alarm also knows what goes on in the panel.' },
  'about.ver-servicos-e-precos': { label: 'Botão ou ligação', pt: 'Ver serviços e preços', en: 'See services and prices' },
  'about.o-que-pode-exigir-de-nos': { label: 'Título', pt: 'O que pode exigir de nós', en: 'What you can hold us to' },
  'about.esta-escrito-nos-termos-que-acompanham': { label: 'Texto', pt: 'Está escrito nos termos que acompanham cada orçamento.', en: 'It is written in the terms that come with every quote.' },
  'about.ler-os-termos': { label: 'Botão ou ligação', pt: 'Ler os termos', en: 'Read the terms' },
  // Contacto
  'contact.contactos-em-matola-e-maputo': { label: 'Título no Google', pt: 'Contactos em Matola e Maputo', en: 'Contacts in Matola and Maputo' },
  'contact.telefones-whatsapp-e-email-da-elohim': { label: 'Descrição no Google', pt: 'Telefones, WhatsApp e email da Elohim Security & Electric. Atendemos Matola, Maputo e arredores.', en: 'Phone numbers, WhatsApp and email of Elohim Security & Electric. We serve Matola, Maputo and nearby areas.' },
  'contact.fale-connosco-por-whatsapp-telefone-ou': { label: 'Texto de abertura', pt: 'Fale connosco por WhatsApp, telefone ou email. Para um preço, o formulário de orçamento é o caminho mais rápido.', en: 'Reach us on WhatsApp, by phone or by email. For a price, the quote form is the quickest way.' },
  'contact.telefones-e-email': { label: 'Título', pt: 'Telefones e email', en: 'Phone numbers and email' },
  'contact.matola-maputo-e-arredores': { label: 'Título', pt: 'Matola, Maputo e arredores', en: 'Matola, Maputo and nearby' },
  'contact.o-trabalho-e-feito-no-local': { label: 'Texto', pt: 'O trabalho é feito no local. Diga-nos o bairro quando escrever, para combinarmos a visita.', en: 'The work is done on site. Tell us the neighbourhood when you write, so we can arrange the visit.' },
  'contact.morada': { label: 'Texto', pt: 'Morada', en: 'Address' },
  'contact.horario': { label: 'Texto', pt: 'Horário', en: 'Opening hours' },
  // Pedir orçamento
  'quote.peca-um-orcamento-de-seguranca-electronica': { label: 'Descrição no Google', pt: 'Peça um orçamento de segurança electrónica ou electricidade em Matola e Maputo. Gratuito em obras acima de 20.000 MZN.', en: 'Request a quote for electronic security or electrical work in Matola and Maputo. Free for jobs above 20,000 MZN.' },
  'quote.gratuito-em-obras-acima-de-20': { label: 'Texto de abertura', pt: 'Gratuito em obras acima de 20.000 MZN. Diga-nos onde é e o que precisa; respondemos pelo WhatsApp ou por telefone.', en: 'Free for jobs above 20,000 MZN. Tell us where it is and what you need; we answer on WhatsApp or by phone.' },
  'quote.o-seu-pedido': { label: 'Título', pt: 'O seu pedido', en: 'Your request' },
  'quote.o-que-acontece-a-seguir': { label: 'Título', pt: 'O que acontece a seguir', en: 'What happens next' },
  'quote.prefere-escrever-directamente': { label: 'Texto', pt: 'Prefere escrever directamente?', en: 'Prefer to write directly?' },
  'quote.abrir-o-whatsapp': { label: 'Botão ou ligação', pt: 'Abrir o WhatsApp', en: 'Open WhatsApp' },
  // Termos
  'terms.termos-e-condicoes-gerais': { label: 'Título da página, também no Google', pt: 'Termos e condições gerais', en: 'General terms and conditions' },
  'terms.condicoes-de-orcamento-materiais-pagamento-prazos': { label: 'Descrição no Google', pt: 'Condições de orçamento, materiais, pagamento, prazos, garantia, manutenção e cancelamento da Elohim Security & Electric LDA.', en: 'Elohim Security & Electric LDA conditions for quotes, materials, payment, deadlines, warranty, maintenance and cancellation.' },
  'terms.aplicam-se-a-todos-os-servicos': { label: 'Texto de abertura', pt: 'Aplicam-se a todos os serviços da Elohim Security & Electric LDA. Ao aceitar um orçamento, o cliente aceita também estes termos.', en: 'They apply to every service by Elohim Security & Electric LDA. This English text is a translation for convenience; the Portuguese version is the one that counts for the contract.' },
  // Privacidade
  'privacy.que-dados-o-formulario-de-orcamento': { label: 'Descrição no Google', pt: 'Que dados o formulário de orçamento recolhe, para que servem e como pedir que sejam apagados.', en: 'What data the quote form collects, what it is for and how to ask for it to be deleted.' },
  'privacy.o-que-acontece-aos-dados-que': { label: 'Texto de abertura', pt: 'O que acontece aos dados que escreve neste site.', en: 'What happens to the data you write on this site.' },
  // Faixa final das páginas
  'close.diga-nos-o-que-quer-instalar': { label: 'Título', pt: 'Diga-nos o que quer instalar', en: 'Tell us what you want to install' },
  'close.indique-o-bairro-o-tipo-de': { label: 'Texto', pt: 'Indique o bairro, o tipo de local e o serviço. Respondemos pelo WhatsApp.', en: 'Give us the neighbourhood, the type of place and the service. We answer on WhatsApp.' },
  // Rodapé
  'footer.instalacao-e-manutencao-de-seguranca-electronica': { label: 'Texto', pt: 'Instalação e manutenção de segurança electrónica e electricidade em Matola e Maputo, Moçambique.', en: 'Installation and maintenance of electronic security and electrical systems in Matola and Maputo, Mozambique.' },
  'footer.todos-os-servicos': { label: 'Botão ou ligação', pt: 'Todos os serviços', en: 'All services' },
  'footer.empresa': { label: 'Título', pt: 'Empresa', en: 'Company' },
  'footer.termos-e-condicoes': { label: 'Botão ou ligação', pt: 'Termos e condições', en: 'Terms and conditions' },
  // Botões e frases repetidas
  'general.servicos-de-seguranca-e-electricidade': { label: 'Título', pt: 'Serviços de segurança e electricidade', en: 'Security and electrical services' },
  'general.ver-todos-os-servicos': { label: 'Botão ou ligação', pt: 'Ver todos os serviços', en: 'See all services' },
  'general.produtos-que-fornecemos-e-instalamos': { label: 'Título', pt: 'Produtos que fornecemos e instalamos', en: 'Products we supply and install' },
  'general.ver-todos-os-produtos': { label: 'Botão ou ligação', pt: 'Ver todos os produtos', en: 'See all products' },
  'general.outros-produtos': { label: 'Texto', pt: 'Outros produtos', en: 'Other products' },
  'general.escrever-no-whatsapp': { label: 'Botão ou ligação', pt: 'Escrever no WhatsApp', en: 'Write on WhatsApp' },
  'general.servicos': { label: 'Texto', pt: 'Serviços', en: 'Services' },
  'general.pedir-orcamento': { label: 'Título da página do formulário e ligações', pt: 'Pedir orçamento', en: 'Request a quote' },
  'general.contactos': { label: 'Título', pt: 'Contactos', en: 'Contacts' },
  'general.privacidade': { label: 'Título da página, também no Google', pt: 'Privacidade', en: 'Privacy' },
  'general.cta': { label: 'Botão principal, em todas as páginas', ...cta },
  'general.on-request': { label: 'Quando não há preço', pt: 'Sob consulta', en: 'On request' },
  'general.whatsapp': { label: 'Mensagem que abre no WhatsApp', pt: 'Olá Elohim, quero pedir um orçamento.', en: 'Hello Elohim, I would like a quote.' },
  'general.whatsapp-assunto': { label: 'Mensagem do WhatsApp num produto ou serviço. {assunto} é o nome dele', pt: 'Olá Elohim, quero um orçamento para: {assunto}.', en: 'Hello Elohim, I would like a quote for: {assunto}.' },
  'contact.whatsapp': { label: 'Mensagem do WhatsApp na página de contactos', pt: 'Olá Elohim, gostaria de falar convosco.', en: 'Hello Elohim, I would like to talk to you.' },
  'services.whatsapp': { label: 'Mensagem do WhatsApp para enviar fotografia', pt: 'Olá Elohim, não sei que serviço escolher. Envio uma fotografia do local.', en: 'Hello Elohim, I am not sure which service to choose. I am sending a photo of the site.' },
  'general.area': { label: 'Zona, na barra do topo', pt: 'Matola e Maputo', en: 'Matola and Maputo' },
  'general.resposta': { label: 'Resposta ao cliente no WhatsApp, a partir do painel. {nome} e {serviço} são preenchidos sozinhos', pt: 'Olá {nome}, daqui é da Elohim Security & Electric. Recebemos o seu pedido de orçamento: {serviço}.', en: 'Hello {nome}, this is Elohim Security & Electric. We received your quote request: {serviço}.' },
  'nav./inicio': { label: 'Menu', pt: 'Início', en: 'Home' },
  'nav./servicos': { label: 'Menu', pt: 'Serviços', en: 'Services' },
} satisfies Record<string, Text>

export type TextKey = keyof typeof fixed | `${'nav' | 'groups' | 'areas' | 'types' | 'form' | 'lost'}.${string}` | `${'steps' | 'commitments'}.${string}.${'name' | 'text'}`

const pairs = (prefix: string, items: { name: Localised; text: Localised }[]): [string, Text][] =>
  items.flatMap((item, index) => [
    [`${prefix}.${index}.name`, { label: `Título ${index + 1}`, ...item.name }],
    [`${prefix}.${index}.text`, { label: `Texto ${index + 1}`, ...item.text }],
  ])

const lists: Record<string, [string, Text][]> = {
  nav: navLinks.map((item) => [`nav.${item.path}`, { label: 'Menu', ...item.label }]),
  types: Object.entries(propertyTypes).map(([key, label]) => [`types.${key}`, { label: 'Tipo de local, no formulário', ...label }]),
  form: Object.entries(formWords).map(([key, text]) => [`form.${key}`, text]),
  lost: Object.entries(lostWords).map(([key, text]) => [`lost.${key}`, text]),
  groups: serviceGroups.map((group) => [`groups.${group.id}`, { label: 'Grupo de serviços', ...group.label }]),
  steps: pairs('steps', steps),
  commitments: pairs('commitments', commitments),
  areas: areas.map((area) => [
    `areas.${area.id}`,
    { label: `Lista de ${area.id === 'seguranca' ? 'segurança' : area.id}, uma linha por ponto`, pt: area.items.map((item) => item.pt).join('\n'), en: area.items.map((item) => item.en).join('\n') },
  ]),
}

export const texts: Record<string, Text> = { ...fixed, ...Object.fromEntries(Object.values(lists).flat()) }

const startingWith = (prefix: string) => Object.keys(texts).filter((key) => key.startsWith(`${prefix}.`))

/** The pages of the "Textos" screen, in the order of the site. */
export const textPages: { id: string; title: string; path?: string; keys: string[] }[] = [
  { id: 'home', title: 'Página inicial', path: '/pt', keys: [...startingWith('home'), ...startingWith('steps')] },
  { id: 'products', title: 'Produtos', path: '/pt/produtos', keys: [...startingWith('products')] },
  { id: 'product', title: 'Página de cada produto', keys: [...startingWith('product')] },
  { id: 'services', title: 'Serviços', path: '/pt/servicos', keys: [...startingWith('services')] },
  { id: 'service', title: 'Página de cada serviço', keys: [...startingWith('service')] },
  { id: 'prices', title: 'Preços', path: '/pt/precos', keys: [...startingWith('prices')] },
  { id: 'projects', title: 'Instalações', path: '/pt/projetos', keys: [...startingWith('projects')] },
  { id: 'about', title: 'Sobre', path: '/pt/sobre', keys: [...startingWith('about'), ...startingWith('areas'), ...startingWith('commitments')] },
  { id: 'contact', title: 'Contacto', path: '/pt/contacto', keys: [...startingWith('contact')] },
  { id: 'quote', title: 'Pedir orçamento', path: '/pt/orcamento', keys: [...startingWith('quote')] },
  { id: 'form', title: 'Formulário de orçamento', path: '/pt/orcamento', keys: [...startingWith('form'), ...startingWith('types')] },
  { id: 'terms', title: 'Termos', path: '/pt/termos', keys: [...startingWith('terms')] },
  { id: 'privacy', title: 'Privacidade', path: '/pt/privacidade', keys: [...startingWith('privacy')] },
  { id: 'close', title: 'Faixa final das páginas', keys: [...startingWith('close')] },
  { id: 'footer', title: 'Rodapé', keys: [...startingWith('footer')] },
  { id: 'lost', title: 'Páginas de erro', keys: startingWith('lost') },
  { id: 'general', title: 'Botões e frases repetidas', keys: [...startingWith('general'), ...startingWith('nav'), ...startingWith('groups')] },
]
