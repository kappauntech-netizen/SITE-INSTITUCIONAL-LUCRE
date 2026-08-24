'use client';

/* Local SVG wordmarks are deliberately CSS-cropped; the founder WebP is already optimized. */
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';

type Locale = 'pt-BR' | 'pt-PT' | 'en' | 'es' | 'fr' | 'it';
type Service = { n: string; title: string; body: string; tags: string[] };
type Step = { n: string; title: string; body: string };
type Signal = { label: string; title: string; body: string };
type Copy = {
  nav: [string, string, string, string];
  eyebrow: string;
  heroTitle: string;
  heroAccent: string;
  heroBody: string;
  cta: string;
  secondary: string;
  status: string;
  panel: string;
  metrics: [string, string, string];
  ticker: string[];
  acceleration: [string, string, string, string];
  manifestoLabel: string;
  manifestoTitle: string;
  manifestoAccent: string;
  manifestoBody: string;
  servicesLabel: string;
  servicesTitle: string;
  servicesIntro: string;
  services: Service[];
  systemLabel: string;
  systemTitle: string;
  systemBody: string;
  signals: Signal[];
  methodLabel: string;
  methodTitle: string;
  methodBody: string;
  steps: Step[];
  aboutLabel: string;
  aboutTitle: string;
  aboutAccent: string;
  aboutBody: string;
  founder: string;
  cofounder: string;
  contactLabel: string;
  contactTitle: string;
  contactAccent: string;
  contactBody: string;
  benefits: string[];
  fields: { name: string; company: string; email: string; challenge: string; option: string; options: string[]; submit: string; privacy: string };
  whatsapp: string;
  footer: string;
  backTop: string;
};

