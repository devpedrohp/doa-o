// script.js

// Funções para abrir e fechar modais
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Função para lidar com o envio do formulário
function handleFormSubmit(event, userType) {
    event.preventDefault();
    
    // Coletar dados do formulário
    let userName, userEmail;
    
    if (userType === 'donor') {
        userName = document.getElementById('donorName').value;
        userEmail = document.getElementById('donorEmail').value;
    } else if (userType === 'receiver') {
        userName = document.getElementById('receiverName').value;
        userEmail = document.getElementById('receiverEmail').value;
    } else if (userType === 'transporter') {
        userName = document.getElementById('transporterName').value;
        userEmail = document.getElementById('transporterEmail').value;
    }
    
    // Fechar o modal
    if (userType === 'donor') closeModal('donateModal');
    if (userType === 'receiver') closeModal('receiveModal');
    if (userType === 'transporter') closeModal('transportModal');
    
    // Mostrar dashboard personalizado
    showDashboard(userName, userEmail, userType);
}

// Função para mostrar o dashboard
function showDashboard(name, email, userType) {
    // Atualizar informações do usuário
    document.getElementById('userName').textContent = name;
    document.getElementById('userAvatar').textContent = name.charAt(0);
    
    // Personalizar o dashboard com base no tipo de usuário
    if (userType === 'donor') {
        document.getElementById('dashboardTitle').textContent = 'Painel do Doador';
        document.getElementById('dashboardSubtitle').textContent = 'Acompanhe suas doações e ajude quem mais precisa';
        document.getElementById('contentTitle').textContent = 'Minhas Doações';
        document.getElementById('sectionTitle').textContent = 'Minhas Doações em Andamento';
        document.getElementById('actionButton').innerHTML = '<i class="fas fa-plus"></i> Nova Doação';
    } else if (userType === 'receiver') {
        document.getElementById('dashboardTitle').textContent = 'Painel de Solicitações';
        document.getElementById('dashboardSubtitle').textContent = 'Acompanhe suas solicitações de ajuda';
        document.getElementById('contentTitle').textContent = 'Minhas Solicitações';
        document.getElementById('sectionTitle').textContent = 'Minhas Solicitações em Andamento';
        document.getElementById('actionButton').innerHTML = '<i class="fas fa-plus"></i> Nova Solicitação';
    } else if (userType === 'transporter') {
        document.getElementById('dashboardTitle').textContent = 'Painel do Transportador';
        document.getElementById('dashboardSubtitle').textContent = 'Acompanhe suas atividades de transporte';
        document.getElementById('contentTitle').textContent = 'Meus Transportes';
        document.getElementById('sectionTitle').textContent = 'Transportes em Andamento';
        document.getElementById('actionButton').innerHTML = '<i class="fas fa-plus"></i> Nova Disponibilidade';
    }
    
    // Esconder a página inicial e mostrar o dashboard
    document.getElementById('home-page').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
    
    // Mensagem de sucesso
    alert('Cadastro realizado com sucesso! Bem-vindo(a) à plataforma.');
}

// Função para voltar à página inicial
function showHomePage() {
    document.getElementById('dashboard').classList.add('hidden');
    document.getElementById('home-page').classList.remove('hidden');
}

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Fechar modal clicando fora dele
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Adicionar event listeners para os formulários
    const donateForm = document.getElementById('donateForm');
    const receiveForm = document.getElementById('receiveForm');
    const transportForm = document.getElementById('transportForm');
    
    if (donateForm) {
        donateForm.addEventListener('submit', function(e) {
            handleFormSubmit(e, 'donor');
        });
    }
    
    if (receiveForm) {
        receiveForm.addEventListener('submit', function(e) {
            handleFormSubmit(e, 'receiver');
        });
    }
    
    if (transportForm) {
        transportForm.addEventListener('submit', function(e) {
            handleFormSubmit(e, 'transporter');
        });
    }
    
    // Botão de logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showHomePage();
        });
    }
    
    // Botão de ação no dashboard
    const actionButton = document.getElementById('actionButton');
    if (actionButton) {
        actionButton.addEventListener('click', function() {
            const dashboardTitle = document.getElementById('dashboardTitle').textContent;
            
            if (dashboardTitle.includes('Doador')) {
                openModal('donateModal');
            } else if (dashboardTitle.includes('Solicitações')) {
                openModal('receiveModal');
            } else if (dashboardTitle.includes('Transportador')) {
                openModal('transportModal');
            }
        });
    }
    
    // Navegação entre abas do menu lateral
    const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
    if (sidebarLinks.length > 0) {
        sidebarLinks.forEach(item => {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                // Remove a classe active de todos os links
                document.querySelectorAll('.sidebar-menu a').forEach(link => {
                    link.classList.remove('active');
                });
                // Adiciona a classe active ao link clicado
                this.classList.add('active');
            });
        });
    }
    
    // Fechar modal com a tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                if (modal.style.display === 'block') {
                    closeModal(modal.id);
                }
            });
        }
    });
});

// Funções auxiliares para validação
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\-\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// Exportar funções para uso global (se necessário)
window.openModal = openModal;
window.closeModal = closeModal;
window.handleFormSubmit = handleFormSubmit;
window.showHomePage = showHomePage;