/** Every word of the quote form. The admin area (Textos) can replace each one. */
export const formWords = {
  'name': { label: 'Nome do campo', pt: 'Nome', en: 'Name' },
  'phone': { label: 'Nome do campo', pt: 'Telefone ou WhatsApp', en: 'Phone or WhatsApp' },
  'phoneHint': { label: 'Ajuda do campo', pt: 'Exemplo: 84 000 0000', en: 'Example: 84 000 0000' },
  'neighborhood': { label: 'Nome do campo', pt: 'Bairro e cidade', en: 'Neighbourhood and town' },
  'neighborhoodHint': { label: 'Ajuda do campo', pt: 'Exemplo: Machava, Matola', en: 'Example: Machava, Matola' },
  'serviceType': { label: 'Nome do campo', pt: 'Serviço', en: 'Service' },
  'servicePick': { label: 'Ajuda do campo', pt: 'Escolha o serviço', en: 'Choose the service' },
  'otherService': { label: 'Opção de serviço', pt: 'Outro serviço', en: 'Another service' },
  'propertyType': { label: 'Nome do campo', pt: 'Tipo de local', en: 'Type of place' },
  'propertyPick': { label: 'Ajuda do campo', pt: 'Escolha o tipo de local', en: 'Choose the type of place' },
  'message': { label: 'Nome do campo', pt: 'O que precisa', en: 'What you need' },
  'optional': { label: 'Ajuda do campo', pt: '(opcional)', en: '(optional)' },
  'messageHint': { label: 'Ajuda do campo', pt: 'Quantas câmaras, medidas do muro ou do portão, prazos.', en: 'How many cameras, wall or gate measurements, deadlines.' },
  'sending': { label: 'Botão', pt: 'A enviar o pedido…', en: 'Sending the request…' },
  'error-name': { label: 'Mensagem de erro', pt: 'Escreva o nome de quem pede o orçamento.', en: 'Write the name of the person asking for the quote.' },
  'error-phone': { label: 'Mensagem de erro', pt: 'Escreva um número com pelo menos 9 algarismos.', en: 'Write a number with at least 9 digits.' },
  'error-neighborhood': { label: 'Mensagem de erro', pt: 'Escreva o bairro onde é o trabalho.', en: 'Write the neighbourhood where the work is.' },
  'error-serviceType': { label: 'Mensagem de erro', pt: 'Escolha o serviço de que precisa.', en: 'Choose the service you need.' },
  'error-propertyType': { label: 'Mensagem de erro', pt: 'Escolha o tipo de local.', en: 'Choose the type of place.' },
  'sentTitle': { label: 'Depois de enviar', pt: 'Pedido de orçamento recebido', en: 'Quote request received' },
  'sent': { label: 'Depois de enviar', pt: 'Vamos responder pelo WhatsApp ou por telefone, para o número que escreveu.', en: 'We will answer on WhatsApp or by phone, on the number you wrote.' },
  'alsoWhatsapp': { label: 'Depois de enviar', pt: 'Enviar também por WhatsApp', en: 'Send it on WhatsApp too' },
  'again': { label: 'Depois de enviar', pt: 'Fazer outro pedido', en: 'Make another request' },
  'failed': { label: 'Mensagem de erro', pt: 'O pedido não foi enviado. O que escreveu continua aqui: tente outra vez ou envie o mesmo texto por WhatsApp.', en: 'The request was not sent. What you wrote is still here: try again or send the same text on WhatsApp.' },
  'whatsapp': { label: 'Botão', pt: 'Enviar por WhatsApp', en: 'Send on WhatsApp' },
  'privacy': { label: 'Nota por baixo do botão', pt: 'Usamos estes dados só para responder ao pedido.', en: 'We use these details only to answer the request.' },
  'privacyLink': { label: 'Nota por baixo do botão', pt: 'Ver privacidade', en: 'See privacy' },
}

export type FormWord = keyof typeof formWords

/** Pages shown when an address does not exist or a page fails. */
export const lostWords = {
  title: { label: 'Endereço que não existe: título', pt: 'Página não encontrada', en: 'Page not found' },
  text: { label: 'Endereço que não existe: texto', pt: 'O endereço mudou ou foi mal escrito. Os serviços e os preços estão aqui:', en: 'The address has changed or was mistyped. The services and prices are here:' },
  services: { label: 'Botão', pt: 'Ver serviços', en: 'See services' },
  prices: { label: 'Botão', pt: 'Ver preços', en: 'See prices' },
  'error-title': { label: 'Falha: título', pt: 'A página não abriu', en: 'The page did not open' },
  'error-text': { label: 'Falha: texto', pt: 'Houve uma falha do nosso lado. Tente outra vez ou escreva-nos no WhatsApp.', en: 'Something failed on our side. Try again or write to us on WhatsApp.' },
  retry: { label: 'Botão', pt: 'Tentar outra vez', en: 'Try again' },
  whatsapp: { label: 'Botão', pt: 'Escrever no WhatsApp', en: 'Write on WhatsApp' },
}

export type LostWord = keyof typeof lostWords
