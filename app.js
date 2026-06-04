function getDefaultNotifications() {
    return [
        {
            id: 'notice-1',
            title: 'Ronda vecinal programada',
            body: 'Hoy a las 7:30 PM se reunira el grupo de vigilancia en el parque principal.',
            time: 'Hoy 18:00',
            level: 'info'
        },
        {
            id: 'notice-2',
            title: 'Luminaria reportada',
            body: 'Se registro una falla de alumbrado en la colonia Centro y ya fue enviada a revision.',
            time: 'Hoy 16:20',
            level: 'warning'
        },
        {
            id: 'notice-3',
            title: 'Jornada de limpieza',
            body: 'Este sabado habra actividad comunitaria para limpieza y reciclaje.',
            time: 'Ayer 20:10',
            level: 'success'
        }
    ];
}

function getDefaultIncidents() {
    return [
        {
            id: 'inc-1',
            title: 'Basura acumulada',
            type: 'Limpieza',
            zone: 'Malecón Costero',
            status: 'Pendiente',
            date: '01/06/2026',
            description: 'Se reportaron bolsas y residuos acumulados cerca del camellon principal.',
            lat: 18.1456,
            lng: -94.4318,
            emergencyLabel: 'Servicios publicos',
            emergencyNumber: '911'
        },
        {
            id: 'inc-2',
            title: 'Alumbrado publico dañado',
            type: 'Alumbrado',
            zone: 'Av. Universidad',
            status: 'En revision',
            date: '31/05/2026',
            description: 'La luminaria permanece apagada durante la noche y reduce la visibilidad.',
            lat: 18.1349,
            lng: -94.4216,
            emergencyLabel: 'Patrulla preventiva',
            emergencyNumber: '911'
        },
        {
            id: 'inc-3',
            title: 'Calle con bache',
            type: 'Vialidad',
            zone: 'Zona Centro',
            status: 'Atencion en proceso',
            date: '30/05/2026',
            description: 'El bache complica el paso de autos y motocicletas en horas pico.',
            lat: 18.1431,
            lng: -94.4389,
            emergencyLabel: 'Proteccion civil',
            emergencyNumber: '911'
        },
        {
            id: 'inc-4',
            title: 'Alumbrado publico dañado',
            type: 'Alumbrado',
            zone: 'Fovissste 2',
            status: 'Pendiente',
            date: '02/06/2026',
            description: 'Vecinos reportaron una luminaria apagada cerca del acceso principal de Fovissste 2.',
            lat: 18.145325,
            lng: -94.484938,
            emergencyLabel: 'Patrulla preventiva',
            emergencyNumber: '911'
        }
    ];
}

function getDefaultWorkshops() {
    return [];
}

function getDefaultCommunityTasks() {
    return [
        {
            id: 'task-1',
            name: 'Barrer una calle',
            description: 'Ayuda a mantener limpia una calle de tu colonia.',
            points: 20
        },
        {
            id: 'task-2',
            name: 'Recoger basura durante 1 hora',
            description: 'Dedica una hora a recoger basura en tu colonia.',
            points: 40
        },
        {
            id: 'task-3',
            name: 'Limpiar un parque pequeno',
            description: 'Apoya en la limpieza y mantenimiento de un parque cercano.',
            points: 50
        },
        {
            id: 'task-4',
            name: 'Pintar una banca',
            description: 'Mejora un espacio publico pintando una banca comunitaria.',
            points: 60
        },
        {
            id: 'task-5',
            name: 'Apoyar en evento comunitario',
            description: 'Participa ayudando en una actividad o evento de la colonia.',
            points: 80
        }
    ];
}

function getDefaultRewards() {
    return [
        { id: 'reward-1', name: 'Chicle', description: 'Recompensa rapida para un canje sencillo.', cost: 5, icon: '🍬' },
        { id: 'reward-2', name: 'Borrador', description: 'Util para la escuela y talleres.', cost: 5, icon: '🩹' },
        { id: 'reward-3', name: 'Lapiz', description: 'Ideal para tareas, talleres y apuntes.', cost: 8, icon: '✏️' },
        { id: 'reward-4', name: 'Botella de agua', description: 'Perfecta para jornadas y actividades comunitarias.', cost: 12, icon: '💧' },
        { id: 'reward-5', name: 'Chocolate', description: 'Premio dulce por tu participacion.', cost: 12, icon: '🍫' },
        { id: 'reward-6', name: 'Galletas', description: 'Snack para disfrutar despues de colaborar.', cost: 15, icon: '🍪' },
        { id: 'reward-7', name: 'Pan dulce', description: 'Disponible en tiendas participantes.', cost: 15, icon: '🥐' },
        { id: 'reward-8', name: 'Jugo', description: 'Bebida para canjear con tus puntos.', cost: 18, icon: '🧃' },
        { id: 'reward-9', name: 'Papas fritas pequenas', description: 'Botana clasica para recompensa rapida.', cost: 18, icon: '🍟' },
        { id: 'reward-10', name: 'Refresco', description: 'Canje disponible en tu tienda participante.', cost: 20, icon: '🥤' },
        { id: 'reward-11', name: 'Bolsa de frituras grande', description: 'Una recompensa grande por tu esfuerzo.', cost: 30, icon: '🍿' },
        { id: 'reward-12', name: 'Cuaderno', description: 'Muy util para escuela, talleres o anotaciones.', cost: 35, icon: '📓' }
    ];
}

function getDefaultCommunityInfo() {
    return {
        spotlightTitle: 'Actividad de la semana',
        spotlightBody: 'El dueño puede actualizar esta informacion para mantener a la colonia al tanto.',
        zoneStatus: 'Moderado',
        zoneAdvice: 'Se recomienda transitar por las avenidas principales despues de las 8 PM.'
    };
}

function getDefaultNews() {
    return [
        {
            id: 'news-1',
            title: 'Jornada comunitaria este fin de semana',
            body: 'El comite invita a participar en la limpieza del parque y areas comunes el sabado por la mañana.',
            category: 'Comunidad',
            date: '01/06/2026'
        },
        {
            id: 'news-2',
            title: 'Nueva ruta de vigilancia vecinal',
            body: 'Se actualizaron los recorridos nocturnos para reforzar la seguridad en calles principales.',
            category: 'Seguridad',
            date: '31/05/2026'
        }
    ];
}

// State
const state = {
    points: 0,
    currentView: 'home',
    gameActive: false,
    profile: {
        name: 'Invitado',
        email: '',
        phone: '',
        photo: '',
        colonia: 'Centro',
        loggedIn: false,
        memberSince: '',
        role: 'neighbor',
        firebaseUid: ''
    },
    redemptionHistory: [],
    storesByColony: {
        Centro: ['Mini Super Centro', 'Tienda La Esquina', 'Abarrotes Hidalgo'],
        'Fovissste 2': ['Miscelanea Fovissste 2', 'Abarrotes Los Pinos', 'Tienda San Martin Fovissste'],
        Petrolera: ['Supercito Petrolera', 'Tienda San Martin', 'Miscelanea Los Pinos'],
        Paraiso: ['Abarrotes Paraiso', 'La Esquina Verde', 'Mini Market Paraiso'],
        TeresaMorales: ['Tienda Teresa', 'Abarrotes Morales', 'Super Colonia'],
        PuertoMexico: ['Mini Super Puerto', 'Abarrotes del Malecon', 'Tienda Faro']
    },
    notifications: getDefaultNotifications(),
    incidents: getDefaultIncidents(),
    workshops: getDefaultWorkshops(),
    communityTasks: getDefaultCommunityTasks(),
    rewards: getDefaultRewards(),
    communityInfo: getDefaultCommunityInfo(),
    news: getDefaultNews(),
    comments: [],
    memberPoints: [],
    flashMessage: null,
    selectedIncidentId: 'inc-1',
    editingIncidentId: '',
    editingNotificationId: '',
    editingNewsId: '',
    pendingIncidentLocation: null,
    incidentFilters: {
        type: 'Todos',
        status: 'Todos'
    },
    evidenceHistory: [],
    questions: [
        {
            question: "¿Qué debes hacer si presencias un acto de violencia en la comunidad?",
            options: [
                "Intervenir físicamente de inmediato",
                "Llamar a las autoridades y buscar un lugar seguro",
                "Ignorarlo y seguir caminando",
                "Grabar un video y subirlo a redes sociales primero"
            ],
            correct: 1,
            points: 50
        },
        {
            question: "¿Cuál es un número de emergencia común?",
            options: [
                "123",
                "911",
                "555",
                "000"
            ],
            correct: 1,
            points: 20
        },
        {
            question: "¿Qué es un 'Sendero Seguro'?",
            options: [
                "Un camino con iluminación y vigilancia para transitar",
                "Un atajo por un callejón oscuro",
                "Una aplicación de mapas",
                "Un juego de mesa"
            ],
            correct: 0,
            points: 30
        },
        {
            question: "¿Cómo podemos prevenir inundaciones en nuestra colonia?",
            options: [
                "Tirando basura en las alcantarillas",
                "Barriendo la calle y no tirando basura",
                "Tapando los desagües",
                "Cortando todos los árboles"
            ],
            correct: 1,
            points: 40
        },
        {
            question: "¿Qué hacer si ves a un vecino sospechoso intentando abrir una casa?",
            options: [
                "Gritarle desde lejos",
                "Llamar a la policía (911) discretamente",
                "Ir a enfrentarlo",
                "Publicarlo en Facebook antes de hacer nada"
            ],
            correct: 1,
            points: 60
        },
        {
            question: "¿Cuál es la mejor forma de organizar la seguridad vecinal?",
            options: [
                "Armarse cada uno por su cuenta",
                "Crear un grupo de WhatsApp vecinal y conocerse",
                "Construir muros gigantes",
                "No hablar con nadie"
            ],
            correct: 1,
            points: 50
        },
        {
            question: "¿Qué hacer en caso de sismo?",
            options: [
                "Correr y empujar",
                "Mantener la calma y ubicarse en zonas de seguridad",
                "Usar el elevador",
                "Gritar fuerte"
            ],
            correct: 1,
            points: 30
        },
        {
            question: "¿Por qué es importante el reciclaje en la comunidad?",
            options: [
                "Para que se vea bonito",
                "Reduce la basura y contaminación en nuestras calles",
                "No sirve de nada",
                "Para ganar dinero fácil"
            ],
            correct: 1,
            points: 25
        },
        {
            question: "¿Qué es la violencia intrafamiliar?",
            options: [
                "Discutir sobre fútbol",
                "Cualquier tipo de abuso de poder de parte de un miembro de la familia sobre otro",
                "Jugar brusco",
                "No saludar al tío"
            ],
            correct: 1,
            points: 40
        },
        {
            question: "¿A dónde acudir si sufres de ansiedad severa?",
            options: [
                "A la tienda",
                "Al centro comunitario para apoyo psicológico",
                "A un bar",
                "A dormir"
            ],
            correct: 1,
            points: 35
        }
    ]
};

// DOM Elements
const mainContent = document.getElementById('main-content');
const pointsDisplay = document.getElementById('points-display');
const navButtons = document.querySelectorAll('.nav-btn');
const incidentMapState = {
    map: null,
    markerLayer: null,
    pendingMarker: null,
    lastCenter: null,
    lastZoom: null
};
const cloudSyncState = {
    enabled: false,
    db: null,
    unsubscribe: null,
    applyingRemoteData: false,
    saveTimeout: null
};
const firebaseServiceState = {
    app: null,
    auth: null,
    authListenerBound: false,
    authReady: false,
    pendingAccessContext: null
};
const CLOUD_DOCUMENT_ID = 'community-shared-state';

const MAP_DEFAULT_CENTER = [18.1423, -94.4455];
const MAP_DEFAULT_ZOOM = 13;

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    loadPoints();
    loadProfile();
    prepareAccessSession();
    loadRedemptionHistory();
    loadCommunityData();
    loadThemePreference();
    ensureCurrentMemberRecord();
    initializeFirebaseServices();
    renderView('home');
    setupNavigation();
    setupChat();
    setupSplash();
    registerServiceWorker();
    initializeCloudSync();
});

// Service Worker Registration
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker registrado', reg))
            .catch(err => console.log('Error registro SW', err));
    }
}

function setupSplash() {
    const splash = document.getElementById('splash-screen');

    if (state.profile.loggedIn) {
        hideStartupAccess();
        return;
    }

    showStartupAccess();
    toggleAccessCodeFields('startup');
}

// Navigation Logic
function setupNavigation() {
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.target;
            
            // Update UI
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            renderView(target);
        });
    });
}

// Render Views
function renderView(viewName) {
    state.currentView = viewName;
    mainContent.innerHTML = ''; // Clear content

    switch(viewName) {
        case 'home':
            renderHome();
            break;
        case 'workshops':
            renderWorkshops();
            break;
        case 'games':
            renderGames();
            break;
        case 'info':
            renderInfo();
            initializeIncidentMap();
            break;
        case 'profile':
            renderProfile();
            break;
        default:
            renderHome();
    }
}

// Views Implementation
function renderHome() {
    const activeIncidents = getActiveIncidents();
    const latestNotifications = state.notifications.slice(0, 2);
    const latestNews = state.news.slice(0, 3);
    const communityProgress = getCommunityProgress();
    const incidentSummary = getIncidentTypeSummary(activeIncidents);
    const highlightedAlert = state.notifications[0];
    const roleLabel = getRoleLabel(state.profile.role);
    const flashMessage = state.flashMessage;

    const html = `
        ${flashMessage ? `<div class="feedback-msg show ${flashMessage.type === 'success' ? 'feedback-success' : 'feedback-error'}">${flashMessage.message}</div>` : ''}
        <div class="card">
            <h2>Bienvenido al Centro Comunitario</h2>
            <p>Tu espacio seguro para aprender, crecer y proteger nuestra comunidad.</p>
            <p class="welcome-user">Hola, <strong>${state.profile.name}</strong> de la colonia <strong>${state.profile.colonia}</strong>.</p>
            <span class="role-chip ${state.profile.role}">${roleLabel}</span>
        </div>
        
        <div class="card">
            <h3>📢 Novedades</h3>
            <strong>${state.communityInfo.spotlightTitle}</strong>
            <p>${state.communityInfo.spotlightBody}</p>
            <button class="btn" onclick="document.querySelector('[data-target=workshops]').click()">Ver Talleres</button>
        </div>

        <div class="card">
            <h3>📰 Noticias de la Colonia</h3>
            ${latestNews.length ? latestNews.map((item) => `
                <div class="history-item">
                    <strong>${item.title}</strong>
                    <small>${item.category} | ${item.date}</small>
                    <p>${item.body}</p>
                </div>
            `).join('') : '<p class="empty-history">Aun no hay noticias publicadas.</p>'}
        </div>

        <div class="card">
            <h3>📍 Resumen de la Colonia</h3>
            <div class="summary-grid">
                <div class="summary-pill">
                    <strong>${activeIncidents.length}</strong>
                    <span>Incidencias activas</span>
                </div>
                <div class="summary-pill">
                    <strong>${state.notifications.length}</strong>
                    <span>Alertas recientes</span>
                </div>
            </div>
            <div class="progress-block">
                <div class="progress-label">
                    <span>Avance comunitario</span>
                    <strong>${communityProgress}%</strong>
                </div>
                <div class="progress-track">
                    <div class="progress-fill" style="width: ${communityProgress}%;"></div>
                </div>
            </div>
            <div class="colony-summary-detail">
                <h4>Tipos de incidencias detectadas</h4>
                ${incidentSummary.length ? incidentSummary.map((item) => `
                    <div class="summary-detail-item">
                        <span>${item.icon} ${item.label}</span>
                        <strong>${item.count}</strong>
                    </div>
                `).join('') : '<p class="empty-history">No hay incidencias activas en este momento.</p>'}
            </div>
            ${highlightedAlert ? `
                <div class="colony-alert-highlight ${highlightedAlert.level}">
                    <small>Alerta destacada</small>
                    <strong>${highlightedAlert.title}</strong>
                    <p>${highlightedAlert.body}</p>
                </div>
            ` : ''}
            <button class="btn btn-secondary" onclick="document.querySelector('[data-target=info]').click()">Ver mapa y alertas</button>
        </div>

        <div class="card">
            <h3>🔔 Alertas Recientes</h3>
            ${latestNotifications.map((notification) => `
                <div class="notice-item ${notification.level}">
                    <div>
                        <strong>${notification.title}</strong>
                        <p>${notification.body}</p>
                    </div>
                    <small>${notification.time}</small>
                </div>
            `).join('')}
        </div>

        <div class="card alert-card">
            <h3>⚠️ Estado de la Zona</h3>
            <p><strong>Nivel de Seguridad:</strong> ${state.communityInfo.zoneStatus}</p>
            <p>${state.communityInfo.zoneAdvice}</p>
        </div>
    `;
    mainContent.innerHTML = html;
    state.flashMessage = null;
}

