// Array de objetos contendo os projetos
const projetos = [
    {
        id: 1,
        titulo: "Scania R450 1:24",
        descricao: "Réplica detalhada do Scania R450, com rodas giratórias, detalhes internos e pintura metálica.",
        imagem: "https://images.pexels.com/photos/12818145/pexels-photo-12818145.jpeg?auto=compress&cs=tinysrgb&w=600",
        tags: ["Scania", "1:24", "Metálica"]
    },
    {
        id: 2,
        titulo: "Carreta Bitrem 1:32",
        descricao: "Carreta bitrem com 3 eixos, engate articulado e carga simulada. Perfeita para colecionadores.",
        imagem: "https://images.pexels.com/photos/15870495/pexels-photo-15870495.jpeg?auto=compress&cs=tinysrgb&w=600",
        tags: ["Bitrem", "1:32", "Carga"]
    },
    {
        id: 3,
        titulo: "Volvo FH 540 1:50",
        descricao: "Miniatura do Volvo FH 540, faróis de LED, cabine reclinável e pintura fosca.",
        imagem: "https://images.pexels.com/photos/2078108/pexels-photo-2078108.jpeg?auto=compress&cs=tinysrgb&w=600",
        tags: ["Volvo", "1:50", "Fosca"]
    },
    {
        id: 4,
        titulo: "Caminhão Mercedes Benz 1:18",
        descricao: "Modelo antigo restaurado, com pintura original e detalhes cromados.",
        imagem: "https://images.pexels.com/photos/9559363/pexels-photo-9559363.jpeg?auto=compress&cs=tinysrgb&w=600",
        tags: ["Mercedes", "1:18", "Restauração"]
    },
    {
        id: 5,
        titulo: "Carreta Graneleira 1:43",
        descricao: "Carreta graneleira com sistema de abertura, ideal para exposição.",
        imagem: "https://images.pexels.com/photos/18087511/pexels-photo-18087511.jpeg?auto=compress&cs=tinysrgb&w=600",
        tags: ["Graneleira", "1:43", "Exposição"]
    },
    {
        id: 6,
        titulo: "Custom Truck: Laranja Teto",
        descricao: "Caminhão personalizado com pintura laranja, rodas especiais e iluminação interna.",
        imagem: "https://images.pexels.com/photos/11951113/pexels-photo-11951113.jpeg?auto=compress&cs=tinysrgb&w=600",
        tags: ["Custom", "Iluminação", "Edição Limitada"]
    }
];

// Função para renderizar os projetos dinamicamente
function renderizarProjetos() {
    const grid = document.getElementById('projetos-grid');
    
    if (!grid) return;
    
    // Limpa o grid antes de renderizar
    grid.innerHTML = '';
    
    // Percorre o array e cria os cards
    projetos.forEach(projeto => {
        const card = document.createElement('div');
        card.className = 'card';
        
        card.innerHTML = `
            <img src="${projeto.imagem}" alt="${projeto.titulo}">
            <div class="card-info">
                <h3>${projeto.titulo}</h3>
                <p>${projeto.descricao}</p>
                <div class="card-tags">
                    ${projeto.tags.map(tag => <span class="tag">${tag}</span>).join('')}
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// Executa a renderização quando a página carregar
document.addEventListener('DOMContentLoaded', renderizarProjetos);