const copyByLocale: Record<Locale, Copy> = {
  'pt-BR': {
    nav: ['Soluções', 'Método', 'Sobre', 'Contato'], eyebrow: 'Growth company · Brasil & Europa', heroTitle: 'Seja bem-vinda', heroAccent: 'à Nova Era.', heroBody: 'Estratégia, mídia, criação e dados trabalhando como um único sistema de crescimento.', cta: 'Quero crescer', secondary: 'Conhecer o método', status: 'Sistema em operação', panel: 'Motor de crescimento', metrics: ['Aquisição', 'Conversão', 'Receita'], ticker: ['ESTRATÉGIA', 'PERFORMANCE', 'CRIATIVIDADE', 'DADOS', 'RECEITA'], acceleration: ['Se sua empresa merece crescer,', 'você merece a maior aceleradora', 'de crescimento do Brasil', 'cuidando disso!'], manifestoLabel: 'Nosso ponto de vista', manifestoTitle: 'Marketing não é um departamento.', manifestoAccent: 'É o motor da empresa.', manifestoBody: 'A Lucre conecta estratégia, execução e inteligência para transformar investimento em demanda, demanda em clientes e clientes em crescimento previsível.', servicesLabel: 'O que fazemos', servicesTitle: 'Uma operação. Quatro forças.', servicesIntro: 'Menos fornecedores desconectados. Mais clareza, velocidade e responsabilidade sobre o resultado.', services: [
      { n: '01', title: 'Estratégia de crescimento', body: 'Posicionamento, oferta, canais e metas organizados em uma tese clara de crescimento.', tags: ['Go-to-market', 'Oferta', 'Growth plan'] },
      { n: '02', title: 'Mídia de performance', body: 'Aquisição paga com leitura diária de eficiência, escala e qualidade das oportunidades.', tags: ['Paid media', 'CAC', 'Escala'] },
      { n: '03', title: 'Creative performance', body: 'Criativos guiados por dados, velocidade de teste e mensagens que movem pessoas.', tags: ['Conteúdo', 'Design', 'Testes'] },
      { n: '04', title: 'Dados & conversão', body: 'Medição, páginas, CRM e automações conectados para reduzir perdas no funil.', tags: ['CRO', 'Analytics', 'Revenue ops'] },
    ], systemLabel: 'O sistema Lucre', systemTitle: 'Do primeiro clique à receita.', systemBody: 'Planejamos a jornada inteira e usamos dados reais para decidir o próximo movimento.', signals: [
      { label: 'Atrair', title: 'Demanda qualificada', body: 'Audiências, canais e criativos alinhados à sua melhor oportunidade.' },
      { label: 'Converter', title: 'Experiências que vendem', body: 'Páginas, ofertas e jornadas desenhadas para remover fricção.' },
      { label: 'Escalar', title: 'Receita previsível', body: 'Marketing e vendas operando com uma mesma leitura de crescimento.' },
    ], methodLabel: 'Método', methodTitle: 'Clareza antes de velocidade.', methodBody: 'Um ciclo curto, disciplinado e transparente para encontrar, validar e escalar o que funciona.', steps: [
      { n: '01', title: 'Diagnóstico', body: 'Mapeamos mercado, operação, dados e pontos de alavancagem.' },
      { n: '02', title: 'Direção', body: 'Definimos prioridades, metas e a arquitetura do crescimento.' },
      { n: '03', title: 'Execução', body: 'Colocamos mídia, criativos, páginas e automações em movimento.' },
      { n: '04', title: 'Evolução', body: 'Medimos, aprendemos e redistribuímos esforço para onde há retorno.' },
    ], aboutLabel: 'Founders', aboutTitle: 'Negócios crescem quando', aboutAccent: 'a estratégia encontra execução.', aboutBody: 'Pedro e Nicoli construíram a Lucre para empresas que não querem apenas aparecer mais — querem vender melhor, aprender mais rápido e construir valor de longo prazo.', founder: 'Fundador & CEO', cofounder: 'Cofundadora & COO', contactLabel: 'Próximo movimento', contactTitle: 'Seu crescimento pode ser', contactAccent: 'mais inteligente.', contactBody: 'Conte onde sua empresa está e vamos identificar a oportunidade mais relevante para avançar.', benefits: ['Diagnóstico inicial da operação', 'Leitura dos principais pontos de melhoria', 'Próximos passos claros e objetivos'], fields: { name: 'Seu nome', company: 'Empresa', email: 'E-mail profissional', challenge: 'Principal desafio', option: 'Selecione', options: ['Gerar mais demanda', 'Melhorar conversão', 'Escalar mídia', 'Organizar dados e CRM', 'Reposicionar a marca'], submit: 'Falar com um especialista', privacy: 'Ao continuar, você será direcionado ao WhatsApp com a mensagem pronta.' }, whatsapp: 'Olá! Vim pelo novo site da Lucre e quero conversar sobre crescimento.', footer: 'Estratégia, performance e crescimento.', backTop: 'Voltar ao topo' },
  'pt-PT': {
    nav: ['Soluções', 'Método', 'Sobre', 'Contacto'], eyebrow: 'Growth company · Brasil & Europa', heroTitle: 'Seja bem-vindo', heroAccent: 'à nova era.', heroBody: 'Estratégia, media, criatividade e dados a trabalhar como um único sistema de crescimento.', cta: 'Quero crescer', secondary: 'Conhecer o método', status: 'Sistema em operação', panel: 'Motor de crescimento', metrics: ['Aquisição', 'Conversão', 'Receita'], ticker: ['ESTRATÉGIA', 'PERFORMANCE', 'CRIATIVIDADE', 'DADOS', 'RECEITA'], acceleration: ['Se a sua empresa merece crescer,', 'merece a maior aceleradora', 'de crescimento do Brasil', 'a cuidar disso!'], manifestoLabel: 'O nosso ponto de vista', manifestoTitle: 'Marketing não é um departamento.', manifestoAccent: 'É o motor da empresa.', manifestoBody: 'A Lucre liga estratégia, execução e inteligência para transformar investimento em procura, procura em clientes e clientes em crescimento previsível.', servicesLabel: 'O que fazemos', servicesTitle: 'Uma operação. Quatro forças.', servicesIntro: 'Menos fornecedores desligados. Mais clareza, velocidade e responsabilidade pelo resultado.', services: [
      { n: '01', title: 'Estratégia de crescimento', body: 'Posicionamento, oferta, canais e metas organizados numa tese clara de crescimento.', tags: ['Go-to-market', 'Oferta', 'Growth plan'] },
      { n: '02', title: 'Media de performance', body: 'Aquisição paga com leitura diária de eficiência, escala e qualidade das oportunidades.', tags: ['Paid media', 'CAC', 'Escala'] },
      { n: '03', title: 'Creative performance', body: 'Criativos orientados por dados, velocidade de teste e mensagens que movem pessoas.', tags: ['Conteúdo', 'Design', 'Testes'] },
      { n: '04', title: 'Dados & conversão', body: 'Medição, páginas, CRM e automações ligados para reduzir perdas no funil.', tags: ['CRO', 'Analytics', 'Revenue ops'] },
    ], systemLabel: 'O sistema Lucre', systemTitle: 'Do primeiro clique à receita.', systemBody: 'Planeamos toda a jornada e usamos dados reais para decidir o próximo movimento.', signals: [
      { label: 'Atrair', title: 'Procura qualificada', body: 'Audiências, canais e criativos alinhados com a melhor oportunidade.' },
      { label: 'Converter', title: 'Experiências que vendem', body: 'Páginas, ofertas e jornadas desenhadas para remover fricção.' },
      { label: 'Escalar', title: 'Receita previsível', body: 'Marketing e vendas a operar com a mesma leitura de crescimento.' },
    ], methodLabel: 'Método', methodTitle: 'Clareza antes da velocidade.', methodBody: 'Um ciclo curto, disciplinado e transparente para encontrar, validar e escalar o que funciona.', steps: [
      { n: '01', title: 'Diagnóstico', body: 'Mapeamos mercado, operação, dados e pontos de alavancagem.' },
      { n: '02', title: 'Direção', body: 'Definimos prioridades, metas e a arquitetura do crescimento.' },
      { n: '03', title: 'Execução', body: 'Colocamos media, criativos, páginas e automações em movimento.' },
      { n: '04', title: 'Evolução', body: 'Medimos, aprendemos e redistribuímos esforço para onde existe retorno.' },
    ], aboutLabel: 'Founders', aboutTitle: 'Os negócios crescem quando', aboutAccent: 'a estratégia encontra execução.', aboutBody: 'Pedro e Nicoli construíram a Lucre para empresas que não querem apenas aparecer mais — querem vender melhor, aprender mais depressa e criar valor de longo prazo.', founder: 'Fundador & CEO', cofounder: 'Cofundadora & COO', contactLabel: 'Próximo movimento', contactTitle: 'O seu crescimento pode ser', contactAccent: 'mais inteligente.', contactBody: 'Conte-nos onde está a sua empresa e vamos identificar a oportunidade mais relevante para avançar.', benefits: ['Diagnóstico inicial da operação', 'Leitura dos principais pontos de melhoria', 'Próximos passos claros e objetivos'], fields: { name: 'O seu nome', company: 'Empresa', email: 'E-mail profissional', challenge: 'Principal desafio', option: 'Selecione', options: ['Gerar mais procura', 'Melhorar conversão', 'Escalar media', 'Organizar dados e CRM', 'Reposicionar a marca'], submit: 'Falar com um especialista', privacy: 'Ao continuar, será direcionado para o WhatsApp com a mensagem pronta.' }, whatsapp: 'Olá! Vim pelo novo site da Lucre e quero conversar sobre crescimento.', footer: 'Estratégia, performance e crescimento.', backTop: 'Voltar ao topo' },
  en: {
    nav: ['Solutions', 'Method', 'About', 'Contact'], eyebrow: 'Growth company · Brazil & Europe', heroTitle: 'Welcome to', heroAccent: 'the new era.', heroBody: 'Strategy, media, creative and data working as one connected growth system.', cta: 'I want to grow', secondary: 'Explore the method', status: 'System online', panel: 'Growth engine', metrics: ['Acquisition', 'Conversion', 'Revenue'], ticker: ['STRATEGY', 'PERFORMANCE', 'CREATIVE', 'DATA', 'REVENUE'], acceleration: ['If your company deserves to grow,', 'you deserve Brazil’s leading', 'growth accelerator', 'taking care of it.'], manifestoLabel: 'Our point of view', manifestoTitle: 'Marketing is not a department.', manifestoAccent: 'It is the company engine.', manifestoBody: 'Lucre connects strategy, execution and intelligence to turn investment into demand, demand into customers and customers into predictable growth.', servicesLabel: 'What we do', servicesTitle: 'One operation. Four forces.', servicesIntro: 'Fewer disconnected vendors. More clarity, speed and accountability for outcomes.', services: [
      { n: '01', title: 'Growth strategy', body: 'Positioning, offer, channels and goals organized into one clear growth thesis.', tags: ['Go-to-market', 'Offer', 'Growth plan'] },
      { n: '02', title: 'Performance media', body: 'Paid acquisition managed through daily insight into efficiency, scale and lead quality.', tags: ['Paid media', 'CAC', 'Scale'] },
      { n: '03', title: 'Creative performance', body: 'Data-led creative, rapid testing and messages designed to move people.', tags: ['Content', 'Design', 'Testing'] },
      { n: '04', title: 'Data & conversion', body: 'Measurement, landing pages, CRM and automation connected to reduce funnel loss.', tags: ['CRO', 'Analytics', 'Revenue ops'] },
    ], systemLabel: 'The Lucre system', systemTitle: 'From first click to revenue.', systemBody: 'We design the entire journey and use real data to decide the next move.', signals: [
      { label: 'Attract', title: 'Qualified demand', body: 'Audiences, channels and creative aligned with your strongest opportunity.' },
      { label: 'Convert', title: 'Experiences that sell', body: 'Pages, offers and journeys designed to remove friction.' },
      { label: 'Scale', title: 'Predictable revenue', body: 'Marketing and sales operating from one shared view of growth.' },
    ], methodLabel: 'Method', methodTitle: 'Clarity before speed.', methodBody: 'A short, disciplined and transparent cycle to find, validate and scale what works.', steps: [
      { n: '01', title: 'Diagnosis', body: 'We map the market, operation, data and highest-leverage opportunities.' },
      { n: '02', title: 'Direction', body: 'We define priorities, goals and the growth architecture.' },
      { n: '03', title: 'Execution', body: 'We put media, creative, pages and automation into motion.' },
      { n: '04', title: 'Evolution', body: 'We measure, learn and redirect effort toward return.' },
    ], aboutLabel: 'Founders', aboutTitle: 'Companies grow when', aboutAccent: 'strategy meets execution.', aboutBody: 'Pedro and Nicoli built Lucre for companies that want more than visibility — they want to sell better, learn faster and create long-term value.', founder: 'Founder & CEO', cofounder: 'Co-founder & COO', contactLabel: 'Next move', contactTitle: 'Your growth can be', contactAccent: 'more intelligent.', contactBody: 'Tell us where your company is today and we will identify the most relevant opportunity to move forward.', benefits: ['Initial operation diagnosis', 'A view of the biggest improvement opportunities', 'Clear and objective next steps'], fields: { name: 'Your name', company: 'Company', email: 'Work email', challenge: 'Main challenge', option: 'Select', options: ['Generate more demand', 'Improve conversion', 'Scale media', 'Organize data and CRM', 'Reposition the brand'], submit: 'Talk to a specialist', privacy: 'By continuing, WhatsApp will open with a ready-to-send message.' }, whatsapp: 'Hi! I came from Lucre’s new website and would like to talk about growth.', footer: 'Strategy, performance and growth.', backTop: 'Back to top' },
  es: {
    nav: ['Soluciones', 'Método', 'Nosotros', 'Contacto'], eyebrow: 'Growth company · Brasil y Europa', heroTitle: 'Bienvenido a', heroAccent: 'la nueva era.', heroBody: 'Estrategia, medios, creatividad y datos operando como un único sistema de crecimiento.', cta: 'Quiero crecer', secondary: 'Conocer el método', status: 'Sistema activo', panel: 'Motor de crecimiento', metrics: ['Adquisición', 'Conversión', 'Ingresos'], ticker: ['ESTRATEGIA', 'PERFORMANCE', 'CREATIVIDAD', 'DATOS', 'INGRESOS'], acceleration: ['Si tu empresa merece crecer,', 'mereces que la mayor aceleradora', 'de crecimiento de Brasil', 'se encargue de ello.'], manifestoLabel: 'Nuestro punto de vista', manifestoTitle: 'El marketing no es un departamento.', manifestoAccent: 'Es el motor de la empresa.', manifestoBody: 'Lucre conecta estrategia, ejecución e inteligencia para transformar inversión en demanda, demanda en clientes y clientes en crecimiento previsible.', servicesLabel: 'Qué hacemos', servicesTitle: 'Una operación. Cuatro fuerzas.', servicesIntro: 'Menos proveedores desconectados. Más claridad, velocidad y responsabilidad sobre el resultado.', services: [
      { n: '01', title: 'Estrategia de crecimiento', body: 'Posicionamiento, oferta, canales y objetivos organizados en una tesis clara.', tags: ['Go-to-market', 'Oferta', 'Growth plan'] },
      { n: '02', title: 'Medios de performance', body: 'Adquisición de pago con lectura diaria de eficiencia, escala y calidad.', tags: ['Paid media', 'CAC', 'Escala'] },
      { n: '03', title: 'Creative performance', body: 'Creatividades guiadas por datos, pruebas rápidas y mensajes que movilizan.', tags: ['Contenido', 'Diseño', 'Pruebas'] },
      { n: '04', title: 'Datos y conversión', body: 'Medición, páginas, CRM y automatización conectados para reducir pérdidas.', tags: ['CRO', 'Analytics', 'Revenue ops'] },
    ], systemLabel: 'El sistema Lucre', systemTitle: 'Del primer clic a los ingresos.', systemBody: 'Diseñamos todo el recorrido y usamos datos reales para decidir el siguiente movimiento.', signals: [
      { label: 'Atraer', title: 'Demanda cualificada', body: 'Audiencias, canales y creatividades alineados con la mejor oportunidad.' },
      { label: 'Convertir', title: 'Experiencias que venden', body: 'Páginas, ofertas y recorridos diseñados para eliminar fricción.' },
      { label: 'Escalar', title: 'Ingresos previsibles', body: 'Marketing y ventas operando con una misma visión de crecimiento.' },
    ], methodLabel: 'Método', methodTitle: 'Claridad antes que velocidad.', methodBody: 'Un ciclo corto, disciplinado y transparente para encontrar, validar y escalar lo que funciona.', steps: [
      { n: '01', title: 'Diagnóstico', body: 'Mapeamos mercado, operación, datos y oportunidades de mayor impacto.' },
      { n: '02', title: 'Dirección', body: 'Definimos prioridades, objetivos y la arquitectura de crecimiento.' },
      { n: '03', title: 'Ejecución', body: 'Activamos medios, creatividades, páginas y automatizaciones.' },
      { n: '04', title: 'Evolución', body: 'Medimos, aprendemos y movemos el esfuerzo hacia el retorno.' },
    ], aboutLabel: 'Founders', aboutTitle: 'Las empresas crecen cuando', aboutAccent: 'la estrategia encuentra ejecución.', aboutBody: 'Pedro y Nicoli crearon Lucre para empresas que no solo quieren más visibilidad: quieren vender mejor, aprender más rápido y crear valor a largo plazo.', founder: 'Fundador & CEO', cofounder: 'Cofundadora & COO', contactLabel: 'Siguiente movimiento', contactTitle: 'Tu crecimiento puede ser', contactAccent: 'más inteligente.', contactBody: 'Cuéntanos dónde está tu empresa y encontraremos la oportunidad más relevante para avanzar.', benefits: ['Diagnóstico inicial de la operación', 'Lectura de las principales mejoras', 'Próximos pasos claros y objetivos'], fields: { name: 'Tu nombre', company: 'Empresa', email: 'E-mail profesional', challenge: 'Principal desafío', option: 'Selecciona', options: ['Generar más demanda', 'Mejorar conversión', 'Escalar medios', 'Organizar datos y CRM', 'Reposicionar la marca'], submit: 'Hablar con un especialista', privacy: 'Al continuar, se abrirá WhatsApp con un mensaje listo para enviar.' }, whatsapp: '¡Hola! Vengo del nuevo sitio de Lucre y quiero hablar sobre crecimiento.', footer: 'Estrategia, performance y crecimiento.', backTop: 'Volver arriba' },
  fr: {
    nav: ['Solutions', 'Méthode', 'À propos', 'Contact'], eyebrow: 'Growth company · Brésil & Europe', heroTitle: 'Bienvenue dans', heroAccent: 'la nouvelle ère.', heroBody: 'Stratégie, média, création et données réunis dans un seul système de croissance.', cta: 'Je veux grandir', secondary: 'Découvrir la méthode', status: 'Système actif', panel: 'Moteur de croissance', metrics: ['Acquisition', 'Conversion', 'Revenu'], ticker: ['STRATÉGIE', 'PERFORMANCE', 'CRÉATIVITÉ', 'DONNÉES', 'REVENU'], acceleration: ['Si votre entreprise mérite de grandir,', 'vous méritez le premier accélérateur', 'de croissance du Brésil', 'pour s’en charger.'], manifestoLabel: 'Notre point de vue', manifestoTitle: 'Le marketing n’est pas un département.', manifestoAccent: 'C’est le moteur de l’entreprise.', manifestoBody: 'Lucre relie stratégie, exécution et intelligence pour transformer l’investissement en demande, la demande en clients et les clients en croissance prévisible.', servicesLabel: 'Ce que nous faisons', servicesTitle: 'Une opération. Quatre forces.', servicesIntro: 'Moins de prestataires déconnectés. Plus de clarté, de vitesse et de responsabilité sur le résultat.', services: [
      { n: '01', title: 'Stratégie de croissance', body: 'Positionnement, offre, canaux et objectifs réunis dans une thèse claire.', tags: ['Go-to-market', 'Offre', 'Growth plan'] },
      { n: '02', title: 'Média performance', body: 'Acquisition payante pilotée chaque jour par l’efficacité, l’échelle et la qualité.', tags: ['Paid media', 'CAC', 'Échelle'] },
      { n: '03', title: 'Creative performance', body: 'Créations guidées par les données, tests rapides et messages qui engagent.', tags: ['Contenu', 'Design', 'Tests'] },
      { n: '04', title: 'Données & conversion', body: 'Mesure, pages, CRM et automatisation reliés pour réduire les pertes.', tags: ['CRO', 'Analytics', 'Revenue ops'] },
    ], systemLabel: 'Le système Lucre', systemTitle: 'Du premier clic au revenu.', systemBody: 'Nous concevons tout le parcours et utilisons des données réelles pour décider du prochain mouvement.', signals: [
      { label: 'Attirer', title: 'Demande qualifiée', body: 'Audiences, canaux et créations alignés sur la meilleure opportunité.' },
      { label: 'Convertir', title: 'Expériences qui vendent', body: 'Pages, offres et parcours conçus pour éliminer les frictions.' },
      { label: 'Développer', title: 'Revenu prévisible', body: 'Marketing et ventes opérant avec une même vision de la croissance.' },
    ], methodLabel: 'Méthode', methodTitle: 'La clarté avant la vitesse.', methodBody: 'Un cycle court, discipliné et transparent pour trouver, valider et développer ce qui fonctionne.', steps: [
      { n: '01', title: 'Diagnostic', body: 'Nous cartographions marché, opération, données et opportunités clés.' },
      { n: '02', title: 'Direction', body: 'Nous définissons priorités, objectifs et architecture de croissance.' },
      { n: '03', title: 'Exécution', body: 'Nous activons média, création, pages et automatisations.' },
      { n: '04', title: 'Évolution', body: 'Nous mesurons, apprenons et réorientons l’effort vers le rendement.' },
    ], aboutLabel: 'Founders', aboutTitle: 'Les entreprises grandissent quand', aboutAccent: 'la stratégie rencontre l’exécution.', aboutBody: 'Pedro et Nicoli ont créé Lucre pour les entreprises qui veulent plus que de la visibilité — mieux vendre, apprendre plus vite et créer de la valeur durable.', founder: 'Fondateur & CEO', cofounder: 'Cofondatrice & COO', contactLabel: 'Prochain mouvement', contactTitle: 'Votre croissance peut être', contactAccent: 'plus intelligente.', contactBody: 'Dites-nous où en est votre entreprise et nous identifierons l’opportunité la plus pertinente.', benefits: ['Diagnostic initial de l’opération', 'Lecture des principales améliorations', 'Prochaines étapes claires et objectives'], fields: { name: 'Votre nom', company: 'Entreprise', email: 'E-mail professionnel', challenge: 'Défi principal', option: 'Sélectionnez', options: ['Générer plus de demande', 'Améliorer la conversion', 'Développer les médias', 'Organiser les données et le CRM', 'Repositionner la marque'], submit: 'Parler à un spécialiste', privacy: 'En continuant, WhatsApp s’ouvrira avec un message prêt à envoyer.' }, whatsapp: 'Bonjour ! Je viens du nouveau site de Lucre et je souhaite parler de croissance.', footer: 'Stratégie, performance et croissance.', backTop: 'Retour en haut' },
  it: {
    nav: ['Soluzioni', 'Metodo', 'Chi siamo', 'Contatti'], eyebrow: 'Growth company · Brasile & Europa', heroTitle: 'Benvenuto nella', heroAccent: 'nuova era.', heroBody: 'Strategia, media, creatività e dati uniti in un unico sistema di crescita.', cta: 'Voglio crescere', secondary: 'Scopri il metodo', status: 'Sistema attivo', panel: 'Motore di crescita', metrics: ['Acquisizione', 'Conversione', 'Ricavi'], ticker: ['STRATEGIA', 'PERFORMANCE', 'CREATIVITÀ', 'DATI', 'RICAVI'], acceleration: ['Se la tua azienda merita di crescere,', 'meriti il più grande acceleratore', 'di crescita del Brasile', 'al tuo fianco.'], manifestoLabel: 'Il nostro punto di vista', manifestoTitle: 'Il marketing non è un reparto.', manifestoAccent: 'È il motore dell’azienda.', manifestoBody: 'Lucre collega strategia, esecuzione e intelligence per trasformare investimenti in domanda, domanda in clienti e clienti in crescita prevedibile.', servicesLabel: 'Cosa facciamo', servicesTitle: 'Un’operazione. Quattro forze.', servicesIntro: 'Meno fornitori scollegati. Più chiarezza, velocità e responsabilità sul risultato.', services: [
      { n: '01', title: 'Strategia di crescita', body: 'Posizionamento, offerta, canali e obiettivi organizzati in una tesi chiara.', tags: ['Go-to-market', 'Offerta', 'Growth plan'] },
      { n: '02', title: 'Media performance', body: 'Acquisizione a pagamento gestita ogni giorno per efficienza, scala e qualità.', tags: ['Paid media', 'CAC', 'Scala'] },
      { n: '03', title: 'Creative performance', body: 'Creatività guidata dai dati, test rapidi e messaggi che muovono le persone.', tags: ['Contenuti', 'Design', 'Test'] },
      { n: '04', title: 'Dati & conversione', body: 'Misurazione, pagine, CRM e automazioni connessi per ridurre le perdite.', tags: ['CRO', 'Analytics', 'Revenue ops'] },
    ], systemLabel: 'Il sistema Lucre', systemTitle: 'Dal primo clic ai ricavi.', systemBody: 'Progettiamo l’intero percorso e usiamo dati reali per decidere la prossima mossa.', signals: [
      { label: 'Attrarre', title: 'Domanda qualificata', body: 'Audience, canali e creatività allineati all’opportunità migliore.' },
      { label: 'Convertire', title: 'Esperienze che vendono', body: 'Pagine, offerte e percorsi progettati per eliminare attriti.' },
      { label: 'Scalare', title: 'Ricavi prevedibili', body: 'Marketing e vendite operano con la stessa visione di crescita.' },
    ], methodLabel: 'Metodo', methodTitle: 'Chiarezza prima della velocità.', methodBody: 'Un ciclo breve, disciplinato e trasparente per trovare, validare e scalare ciò che funziona.', steps: [
      { n: '01', title: 'Diagnosi', body: 'Mappiamo mercato, operazione, dati e opportunità ad alto impatto.' },
      { n: '02', title: 'Direzione', body: 'Definiamo priorità, obiettivi e architettura della crescita.' },
      { n: '03', title: 'Esecuzione', body: 'Attiviamo media, creatività, pagine e automazioni.' },
      { n: '04', title: 'Evoluzione', body: 'Misuriamo, impariamo e spostiamo lo sforzo verso il ritorno.' },
    ], aboutLabel: 'Founders', aboutTitle: 'Le aziende crescono quando', aboutAccent: 'la strategia incontra l’esecuzione.', aboutBody: 'Pedro e Nicoli hanno creato Lucre per aziende che vogliono più della visibilità — vendere meglio, imparare più velocemente e creare valore duraturo.', founder: 'Fondatore & CEO', cofounder: 'Co-fondatrice & COO', contactLabel: 'Prossima mossa', contactTitle: 'La tua crescita può essere', contactAccent: 'più intelligente.', contactBody: 'Raccontaci dove si trova oggi la tua azienda e individueremo l’opportunità più rilevante.', benefits: ['Diagnosi iniziale dell’operazione', 'Lettura dei principali miglioramenti', 'Prossimi passi chiari e oggettivi'], fields: { name: 'Il tuo nome', company: 'Azienda', email: 'E-mail professionale', challenge: 'Sfida principale', option: 'Seleziona', options: ['Generare più domanda', 'Migliorare la conversione', 'Scalare i media', 'Organizzare dati e CRM', 'Riposizionare il brand'], submit: 'Parla con uno specialista', privacy: 'Continuando, WhatsApp si aprirà con un messaggio pronto da inviare.' }, whatsapp: 'Ciao! Arrivo dal nuovo sito di Lucre e vorrei parlare di crescita.', footer: 'Strategia, performance e crescita.', backTop: 'Torna in alto' },
};