function renderWorkshops() {
    const canManage = canManageContent();
    const workshopsHtml = state.workshops.length
        ? state.workshops.map((workshop) => `
            <div class="workshop-item">
                <div>
                    <h4>${workshop.title}</h4>
                    <p>${workshop.description}</p>
                    <small>${workshop.facilitator}</small>
                </div>
                <div class="workshop-meta">
                    <span class="workshop-time">${workshop.schedule}</span>
                    ${canManage ? `<button class="text-btn delete-btn" onclick="deleteWorkshop('${workshop.id}')">Eliminar</button>` : ''}
                </div>
            </div>
        `).join('')
        : '<div class="empty-state-card"><strong>No hay talleres publicados todavia.</strong><p>El comite o el dueño pueden agregarlos desde esta misma seccion.</p></div>';

    const managementHtml = canManage ? `
        <div class="card">
            <h3>🛠️ Gestion de Talleres</h3>
            <p>Publica nuevos talleres para que los vecinos vean la informacion actualizada.</p>
            <label class="form-label" for="workshop-title">Titulo del taller</label>
            <input id="workshop-title" class="profile-input" type="text" placeholder="Ej. Cultura de paz y respeto">

            <label class="form-label" for="workshop-facilitator">Responsable</label>
            <input id="workshop-facilitator" class="profile-input" type="text" placeholder="Ej. Comite de convivencia">

            <label class="form-label" for="workshop-schedule">Horario</label>
            <input id="workshop-schedule" class="profile-input" type="text" placeholder="Ej. Sab 10:00">

            <label class="form-label" for="workshop-description">Descripcion</label>
            <textarea id="workshop-description" class="profile-input form-textarea" placeholder="Describe el objetivo del taller"></textarea>

            <button class="btn" onclick="addWorkshop()">Guardar taller</button>
            <div id="workshop-feedback" class="feedback-msg"></div>
        </div>
    ` : '';

    const html = `
        <div class="card">
            <h2>🧠 Talleres y Comunidad</h2>
            <p>Este apartado se mantiene abierto para que el dueño y el comite publiquen y gestionen los talleres de la colonia.</p>
        </div>

        <div class="card">
            <h3>Talleres Publicados</h3>
            ${workshopsHtml}
        </div>

        ${managementHtml}
    `;
    mainContent.innerHTML = html;
}

function renderGames() {
    // Check if games are allowed (simulation of "certain hours")
    const hour = new Date().getHours();
    const isGameTime = true; // For demo purposes, always true. In real app: (hour >= 14 && hour <= 20);

    if (!isGameTime) {
        mainContent.innerHTML = `
            <div class="card">
                <h2>🎮 Minijuegos</h2>
                <p>Los minijuegos solo están disponibles de 2 PM a 8 PM.</p>
                <p>¡Vuelve más tarde para ganar puntos!</p>
            </div>
        `;
        return;
    }

    const nearbyStores = getNearbyStores();
    const canManage = canManageContent();
    const isNeighbor = isNeighborRole();
    const evidenceHistoryHtml = state.evidenceHistory.length
        ? state.evidenceHistory.map((item) => `
            <div class="history-item">
                <strong>${item.task}</strong>
                <small>${item.fileName}</small>
                <small>${item.status} | +${item.points} pts | ${item.date}</small>
            </div>
        `).join('')
        : '<p class="empty-history">Aun no has enviado evidencias comunitarias.</p>';

    const tasksHtml = state.communityTasks.length
        ? state.communityTasks.map((task) => `
            <div class="mission-item">
                <div class="mission-info">
                    <h4>${getTaskIcon(task.name)} ${task.name}</h4>
                    <p>${task.description}</p>
                </div>
                <div class="management-actions">
                    <button class="btn btn-mission" onclick="completeMission('${task.name}', ${task.points})">
                        <span>📷 Enviar Foto</span>
                        <span class="badge">+${task.points} pts</span>
                    </button>
                    ${canManage ? `<button class="text-btn delete-btn" onclick="deleteCommunityTask('${task.id}')">Eliminar</button>` : ''}
                </div>
            </div>
        `).join('')
        : '<div class="empty-state-card"><strong>No hay trabajos publicados.</strong><p>El comite puede agregar nuevos trabajos comunitarios.</p></div>';

    const rewardsHtml = state.rewards.length
        ? state.rewards.map((reward) => `
            <div class="reward-item">
                <div>
                    <strong>${reward.icon} ${reward.name}</strong>
                    <p>${reward.description}</p>
                </div>
                <div class="reward-actions">
                    <span class="price-tag">${reward.cost} pts</span>
                    ${isNeighbor ? `<button class="btn reward-btn" onclick="redeemReward('${reward.name}', ${reward.cost})">Canjear</button>` : `<span class="role-note">Solo vecino</span>`}
                    ${canManage ? `<button class="text-btn delete-btn" onclick="deleteRewardItem('${reward.id}')">Eliminar</button>` : ''}
                </div>
            </div>
        `).join('')
        : '<div class="empty-state-card"><strong>No hay recompensas publicadas.</strong><p>El comite puede cargar recompensas nuevas para los vecinos.</p></div>';

    const managementHtml = canManage ? `
        <div class="card">
            <h3>🛠️ Gestion de Trabajos</h3>
            <p>Agrega nuevas tareas para que los vecinos puedan subir evidencias y ganar puntos.</p>
            <label class="form-label" for="task-name">Nombre del trabajo</label>
            <input id="task-name" class="profile-input" type="text" placeholder="Ej. Plantar arboles en el parque">

            <label class="form-label" for="task-points">Puntos</label>
            <input id="task-points" class="profile-input" type="number" min="1" placeholder="Ej. 25">

            <label class="form-label" for="task-description">Descripcion</label>
            <textarea id="task-description" class="profile-input form-textarea" placeholder="Explica que debe hacer el vecino"></textarea>

            <button class="btn" onclick="addCommunityTask()">Guardar trabajo</button>
            <div id="task-feedback" class="feedback-msg"></div>

            <div class="management-list">
                ${state.communityTasks.length ? state.communityTasks.map((task) => `
                    <div class="management-list-item">
                        <div>
                            <strong>${task.name}</strong>
                            <small>${task.points} pts | ${task.description}</small>
                        </div>
                        <div class="management-actions">
                            <button class="text-btn delete-btn" onclick="deleteCommunityTask('${task.id}')">Quitar</button>
                        </div>
                    </div>
                `).join('') : '<p class="empty-history">No hay trabajos publicados.</p>'}
            </div>
        </div>

        <div class="card">
            <h3>🎁 Gestion de Recompensas</h3>
            <p>Publica nuevas recompensas para que los vecinos canjeen sus puntos.</p>
            <label class="form-label" for="reward-name">Nombre de la recompensa</label>
            <input id="reward-name" class="profile-input" type="text" placeholder="Ej. Mochila escolar">

            <label class="form-label" for="reward-icon">Icono</label>
            <input id="reward-icon" class="profile-input" type="text" placeholder="Ej. 🎒">

            <label class="form-label" for="reward-cost">Costo en puntos</label>
            <input id="reward-cost" class="profile-input" type="number" min="1" placeholder="Ej. 45">

            <label class="form-label" for="reward-description">Descripcion</label>
            <textarea id="reward-description" class="profile-input form-textarea" placeholder="Describe la recompensa"></textarea>

            <button class="btn" onclick="addRewardItem()">Guardar recompensa</button>
            <div id="reward-feedback" class="feedback-msg"></div>

            <div class="management-list">
                ${state.rewards.length ? state.rewards.map((reward) => `
                    <div class="management-list-item">
                        <div>
                            <strong>${reward.icon} ${reward.name}</strong>
                            <small>${reward.cost} pts | ${reward.description}</small>
                        </div>
                        <div class="management-actions">
                            <button class="text-btn delete-btn" onclick="deleteRewardItem('${reward.id}')">Quitar</button>
                        </div>
                    </div>
                `).join('') : '<p class="empty-history">No hay recompensas publicadas.</p>'}
            </div>
        </div>
    ` : '';

    const html = `
        <div class="card">
            <h2>🎮 Zona de Puntos</h2>
            <p>${isNeighbor ? 'Participa en actividades para mejorar tu comunidad y gana recompensas.' : 'Desde este acceso puedes administrar los trabajos y las recompensas de la colonia.'}</p>
            <p>Tus puntos actuales: <strong>${state.points}</strong></p>
            <p class="welcome-user">Canje habilitado para la colonia <strong>${state.profile.colonia}</strong>.</p>
            <span class="role-chip ${state.profile.role}">${getRoleLabel(state.profile.role)}</span>
        </div>

        ${canManage ? managementHtml : ''}

        ${isNeighbor ? `
            <div class="card" id="missions-container">
                <h3>🏘️ Misiones de Colonia</h3>
                <p>Realiza trabajos comunitarios y gana puntos para canjear recompensas.</p>
                ${tasksHtml}
            </div>

            <div class="card">
                <h3>🧾 Historial de Evidencias</h3>
                ${evidenceHistoryHtml}
            </div>

            <div class="card" id="game-container">
                <h3>🧠 Quiz de Seguridad</h3>
                <p>Demuestra tus conocimientos cívicos.</p>
                <button class="btn btn-secondary" onclick="startQuiz()">Comenzar Quiz</button>
            </div>

            <div class="card">
                <h3>🏆 Recompensas</h3>
                <p>Sube evidencia validada para ganar puntos reales y despues canjealos en tu tienda cercana.</p>
                <p class="redeem-note">
                    ℹ️ <strong>Validacion obligatoria:</strong> los puntos solo se suman despues de subir evidencia, para evitar canjes gratis.
                </p>
                <div class="reward-evidence-panel">
                    <h4>📸 Subir Evidencia Para Canjear</h4>
                    <p>Selecciona el trabajo realizado, sube una foto o archivo y espera la validacion para recibir puntos.</p>

                    <label class="form-label" for="evidence-task">Actividad realizada</label>
                    <select id="evidence-task" class="profile-input">
                        ${state.communityTasks.map((task) => `
                            <option value="${task.name}|${task.points}">${task.name} (+${task.points} pts)</option>
                        `).join('')}
                    </select>

                    <label class="form-label" for="evidence-note">Descripcion</label>
                    <textarea id="evidence-note" class="profile-input form-textarea" placeholder="Describe lo que hiciste y en que zona ayudaste"></textarea>

                    <label class="form-label" for="evidence-file">Archivo o foto</label>
                    <input id="evidence-file" class="profile-input" type="file" accept="image/*,.pdf">

                    <button id="submit-evidence-btn" class="btn" onclick="submitEvidence()">Enviar evidencia</button>
                    <div id="evidence-feedback" class="feedback-msg"></div>
                </div>
                <p class="redeem-note">
                    ℹ️ <strong>Canje local:</strong> tus recompensas se recogen en la tienda participante mas cercana de tu colonia.
                </p>
                ${rewardsHtml}
                <div class="nearby-store-card">
                    <h4>📍 Tiendas cercanas para canjear</h4>
                    ${nearbyStores.map((store, index) => `
                        <div class="store-item">
                            <span>${store}</span>
                            <small>${index === 0 ? `Sucursal principal en ${state.profile.colonia}` : `Tienda participante en ${state.profile.colonia}`}</small>
                        </div>
                    `).join('')}
                </div>
                <div id="redeem-feedback" class="feedback-msg"></div>
            </div>
        ` : ''}
    `;
    mainContent.innerHTML = html;
}

