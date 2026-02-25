const timelineData = [
    { id: 1, month: '1950', title: 'Alan Turing', description: 'Propõe que se uma máquina enganar um humano, possui inteligência.', icon: '1950', gradient: 'gradient-orange', gradientId: 'grad-orange', url: 'turing.html' },
    { id: 2, month: '1956', title: 'Termo "IA"', description: 'John McCarthy introduz oficialmente o termo pela primeira vez.', icon: '1956', gradient: 'gradient-purple', gradientId: 'grad-purple', url: 'termo-ia.html' },
    { id: 3, month: '1966', title: 'ELIZA', description: 'Criação de um chatbot capaz de manter conversas básicas.', icon: '1966', gradient: 'gradient-pink', gradientId: 'grad-pink', url: 'eliza.html' },
    { id: 4, month: '1997', title: 'Deep Blue', description: 'O computador de xadrez derrota o campeão mundial Garry Kasparov.', icon: '1997', gradient: 'gradient-blue', gradientId: 'grad-blue', url: 'deep-blue.html' },
    { id: 5, month: '1999', title: 'Sony AIBO', description: 'Sony lança o primeiro cão robô de estimação inteligente.', icon: '1999', gradient: 'gradient-teal', gradientId: 'grad-teal', url: 'aibo.html' },
    { id: 6, month: '2002', title: 'Roomba', description: 'O primeiro aspirador de pó robótico produzido em massa.', icon: '2002', gradient: 'gradient-amber', gradientId: 'grad-amber', url: 'roomba.html' },
    { id: 7, month: '2011', title: 'Siri & Watson', description: 'Apple lança Siri e IBM Watson vence o Jeopardy.', icon: '2011', gradient: 'gradient-orange', gradientId: 'grad-orange', url: 'siri-watson.html' },
    { id: 8, month: '2012', title: 'AlexNet', description: 'Rede neural vence competição de reconhecimento de imagens.', icon: '2012', gradient: 'gradient-purple', gradientId: 'grad-purple', url: 'alexnet.html' },
    { id: 9, month: '2014', title: 'Amazon Alexa', description: 'Lançamento da assistente virtual focada em voz.', icon: '2014', gradient: 'gradient-pink', gradientId: 'grad-pink', url: 'alexa.html' },
    { id: 10, month: '2016', title: 'Alpha Go', description: 'IA derrotou o campeão mundial de Go (Google DeepMind).', icon: '2016', gradient: 'gradient-blue', gradientId: 'grad-blue', url: 'alphago.html' },
    { id: 11, month: '2017', title: 'Transformer', description: 'Base para os modelos de linguagem atuais (LLMs).', icon: '2017', gradient: 'gradient-teal', gradientId: 'grad-teal', url: 'transformer.html' },
    { id: 12, month: '2020', title: 'GPT-3', description: 'Ferramenta para geração de textos complexos.', icon: '2020', gradient: 'gradient-amber', gradientId: 'grad-amber', url: 'gpt3.html' },
    { id: 13, month: '2022', title: 'Chat GPT', description: 'Revolução da inteligência artificial generativa.', icon: '2022', gradient: 'gradient-purple', gradientId: 'grad-purple', url: 'chatgpt.html' },
    { id: 14, month: '2024', title: 'IA Multimodal', description: 'IAs que veem, ouvem e executam tarefas complexas.', icon: '2024', gradient: 'gradient-pink', gradientId: 'grad-pink', url: 'multimodal.html' }
];

let activeNode = null;
let currentFontSize = 100;

const updateFontSize = () => {
    document.documentElement.style.fontSize = `${currentFontSize}%`;
    renderTimeline();
};

document.getElementById('font-increase').addEventListener('click', () => {
    if (currentFontSize < 160) {
        currentFontSize += 10;
        updateFontSize();
    }
});

document.getElementById('font-decrease').addEventListener('click', () => {
    if (currentFontSize > 80) {
        currentFontSize -= 10;
        updateFontSize();
    }
});

document.getElementById('contrast-toggle').addEventListener('click', () => {
    document.body.classList.toggle('high-contrast');
});