const localeLabels: Record<Locale, string> = { 'pt-BR': 'PT-BR', 'pt-PT': 'PT-PT', en: 'EN', es: 'ES', fr: 'FR', it: 'IT' };

export default function Home() {
  const [locale, setLocale] = useState<Locale>('pt-BR');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [engineStarted, setEngineStarted] = useState(false);
  const engineSectionRef = useRef<HTMLElement>(null);
  const copy = copyByLocale[locale];

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('lucre-theme');
    const savedLocale = window.localStorage.getItem('lucre-locale') as Locale | null;
    const preferredDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const frame = window.requestAnimationFrame(() => {
      setTheme(savedTheme === 'dark' || (!savedTheme && preferredDark) ? 'dark' : 'light');
      if (savedLocale && copyByLocale[savedLocale]) setLocale(savedLocale);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = locale;
    window.localStorage.setItem('lucre-theme', theme);
    window.localStorage.setItem('lucre-locale', locale);
  }, [theme, locale]);

  useEffect(() => {
    const section = engineSectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEngineStarted(true);
        observer.disconnect();
      }
    }, { threshold: .34 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function handleContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = `${copy.whatsapp}\n\n${copy.fields.name}: ${form.get('name')}\n${copy.fields.company}: ${form.get('company')}\n${copy.fields.email}: ${form.get('email')}\n${copy.fields.challenge}: ${form.get('challenge')}`;
    window.open(`https://wa.me/5514991452454?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Lucre — início"><img className="brand-logo" src="/lucre-logo-oficial.svg" alt="Lucre" /></a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#solucoes">{copy.nav[0]}</a><a href="#metodo">{copy.nav[1]}</a><a href="#sobre">{copy.nav[2]}</a><a href="#contato">{copy.nav[3]}</a>
        </nav>
        <div className="header-actions">
          <label className="language-select" aria-label="Selecionar idioma"><span>●</span><select value={locale} onChange={(event) => setLocale(event.target.value as Locale)}>{(Object.keys(localeLabels) as Locale[]).map((item) => <option key={item} value={item}>{localeLabels[item]}</option>)}</select></label>
          <button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro'}><span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span></button>
          <a className="header-cta" href="#contato">{copy.cta} <span>↗</span></a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow"><span />{copy.eyebrow}</p>
          <h1>{copy.heroTitle}<br /><em>{copy.heroAccent}</em></h1>
          <p className="hero-lead">{copy.heroBody}</p>
          <div className="hero-actions"><a className="button button-primary" href="#contato">{copy.cta}<span>↗</span></a><a className="button button-ghost" href="#metodo">{copy.secondary}<span>↓</span></a></div>
        </div>
        <div className="hero-index"><span>01</span><i /><span>Growth engineered</span></div>
      </section>

      <section ref={engineSectionRef} className={`engine-experience${engineStarted ? ' is-active' : ''}`} aria-label="Lucre performance">
        <div className="engine-frame">
          <div className="engine-frame-grid" aria-hidden="true" />
          <div className="engine-frame-corners" aria-hidden="true"><i /><i /><i /><i /></div>
          <div className="v8-blueprint" aria-hidden="true"><img src="/v8-lucre-blueprint.svg" alt="" /></div>
          <div className="piston-sequence" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
          <div className="combustion-field" aria-hidden="true"><i /><i /><i /><i /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
          <div className="engine-logo-reveal" aria-hidden="true"><div><img src="/lucre-logo-oficial.svg" alt="" /></div></div>
          <div className="engine-statement">
            <span>LUCRE · PERFORMANCE ENGINEERED</span>
            <h2>{copy.acceleration.map((line) => <b key={line}>{line}</b>)}</h2>
          </div>
          <div className="engine-progress" aria-hidden="true"><span /></div>
        </div>
      </section>

      <div className="performance-strip" aria-label="Capacidades">{[0, 1].map((row) => <div key={row} aria-hidden={row === 1}>{copy.ticker.map((item) => <span className="ticker-item" key={item}>{item}<b>✦</b></span>)}</div>)}</div>

      <section className="manifesto section-reveal">
        <div className="section-kicker"><span>03</span>{copy.manifestoLabel}</div>
        <div className="manifesto-copy"><h2>{copy.manifestoTitle}<br /><em>{copy.manifestoAccent}</em></h2><p>{copy.manifestoBody}</p></div>
        <div className="manifesto-mark" aria-hidden="true">LUC<br />RE</div>
      </section>

      <section className="services section-pad" id="solucoes">
        <div className="section-heading section-reveal"><div><span className="section-number">04</span><p className="section-label">{copy.servicesLabel}</p></div><div><h2>{copy.servicesTitle}</h2><p>{copy.servicesIntro}</p></div></div>
        <div className="services-grid">{copy.services.map((service) => <article className="service-card section-reveal" key={service.n}><div className="service-top"><span>{service.n}</span><i>↗</i></div><h3>{service.title}</h3><p>{service.body}</p><div className="tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>
      </section>

      <section className="system-section" aria-label={copy.systemLabel}>
        <div className="system-copy section-reveal"><div className="section-kicker light"><span>05</span>{copy.systemLabel}</div><h2>{copy.systemTitle}</h2><p>{copy.systemBody}</p><div className="system-pulse"><i /><span>LUCRE GROWTH SYSTEM</span><b>LIVE</b></div></div>
        <div className="signal-board section-reveal">
          <div className="signal-head"><span>Growth flow / 01—03</span><span>Real-time direction</span></div>
          {copy.signals.map((signal, index) => <article className="signal" key={signal.label}><span className="signal-number">0{index + 1}</span><div><small>{signal.label}</small><h3>{signal.title}</h3><p>{signal.body}</p></div><div className="signal-chart" aria-hidden="true"><i style={{ '--signal': `${55 + index * 17}%` } as CSSProperties} /></div></article>)}
        </div>
      </section>

      <section className="method section-pad" id="metodo">
        <div className="section-heading section-reveal"><div><span className="section-number">06</span><p className="section-label">{copy.methodLabel}</p></div><div><h2>{copy.methodTitle}</h2><p>{copy.methodBody}</p></div></div>
        <div className="method-steps">{copy.steps.map((step) => <article className="method-step section-reveal" key={step.n}><span>{step.n}</span><div className="step-dot" /><h3>{step.title}</h3><p>{step.body}</p></article>)}</div>
      </section>

      <section className="about" id="sobre">
        <div className="founders-photo section-reveal"><img src="/founders-lucre.webp" alt="Nicoli e Pedro, founders da Lucre" loading="lazy" decoding="async" /><div className="photo-label"><span>NICOLI</span><i /> <span>PEDRO</span></div></div>
        <div className="about-copy section-reveal"><div className="section-kicker"><span>07</span>{copy.aboutLabel}</div><h2>{copy.aboutTitle}<br /><em>{copy.aboutAccent}</em></h2><p>{copy.aboutBody}</p><div className="founder-roles"><div><strong>Nicoli</strong><span>{copy.cofounder}</span></div><div><strong>Pedro</strong><span>{copy.founder}</span></div></div></div>
      </section>

      <section className="contact" id="contato">
        <div className="contact-copy section-reveal"><div className="section-kicker light"><span>08</span>{copy.contactLabel}</div><h2>{copy.contactTitle}<br /><em>{copy.contactAccent}</em></h2><p>{copy.contactBody}</p><ul>{copy.benefits.map((benefit) => <li key={benefit}><span>✓</span>{benefit}</li>)}</ul></div>
        <form className="contact-form section-reveal" onSubmit={handleContact}>
          <label><span>{copy.fields.name}</span><input name="name" required autoComplete="name" /></label>
          <label><span>{copy.fields.company}</span><input name="company" required autoComplete="organization" /></label>
          <label><span>{copy.fields.email}</span><input name="email" type="email" required autoComplete="email" /></label>
          <label><span>{copy.fields.challenge}</span><select name="challenge" required defaultValue=""><option value="" disabled>{copy.fields.option}</option>{copy.fields.options.map((option) => <option key={option}>{option}</option>)}</select></label>
          <button type="submit">{copy.fields.submit}<span>↗</span></button><small>{copy.fields.privacy}</small>
        </form>
      </section>

      <footer><a className="brand footer-brand" href="#top" aria-label="Lucre — início"><img className="brand-logo" src="/lucre-logo-oficial.svg" alt="Lucre" /></a><p>{copy.footer}</p><a href="#top">{copy.backTop} ↑</a><div className="footer-bottom"><span>© {new Date().getFullYear()} Lucre</span><span>Brasil · Europe</span><span>Performance engineered</span></div></footer>
    </main>
  );
}