function renderProfile() {
    const historyHtml = state.redemptionHistory.length
        ? state.redemptionHistory.map((item) => `
            <div class="history-item">
                <strong>${item.reward}</strong>
                <small>${item.store}</small>
                <small>${item.code} | ${item.date}</small>
            </div>
        `).join('')
        : '<p class="empty-history">Aun no tienes canjes registrados.</p>';

    const memberSince = state.profile.memberSince || new Date().toLocaleDateString('es-MX');
    const roleLabel = getRoleLabel(state.profile.role);
    const accessHtml = state.profile.loggedIn
        ? `
            <div class="card">
                <h3>Sesion Activa</h3>
                <div class="auth-status-card">
                    ${getProfileAvatarHtml('auth-avatar')}
                    <div class="auth-status-info">
                        <strong>${state.profile.name}</strong>
                        <small>${state.profile.email || 'Sin correo registrado'}</small>
                        <small>Miembro desde ${memberSince}</small>
                    </div>
                </div>
                <div class="role-row">
                    <span>Acceso actual</span>
                    <span class="role-chip ${state.profile.role}">${roleLabel}</span>
                </div>
                <button class="btn btn-secondary" onclick="logoutUserProfile()">Cerrar sesion</button>
                <div id="auth-feedback" class="feedback-msg"></div>
            </div>
        `
        : `
            <div class="card">
                <h3>Acceso a la Comunidad</h3>
                <p>Selecciona el tipo de acceso para entrar como dueño, comite o vecino.</p>

                <label class="form-label" for="auth-name">Nombre completo</label>
                <input id="auth-name" class="profile-input" type="text" placeholder="Escribe tu nombre completo">

                <label class="form-label" for="auth-email">Correo electronico</label>
                <input id="auth-email" class="profile-input" type="email" placeholder="nombre@correo.com">

                <label class="form-label" for="auth-role">Tipo de acceso</label>
                <select id="auth-role" class="profile-input" onchange="toggleAccessCodeFields('auth')">
                    <option value="neighbor">Vecino</option>
                    <option value="committee">Comite</option>
                    <option value="owner">Dueño</option>
                </select>

                <label class="form-label" for="auth-password">Contraseña</label>
                <input id="auth-password" class="profile-input" type="password" placeholder="Minimo 6 caracteres">

                <div id="auth-access-code-group" class="access-code-group hidden-access-code">
                    <label class="form-label" for="auth-access-code">Clave de acceso especial</label>
                    <input id="auth-access-code" class="profile-input" type="password" placeholder="Ingresa tu clave de acceso">
                </div>

                <div class="action-row">
                    <button class="btn" onclick="loginUserProfile()">Iniciar sesion</button>
                    <button class="btn btn-secondary compact-btn" onclick="registerUserProfile()">Registrarse</button>
                </div>
                <div id="auth-feedback" class="feedback-msg"></div>
            </div>
        `;

    const ownerPanelHtml = isOwnerRole() ? `
        <div class="card">
            <h3>👑 Panel del Dueño</h3>
            <p>Actualiza la informacion principal de la aplicacion y la comunicacion general de la colonia.</p>

            <label class="form-label" for="owner-spotlight-title">Titulo de novedades</label>
            <input id="owner-spotlight-title" class="profile-input" type="text" value="${state.communityInfo.spotlightTitle}" placeholder="Ej. Actividad de la semana">

            <label class="form-label" for="owner-spotlight-body">Mensaje principal</label>
            <textarea id="owner-spotlight-body" class="profile-input form-textarea" placeholder="Mensaje principal para el inicio">${state.communityInfo.spotlightBody}</textarea>

            <label class="form-label" for="owner-zone-status">Estado de la zona</label>
            <input id="owner-zone-status" class="profile-input" type="text" value="${state.communityInfo.zoneStatus}" placeholder="Ej. Moderado">

            <label class="form-label" for="owner-zone-advice">Recomendacion</label>
            <textarea id="owner-zone-advice" class="profile-input form-textarea" placeholder="Consejo principal para vecinos">${state.communityInfo.zoneAdvice}</textarea>

            <button class="btn" onclick="saveOwnerInfo()">Guardar informacion</button>
            <div id="owner-feedback" class="feedback-msg"></div>
        </div>
    ` : '';

    const adminPanelHtml = canManageContent() ? `
        <div class="card">
            <h3>🛡️ Panel de Administrador</h3>
            <p>Desde aqui puedes gestionar noticias, avisos, reportes, comentarios y puntos sin volver a subir la app.</p>
            <p class="panel-note">Sincronizacion: <strong>${getCloudSyncLabel()}</strong></p>

            <label class="form-label" for="admin-news-title">Titulo de noticia</label>
            <input id="admin-news-title" class="profile-input" type="text" value="${state.editingNewsId ? (state.news.find((item) => item.id === state.editingNewsId)?.title || '') : ''}" placeholder="Ej. Reunion vecinal">

            <label class="form-label" for="admin-news-category">Categoria</label>
            <input id="admin-news-category" class="profile-input" type="text" value="${state.editingNewsId ? (state.news.find((item) => item.id === state.editingNewsId)?.category || '') : ''}" placeholder="Ej. Seguridad">

            <label class="form-label" for="admin-news-body">Contenido</label>
            <textarea id="admin-news-body" class="profile-input form-textarea" placeholder="Escribe la noticia para la colonia">${state.editingNewsId ? (state.news.find((item) => item.id === state.editingNewsId)?.body || '') : ''}</textarea>

            <div class="action-row">
                <button class="btn" onclick="saveNewsArticle()">${state.editingNewsId ? 'Guardar noticia' : 'Publicar noticia'}</button>
                ${state.editingNewsId ? '<button class="btn btn-secondary compact-btn" onclick="cancelNewsEdit()">Cancelar</button>' : ''}
            </div>
            <div id="admin-news-feedback" class="feedback-msg"></div>

            <div class="management-list">
                ${state.news.length ? state.news.map((item) => `
                    <div class="management-list-item">
                        <div>
                            <strong>${item.title}</strong>
                            <small>${item.category} | ${item.date}</small>
                        </div>
                        <div class="management-actions">
                            <button class="text-btn" onclick="editNewsArticle('${item.id}')">Editar</button>
                            <button class="text-btn delete-btn" onclick="deleteNewsArticle('${item.id}')">Eliminar</button>
                        </div>
                    </div>
                `).join('') : '<p class="empty-history">Aun no hay noticias registradas.</p>'}
            </div>
        </div>

        <div class="card">
            <h3>🔔 Avisos y Reportes</h3>
            <p>Puedes abrir el gestor completo para modificar avisos y reportes en tiempo real.</p>
            <div class="management-list">
                ${state.notifications.slice(0, 4).map((notification) => `
                    <div class="management-list-item">
                        <div>
                            <strong>${notification.title}</strong>
                            <small>${notification.level} | ${notification.time}</small>
                        </div>
                        <div class="management-actions">
                            <button class="text-btn" onclick="openNotificationManager('${notification.id}')">Editar</button>
                            <button class="text-btn delete-btn" onclick="deleteNotification('${notification.id}')">Eliminar</button>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="management-list">
                ${state.incidents.slice(0, 4).map((incident) => `
                    <div class="management-list-item">
                        <div>
                            <strong>${incident.title}</strong>
                            <small>${incident.zone} | ${incident.status}</small>
                        </div>
                        <div class="management-actions">
                            <button class="text-btn" onclick="openIncidentManager('${incident.id}')">Editar</button>
                            <button class="text-btn delete-btn" onclick="deleteIncident('${incident.id}')">Eliminar</button>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="action-row">
                <button class="btn" onclick="setActiveNav('info'); renderView('info')">Abrir gestor de avisos y reportes</button>
            </div>
        </div>

        <div class="card">
            <h3>💬 Moderacion de Comentarios</h3>
            <div class="management-list">
                ${state.comments.length ? state.comments.map((comment) => `
                    <div class="management-list-item">
                        <div>
                            <strong>${comment.author}</strong>
                            <small>${comment.status} | ${comment.date}</small>
                            <small>${getIncidentTitleById(comment.incidentId)}</small>
                        </div>
                        <div class="management-actions">
                            ${comment.status === 'Pendiente' ? `<button class="text-btn" onclick="approveComment('${comment.id}')">Aprobar</button>` : ''}
                            <button class="text-btn delete-btn" onclick="deleteComment('${comment.id}')">Eliminar</button>
                        </div>
                    </div>
                `).join('') : '<p class="empty-history">No hay comentarios todavia.</p>'}
            </div>
        </div>

        <div class="card">
            <h3>⭐ Gestion de Puntos</h3>
            <p>Ajusta los puntos de los vecinos registrados y el cambio se refleja automaticamente.</p>
            <div class="management-list">
                ${state.memberPoints.length ? [...state.memberPoints].sort((a, b) => b.points - a.points).map((member) => `
                    <div class="management-list-item">
                        <div>
                            <strong>${member.name}</strong>
                            <small>${member.email || 'Sin correo'} | ${member.points} pts</small>
                        </div>
                        <div class="management-actions">
                            <button class="text-btn" onclick="adjustMemberPoints('${member.id}', 5)">+5</button>
                            <button class="text-btn" onclick="adjustMemberPoints('${member.id}', 10)">+10</button>
                            <button class="text-btn delete-btn" onclick="adjustMemberPoints('${member.id}', -5)">-5</button>
                        </div>
                    </div>
                `).join('') : '<p class="empty-history">Aun no hay vecinos registrados con puntos.</p>'}
            </div>
            <div id="admin-points-feedback" class="feedback-msg"></div>
        </div>
    ` : '';

    const managerSummaryHtml = canManageContent() ? `
        <div class="card">
            <h3>🧩 Panel de Gestion</h3>
            <p>Desde tu acceso puedes gestionar talleres, trabajos, recompensas e incidencias para la colonia.</p>
            <div class="manager-summary-grid">
                <div class="summary-pill">
                    <strong>${state.workshops.length}</strong>
                    <span>Talleres</span>
                </div>
                <div class="summary-pill">
                    <strong>${state.communityTasks.length}</strong>
                    <span>Trabajos</span>
                </div>
                <div class="summary-pill">
                    <strong>${state.rewards.length}</strong>
                    <span>Recompensas</span>
                </div>
                <div class="summary-pill">
                    <strong>${state.incidents.length}</strong>
                    <span>Incidencias</span>
                </div>
            </div>
        </div>
    ` : '';

    const html = `
        <div class="card">
            <h2>👤 Perfil</h2>
            <p>Personaliza tu experiencia y encuentra tiendas cercanas segun tu colonia.</p>
        </div>

        ${accessHtml}
        ${ownerPanelHtml}
        ${managerSummaryHtml}
        ${adminPanelHtml}

        <div class="card">
            <h3>Datos del usuario</h3>
            <div class="profile-photo-block">
                ${getProfileAvatarHtml('profile-photo-preview')}
                <div class="profile-photo-actions">
                    <label class="form-label" for="profile-photo">Foto de perfil</label>
                    <input id="profile-photo" class="profile-input" type="file" accept="image/*" onchange="handleProfilePhotoChange(event)">
                    <button class="btn btn-secondary compact-btn" type="button" onclick="removeProfilePhoto()">Quitar foto</button>
                </div>
            </div>

            <label class="form-label" for="profile-name">Nombre</label>
            <input id="profile-name" class="profile-input" type="text" value="${state.profile.name === 'Invitado' ? '' : state.profile.name}" placeholder="Escribe tu nombre">

            <label class="form-label" for="profile-email">Correo</label>
            <input id="profile-email" class="profile-input" type="email" value="${state.profile.email || ''}" placeholder="nombre@correo.com">

            <label class="form-label" for="profile-phone">Telefono</label>
            <input id="profile-phone" class="profile-input" type="tel" value="${state.profile.phone || ''}" placeholder="10 digitos">

            <label class="form-label" for="profile-colonia">Colonia</label>
            <select id="profile-colonia" class="profile-input">
                ${Object.keys(state.storesByColony).map((colonia) => `
                    <option value="${colonia}" ${state.profile.colonia === colonia ? 'selected' : ''}>${colonia}</option>
                `).join('')}
            </select>

            <button class="btn" onclick="saveUserProfile()">Guardar perfil</button>
            <div id="profile-feedback" class="feedback-msg"></div>
        </div>

        <div class="card">
            <h3>Tiendas asignadas a tu colonia</h3>
            ${getNearbyStores().map((store) => `
                <div class="store-item">
                    <span>${store}</span>
                    <small>Disponible para canjes en ${state.profile.colonia}</small>
                </div>
            `).join('')}
        </div>

        <div class="card">
            <h3>Configuracion</h3>
            <div class="settings-item">
                <div>
                    <strong>Modo oscuro</strong>
                    <p>Activa un tema mas comodo para usar la aplicacion de noche.</p>
                </div>
                <label class="theme-switch" for="theme-toggle">
                    <input
                        id="theme-toggle"
                        type="checkbox"
                        ${document.body.classList.contains('dark-theme') ? 'checked' : ''}
                        onchange="toggleThemePreference(this.checked)"
                    >
                    <span class="theme-slider"></span>
                </label>
            </div>
        </div>

        <div class="card">
            <h3>Historial de canjes</h3>
            ${historyHtml}
        </div>
    `;
    mainContent.innerHTML = html;

    if (!state.profile.loggedIn) {
        toggleAccessCodeFields('auth');
    }
}

function renderInfo() {
    const filteredIncidents = getFilteredIncidents();
    const selectedIncident = getSelectedIncident(filteredIncidents);
    const notificationsEnabled = areBrowserNotificationsEnabled();
    const hasFilteredResults = filteredIncidents.length > 0;
    const canManage = canManageContent();
    const incidentComments = selectedIncident ? getCommentsForIncident(selectedIncident.id, canManage) : [];
    const editingNotification = state.notifications.find((notification) => notification.id === state.editingNotificationId);
    const editingIncident = state.incidents.find((incident) => incident.id === state.editingIncidentId);
    const editingIncidentType = editingIncident ? editingIncident.type : '';
    const editingIncidentTitle = editingIncident ? editingIncident.title : '';

    const html = `
        <div class="card">
            <h2>ℹ️ Información y Alertas</h2>
            <p>Mantente informado sobre la situacion en tu comunidad.</p>
        </div>

        <div class="card">
            <h3>🔔 Panel de Alertas</h3>
            <p>Notificaciones del navegador: <strong>${notificationsEnabled ? 'activadas' : 'desactivadas'}</strong></p>
            <div class="action-row">
                <button class="btn" onclick="requestAppNotifications()">Activar alertas</button>
                ${canManage ? `<button class="btn btn-secondary compact-btn" onclick="sendCommunityAlert()">Probar alerta</button>` : ''}
            </div>
            <p class="panel-note">${canManage ? 'Como dueño o comite puedes administrar las alertas y los reportes del mapa.' : 'Como vecino solo puedes recibir alertas y consultar la informacion publicada.'}</p>
            <div id="notification-feedback" class="feedback-msg"></div>
            ${state.notifications.map((notification) => `
                <div class="notice-item ${notification.level}">
                    <div>
                        <strong>${notification.title}</strong>
                        <p>${notification.body}</p>
                    </div>
                    <div class="notice-meta">
                        <small>${notification.time}</small>
                        ${canManage ? `
                            <div class="management-actions">
                                <button class="text-btn" onclick="editNotification('${notification.id}')">Editar</button>
                                <button class="text-btn delete-btn" onclick="deleteNotification('${notification.id}')">Eliminar</button>
                            </div>
                        ` : ''}
                    </div>
                </div>
            `).join('')}
        </div>

        <div class="card">
            <h3>🗺️ Mapa de Incidencias</h3>
            <p>Toca un marcador para ver el problema reportado, su fecha y estado. Puedes mover el mapa libremente y solo el dueño o el comite pueden colocar señalamientos como limpieza, alumbrado, vialidad, seguridad, fugas y animales.</p>
            <div class="filter-grid">
                <div>
                    <label class="form-label compact-label" for="incident-filter-type">Tipo</label>
                    <select
                        id="incident-filter-type"
                        class="profile-input"
                        onchange="updateIncidentFilters('type', this.value)"
                    >
                        <option value="Todos" ${state.incidentFilters.type === 'Todos' ? 'selected' : ''}>Todos</option>
                        <option value="Limpieza" ${state.incidentFilters.type === 'Limpieza' ? 'selected' : ''}>Limpieza</option>
                        <option value="Alumbrado" ${state.incidentFilters.type === 'Alumbrado' ? 'selected' : ''}>Alumbrado</option>
                        <option value="Vialidad" ${state.incidentFilters.type === 'Vialidad' ? 'selected' : ''}>Vialidad</option>
                        <option value="Seguridad" ${state.incidentFilters.type === 'Seguridad' ? 'selected' : ''}>Seguridad</option>
                        <option value="Fuga de agua" ${state.incidentFilters.type === 'Fuga de agua' ? 'selected' : ''}>Fuga de agua</option>
                        <option value="Animales" ${state.incidentFilters.type === 'Animales' ? 'selected' : ''}>Animales</option>
                    </select>
                </div>
                <div>
                    <label class="form-label compact-label" for="incident-filter-status">Estado</label>
                    <select
                        id="incident-filter-status"
                        class="profile-input"
                        onchange="updateIncidentFilters('status', this.value)"
                    >
                        <option value="Todos" ${state.incidentFilters.status === 'Todos' ? 'selected' : ''}>Todos</option>
                        <option value="Pendiente" ${state.incidentFilters.status === 'Pendiente' ? 'selected' : ''}>Pendiente</option>
                        <option value="En revision" ${state.incidentFilters.status === 'En revision' ? 'selected' : ''}>En revision</option>
                        <option value="Atencion en proceso" ${state.incidentFilters.status === 'Atencion en proceso' ? 'selected' : ''}>En proceso</option>
                        <option value="Resuelto" ${state.incidentFilters.status === 'Resuelto' ? 'selected' : ''}>Resuelto</option>
                    </select>
                </div>
            </div>
            <div class="filter-summary">
                <span>${filteredIncidents.length} coincidencias</span>
                <button class="text-btn" onclick="resetIncidentFilters()">Limpiar filtros</button>
            </div>
            <div class="map-legend">
                <span class="legend-item"><span class="legend-dot type-cleaning"></span>Limpieza</span>
                <span class="legend-item"><span class="legend-dot type-lighting"></span>Alumbrado</span>
                <span class="legend-item"><span class="legend-dot type-road"></span>Vialidad</span>
                <span class="legend-item"><span class="legend-dot type-security"></span>Seguridad</span>
                <span class="legend-item"><span class="legend-dot type-water"></span>Fuga de agua</span>
                <span class="legend-item"><span class="legend-dot type-animal"></span>Animales</span>
            </div>
            <div class="map-shell">
                <div id="incident-map" class="incident-map" aria-label="Mapa interactivo de incidencias"></div>
            </div>
            <p class="map-note">Los marcadores quedan fijos en su ubicacion real aunque muevas o acerques el mapa.</p>
            <div class="incident-list">
                ${hasFilteredResults ? filteredIncidents.map((incident) => `
                    <button class="incident-list-item ${selectedIncident && incident.id === selectedIncident.id ? 'active' : ''}" onclick="selectIncident('${incident.id}')">
                        <span>${getIncidentIcon(incident.type)} ${incident.title}</span>
                        <small>${incident.status}</small>
                    </button>
                `).join('') : '<p class="empty-history">No hay incidencias con esos filtros.</p>'}
            </div>
        </div>

        <div class="card alert-card">
            <h3>📌 Detalle de la Incidencia</h3>
            ${selectedIncident ? `
            <div class="incident-detail-card">
                <div class="incident-topline">
                    <strong>${selectedIncident.title}</strong>
                    <span class="status-chip ${getIncidentStatusClass(selectedIncident.status)}">${selectedIncident.status}</span>
                </div>
                <p>${selectedIncident.description}</p>
                <div class="detail-grid">
                    <div class="detail-box">
                        <span>Tipo</span>
                        <strong>${selectedIncident.type}</strong>
                    </div>
                    <div class="detail-box">
                        <span>Fecha</span>
                        <strong>${selectedIncident.date}</strong>
                    </div>
                    <div class="detail-box">
                        <span>Zona</span>
                        <strong>${selectedIncident.zone}</strong>
                    </div>
                    <div class="detail-box">
                        <span>Emergencia</span>
                        <strong>${selectedIncident.emergencyLabel}</strong>
                    </div>
                </div>
                <div class="emergency-actions">
                    <a class="action-link" href="tel:${selectedIncident.emergencyNumber}">Llamar ${selectedIncident.emergencyNumber}</a>
                    <a class="action-link secondary" href="tel:065">Ambulancia 065</a>
                    <a class="action-link secondary" href="tel:068">Bomberos 068</a>
                </div>
            </div>
            ` : '<p class="empty-history">Selecciona otra combinacion de filtros para ver detalles.</p>'}
        </div>

        <div class="card">
            <h3>💬 Comentarios del Reporte</h3>
            ${selectedIncident ? `
                <p>Comparte informacion util sobre este reporte. ${canManage ? 'Como administrador puedes moderar todos los comentarios.' : 'Los comentarios de vecinos pasan a revision antes de publicarse.'}</p>
                <label class="form-label" for="incident-comment-input">Comentario</label>
                <textarea id="incident-comment-input" class="profile-input form-textarea" placeholder="Escribe un comentario sobre esta incidencia"></textarea>
                <button class="btn" onclick="submitIncidentComment('${selectedIncident.id}')">Enviar comentario</button>
                <div id="incident-comment-feedback" class="feedback-msg"></div>
                <div class="management-list">
                    ${incidentComments.length ? incidentComments.map((comment) => `
                        <div class="management-list-item">
                            <div>
                                <strong>${comment.author}</strong>
                                <small>${comment.date} | ${comment.status}</small>
                                <small>${comment.message}</small>
                            </div>
                            ${canManage ? `
                                <div class="management-actions">
                                    ${comment.status === 'Pendiente' ? `<button class="text-btn" onclick="approveComment('${comment.id}')">Aprobar</button>` : ''}
                                    <button class="text-btn delete-btn" onclick="deleteComment('${comment.id}')">Eliminar</button>
                                </div>
                            ` : ''}
                        </div>
                    `).join('') : '<p class="empty-history">Aun no hay comentarios publicados para este reporte.</p>'}
                </div>
            ` : '<p class="empty-history">Selecciona una incidencia para ver o comentar el reporte.</p>'}
        </div>

        ${canManage ? `
            <div class="card">
                <h3>✏️ Gestion de Alertas</h3>
                <p>Publica, actualiza o elimina alertas para mantener informados a los vecinos.</p>
                <label class="form-label" for="alert-title">Titulo de la alerta</label>
                <input id="alert-title" class="profile-input" type="text" value="${editingNotification ? editingNotification.title : ''}" placeholder="Ej. Ronda vecinal programada">

                <label class="form-label" for="alert-body">Mensaje</label>
                <textarea id="alert-body" class="profile-input form-textarea" placeholder="Escribe el detalle de la alerta">${editingNotification ? editingNotification.body : ''}</textarea>

                <label class="form-label" for="alert-level">Nivel</label>
                <select id="alert-level" class="profile-input">
                    <option value="info" ${(editingNotification ? editingNotification.level : 'info') === 'info' ? 'selected' : ''}>Informativa</option>
                    <option value="warning" ${(editingNotification ? editingNotification.level : 'info') === 'warning' ? 'selected' : ''}>Advertencia</option>
                    <option value="success" ${(editingNotification ? editingNotification.level : 'info') === 'success' ? 'selected' : ''}>Positiva</option>
                </select>

                <div class="action-row">
                    <button class="btn" onclick="saveNotificationAlert()">${editingNotification ? 'Guardar cambios' : 'Publicar alerta'}</button>
                    ${editingNotification ? `<button class="btn btn-secondary compact-btn" onclick="cancelNotificationEdit()">Cancelar</button>` : ''}
                </div>
                <div id="alert-management-feedback" class="feedback-msg"></div>
            </div>

            <div class="card">
                <h3>📝 Gestion de Incidencias</h3>
                <p>${editingIncident ? 'Edita la incidencia seleccionada y guarda los cambios.' : 'Registra nuevas incidencias y actualiza su seguimiento.'}</p>
                <label class="form-label" for="report-type">Tipo de problema</label>
                <select id="report-type" class="profile-input">
                    <option value="Basura acumulada|Limpieza|Servicios publicos|911" ${editingIncidentTitle === 'Basura acumulada' ? 'selected' : ''}>Basura acumulada</option>
                    <option value="Alumbrado dañado|Alumbrado|Patrulla preventiva|911" ${(editingIncidentType === 'Alumbrado' || editingIncidentTitle === 'Alumbrado dañado' || editingIncidentTitle === 'Alumbrado publico dañado') ? 'selected' : ''}>Alumbrado publico dañado</option>
                    <option value="Calle con problemas|Vialidad|Proteccion civil|911" ${(editingIncidentType === 'Vialidad' || editingIncidentTitle === 'Calle con problemas' || editingIncidentTitle === 'Calle con bache') ? 'selected' : ''}>Calles con problemas</option>
                    <option value="Area que requiere limpieza|Limpieza|Servicios publicos|911" ${editingIncidentTitle === 'Area que requiere limpieza' ? 'selected' : ''}>Area que requiere limpieza</option>
                    <option value="Punto inseguro|Seguridad|Policia municipal|911" ${(editingIncidentType === 'Seguridad' || editingIncidentTitle === 'Punto inseguro') ? 'selected' : ''}>Punto inseguro</option>
                    <option value="Fuga de agua|Fuga de agua|Servicios publicos|911" ${(editingIncidentType === 'Fuga de agua' || editingIncidentTitle === 'Fuga de agua') ? 'selected' : ''}>Fuga de agua</option>
                    <option value="Animales en la calle|Animales|Proteccion animal|911" ${(editingIncidentType === 'Animales' || editingIncidentTitle === 'Animales en la calle') ? 'selected' : ''}>Animales en la calle</option>
                </select>

                <label class="form-label" for="report-zone">Zona</label>
                <input id="report-zone" class="profile-input" type="text" value="${editingIncident ? editingIncident.zone : state.profile.colonia}" placeholder="Ej. Centro">

                <label class="form-label" for="report-status">Estado</label>
                <select id="report-status" class="profile-input">
                    <option value="Pendiente" ${(editingIncident ? editingIncident.status : 'En revision') === 'Pendiente' ? 'selected' : ''}>Pendiente</option>
                    <option value="En revision" ${(editingIncident ? editingIncident.status : 'En revision') === 'En revision' ? 'selected' : ''}>En revision</option>
                    <option value="Atencion en proceso" ${(editingIncident ? editingIncident.status : 'En revision') === 'Atencion en proceso' ? 'selected' : ''}>Atencion en proceso</option>
                    <option value="Resuelto" ${(editingIncident ? editingIncident.status : 'En revision') === 'Resuelto' ? 'selected' : ''}>Resuelto</option>
                </select>

                <label class="form-label" for="report-note">Detalle del reporte</label>
                <textarea id="report-note" class="profile-input form-textarea" placeholder="Escribe donde esta el problema y que sucede">${editingIncident ? editingIncident.description : ''}</textarea>

                <div class="location-preview-card">
                    <strong>Ubicacion en el mapa</strong>
                    <p id="incident-location-preview">${getIncidentLocationLabel(editingIncident || state.pendingIncidentLocation)}</p>
                    <small>Solo el dueño o el comite pueden tocar el mapa para colocar o actualizar el punto exacto de la incidencia.</small>
                </div>

                <div class="action-row">
                    <button class="btn" onclick="reportIncident()">${editingIncident ? 'Guardar cambios' : 'Guardar incidencia'}</button>
                    ${editingIncident ? `<button class="btn btn-secondary compact-btn" onclick="cancelIncidentEdit()">Cancelar</button>` : ''}
                </div>
                <div id="report-feedback" class="feedback-msg"></div>

                <div class="management-list">
                    ${state.incidents.map((incident) => `
                        <div class="management-list-item">
                            <div>
                                <strong>${incident.title}</strong>
                                <small>${incident.zone} | ${incident.status}</small>
                            </div>
                            <div class="management-actions">
                                <button class="text-btn" onclick="editIncident('${incident.id}')">Editar</button>
                                <button class="text-btn" onclick="markIncidentResolved('${incident.id}')">Resolver</button>
                                <button class="text-btn delete-btn" onclick="deleteIncident('${incident.id}')">Eliminar</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : ''}

        <div class="card">
            <h3>☎️ Numeros de Emergencia</h3>
            <div class="emergency-grid">
                <a class="emergency-card" href="tel:911">
                    <strong>👮 Policia</strong>
                    <span>911</span>
                </a>
                <a class="emergency-card" href="tel:065">
                    <strong>🚑 Cruz Roja</strong>
                    <span>065</span>
                </a>
                <a class="emergency-card" href="tel:068">
                    <strong>🚒 Bomberos</strong>
                    <span>068</span>
                </a>
                <a class="emergency-card" href="tel:075">
                    <strong>💜 Apoyo a la Mujer</strong>
                    <span>075</span>
                </a>
            </div>
        </div>
    `;
    mainContent.innerHTML = html;
}

// Game Logic
window.startQuiz = function() {
    const container = document.getElementById('game-container');
    const question = state.questions[Math.floor(Math.random() * state.questions.length)];
    
    let optionsHtml = '';
    question.options.forEach((opt, index) => {
        optionsHtml += `<button class="option-btn" onclick="checkAnswer(this, ${index}, ${question.correct}, ${question.points})">${opt}</button>`;
    });

    container.innerHTML = `
        <h3>Pregunta:</h3>
        <p><strong>${question.question}</strong></p>
        <div class="game-options">
            ${optionsHtml}
        </div>
        <div id="feedback-area" class="feedback-msg"></div>
        <button class="btn" style="margin-top:20px" onclick="renderView('games')">Volver</button>
    `;
};

window.checkAnswer = function(btn, selectedIndex, correctIndex, points) {
    const buttons = document.querySelectorAll('.option-btn');
    const feedbackEl = document.getElementById('feedback-area');
    
    buttons.forEach(b => b.disabled = true); // Disable all

    if (selectedIndex === correctIndex) {
        btn.classList.add('correct');
        addPoints(points);
        
        // Set cooldown on correct answer (or attempt)
        localStorage.setItem('lastQuizTime', new Date().getTime().toString());

        feedbackEl.textContent = `¡Correcto! Has ganado ${points} puntos.`;
        feedbackEl.className = 'feedback-msg show feedback-success';
        
        setTimeout(() => {
            renderView('games');
        }, 2000);
    } else {
        btn.classList.add('wrong');
        buttons[correctIndex].classList.add('correct'); // Show correct one
        
        // Set cooldown on wrong answer too? User said "volver hacer preguntas", usually implies attempts.
        localStorage.setItem('lastQuizTime', new Date().getTime().toString());

        feedbackEl.textContent = 'Respuesta incorrecta. Inténtalo de nuevo más tarde.';
        feedbackEl.className = 'feedback-msg show feedback-error';
        
        setTimeout(() => {
            renderView('games');
        }, 2500);
    }
};

// Mission Logic
window.completeMission = function(taskName, points) {
    if (!isNeighborRole()) {
        return;
    }

    const taskInput = document.getElementById('evidence-task');
    const noteInput = document.getElementById('evidence-note');
    const feedbackEl = document.getElementById('evidence-feedback');

    if (taskInput) {
        taskInput.value = `${taskName}|${points}`;
    }

    if (noteInput) {
        noteInput.focus();
    }

    const rewardPanel = document.querySelector('.reward-evidence-panel');
    if (rewardPanel) {
        rewardPanel.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }

    if (feedbackEl) {
        feedbackEl.textContent = `Sube una evidencia para validar "${taskName}" y recibir ${points} puntos.`;
        feedbackEl.className = 'feedback-msg show feedback-success';
    }
};

window.redeemReward = function(rewardName, cost) {
    const feedbackEl = document.getElementById('redeem-feedback');
    const nearbyStores = getNearbyStores();
    const suggestedStore = nearbyStores[Math.floor(Math.random() * nearbyStores.length)];

    if (!isNeighborRole()) {
        if (feedbackEl) {
            feedbackEl.textContent = 'Solo el acceso de vecino puede canjear recompensas.';
            feedbackEl.className = 'feedback-msg show feedback-error';
        }
        return;
    }

    if (state.points < cost) {
        feedbackEl.textContent = `No tienes puntos suficientes para ${rewardName}. Te faltan ${cost - state.points} puntos.`;
        feedbackEl.className = 'feedback-msg show feedback-error';
        return;
    }

    state.points -= cost;
    savePoints();
    updatePointsDisplay();
    ensureCurrentMemberRecord();

    const code = `CANJE-${Math.floor(1000 + Math.random() * 9000)}`;
    const redemption = {
        reward: rewardName,
        store: suggestedStore,
        code,
        date: new Date().toLocaleDateString('es-MX')
    };
    state.redemptionHistory.unshift(redemption);
    saveRedemptionHistory();
    feedbackEl.textContent = `${rewardName} canjeado. Presenta el codigo ${code} en ${suggestedStore}.`;
    feedbackEl.className = 'feedback-msg show feedback-success';
};

window.saveUserProfile = function() {
    const nameInput = document.getElementById('profile-name');
    const emailInput = document.getElementById('profile-email');
    const phoneInput = document.getElementById('profile-phone');
    const coloniaInput = document.getElementById('profile-colonia');
    const feedbackEl = document.getElementById('profile-feedback');
    const userName = nameInput.value.trim();

    state.profile.name = userName || 'Invitado';
    state.profile.email = emailInput.value.trim();
    state.profile.phone = phoneInput.value.trim();
    state.profile.colonia = coloniaInput.value;
    state.profile.loggedIn = Boolean(state.profile.email || userName);
    if (state.profile.loggedIn && !state.profile.memberSince) {
        state.profile.memberSince = new Date().toLocaleDateString('es-MX');
    }
    saveProfile();
    ensureCurrentMemberRecord();
    saveUserRecordToFirestore(state.profile);

    feedbackEl.textContent = 'Perfil actualizado correctamente.';
    feedbackEl.className = 'feedback-msg show feedback-success';
};

window.handleProfilePhotoChange = function(event) {
    const file = event.target.files && event.target.files[0];
    const feedbackEl = document.getElementById('profile-feedback');

    if (!file) {
        return;
    }

    if (!file.type.startsWith('image/')) {
        if (feedbackEl) {
            feedbackEl.textContent = 'Selecciona una imagen valida para la foto de perfil.';
            feedbackEl.className = 'feedback-msg show feedback-error';
        }
        return;
    }

    const reader = new FileReader();
    reader.onload = () => {
        state.profile.photo = reader.result;
        saveProfile();
        saveUserRecordToFirestore(state.profile);
        renderView('profile');
        const updatedFeedback = document.getElementById('profile-feedback');
        if (updatedFeedback) {
            updatedFeedback.textContent = 'Foto de perfil actualizada.';
            updatedFeedback.className = 'feedback-msg show feedback-success';
        }
    };
    reader.readAsDataURL(file);
};

window.removeProfilePhoto = function() {
    state.profile.photo = '';
    saveProfile();
    saveUserRecordToFirestore(state.profile);
    renderView('profile');
    const feedbackEl = document.getElementById('profile-feedback');
    if (feedbackEl) {
        feedbackEl.textContent = 'Foto de perfil eliminada.';
        feedbackEl.className = 'feedback-msg show feedback-success';
    }
};

window.loginUserProfile = async function() {
    await handleFirebaseAccess('auth', 'login');
};

window.registerUserProfile = async function() {
    await handleFirebaseAccess('auth', 'register');
};

window.startupLogin = async function() {
    await handleFirebaseAccess('startup', 'login');
};

window.startupRegister = async function() {
    await handleFirebaseAccess('startup', 'register');
};

window.toggleAccessCodeFields = function(scope) {
    const roleInput = document.getElementById(`${scope}-auth-role`);
    const accessCodeGroup = document.getElementById(`${scope}-access-code-group`);
    const accessCodeInput = document.getElementById(`${scope}-auth-access-code`);

    if (!roleInput || !accessCodeGroup || !accessCodeInput) {
        return;
    }

    const shouldShow = roleInput.value === 'committee' || roleInput.value === 'owner';
    accessCodeGroup.classList.toggle('hidden-access-code', !shouldShow);

    if (!shouldShow) {
        accessCodeInput.value = '';
    }
};

window.logoutUserProfile = async function() {
    const auth = getFirebaseAuthInstance();

    if (!auth) {
        resetAuthenticatedProfile();
        setActiveNav('home');
        renderView('home');
        showStartupAccess();
        return;
    }

    try {
        await auth.signOut();
        state.flashMessage = {
            type: 'success',
            message: 'Sesion cerrada correctamente.'
        };
        resetAuthenticatedProfile();
        setActiveNav('home');
        renderView('home');
        showStartupAccess();
    } catch (error) {
        const feedbackEl = document.getElementById('auth-feedback');
        setFeedbackMessage(feedbackEl, 'No se pudo cerrar la sesion. Intenta de nuevo.', 'error');
    }
};

window.requestAppNotifications = async function() {
    if (!('Notification' in window)) {
        const feedbackEl = document.getElementById('notification-feedback');
        feedbackEl.textContent = 'Tu navegador no soporta notificaciones.';
        feedbackEl.className = 'feedback-msg show feedback-error';
        return;
    }

    const permission = await Notification.requestPermission();
    const enabled = permission === 'granted';
    localStorage.setItem('communityNotificationsEnabled', enabled ? 'true' : 'false');

    renderView('info');
    const feedbackEl = document.getElementById('notification-feedback');

    if (enabled) {
        showBrowserNotification('Alertas activadas', 'Ahora recibiras avisos importantes de tu colonia.');
        feedbackEl.textContent = 'Notificaciones activadas correctamente.';
        feedbackEl.className = 'feedback-msg show feedback-success';
    } else {
        feedbackEl.textContent = 'No se pudieron activar las notificaciones.';
        feedbackEl.className = 'feedback-msg show feedback-error';
    }
};

window.sendCommunityAlert = function() {
    const feedbackEl = document.getElementById('notification-feedback');
    const latestAlert = state.notifications[0];
    const wasSent = showBrowserNotification(latestAlert.title, latestAlert.body);

    if (wasSent) {
        feedbackEl.textContent = 'Se envio una alerta de prueba.';
        feedbackEl.className = 'feedback-msg show feedback-success';
    } else {
        feedbackEl.textContent = 'Activa primero las notificaciones para probar una alerta.';
        feedbackEl.className = 'feedback-msg show feedback-error';
    }
};

window.editNotification = function(notificationId) {
    if (!canManageContent()) {
        return;
    }

    state.editingNotificationId = notificationId;
    renderView('info');
};

window.cancelNotificationEdit = function() {
    state.editingNotificationId = '';
    renderView('info');
};

window.saveNotificationAlert = function() {
    if (!canManageContent()) {
        return;
    }

    const titleInput = document.getElementById('alert-title');
    const bodyInput = document.getElementById('alert-body');
    const levelInput = document.getElementById('alert-level');
    const feedbackEl = document.getElementById('alert-management-feedback');
    const title = titleInput.value.trim();
    const body = bodyInput.value.trim();

    if (title.length < 4 || body.length < 10) {
        feedbackEl.textContent = 'Completa mejor el titulo y el mensaje de la alerta.';
        feedbackEl.className = 'feedback-msg show feedback-error';
        return;
    }

    const notificationPayload = {
        id: state.editingNotificationId || `notice-${Date.now()}`,
        title,
        body,
        time: new Date().toLocaleTimeString('es-MX', {
            hour: '2-digit',
            minute: '2-digit'
        }),
        level: levelInput.value
    };

    if (state.editingNotificationId) {
        state.notifications = state.notifications.map((notification) => (
            notification.id === state.editingNotificationId ? notificationPayload : notification
        ));
    } else {
        state.notifications.unshift(notificationPayload);
        state.notifications = state.notifications.slice(0, 10);
    }

    state.editingNotificationId = '';
    saveNotifications();
    renderView('info');
    const updatedFeedback = document.getElementById('alert-management-feedback');
    updatedFeedback.textContent = 'Alerta guardada correctamente.';
    updatedFeedback.className = 'feedback-msg show feedback-success';
};

window.deleteNotification = function(notificationId) {
    if (!canManageContent()) {
        return;
    }

    state.notifications = state.notifications.filter((notification) => notification.id !== notificationId);
    if (state.editingNotificationId === notificationId) {
        state.editingNotificationId = '';
    }
    saveNotifications();
    renderView('info');
};

window.selectIncident = function(incidentId) {
    state.selectedIncidentId = incidentId;
    saveSelectedIncident();
    renderView('info');
};

window.updateIncidentFilters = function(filterKey, value) {
    state.incidentFilters[filterKey] = value;
    saveIncidentFilters();

    const filteredIncidents = getFilteredIncidents();
    if (filteredIncidents.length) {
        state.selectedIncidentId = filteredIncidents[0].id;
        saveSelectedIncident();
    }

    renderView('info');
};

window.resetIncidentFilters = function() {
    state.incidentFilters.type = 'Todos';
    state.incidentFilters.status = 'Todos';
    saveIncidentFilters();
    if (state.incidents.length) {
        state.selectedIncidentId = state.incidents[0].id;
        saveSelectedIncident();
    }
    renderView('info');
};

window.reportIncident = function() {
    if (!canManageContent()) {
        return;
    }

    const typeInput = document.getElementById('report-type');
    const zoneInput = document.getElementById('report-zone');
    const statusInput = document.getElementById('report-status');
    const noteInput = document.getElementById('report-note');
    const feedbackEl = document.getElementById('report-feedback');
    const description = noteInput.value.trim();
    const isEditing = Boolean(state.editingIncidentId);
    const currentIncident = isEditing
        ? state.incidents.find((item) => item.id === state.editingIncidentId)
        : null;

    if (description.length < 10) {
        feedbackEl.textContent = 'Agrega una descripcion un poco mas detallada.';
        feedbackEl.className = 'feedback-msg show feedback-error';
        return;
    }

    const [title, type, emergencyLabel, emergencyNumber] = typeInput.value.split('|');
    const incidentLocation = state.pendingIncidentLocation
        || currentIncident
        || null;

    if (!incidentLocation || typeof incidentLocation.lat !== 'number' || typeof incidentLocation.lng !== 'number') {
        feedbackEl.textContent = 'Toca el mapa para marcar la ubicacion exacta de la incidencia.';
        feedbackEl.className = 'feedback-msg show feedback-error';
        return;
    }

    const incident = {
        id: state.editingIncidentId || `inc-${Date.now()}`,
        title,
        type,
        zone: zoneInput.value.trim() || state.profile.colonia,
        status: statusInput.value,
        date: new Date().toLocaleDateString('es-MX'),
        description,
        lat: Number(incidentLocation.lat.toFixed(6)),
        lng: Number(incidentLocation.lng.toFixed(6)),
        emergencyLabel,
        emergencyNumber
    };

    if (isEditing) {
        state.incidents = state.incidents.map((item) => item.id === state.editingIncidentId ? incident : item);
    } else {
        state.incidents.unshift(incident);
    }
    state.selectedIncidentId = incident.id;
    state.editingIncidentId = '';
    state.pendingIncidentLocation = null;
    saveIncidents();
    saveSelectedIncident();

    addCommunityNotification(
        isEditing ? 'Incidencia actualizada' : 'Nuevo reporte vecinal',
        `${title} en ${incident.zone}.`,
        'warning'
    );
    showBrowserNotification(
        isEditing ? 'Incidencia actualizada' : 'Nuevo reporte enviado',
        `${title} en ${incident.zone}.`
    );

    feedbackEl.textContent = 'Incidencia guardada correctamente.';
    feedbackEl.className = 'feedback-msg show feedback-success';

    setTimeout(() => {
        renderView('info');
    }, 900);
};

window.editIncident = function(incidentId) {
    if (!canManageContent()) {
        return;
    }

    const incidentToEdit = state.incidents.find((incident) => incident.id === incidentId);
    if (!incidentToEdit) {
        return;
    }

    state.editingIncidentId = incidentId;
    state.selectedIncidentId = incidentId;
    state.pendingIncidentLocation = {
        lat: incidentToEdit.lat,
        lng: incidentToEdit.lng
    };
    saveSelectedIncident();
    renderView('info');
};

window.cancelIncidentEdit = function() {
    state.editingIncidentId = '';
    state.pendingIncidentLocation = null;
    renderView('info');
};

window.submitEvidence = function() {
    if (!isNeighborRole()) {
        return;
    }

    const taskInput = document.getElementById('evidence-task');
    const noteInput = document.getElementById('evidence-note');
    const fileInput = document.getElementById('evidence-file');
    const feedbackEl = document.getElementById('evidence-feedback');
    const submitBtn = document.getElementById('submit-evidence-btn');
    const description = noteInput.value.trim();
    const selectedFile = fileInput.files[0];

    if (!selectedFile) {
        feedbackEl.textContent = 'Selecciona una foto o archivo para validar la actividad.';
        feedbackEl.className = 'feedback-msg show feedback-error';
        return;
    }

    if (description.length < 8) {
        feedbackEl.textContent = 'Describe un poco mejor la actividad realizada.';
        feedbackEl.className = 'feedback-msg show feedback-error';
        return;
    }

    const [task, pointsValue] = taskInput.value.split('|');
    const points = parseInt(pointsValue, 10);

    submitBtn.disabled = true;
    submitBtn.textContent = 'Verificando evidencia...';

    setTimeout(() => {
        const evidenceEntry = {
            id: `evidence-${Date.now()}`,
            task,
            fileName: selectedFile.name,
            status: 'Validada',
            points,
            date: new Date().toLocaleDateString('es-MX'),
            note: description
        };

        state.evidenceHistory.unshift(evidenceEntry);
        saveEvidenceHistory();
        addPoints(points);
        addCommunityNotification('Evidencia validada', `${task} aprobada con ${points} puntos.`, 'success');
        showBrowserNotification('Evidencia aprobada', `Ganaste ${points} puntos por ${task}.`);

        feedbackEl.textContent = `Evidencia validada. Ganaste ${points} puntos.`;
        feedbackEl.className = 'feedback-msg show feedback-success';

        setTimeout(() => {
            renderView('games');
        }, 1000);
    }, 1200);
};

window.saveOwnerInfo = function() {
    if (!isOwnerRole()) {
        return;
    }

    const titleInput = document.getElementById('owner-spotlight-title');
    const bodyInput = document.getElementById('owner-spotlight-body');
    const statusInput = document.getElementById('owner-zone-status');
    const adviceInput = document.getElementById('owner-zone-advice');
    const feedbackEl = document.getElementById('owner-feedback');

    if (titleInput.value.trim().length < 4 || bodyInput.value.trim().length < 10) {
        feedbackEl.textContent = 'Completa mejor el titulo y el mensaje principal.';
        feedbackEl.className = 'feedback-msg show feedback-error';
        return;
    }

    state.communityInfo.spotlightTitle = titleInput.value.trim();
    state.communityInfo.spotlightBody = bodyInput.value.trim();
    state.communityInfo.zoneStatus = statusInput.value.trim() || 'Moderado';
    state.communityInfo.zoneAdvice = adviceInput.value.trim() || 'Mantente atento a los avisos de la colonia.';
    saveCommunityInfo();
    addCommunityNotification('Informacion actualizada', 'El dueño actualizo la informacion principal de la aplicacion.', 'info');

    feedbackEl.textContent = 'Informacion principal actualizada.';
    feedbackEl.className = 'feedback-msg show feedback-success';
};

window.addWorkshop = function() {
    if (!canManageContent()) {
        return;
    }

    const titleInput = document.getElementById('workshop-title');
    const facilitatorInput = document.getElementById('workshop-facilitator');
    const scheduleInput = document.getElementById('workshop-schedule');
    const descriptionInput = document.getElementById('workshop-description');
    const feedbackEl = document.getElementById('workshop-feedback');

    if (titleInput.value.trim().length < 4 || descriptionInput.value.trim().length < 10 || scheduleInput.value.trim().length < 3) {
        feedbackEl.textContent = 'Completa mejor el taller, el horario y la descripcion.';
        feedbackEl.className = 'feedback-msg show feedback-error';
        return;
    }

    state.workshops.unshift({
        id: `workshop-${Date.now()}`,
        title: titleInput.value.trim(),
        facilitator: facilitatorInput.value.trim() || 'Comunidad',
        schedule: scheduleInput.value.trim(),
        description: descriptionInput.value.trim()
    });
    saveWorkshops();
    renderView('workshops');
    const refreshedFeedback = document.getElementById('workshop-feedback');
    refreshedFeedback.textContent = 'Taller agregado correctamente.';
    refreshedFeedback.className = 'feedback-msg show feedback-success';
};

window.deleteWorkshop = function(workshopId) {
    if (!canManageContent()) {
        return;
    }

    state.workshops = state.workshops.filter((workshop) => workshop.id !== workshopId);
    saveWorkshops();
    renderView('workshops');
};

window.addCommunityTask = function() {
    if (!canManageContent()) {
        return;
    }

    const nameInput = document.getElementById('task-name');
    const pointsInput = document.getElementById('task-points');
    const descriptionInput = document.getElementById('task-description');
    const feedbackEl = document.getElementById('task-feedback');
    const points = parseInt(pointsInput.value, 10);

    if (nameInput.value.trim().length < 4 || descriptionInput.value.trim().length < 10 || !Number.isInteger(points) || points <= 0) {
        feedbackEl.textContent = 'Completa bien el trabajo, la descripcion y los puntos.';
        feedbackEl.className = 'feedback-msg show feedback-error';
        return;
    }

    state.communityTasks.unshift({
        id: `task-${Date.now()}`,
        name: nameInput.value.trim(),
        description: descriptionInput.value.trim(),
        points
    });
    saveCommunityTasks();
    renderView('games');
    const refreshedFeedback = document.getElementById('task-feedback');
    refreshedFeedback.textContent = 'Trabajo comunitario agregado correctamente.';
    refreshedFeedback.className = 'feedback-msg show feedback-success';
};

window.deleteCommunityTask = function(taskId) {
    if (!canManageContent()) {
        return;
    }

    state.communityTasks = state.communityTasks.filter((task) => task.id !== taskId);
    saveCommunityTasks();
    renderView('games');
};

window.addRewardItem = function() {
    if (!canManageContent()) {
        return;
    }

    const nameInput = document.getElementById('reward-name');
    const iconInput = document.getElementById('reward-icon');
    const costInput = document.getElementById('reward-cost');
    const descriptionInput = document.getElementById('reward-description');
    const feedbackEl = document.getElementById('reward-feedback');
    const cost = parseInt(costInput.value, 10);

    if (nameInput.value.trim().length < 3 || descriptionInput.value.trim().length < 8 || !Number.isInteger(cost) || cost <= 0) {
        feedbackEl.textContent = 'Completa bien la recompensa, la descripcion y el costo.';
        feedbackEl.className = 'feedback-msg show feedback-error';
        return;
    }

    state.rewards.unshift({
        id: `reward-${Date.now()}`,
        name: nameInput.value.trim(),
        description: descriptionInput.value.trim(),
        cost,
        icon: iconInput.value.trim() || '🎁'
    });
    saveRewards();
    renderView('games');
    const refreshedFeedback = document.getElementById('reward-feedback');
    refreshedFeedback.textContent = 'Recompensa agregada correctamente.';
    refreshedFeedback.className = 'feedback-msg show feedback-success';
};

window.deleteRewardItem = function(rewardId) {
    if (!canManageContent()) {
        return;
    }

    state.rewards = state.rewards.filter((reward) => reward.id !== rewardId);
    saveRewards();
    renderView('games');
};

window.markIncidentResolved = function(incidentId) {
    if (!canManageContent()) {
        return;
    }

    state.incidents = state.incidents.map((incident) => incident.id === incidentId
        ? { ...incident, status: 'Resuelto' }
        : incident);
    saveIncidents();
    renderView('info');
};

window.deleteIncident = function(incidentId) {
    if (!canManageContent()) {
        return;
    }

    state.incidents = state.incidents.filter((incident) => incident.id !== incidentId);
    if (state.editingIncidentId === incidentId) {
        state.editingIncidentId = '';
        state.pendingIncidentLocation = null;
    }
    if (state.incidents.length) {
        state.selectedIncidentId = state.incidents[0].id;
    }
    saveIncidents();
    saveSelectedIncident();
    renderView('info');
};

// Chat Assistant Logic
function setupChat() {
    const toggle = document.getElementById('chat-toggle');
    const windowEl = document.getElementById('chat-window');
    const closeBtn = document.getElementById('chat-close');
    const sendBtn = document.getElementById('chat-send');
    const input = document.getElementById('chat-input');
    const messages = document.getElementById('chat-messages');

    toggle.addEventListener('click', () => {
        windowEl.classList.toggle('open');
        if(windowEl.classList.contains('open')) input.focus();
    });

    closeBtn.addEventListener('click', () => windowEl.classList.remove('open'));

    function sendMessage() {
        const text = input.value.trim();
        if (!text) return;

        // User message
        addMessage(text, 'user');
        input.value = '';

        // Bot response (simulation)
        setTimeout(() => {
            const response = getBotResponse(text);
            addMessage(response, 'bot');
        }, 500 + Math.random() * 1000);
    }

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    function addMessage(text, type) {
        const div = document.createElement('div');
        div.className = `chat-msg ${type}`;
        div.textContent = text;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
    }

    function getBotResponse(input) {
        input = input.toLowerCase();
        if (input.includes('taller') || input.includes('psicolog')) return 'Tenemos talleres de psicología disponibles. Ve a la sección de "Talleres" para ver los horarios.';
        if (input.includes('juego') || input.includes('punto')) return 'Puedes ganar puntos jugando en la sección de "Juegos". ¡Intenta el Quiz!';
        if (input.includes('ayuda') || input.includes('emergencia')) return 'Si es una emergencia, llama al 911. Para apoyo comunitario, revisa la sección de Info.';
        if (input.includes('hola')) return '¡Hola! Estoy aquí para ayudarte a navegar por el Centro Comunitario.';
        return 'Entiendo. ¿Puedes ser más específico? Estoy aprendiendo a ayudar mejor a la comunidad.';
    }
}

// Points System
function addPoints(amount) {
    state.points += amount;
    savePoints();
    updatePointsDisplay();
    ensureCurrentMemberRecord();
}

function loadPoints() {
    const saved = localStorage.getItem('communityAppPoints');
    if (saved) {
        state.points = parseInt(saved, 10) || 0;
    }
    updatePointsDisplay();
}

function savePoints() {
    localStorage.setItem('communityAppPoints', state.points);
}

function updatePointsDisplay() {
    pointsDisplay.textContent = state.points;
}

function getNearbyStores() {
    return state.storesByColony[state.profile.colonia] || state.storesByColony.Centro;
}

function loadCommunityData() {
    loadNotifications();
    loadIncidents();
    loadWorkshops();
    loadCommunityTasks();
    loadRewards();
    loadCommunityInfo();
    loadNews();
    loadComments();
    loadMemberPoints();
    loadEvidenceHistory();
    loadIncidentFilters();
    loadSelectedIncident();
}

function loadNotifications() {
    const savedNotifications = localStorage.getItem('communityNotifications');
    if (savedNotifications) {
        const parsedNotifications = JSON.parse(savedNotifications);
        if (Array.isArray(parsedNotifications) && parsedNotifications.length) {
            state.notifications = parsedNotifications;
        }
    }
}

function saveNotifications() {
    localStorage.setItem('communityNotifications', JSON.stringify(state.notifications));
    scheduleCloudSync();
}

function loadIncidents() {
    const savedIncidents = localStorage.getItem('communityIncidents');
    if (savedIncidents) {
        const parsedIncidents = JSON.parse(savedIncidents);
        if (Array.isArray(parsedIncidents) && parsedIncidents.length) {
            state.incidents = parsedIncidents.map(normalizeIncident);
            saveIncidents();
        }
    }
}

function saveIncidents() {
    localStorage.setItem('communityIncidents', JSON.stringify(state.incidents));
    scheduleCloudSync();
}

function loadWorkshops() {
    const savedWorkshops = localStorage.getItem('communityWorkshops');
    if (savedWorkshops) {
        const parsedWorkshops = JSON.parse(savedWorkshops);
        if (Array.isArray(parsedWorkshops)) {
            state.workshops = parsedWorkshops;
            return;
        }
    }

    state.workshops = getDefaultWorkshops();
}

function saveWorkshops() {
    localStorage.setItem('communityWorkshops', JSON.stringify(state.workshops));
    scheduleCloudSync();
}

function loadCommunityTasks() {
    const defaultTasks = getDefaultCommunityTasks();
    const savedTasks = localStorage.getItem('communityTasks');
    if (savedTasks) {
        const parsedTasks = JSON.parse(savedTasks);
        if (Array.isArray(parsedTasks) && parsedTasks.length) {
            state.communityTasks = mergeDefaultItems(defaultTasks, parsedTasks, 'name');
            return;
        }
    }

    state.communityTasks = defaultTasks;
}

function saveCommunityTasks() {
    localStorage.setItem('communityTasks', JSON.stringify(state.communityTasks));
    scheduleCloudSync();
}

function loadRewards() {
    const defaultRewards = getDefaultRewards();
    const savedRewards = localStorage.getItem('communityRewards');
    if (savedRewards) {
        const parsedRewards = JSON.parse(savedRewards);
        if (Array.isArray(parsedRewards) && parsedRewards.length) {
            state.rewards = mergeDefaultItems(defaultRewards, parsedRewards, 'name');
            return;
        }
    }

    state.rewards = defaultRewards;
}

function saveRewards() {
    localStorage.setItem('communityRewards', JSON.stringify(state.rewards));
    scheduleCloudSync();
}

function loadCommunityInfo() {
    const savedInfo = localStorage.getItem('communityInfo');
    if (savedInfo) {
        state.communityInfo = {
            ...state.communityInfo,
            ...JSON.parse(savedInfo)
        };
    }
}

function saveCommunityInfo() {
    localStorage.setItem('communityInfo', JSON.stringify(state.communityInfo));
    scheduleCloudSync();
}

function loadNews() {
    const savedNews = localStorage.getItem('communityNews');
    if (savedNews) {
        const parsedNews = JSON.parse(savedNews);
        if (Array.isArray(parsedNews) && parsedNews.length) {
            state.news = parsedNews;
            return;
        }
    }

    state.news = getDefaultNews();
}

function saveNews() {
    localStorage.setItem('communityNews', JSON.stringify(state.news));
    scheduleCloudSync();
}

function loadComments() {
    const savedComments = localStorage.getItem('communityComments');
    if (savedComments) {
        const parsedComments = JSON.parse(savedComments);
        if (Array.isArray(parsedComments)) {
            state.comments = parsedComments;
        }
    }
}

function saveComments() {
    localStorage.setItem('communityComments', JSON.stringify(state.comments));
    scheduleCloudSync();
}

function loadMemberPoints() {
    const savedMembers = localStorage.getItem('communityMemberPoints');
    if (savedMembers) {
        const parsedMembers = JSON.parse(savedMembers);
        if (Array.isArray(parsedMembers)) {
            state.memberPoints = parsedMembers;
        }
    }
}

function saveMemberPoints() {
    localStorage.setItem('communityMemberPoints', JSON.stringify(state.memberPoints));
    scheduleCloudSync();
}

function loadEvidenceHistory() {
    const savedEvidence = localStorage.getItem('communityEvidenceHistory');
    if (savedEvidence) {
        state.evidenceHistory = JSON.parse(savedEvidence);
    }
}

function saveEvidenceHistory() {
    localStorage.setItem('communityEvidenceHistory', JSON.stringify(state.evidenceHistory));
}

function loadIncidentFilters() {
    const savedFilters = localStorage.getItem('communityIncidentFilters');
    if (savedFilters) {
        const parsedFilters = JSON.parse(savedFilters);
        state.incidentFilters = {
            type: parsedFilters.type || 'Todos',
            status: parsedFilters.status || 'Todos'
        };
    }
}

function saveIncidentFilters() {
    localStorage.setItem('communityIncidentFilters', JSON.stringify(state.incidentFilters));
}

function loadSelectedIncident() {
    const savedIncidentId = localStorage.getItem('communitySelectedIncidentId');
    if (savedIncidentId) {
        state.selectedIncidentId = savedIncidentId;
    }

    if (!state.incidents.find((incident) => incident.id === state.selectedIncidentId) && state.incidents[0]) {
        state.selectedIncidentId = state.incidents[0].id;
    }
}

function saveSelectedIncident() {
    localStorage.setItem('communitySelectedIncidentId', state.selectedIncidentId);
}

function addCommunityNotification(title, body, level = 'info') {
    const notification = {
        id: `notice-${Date.now()}`,
        title,
        body,
        time: new Date().toLocaleTimeString('es-MX', {
            hour: '2-digit',
            minute: '2-digit'
        }),
        level
    };

    state.notifications.unshift(notification);
    state.notifications = state.notifications.slice(0, 6);
    saveNotifications();
}

function areBrowserNotificationsEnabled() {
    return 'Notification' in window
        && Notification.permission === 'granted'
        && localStorage.getItem('communityNotificationsEnabled') === 'true';
}

function showBrowserNotification(title, body) {
    if (!areBrowserNotificationsEnabled()) {
        return false;
    }

    new Notification(title, {
        body,
        icon: 'logo.svg'
    });
    return true;
}

function getActiveIncidents() {
    return state.incidents.filter((incident) => incident.status !== 'Resuelto');
}

function getIncidentTypeSummary(incidents) {
    const summaryMap = incidents.reduce((acc, incident) => {
        const key = incident.type || 'General';
        acc[key] = (acc[key] || 0) + 1;
        return acc;
    }, {});

    return Object.entries(summaryMap).map(([label, count]) => ({
        label,
        count,
        icon: getIncidentIcon(label)
    }));
}

function getFilteredIncidents() {
    return state.incidents.filter((incident) => {
        const matchesType = state.incidentFilters.type === 'Todos' || incident.type === state.incidentFilters.type;
        const matchesStatus = state.incidentFilters.status === 'Todos' || incident.status === state.incidentFilters.status;
        return matchesType && matchesStatus;
    });
}

function getSelectedIncident(incidents = state.incidents) {
    return incidents.find((incident) => incident.id === state.selectedIncidentId) || incidents[0] || null;
}

function getCommunityProgress() {
    return Math.min(100, Math.round((state.points / 2000) * 100));
}

function getIncidentIcon(type) {
    if (type === 'Limpieza') return '🗑️';
    if (type === 'Alumbrado') return '💡';
    if (type === 'Vialidad') return '🚧';
    if (type === 'Seguridad') return '🚨';
    if (type === 'Fuga de agua') return '💧';
    if (type === 'Animales') return '🐾';
    return '📍';
}

function getIncidentTypeClass(type) {
    if (type === 'Limpieza') return 'type-cleaning';
    if (type === 'Alumbrado') return 'type-lighting';
    if (type === 'Vialidad') return 'type-road';
    if (type === 'Seguridad') return 'type-security';
    if (type === 'Fuga de agua') return 'type-water';
    if (type === 'Animales') return 'type-animal';
    return 'type-general';
}

function getIncidentMarkerLabel(type) {
    if (type === 'Limpieza') return 'L';
    if (type === 'Alumbrado') return 'A';
    if (type === 'Vialidad') return 'V';
    if (type === 'Seguridad') return 'S';
    if (type === 'Fuga de agua') return 'F';
    if (type === 'Animales') return 'N';
    return 'I';
}

function getIncidentLocationLabel(locationSource) {
    if (!locationSource || typeof locationSource.lat !== 'number' || typeof locationSource.lng !== 'number') {
        return 'Aun no se ha seleccionado una ubicacion exacta.';
    }

    return `Lat ${locationSource.lat.toFixed(5)} | Lng ${locationSource.lng.toFixed(5)}`;
}

function convertLegacyPointToCoords(x, y) {
    const north = 18.1658;
    const south = 18.1189;
    const west = -94.4925;
    const east = -94.3984;
    const normalizedX = typeof x === 'number' ? x / 100 : 0.5;
    const normalizedY = typeof y === 'number' ? y / 100 : 0.5;

    return {
        lat: north - ((north - south) * normalizedY),
        lng: west + ((east - west) * normalizedX)
    };
}

function normalizeIncident(incident) {
    if (typeof incident.lat === 'number' && typeof incident.lng === 'number') {
        return incident;
    }

    const convertedCoords = convertLegacyPointToCoords(incident.x, incident.y);
    return {
        ...incident,
        lat: convertedCoords.lat,
        lng: convertedCoords.lng
    };
}

function initializeIncidentMap() {
    const mapContainer = document.getElementById('incident-map');
    if (!mapContainer || typeof L === 'undefined') {
        return;
    }

    if (incidentMapState.map) {
        const currentCenter = incidentMapState.map.getCenter();
        incidentMapState.lastCenter = [currentCenter.lat, currentCenter.lng];
        incidentMapState.lastZoom = incidentMapState.map.getZoom();
        incidentMapState.map.remove();
        incidentMapState.map = null;
        incidentMapState.markerLayer = null;
        incidentMapState.pendingMarker = null;
    }

    const filteredIncidents = getFilteredIncidents();
    const selectedIncident = getSelectedIncident(filteredIncidents) || state.incidents.find((incident) => incident.id === state.selectedIncidentId);
    const editingIncident = state.editingIncidentId
        ? state.incidents.find((incident) => incident.id === state.editingIncidentId)
        : null;
    const pendingLocation = state.pendingIncidentLocation
        || editingIncident
        || selectedIncident;
    const initialCenter = selectedIncident
        ? [selectedIncident.lat, selectedIncident.lng]
        : MAP_DEFAULT_CENTER;
    const startingCenter = incidentMapState.lastCenter || initialCenter;
    const startingZoom = typeof incidentMapState.lastZoom === 'number'
        ? incidentMapState.lastZoom
        : MAP_DEFAULT_ZOOM;
    const mapCenter = pendingLocation && typeof pendingLocation.lat === 'number' && typeof pendingLocation.lng === 'number'
        ? [pendingLocation.lat, pendingLocation.lng]
        : initialCenter;
    const targetZoom = pendingLocation ? 16 : (selectedIncident ? 15 : MAP_DEFAULT_ZOOM);

    incidentMapState.map = L.map(mapContainer, {
        zoomControl: true
    }).setView(startingCenter, startingZoom);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(incidentMapState.map);

    incidentMapState.markerLayer = L.layerGroup().addTo(incidentMapState.map);

    filteredIncidents.forEach((incident) => {
        const marker = L.marker([incident.lat, incident.lng], {
            icon: L.divIcon({
                className: `incident-map-marker ${getIncidentTypeClass(incident.type)} ${selectedIncident && selectedIncident.id === incident.id ? 'active' : ''}`,
                html: `<span>${getIncidentMarkerLabel(incident.type)}</span>`,
                iconSize: [32, 32],
                iconAnchor: [16, 16]
            })
        });

        marker.on('click', () => {
            selectIncident(incident.id);
        });

        marker.addTo(incidentMapState.markerLayer);
    });

    if (canManageContent()) {
        incidentMapState.map.on('click', (event) => {
            state.pendingIncidentLocation = {
                lat: Number(event.latlng.lat.toFixed(6)),
                lng: Number(event.latlng.lng.toFixed(6))
            };
            renderPendingIncidentMarker();
            updateIncidentLocationPreview();
        });
    }

    renderPendingIncidentMarker();

    const hasStartingCenter = Array.isArray(incidentMapState.lastCenter);
    const targetChanged = !hasStartingCenter
        || Math.abs(startingCenter[0] - mapCenter[0]) > 0.0001
        || Math.abs(startingCenter[1] - mapCenter[1]) > 0.0001
        || startingZoom !== targetZoom;

    if (targetChanged) {
        window.requestAnimationFrame(() => {
            if (incidentMapState.map) {
                incidentMapState.map.flyTo(mapCenter, targetZoom, {
                    animate: true,
                    duration: 0.8
                });
            }
        });
    }
}

function renderPendingIncidentMarker() {
    if (!incidentMapState.map || !canManageContent()) {
        return;
    }

    if (incidentMapState.pendingMarker) {
        incidentMapState.pendingMarker.remove();
        incidentMapState.pendingMarker = null;
    }

    const pendingLocation = state.pendingIncidentLocation;
    if (!pendingLocation) {
        return;
    }

    incidentMapState.pendingMarker = L.marker([pendingLocation.lat, pendingLocation.lng], {
        icon: L.divIcon({
            className: 'incident-map-marker pending-marker',
            html: '<span>+</span>',
            iconSize: [34, 34],
            iconAnchor: [17, 17]
        })
    }).addTo(incidentMapState.map);
}

function updateIncidentLocationPreview() {
    const preview = document.getElementById('incident-location-preview');
    if (preview) {
        const editingIncident = state.editingIncidentId
            ? state.incidents.find((incident) => incident.id === state.editingIncidentId)
            : null;
        preview.textContent = getIncidentLocationLabel(state.pendingIncidentLocation || editingIncident);
    }
}

function getTaskIcon(taskName) {
    if (taskName.toLowerCase().includes('barrer')) return '🧹';
    if (taskName.toLowerCase().includes('basura')) return '🗑️';
    if (taskName.toLowerCase().includes('parque')) return '🌳';
    if (taskName.toLowerCase().includes('pintar')) return '🎨';
    if (taskName.toLowerCase().includes('evento')) return '🤝';
    return '✅';
}

function getIncidentStatusClass(status) {
    if (status === 'Pendiente') return 'status-pending';
    if (status === 'En revision') return 'status-review';
    if (status === 'Atencion en proceso') return 'status-progress';
    return 'status-resolved';
}

function getProfileInitials() {
    const sourceName = state.profile.name && state.profile.name !== 'Invitado'
        ? state.profile.name
        : (state.profile.email || 'Comunidad');

    return sourceName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('');
}

function getProfileAvatarHtml(className) {
    if (state.profile.photo) {
        return `<img src="${state.profile.photo}" alt="Foto de perfil" class="${className} profile-photo-image">`;
    }

    return `<div class="${className}">${getProfileInitials()}</div>`;
}

function isOwnerRole() {
    return state.profile.role === 'owner';
}

function isNeighborRole() {
    return state.profile.role === 'neighbor';
}

function canManageContent() {
    return state.profile.role === 'committee' || state.profile.role === 'owner';
}

function getRoleLabel(role) {
    if (role === 'owner') return 'Dueño';
    if (role === 'committee') return 'Comite';
    return 'Vecino';
}

function mergeDefaultItems(defaultItems, savedItems, keyField) {
    const extraItems = savedItems.filter((savedItem) => (
        !defaultItems.some((defaultItem) => defaultItem[keyField] === savedItem[keyField])
    ));

    return [...defaultItems, ...extraItems];
}

function loadProfile() {
    const savedProfile = localStorage.getItem('communityAppProfile');
    if (savedProfile) {
        state.profile = {
            ...state.profile,
            ...JSON.parse(savedProfile)
        };
    }
}

function saveProfile() {
    localStorage.setItem('communityAppProfile', JSON.stringify(state.profile));
}

function prepareAccessSession() {
    if (!state.profile.loggedIn) {
        state.profile.role = 'neighbor';
        saveProfile();
    }
}

function validateAccessRequest({ name, email, password, role, accessCode }, requireName = false) {
    if (requireName && name.trim().length < 2) {
        return {
            ok: false,
            message: 'Escribe tu nombre para registrarte.'
        };
    }

    if (!email.includes('@')) {
        return {
            ok: false,
            message: 'Escribe un correo valido para iniciar sesion.'
        };
    }

    if (password.length < 6) {
        return {
            ok: false,
            message: 'La contraseña debe tener al menos 6 caracteres.'
        };
    }

    if (role === 'owner' && accessCode !== 'dueno-cci') {
        return {
            ok: false,
            message: 'La clave del dueño no es correcta.'
        };
    }

    if (role === 'committee' && accessCode !== 'comite-cci') {
        return {
            ok: false,
            message: 'La clave del comite no es correcta.'
        };
    }

    return {
        ok: true
    };
}

function applyAuthenticatedProfile(profileData) {
    state.profile = {
        ...state.profile,
        ...profileData,
        loggedIn: true
    };
    saveProfile();
    ensureCurrentMemberRecord();
}

function resetAuthenticatedProfile() {
    state.profile = {
        ...state.profile,
        name: 'Invitado',
        email: '',
        phone: '',
        loggedIn: false,
        memberSince: '',
        role: 'neighbor',
        firebaseUid: ''
    };
    saveProfile();
}

function setFeedbackMessage(feedbackEl, message, type = 'error') {
    if (!feedbackEl) {
        return;
    }

    feedbackEl.textContent = message;
    feedbackEl.className = `feedback-msg show ${type === 'success' ? 'feedback-success' : 'feedback-error'}`;
}

function getAccessFormData(scope) {
    return {
        scope,
        name: document.getElementById(`${scope}-auth-name`)?.value.trim() || '',
        email: document.getElementById(`${scope}-auth-email`)?.value.trim() || '',
        password: document.getElementById(`${scope}-auth-password`)?.value.trim() || '',
        role: document.getElementById(`${scope}-auth-role`)?.value || 'neighbor',
        accessCode: document.getElementById(`${scope}-auth-access-code`)?.value.trim() || '',
        feedbackEl: document.getElementById(scope === 'startup' ? 'startup-auth-feedback' : 'auth-feedback')
    };
}

function getFirebaseAppInstance() {
    if (firebaseServiceState.app) {
        return firebaseServiceState.app;
    }

    if (typeof window.firebase === 'undefined' || !window.FIREBASE_CONFIG || !window.FIREBASE_CONFIG.apiKey) {
        return null;
    }

    firebaseServiceState.app = window.firebase.apps.length
        ? window.firebase.app()
        : window.firebase.initializeApp(window.FIREBASE_CONFIG);
    return firebaseServiceState.app;
}

function getFirebaseAuthInstance() {
    if (firebaseServiceState.auth) {
        return firebaseServiceState.auth;
    }

    const app = getFirebaseAppInstance();
    if (!app || typeof window.firebase.auth !== 'function') {
        return null;
    }

    firebaseServiceState.auth = window.firebase.auth();
    return firebaseServiceState.auth;
}

function getFirestoreDbInstance() {
    const app = getFirebaseAppInstance();
    if (!app) {
        return null;
    }

    return app.firestore();
}

function buildProfileFromFirebaseUser(firebaseUser, firestoreProfile = {}, accessData = {}) {
    return {
        firebaseUid: firebaseUser.uid,
        name: firestoreProfile.name || accessData.name || firebaseUser.displayName || firebaseUser.email.split('@')[0],
        email: firebaseUser.email || accessData.email || '',
        phone: firestoreProfile.phone || state.profile.phone || '',
        photo: firestoreProfile.photo || state.profile.photo || '',
        colonia: firestoreProfile.colonia || accessData.colonia || state.profile.colonia || 'Centro',
        memberSince: firestoreProfile.memberSince || accessData.memberSince || state.profile.memberSince || new Date().toLocaleDateString('es-MX'),
        role: firestoreProfile.role || accessData.role || 'neighbor'
    };
}

async function fetchUserRecordFromFirestore(uid) {
    const db = getFirestoreDbInstance();
    if (!db || !uid) {
        return null;
    }

    try {
        const docSnapshot = await db.collection('users').doc(uid).get();
        return docSnapshot.exists ? docSnapshot.data() : null;
    } catch (error) {
        console.error('No se pudo leer el usuario en Firestore:', error);
        return null;
    }
}

async function saveUserRecordToFirestore(profileData) {
    const db = getFirestoreDbInstance();
    if (!db || !profileData.firebaseUid) {
        return;
    }

    const payload = {
        uid: profileData.firebaseUid,
        name: profileData.name,
        email: profileData.email,
        phone: profileData.phone || '',
        photo: profileData.photo || '',
        colonia: profileData.colonia || 'Centro',
        role: profileData.role || 'neighbor',
        memberSince: profileData.memberSince || new Date().toLocaleDateString('es-MX'),
        updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
    };

    try {
        const docRef = db.collection('users').doc(profileData.firebaseUid);
        const existingDoc = await docRef.get();
        if (!existingDoc.exists) {
            payload.createdAt = window.firebase.firestore.FieldValue.serverTimestamp();
        }
        await docRef.set(payload, { merge: true });
    } catch (error) {
        console.error('No se pudo guardar el usuario en Firestore:', error);
    }
}

function getFirebaseAuthErrorMessage(errorCode, mode) {
    if (errorCode === 'auth/email-already-in-use') return 'Ese correo ya esta registrado. Inicia sesion con tu contraseña.';
    if (errorCode === 'auth/invalid-email') return 'El correo no es valido.';
    if (errorCode === 'auth/weak-password') return 'La contraseña debe tener al menos 6 caracteres.';
    if (errorCode === 'auth/user-not-found') return 'No encontramos una cuenta con ese correo.';
    if (errorCode === 'auth/wrong-password') return 'La contraseña es incorrecta.';
    if (errorCode === 'auth/invalid-credential') return 'El correo o la contraseña no son correctos.';
    if (errorCode === 'auth/too-many-requests') return 'Hay demasiados intentos. Espera un momento e intenta de nuevo.';
    return mode === 'register'
        ? 'No se pudo completar el registro. Intenta de nuevo.'
        : 'No se pudo iniciar sesion. Intenta de nuevo.';
}

async function handleFirebaseAccess(scope, mode) {
    const accessData = getAccessFormData(scope);
    const validation = validateAccessRequest(accessData, mode === 'register');
    if (!validation.ok) {
        setFeedbackMessage(accessData.feedbackEl, validation.message, 'error');
        return;
    }

    const auth = getFirebaseAuthInstance();
    if (!auth) {
        setFeedbackMessage(accessData.feedbackEl, 'Firebase Authentication no esta disponible en este momento.', 'error');
        return;
    }

    try {
        firebaseServiceState.pendingAccessContext = {
            ...accessData,
            email: accessData.email.toLowerCase()
        };
        const userCredential = mode === 'register'
            ? await auth.createUserWithEmailAndPassword(accessData.email, accessData.password)
            : await auth.signInWithEmailAndPassword(accessData.email, accessData.password);
        const firebaseUser = userCredential.user;
        const firestoreProfile = await fetchUserRecordFromFirestore(firebaseUser.uid);
        const requestedPrivilegedRole = accessData.role === 'owner' || accessData.role === 'committee';

        if (mode === 'login' && firestoreProfile?.role && firestoreProfile.role !== accessData.role && !requestedPrivilegedRole) {
            await auth.signOut();
            firebaseServiceState.pendingAccessContext = null;
            setFeedbackMessage(accessData.feedbackEl, `Este correo esta registrado con acceso ${getRoleLabel(firestoreProfile.role)}.`, 'error');
            return;
        }

        const resolvedFirestoreProfile = requestedPrivilegedRole
            ? {
                ...(firestoreProfile || {}),
                role: accessData.role
            }
            : firestoreProfile;

        const mergedProfile = buildProfileFromFirebaseUser(firebaseUser, resolvedFirestoreProfile, accessData);
        applyAuthenticatedProfile(mergedProfile);
        await saveUserRecordToFirestore(mergedProfile);
        firebaseServiceState.pendingAccessContext = null;
        addCommunityNotification(
            mode === 'register' ? 'Registro completado' : 'Sesion iniciada',
            `${mergedProfile.name} ingreso con acceso ${getRoleLabel(mergedProfile.role)}.`,
            'info'
        );

        setFeedbackMessage(
            accessData.feedbackEl,
            mode === 'register' ? 'Registro completado. Redirigiendo...' : 'Sesion iniciada correctamente. Redirigiendo...',
            'success'
        );

        state.flashMessage = {
            type: 'success',
            message: mode === 'register'
                ? 'Registro completado correctamente.'
                : 'Sesion iniciada correctamente.'
        };
        hideStartupAccess();
        setActiveNav('home');
        renderView('home');
    } catch (error) {
        firebaseServiceState.pendingAccessContext = null;
        setFeedbackMessage(accessData.feedbackEl, getFirebaseAuthErrorMessage(error.code, mode), 'error');
    }
}

function initializeFirebaseServices() {
    const app = getFirebaseAppInstance();
    if (!app) {
        return;
    }

    setupFirebaseAuthListener();
}

function setupFirebaseAuthListener() {
    const auth = getFirebaseAuthInstance();
    if (!auth || firebaseServiceState.authListenerBound) {
        return;
    }

    firebaseServiceState.authListenerBound = true;
    auth.onAuthStateChanged(async (firebaseUser) => {
        firebaseServiceState.authReady = true;

        if (firebaseUser) {
            const firestoreProfile = await fetchUserRecordFromFirestore(firebaseUser.uid);
            const pendingAccessData = firebaseServiceState.pendingAccessContext
                && firebaseServiceState.pendingAccessContext.email === (firebaseUser.email || '').toLowerCase()
                ? firebaseServiceState.pendingAccessContext
                : null;
            const resolvedFirestoreProfile = pendingAccessData?.role
                ? {
                    ...(firestoreProfile || {}),
                    role: pendingAccessData.role
                }
                : firestoreProfile;
            const mergedProfile = buildProfileFromFirebaseUser(firebaseUser, resolvedFirestoreProfile || {}, pendingAccessData || {});
            applyAuthenticatedProfile(mergedProfile);
            await saveUserRecordToFirestore(mergedProfile);
            firebaseServiceState.pendingAccessContext = null;
            hideStartupAccess();
            return;
        }

        firebaseServiceState.pendingAccessContext = null;
        if (state.profile.firebaseUid || state.profile.loggedIn) {
            resetAuthenticatedProfile();
            setActiveNav('home');
            renderView('home');
        }
        showStartupAccess();
    });
}

function showStartupAccess() {
    const splash = document.getElementById('splash-screen');
    splash.classList.remove('hidden-splash');
}

function hideStartupAccess() {
    const splash = document.getElementById('splash-screen');
    splash.classList.add('hidden-splash');
}

function setActiveNav(targetView) {
    navButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.target === targetView);
    });
}

function loadRedemptionHistory() {
    const savedHistory = localStorage.getItem('communityRedemptionHistory');
    if (savedHistory) {
        state.redemptionHistory = JSON.parse(savedHistory);
    }
}

function saveRedemptionHistory() {
    localStorage.setItem('communityRedemptionHistory', JSON.stringify(state.redemptionHistory));
}

function loadThemePreference() {
    const savedTheme = localStorage.getItem('communityAppTheme');
    applyTheme(savedTheme === 'dark');
}

function applyTheme(isDark) {
    document.body.classList.toggle('dark-theme', isDark);
}

window.toggleThemePreference = function(isDark) {
    applyTheme(isDark);
    localStorage.setItem('communityAppTheme', isDark ? 'dark' : 'light');
};

window.saveNewsArticle = function() {
    if (!canManageContent()) {
        return;
    }

    const titleInput = document.getElementById('admin-news-title');
    const categoryInput = document.getElementById('admin-news-category');
    const bodyInput = document.getElementById('admin-news-body');
    const feedbackEl = document.getElementById('admin-news-feedback');
    const title = titleInput.value.trim();
    const category = categoryInput.value.trim() || 'General';
    const body = bodyInput.value.trim();

    if (title.length < 4 || body.length < 12) {
        feedbackEl.textContent = 'Completa mejor el titulo y el contenido de la noticia.';
        feedbackEl.className = 'feedback-msg show feedback-error';
        return;
    }

    const article = {
        id: state.editingNewsId || `news-${Date.now()}`,
        title,
        category,
        body,
        date: new Date().toLocaleDateString('es-MX')
    };

    if (state.editingNewsId) {
        state.news = state.news.map((item) => item.id === state.editingNewsId ? article : item);
    } else {
        state.news.unshift(article);
    }

    state.editingNewsId = '';
    saveNews();
    renderView('profile');
    const updatedFeedback = document.getElementById('admin-news-feedback');
    if (updatedFeedback) {
        updatedFeedback.textContent = 'Noticia guardada correctamente.';
        updatedFeedback.className = 'feedback-msg show feedback-success';
    }
};

window.editNewsArticle = function(newsId) {
    if (!canManageContent()) {
        return;
    }

    state.editingNewsId = newsId;
    renderView('profile');
};

window.cancelNewsEdit = function() {
    state.editingNewsId = '';
    renderView('profile');
};

window.deleteNewsArticle = function(newsId) {
    if (!canManageContent()) {
        return;
    }

    state.news = state.news.filter((item) => item.id !== newsId);
    if (state.editingNewsId === newsId) {
        state.editingNewsId = '';
    }
    saveNews();
    renderView('profile');
};

window.submitIncidentComment = function(incidentId) {
    if (!incidentId) {
        return;
    }

    const input = document.getElementById('incident-comment-input');
    const feedbackEl = document.getElementById('incident-comment-feedback');
    const message = input.value.trim();

    if (message.length < 6) {
        feedbackEl.textContent = 'Escribe un comentario un poco mas detallado.';
        feedbackEl.className = 'feedback-msg show feedback-error';
        return;
    }

    state.comments.unshift({
        id: `comment-${Date.now()}`,
        incidentId,
        author: state.profile.name || 'Invitado',
        authorRole: state.profile.role,
        message,
        date: new Date().toLocaleDateString('es-MX'),
        status: canManageContent() ? 'Publicado' : 'Pendiente'
    });

    saveComments();
    input.value = '';
    feedbackEl.textContent = canManageContent()
        ? 'Comentario publicado correctamente.'
        : 'Comentario enviado a revision.';
    feedbackEl.className = 'feedback-msg show feedback-success';
    renderView('info');
};

window.approveComment = function(commentId) {
    if (!canManageContent()) {
        return;
    }

    state.comments = state.comments.map((comment) => (
        comment.id === commentId
            ? { ...comment, status: 'Publicado' }
            : comment
    ));
    saveComments();
    renderView(state.currentView);
};

window.deleteComment = function(commentId) {
    if (!canManageContent()) {
        return;
    }

    state.comments = state.comments.filter((comment) => comment.id !== commentId);
    saveComments();
    renderView(state.currentView);
};

window.adjustMemberPoints = function(memberId, delta) {
    if (!canManageContent()) {
        return;
    }

    let updatedMember = null;
    state.memberPoints = state.memberPoints.map((member) => {
        if (member.id !== memberId) {
            return member;
        }

        updatedMember = {
            ...member,
            points: Math.max(0, member.points + delta),
            updatedAt: new Date().toISOString()
        };
        return updatedMember;
    });

    if (!updatedMember) {
        return;
    }

    if (getCurrentMemberId() === updatedMember.id) {
        state.points = updatedMember.points;
        savePoints();
        updatePointsDisplay();
    }

    saveMemberPoints();
    renderView('profile');
    const feedbackEl = document.getElementById('admin-points-feedback');
    if (feedbackEl) {
        feedbackEl.textContent = `Puntos actualizados para ${updatedMember.name}.`;
        feedbackEl.className = 'feedback-msg show feedback-success';
    }
};

window.openNotificationManager = function(notificationId) {
    if (!canManageContent()) {
        return;
    }

    state.editingNotificationId = notificationId;
    setActiveNav('info');
    renderView('info');
};

window.openIncidentManager = function(incidentId) {
    if (!canManageContent()) {
        return;
    }

    editIncident(incidentId);
    setActiveNav('info');
};

function getCommentsForIncident(incidentId, includePending = false) {
    return state.comments.filter((comment) => (
        comment.incidentId === incidentId
        && (includePending || comment.status === 'Publicado')
    ));
}

function getIncidentTitleById(incidentId) {
    const incident = state.incidents.find((item) => item.id === incidentId);
    return incident ? incident.title : 'Incidencia general';
}

function getCurrentMemberId() {
    if (state.profile.firebaseUid) {
        return state.profile.firebaseUid;
    }

    if (state.profile.email) {
        return state.profile.email.trim().toLowerCase();
    }

    if (state.profile.name && state.profile.name !== 'Invitado') {
        return `guest-${state.profile.name.trim().toLowerCase().replace(/\s+/g, '-')}`;
    }

    return '';
}

function ensureCurrentMemberRecord() {
    const memberId = getCurrentMemberId();
    if (!memberId) {
        return;
    }

    const memberRecord = {
        id: memberId,
        name: state.profile.name || 'Invitado',
        email: state.profile.email || '',
        role: state.profile.role,
        colonia: state.profile.colonia,
        points: state.points,
        updatedAt: new Date().toISOString()
    };

    const existingMember = state.memberPoints.find((member) => member.id === memberId);
    if (existingMember) {
        const hasChanges = existingMember.name !== memberRecord.name
            || existingMember.email !== memberRecord.email
            || existingMember.role !== memberRecord.role
            || existingMember.colonia !== memberRecord.colonia
            || existingMember.points !== memberRecord.points;

        if (!hasChanges) {
            return;
        }

        state.memberPoints = state.memberPoints.map((member) => (
            member.id === memberId ? memberRecord : member
        ));
    } else {
        state.memberPoints.unshift(memberRecord);
    }

    saveMemberPoints();
}

function syncCurrentPointsFromMembers() {
    const memberId = getCurrentMemberId();
    if (!memberId) {
        return;
    }

    const currentMember = state.memberPoints.find((member) => member.id === memberId);
    if (!currentMember || currentMember.points === state.points) {
        return;
    }

    state.points = currentMember.points;
    savePoints();
    updatePointsDisplay();
}

function getSharedCloudPayload() {
    return {
        notifications: state.notifications,
        incidents: state.incidents,
        workshops: state.workshops,
        communityTasks: state.communityTasks,
        rewards: state.rewards,
        communityInfo: state.communityInfo,
        news: state.news,
        comments: state.comments,
        memberPoints: state.memberPoints,
        updatedAt: new Date().toISOString()
    };
}

function writeSharedDataToLocalStorage() {
    localStorage.setItem('communityNotifications', JSON.stringify(state.notifications));
    localStorage.setItem('communityIncidents', JSON.stringify(state.incidents));
    localStorage.setItem('communityWorkshops', JSON.stringify(state.workshops));
    localStorage.setItem('communityTasks', JSON.stringify(state.communityTasks));
    localStorage.setItem('communityRewards', JSON.stringify(state.rewards));
    localStorage.setItem('communityInfo', JSON.stringify(state.communityInfo));
    localStorage.setItem('communityNews', JSON.stringify(state.news));
    localStorage.setItem('communityComments', JSON.stringify(state.comments));
    localStorage.setItem('communityMemberPoints', JSON.stringify(state.memberPoints));
}

function applySharedCloudPayload(payload) {
    if (!payload || typeof payload !== 'object') {
        return;
    }

    cloudSyncState.applyingRemoteData = true;
    state.notifications = Array.isArray(payload.notifications) && payload.notifications.length
        ? payload.notifications
        : getDefaultNotifications();
    state.incidents = Array.isArray(payload.incidents) && payload.incidents.length
        ? payload.incidents.map(normalizeIncident)
        : getDefaultIncidents();
    state.workshops = Array.isArray(payload.workshops)
        ? payload.workshops
        : getDefaultWorkshops();
    state.communityTasks = Array.isArray(payload.communityTasks) && payload.communityTasks.length
        ? payload.communityTasks
        : getDefaultCommunityTasks();
    state.rewards = Array.isArray(payload.rewards) && payload.rewards.length
        ? payload.rewards
        : getDefaultRewards();
    state.communityInfo = {
        ...getDefaultCommunityInfo(),
        ...(payload.communityInfo || {})
    };
    state.news = Array.isArray(payload.news) && payload.news.length
        ? payload.news
        : getDefaultNews();
    state.comments = Array.isArray(payload.comments)
        ? payload.comments
        : [];
    state.memberPoints = Array.isArray(payload.memberPoints)
        ? payload.memberPoints
        : [];
    writeSharedDataToLocalStorage();
    syncCurrentPointsFromMembers();
    cloudSyncState.applyingRemoteData = false;
    renderView(state.currentView);
}

function getCloudSyncLabel() {
    return cloudSyncState.enabled
        ? 'Firebase conectado'
        : 'Modo local (falta configurar Firebase)';
}

function scheduleCloudSync() {
    if (!cloudSyncState.enabled || cloudSyncState.applyingRemoteData) {
        return;
    }

    if (cloudSyncState.saveTimeout) {
        clearTimeout(cloudSyncState.saveTimeout);
    }

    cloudSyncState.saveTimeout = setTimeout(() => {
        saveSharedStateToCloud();
    }, 350);
}

function saveSharedStateToCloud() {
    if (!cloudSyncState.enabled || !cloudSyncState.db || cloudSyncState.applyingRemoteData) {
        return;
    }

    cloudSyncState.db.collection('communityApp').doc(CLOUD_DOCUMENT_ID).set(getSharedCloudPayload(), { merge: true })
        .catch((error) => {
            console.error('No se pudo guardar en Firebase:', error);
        });
}

function initializeCloudSync() {
    const db = getFirestoreDbInstance();
    if (!db || cloudSyncState.unsubscribe) {
        return;
    }

    cloudSyncState.db = db;
    cloudSyncState.enabled = true;
    cloudSyncState.unsubscribe = cloudSyncState.db.collection('communityApp').doc(CLOUD_DOCUMENT_ID)
        .onSnapshot((snapshot) => {
            if (snapshot.exists) {
                applySharedCloudPayload(snapshot.data());
                return;
            }

            ensureCurrentMemberRecord();
            saveSharedStateToCloud();
        }, (error) => {
            console.error('No se pudo sincronizar Firebase:', error);
        });
}