document.getElementById('search-input').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const nodes = document.querySelectorAll('.timeline-node');
    timelineData.forEach((item, index) => {
        const matches = item.title.toLowerCase().includes(term) || 
                      item.description.toLowerCase().includes(term) ||
                      item.month.includes(term);
        if (nodes[index]) {
            nodes[index].style.opacity = matches ? "1" : "0.1";
            nodes[index].style.pointerEvents = matches ? "auto" : "none";
        }
    });
});

function calculateNodePosition(angle, radius) {
  const radians = (angle * Math.PI) / 180;
  return { x: Math.cos(radians) * radius, y: Math.sin(radians) * radius };
}

function renderTimeline() {
  const container = document.getElementById('nodes-container');
  const linesGroup = document.getElementById('connection-lines');
  const timelineEl = document.getElementById('timeline');
  if (!timelineEl) return;
  
  container.innerHTML = '';
  linesGroup.innerHTML = '';
  const rect = timelineEl.getBoundingClientRect();
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const radius = Math.min(rect.width, rect.height) * 0.38;
  const angleStep = 360 / timelineData.length;
  
  timelineData.forEach((item, index) => {
    const currentAngle = index * angleStep - 90;
    const pos = calculateNodePosition(currentAngle, radius);
    const nodeX = centerX + pos.x;
    const nodeY = centerY + pos.y;
    
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', centerX); line.setAttribute('y1', centerY);
    line.setAttribute('x2', nodeX); line.setAttribute('y2', nodeY);
    line.setAttribute('stroke', `url(#${item.gradientId})`);
    line.setAttribute('stroke-width', '2'); line.setAttribute('stroke-dasharray', '4 4');
    linesGroup.appendChild(line);
    
    const node = document.createElement('div');
    node.className = `timeline-node ${item.gradient}`;
    node.style.left = `${nodeX - 35}px`; node.style.top = `${nodeY - 35}px`;
    node.innerHTML = `<span style="color:white; font-weight:bold; font-size:1.1rem; letter-spacing:-1px;">${item.icon}</span>`;
    
    const label = document.createElement('span');
    label.className = 'node-label';
    label.textContent = item.title;
    if (currentAngle > -90 && currentAngle <= 90) {
      label.style.left = '75px'; label.style.textAlign = 'left';
    } else {
      label.style.right = '75px'; label.style.textAlign = 'right';
    }
    label.style.top = '50%'; label.style.transform = 'translateY(-50%)';
    node.appendChild(label);
    node.addEventListener('click', () => showDetail(item, node));
    
    // NOVO: Adiciona clique duplo ou botão para redirecionar se desejar
    // Se quiser que o clique no nó já abra a página:
    // node.addEventListener('dblclick', () => window.location.href = item.url);

    container.appendChild(node);
  });
}

function showDetail(item, nodeElement) {
  const card = document.getElementById('detail-card');
  const icon = document.getElementById('detail-icon');
  const title = document.getElementById('detail-title');
  const month = document.getElementById('detail-month');
  const description = document.getElementById('detail-description');
  
  if (activeNode) activeNode.classList.remove('active');
  activeNode = nodeElement;
  nodeElement.classList.add('active');
  
  icon.className = `w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${item.gradient}`;
  icon.innerHTML = `<span style="color:white; font-weight:bold; font-size:0.8rem;">${item.icon}</span>`;
  title.textContent = item.title;
  month.textContent = item.month;
  
  // Adiciona o link de redirecionamento na descrição ou título
  description.innerHTML = `${item.description} <br><a href="${item.url}" class="text-purple-500 font-bold hover:underline">Saiba mais →</a>`;
  
  card.classList.add('visible');
}

function hideDetail() {
  const card = document.getElementById('detail-card');
  card.classList.remove('visible');
  if (activeNode) { activeNode.classList.remove('active'); activeNode = null; }
}

document.addEventListener('click', (e) => {
  const isNode = e.target.closest('.timeline-node');
  const isCard = e.target.closest('.detail-card');
  if (!isNode && !isCard && !e.target.closest('nav')) hideDetail();
});

window.addEventListener('resize', () => {
  clearTimeout(window.resizeTimeout);
  window.resizeTimeout = setTimeout(renderTimeline, 100);
});

setTimeout(renderTimeline, 100);