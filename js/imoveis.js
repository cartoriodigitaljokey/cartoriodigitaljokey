// Dados dos imóveis (em um cenário real, viriam de uma API)
const imoveis = [
  {
    id: 1,
    titulo: "Apartamento Moderno no Jockey",
    preco: "R$ 450.000,00",
    imagem: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
    imagens: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
      "https://images.unsplash.com/photo-1493663284031-b7e3aaa4c4b9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=958&q=80"
    ],
    quartos: 2,
    banheiros: 2,
    area: 75,
    vagas: 1,
    descricao: "Este encantador apartamento está localizado no coração do Jockey, oferecendo conveniência e conforto. Com 2 quartos (sendo 1 suíte), sala ampla, cozinha planejada e área de serviço, este imóvel é perfeito para quem busca praticidade e qualidade de vida. O condomínio oferece diversas comodidades, incluindo piscina, área de churrasco, salão de festas e playground. Próximo a comércios, escolas e com fácil acesso às principais vias da cidade."
  },
  {
    id: 2,
    titulo: "Casa com Piscina em Vicente Pires",
    preco: "R$ 780.000,00",
    imagem: "https://images.unsplash.com/photo-1575517111839-3a3843ee7f5d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
    imagens: [
      "https://images.unsplash.com/photo-1575517111839-3a3843ee7f5d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80",
      "https://images.unsplash.com/photo-1560448076-3f6f44b6b4a8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80"
    ],
    quartos: 3,
    banheiros: 3,
    area: 150,
    vagas: 2,
    descricao: "Excelente casa localizada em Vicente Pires, com amplo espaço e acabamento de primeira qualidade. A residência conta com 3 quartos (sendo 2 suítes), sala de estar e jantar, cozinha gourmet, área de serviço completa e um belíssimo jardim com piscina. Ideal para quem busca conforto e privacidade. A casa está situada em uma rua tranquila, próxima a comércios, escolas e com fácil acesso às principais vias de circulação."
  },
  {
    id: 3,
    titulo: "Apartamento Compacto no Centro",
    preco: "R$ 290.000,00",
    imagem: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
    imagens: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=958&q=80",
      "https://images.unsplash.com/photo-1493663284031-b7e3aaa4c4b9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80"
    ],
    quartos: 1,
    banheiros: 1,
    area: 45,
    vagas: 1,
    descricao: "Compacto e aconchegante apartamento localizado no centro da cidade, perfeito para solteiros ou casais. O imóvel conta com 1 quarto, 1 banheiro, sala ampla, cozinha americana e varanda gourmet. O condomínio oferece segurança 24 horas, academia e salão de festas. Excelente localização, próximo a comércios, restaurantes e com fácil acesso ao transporte público."
  }
];

// Carregar imóveis na página
document.addEventListener('DOMContentLoaded', function() {
  const propertiesContainer = document.getElementById('properties-container');

  if (propertiesContainer) {
    imoveis.forEach(imovel => {
      const propertyCard = document.createElement('div');
      propertyCard.className = 'property-card';
      propertyCard.innerHTML = `
                <div class="property-image">
                    <img src="${imovel.imagem}" alt="${imovel.titulo}">
                </div>
                <div class="property-info">
                    <h3>${imovel.titulo}</h3>
                    <p class="property-price">${imovel.preco}</p>
                    <div class="property-features">
                        <span><i class="fas fa-bed"></i> ${imovel.quartos} quarto(s)</span>
                        <span><i class="fas fa-bath"></i> ${imovel.banheiros} banheiro(s)</span>
                        <span><i class="fas fa-ruler-combined"></i> ${imovel.area} m²</span>
                    </div>
                    <p class="property-description">${imovel.descricao.substring(0, 100)}...</p>
                    <div class="property-actions">
                        <a href="#" class="btn-outline ver-mais" data-id="${imovel.id}">Ver mais</a>
                        <a href="#" class="btn-outline agendar-visita" data-id="${imovel.id}" data-titulo="${imovel.titulo}">Agendar visita</a>
                    </div>
                </div>
            `;

      propertiesContainer.appendChild(propertyCard);
    });

    // Adicionar event listeners para os botões
    document.querySelectorAll('.ver-mais').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        const id = this.getAttribute('data-id');
        abrirModalImovel(id);
      });
    });

    document.querySelectorAll('.agendar-visita').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        const id = this.getAttribute('data-id');
        const titulo = this.getAttribute('data-titulo');
        abrirAgendamento(id, titulo);
      });
    });
  }
});

