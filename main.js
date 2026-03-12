const carGrid = document.getElementById('car-grid');

/**
 * Renderiza os cards de reboques no grid
 */
function renderCars(cars) {
    carGrid.innerHTML = '';
    
    if(cars.length === 0) {
        carGrid.innerHTML = `
            <div class="col-span-full text-center py-20">
                <i class="fas fa-search text-slate-300 text-5xl mb-4"></i>
                <p class="text-slate-400">Nenhum modelo disponível nesta categoria.</p>
            </div>`;
        return;
    }

    cars.forEach(car => {
        const card = `
            <div class="car-card bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm flex flex-col">
                <div class="relative h-56 overflow-hidden bg-slate-200">
                    <img src="${car.imagem}" alt="${car.modelo}" class="w-full h-full object-cover">
                    ${car.tag ? `<span class="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">${car.tag}</span>` : ''}
                </div>
                <div class="p-6 flex flex-col flex-grow">
                    <div class="flex justify-between items-start mb-2">
                        <h3 class="text-lg font-bold text-slate-800 leading-tight">${car.modelo}</h3>
                        <div class="text-right">
                            <span class="text-xs text-slate-400 block font-medium uppercase">A partir de</span>
                            <span class="text-blue-600 font-bold text-xl">R$ ${car.preco}</span>
                        </div>
                    </div>
                    <p class="text-xs text-slate-500 mb-4 font-medium italic">Ano ${car.ano} • Cap. ${car.capacidade} • ${car.medidas}</p>
                    
                    <div class="grid grid-cols-2 gap-2 text-[11px] text-slate-600 mb-6 font-semibold">
                        <span class="bg-slate-50 p-2 rounded-lg flex items-center gap-2">
                            <i class="fas fa-check-circle text-blue-500"></i> Homologado
                        </span>
                        <span class="bg-slate-50 p-2 rounded-lg flex items-center gap-2">
                            <i class="fas fa-shield-alt text-blue-500"></i> Garantia Total
                        </span>
                    </div>

                    <a href="https://wa.me/5511999999999?text=Olá! Gostaria de um orçamento para o modelo: ${car.modelo}" 
                       target="_blank"
                       class="mt-auto w-full py-3 bg-blue-50 text-blue-700 font-bold rounded-xl hover:bg-blue-600 hover:text-white transition-all text-center flex items-center justify-center gap-2">
                        <i class="fab fa-whatsapp"></i> Consultar agora
                    </a>
                </div>
            </div>
        `;
        carGrid.innerHTML += card;
    });
}

/**
 * Filtra os carros por categoria e atualiza a UI dos botões
 */
function filterCars(category) {
    // Atualiza botões
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.classList.remove('bg-blue-600', 'text-white', 'active');
        btn.classList.add('bg-white', 'text-slate-600', 'border-slate-200');
    });

    // Destaca botão clicado
    const clickedBtn = event.currentTarget;
    clickedBtn.classList.remove('bg-white', 'text-slate-600', 'border-slate-200');
    clickedBtn.classList.add('bg-blue-600', 'text-white', 'active');

    // Filtra dados
    if(category === 'todos') {
        renderCars(carInventory);
    } else {
        const filtered = carInventory.filter(car => car.categoria === category);
        renderCars(filtered);
    }
}

// Inicialização
window.onload = () => {
    renderCars(carInventory);
};