// Abrir modal do imóvel
function abrirModalImovel(id) {
  const imovel = imoveis.find(item => item.id == id);
  if (!imovel) return;

  const modal = document.getElementById('property-modal');
  const modalBody = document.getElementById('modal-body');

  modalBody.innerHTML = `
        <div class="property-modal-content">
            <div class="property-modal-gallery">
                <div class="property-modal-main-image">
                    <img src="${imovel.imagens[0]}" alt="${imovel.titulo}" id="modal-main-image">
                </div>
                <div class="property-modal-thumbnails">
                    ${imovel.imagens.map((img, index) => `
                        <div class="property-modal-thumbnail ${index === 0 ? 'active' : ''}" data-image="${img}">
                            <img src="${img}" alt="Thumbnail ${index + 1}">
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="property-modal-info">
                <h2>${imovel.titulo}</h2>
                <p class="property-modal-price">${imovel.preco}</p>
                <div class="property-modal-features">
                    <div class="property-modal-feature">
                        <i class="fas fa-bed"></i> ${imovel.quartos} quarto(s)
                    </div>
                    <div class="property-modal-feature">
                        <i class="fas fa-bath"></i> ${imovel.banheiros} banheiro(s)
                    </div>
                    <div class="property-modal-feature">
                        <i class="fas fa-ruler-combined"></i> ${imovel.area} m²
                    </div>
                    <div class="property-modal-feature">
                        <i class="fas fa-car"></i> ${imovel.vagas} vaga(s)
                    </div>
                </div>
                <p class="property-modal-description">${imovel.descricao}</p>
                <div class="property-modal-actions">
                    <a href="#" class="btn agendar-visita-modal" data-id="${imovel.id}" data-titulo="${imovel.titulo}">Agendar visita</a>
                    <a href="#contato" class="btn-outline">Falar com corretor</a>
                </div>
            </div>
        </div>
    `;

  // Adicionar event listeners para as thumbnails
  const thumbnails = modalBody.querySelectorAll('.property-modal-thumbnail');
  const mainImage = modalBody.querySelector('#modal-main-image');

  thumbnails.forEach(thumb => {
    thumb.addEventListener('click', function() {
      const imageUrl = this.getAttribute('data-image');
      mainImage.src = imageUrl;

      // Atualizar classe active
      thumbnails.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Adicionar event listener para o botão de agendamento no modal
  const agendarBtn = modalBody.querySelector('.agendar-visita-modal');
  agendarBtn.addEventListener('click', function(e) {
    e.preventDefault();
    const id = this.getAttribute('data-id');
    const titulo = this.getAttribute('data-titulo');
    modal.style.display = 'none';
    abrirAgendamento(id, titulo);
  });

  modal.style.display = 'block';
}

// Abrir formulário de agendamento
function abrirAgendamento(id, titulo) {
  document.getElementById('agenda-imovel').value = titulo;

  // Rolar até o formulário de agendamento
  const agendamentoSection = document.getElementById('contato');
  window.scrollTo({
    top: agendamentoSection.offsetTop - 80,
    behavior: 'smooth'
  });

  // Destacar o formulário
  const form = document.getElementById('agendamento-form');
  form.style.boxShadow = '0 0 15px rgba(52, 152, 219, 0.5)';
  setTimeout(() => {
    form.style.boxShadow = 'none';
  }, 2000);
}
