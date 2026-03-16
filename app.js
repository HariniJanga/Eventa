/* ============================================
   EVENTA — Application Logic
   ============================================ */

// ——— Mock Data ———
const CATEGORIES = [
    { id: 'all', name: 'All', icon: 'fas fa-globe' },
    { id: 'tech', name: 'Technology', icon: 'fas fa-laptop-code' },
    { id: 'fitness', name: 'Fitness', icon: 'fas fa-dumbbell' },
    { id: 'photo', name: 'Photography', icon: 'fas fa-camera' },
    { id: 'startup', name: 'Startups', icon: 'fas fa-rocket' },
    { id: 'books', name: 'Books', icon: 'fas fa-book' },
    { id: 'music', name: 'Music', icon: 'fas fa-music' },
    { id: 'food', name: 'Food & Drink', icon: 'fas fa-utensils' },
    { id: 'art', name: 'Art & Design', icon: 'fas fa-palette' },
    { id: 'gaming', name: 'Gaming', icon: 'fas fa-gamepad' },
];

const INTERESTS = ['Technology','Fitness','Photography','Startups','Books','Music','Food & Drink','Art & Design','Gaming','Travel','Movies','Science','Yoga','Hiking','Cooking'];

const COLORS = ['#7C3AED','#3B82F6','#10B981','#F59E0B','#EF4444','#EC4899','#8B5CF6','#06B6D4','#F97316','#6366F1'];

function randColor() { return COLORS[Math.floor(Math.random() * COLORS.length)]; }
function randId() { return Math.random().toString(36).substr(2, 9); }

const MOCK_USERS = [
    { id: 'u1', name: 'Alex Chen', initials: 'AC', color: '#7C3AED', bio: 'Tech enthusiast & event organizer', interests: ['Technology','Startups','Gaming'] },
    { id: 'u2', name: 'Priya Sharma', initials: 'PS', color: '#EC4899', bio: 'Yoga instructor & photographer', interests: ['Yoga','Photography','Travel'] },
    { id: 'u3', name: 'Marcus Johnson', initials: 'MJ', color: '#10B981', bio: 'Fitness coach & marathon runner', interests: ['Fitness','Hiking','Cooking'] },
    { id: 'u4', name: 'Sara Williams', initials: 'SW', color: '#F59E0B', bio: 'Book lover & aspiring writer', interests: ['Books','Art & Design','Movies'] },
    { id: 'u5', name: 'David Kim', initials: 'DK', color: '#3B82F6', bio: 'Guitarist & music producer', interests: ['Music','Technology','Art & Design'] },
    { id: 'u6', name: 'Emma Rodriguez', initials: 'ER', color: '#EF4444', bio: 'Foodie & travel blogger', interests: ['Food & Drink','Travel','Photography'] },
    { id: 'u7', name: 'James Lee', initials: 'JL', color: '#06B6D4', bio: 'Startup founder & mentor', interests: ['Startups','Technology','Books'] },
    { id: 'u8', name: 'Olivia Park', initials: 'OP', color: '#8B5CF6', bio: 'Digital artist & designer', interests: ['Art & Design','Photography','Music'] },
];

const MOCK_EVENTS = [
    { id: 'e1', title: 'AI & Machine Learning Meetup', description: 'Join us for an evening of talks and networking about the latest in AI, deep learning, and GenAI applications. Speakers from top tech companies will share insights. Refreshments provided.', category: 'tech', date: '2026-03-20', time: '18:30', location: 'Tech Hub Coworking, MG Road', city: 'Bangalore', lat: 12.9716, lng: 77.5946, maxAttendees: 60, hostId: 'u1', attendees: ['u1','u2','u5','u7'], rsvps: { u1:'going', u2:'going', u5:'interested', u7:'going' }, featured: true, image: null },
    { id: 'e2', title: 'Sunrise Yoga in the Park', description: 'Start your morning with guided yoga sessions in Cubbon Park. Suitable for all levels. Bring your own mat and water bottle. Experience mindfulness and community.', category: 'fitness', date: '2026-03-21', time: '06:00', location: 'Cubbon Park, East Gate', city: 'Bangalore', lat: 12.9763, lng: 77.5929, maxAttendees: 30, hostId: 'u2', attendees: ['u2','u3','u6'], rsvps: { u2:'going', u3:'going', u6:'interested' }, featured: true, image: null },
    { id: 'e3', title: 'Street Photography Walk', description: 'Explore the vibrant streets of the old city with fellow photographers. Learn composition, light, and storytelling. All camera types welcome — phones included!', category: 'photo', date: '2026-03-22', time: '16:00', location: 'Town Hall Area', city: 'Bangalore', lat: 12.9656, lng: 77.5750, maxAttendees: 20, hostId: 'u8', attendees: ['u8','u2','u6','u4'], rsvps: { u8:'going', u2:'going', u6:'going', u4:'interested' }, featured: false, image: null },
    { id: 'e4', title: 'Startup Pitch Night', description: 'Watch 8 early-stage startups pitch to a panel of investors and mentors. Great networking opportunity for founders, investors, and anyone interested in the startup ecosystem.', category: 'startup', date: '2026-03-23', time: '19:00', location: 'WeWork Galaxy, Residency Road', city: 'Bangalore', lat: 12.9698, lng: 77.6010, maxAttendees: 100, hostId: 'u7', attendees: ['u7','u1','u5'], rsvps: { u7:'going', u1:'going', u5:'going' }, featured: true, image: null },
    { id: 'e5', title: 'Book Club: Sci-Fi Edition', description: 'This month we\'re reading "Project Hail Mary" by Andy Weir. Join us for a lively discussion, chai, and book swaps. New members always welcome!', category: 'books', date: '2026-03-24', time: '17:00', location: 'Atta Galatta Bookstore, Koramangala', city: 'Bangalore', lat: 12.9352, lng: 77.6245, maxAttendees: 15, hostId: 'u4', attendees: ['u4','u7','u6'], rsvps: { u4:'going', u7:'going', u6:'interested' }, featured: false, image: null },
    { id: 'e6', title: 'Open Mic Night — Music & Comedy', description: 'Show off your talent or just enjoy the show! Live music, stand-up comedy, and spoken word. Sign up to perform or come watch. Free entry with one drink.', category: 'music', date: '2026-03-25', time: '20:00', location: 'The Humming Tree, Indiranagar', city: 'Bangalore', lat: 12.9784, lng: 77.6408, maxAttendees: 80, hostId: 'u5', attendees: ['u5','u8','u3','u1'], rsvps: { u5:'going', u8:'going', u3:'interested', u1:'going' }, featured: false, image: null },
    { id: 'e7', title: 'Farm-to-Table Cooking Workshop', description: 'Learn to cook a 3-course meal using locally sourced organic ingredients. Hands-on workshop led by Chef Emma. All ingredients and utensils provided.', category: 'food', date: '2026-03-26', time: '11:00', location: 'Organic Kitchen Studio, HSR Layout', city: 'Bangalore', lat: 12.9116, lng: 77.6389, maxAttendees: 12, hostId: 'u6', attendees: ['u6','u3','u4'], rsvps: { u6:'going', u3:'going', u4:'going' }, featured: false, image: null },
    { id: 'e8', title: 'Digital Art & Design Jam', description: 'A creative jam session for digital artists and designers. Bring your tablet or laptop. Collaborate, share techniques, and create something amazing together.', category: 'art', date: '2026-03-27', time: '14:00', location: 'Lahe Lahe Café, JP Nagar', city: 'Bangalore', lat: 12.9100, lng: 77.5855, maxAttendees: 25, hostId: 'u8', attendees: ['u8','u5','u4','u2'], rsvps: { u8:'going', u5:'going', u4:'interested', u2:'going' }, featured: false, image: null },
    { id: 'e9', title: 'Weekend Gaming Tournament', description: 'Competitive and casual gaming tournament featuring Valorant, FIFA, and board games. Prizes for winners! Snacks and energy drinks provided.', category: 'gaming', date: '2026-03-28', time: '12:00', location: 'Gamer\'s Den, Whitefield', city: 'Bangalore', lat: 12.9698, lng: 77.7500, maxAttendees: 40, hostId: 'u1', attendees: ['u1','u5','u3'], rsvps: { u1:'going', u5:'going', u3:'interested' }, featured: false, image: null },
];

const MOCK_GROUPS = [
    { id: 'g1', name: 'Bangalore Tech Talks', category: 'tech', icon: '💻', color: '#7C3AED', members: ['u1','u5','u7','u2'], description: 'A community for tech enthusiasts in Bangalore. Weekly meetups, workshops, and hackathons.', events: ['e1','e4'] },
    { id: 'g2', name: 'Fitness Freaks BLR', category: 'fitness', icon: '💪', color: '#10B981', members: ['u3','u2','u6'], description: 'Get fit together! Running groups, yoga sessions, and nutrition talks.', events: ['e2'] },
    { id: 'g3', name: 'Shutter Stories', category: 'photo', icon: '📸', color: '#EC4899', members: ['u8','u2','u6','u4'], description: 'Photography community — photo walks, critiques, and exhibitions.', events: ['e3'] },
    { id: 'g4', name: 'Startup Circle', category: 'startup', icon: '🚀', color: '#F59E0B', members: ['u7','u1','u5','u4','u3'], description: 'Founders, investors, and dreamers building the next big thing.', events: ['e4'] },
    { id: 'g5', name: 'Page Turners Club', category: 'books', icon: '📚', color: '#3B82F6', members: ['u4','u7','u6','u8'], description: 'Monthly reads, discussions, and author meetups.', events: ['e5'] },
    { id: 'g6', name: 'Beat Makers BLR', category: 'music', icon: '🎵', color: '#8B5CF6', members: ['u5','u8','u3','u1'], description: 'Musicians, producers, and music lovers unite!', events: ['e6'] },
    { id: 'g7', name: 'Foodies of Bangalore', category: 'food', icon: '🍕', color: '#EF4444', members: ['u6','u3','u4','u2'], description: 'Explore restaurants, cooking workshops, and food events.', events: ['e7'] },
    { id: 'g8', name: 'Creative Collective', category: 'art', icon: '🎨', color: '#06B6D4', members: ['u8','u5','u4','u2','u1'], description: 'Artists, designers, and creators collaborating and inspiring.', events: ['e8'] },
];

const MOCK_NOTIFICATIONS = [
    { id: 'n1', type: 'event', icon: 'event', text: '<b>AI & ML Meetup</b> is happening in 4 days. Don\'t forget to RSVP!', time: '2h ago' },
    { id: 'n2', type: 'rsvp', icon: 'rsvp', text: '<b>Priya Sharma</b> is going to <b>Sunrise Yoga</b>', time: '3h ago' },
    { id: 'n3', type: 'group', icon: 'group', text: 'New event posted in <b>Bangalore Tech Talks</b>', time: '5h ago' },
    { id: 'n4', type: 'event', icon: 'event', text: '<b>Startup Pitch Night</b> has 3 new RSVPs', time: '1d ago' },
    { id: 'n5', type: 'rsvp', icon: 'rsvp', text: '<b>Marcus Johnson</b> is interested in <b>Open Mic Night</b>', time: '1d ago' },
];

const MOCK_CHATS = [
    { id: 'c1', name: 'Bangalore Tech Talks', isGroup: true, icon: '💻', color: '#7C3AED', lastMessage: 'Alex: See you all at the AI meetup!', time: '2m ago', unread: 2, messages: [
        { sender: 'u7', text: 'Hey everyone, excited for the AI meetup next week!', time: '10:30 AM' },
        { sender: 'u1', text: 'Me too! I\'ll be presenting on LLM fine-tuning', time: '10:45 AM' },
        { sender: 'u5', text: 'That sounds great. Will there be hands-on demos?', time: '11:00 AM' },
        { sender: 'u1', text: 'Yes! Bring your laptops 💻', time: '11:02 AM' },
        { sender: 'me', text: 'Can\'t wait! Should I bring anything?', time: '11:15 AM' },
        { sender: 'u1', text: 'See you all at the AI meetup!', time: '11:20 AM' },
    ]},
    { id: 'c2', name: 'Shutter Stories', isGroup: true, icon: '📸', color: '#EC4899', lastMessage: 'Olivia: Golden hour walk this Saturday?', time: '1h ago', unread: 0, messages: [
        { sender: 'u8', text: 'Anyone up for a golden hour walk this Saturday?', time: '9:00 AM' },
        { sender: 'u2', text: 'I\'m in! Which location?', time: '9:15 AM' },
        { sender: 'u8', text: 'Golden hour walk this Saturday?', time: '9:20 AM' },
    ]},
    { id: 'c3', name: 'Priya Sharma', isGroup: false, icon: null, color: '#EC4899', initials: 'PS', lastMessage: 'See you at yoga tomorrow! 🧘‍♀️', time: '3h ago', unread: 1, messages: [
        { sender: 'u2', text: 'Hey! Are you coming to yoga tomorrow?', time: '8:00 AM' },
        { sender: 'me', text: 'Yes, what time does it start?', time: '8:05 AM' },
        { sender: 'u2', text: '6 AM sharp. East gate of Cubbon Park', time: '8:10 AM' },
        { sender: 'me', text: 'Got it! I\'ll be there', time: '8:12 AM' },
        { sender: 'u2', text: 'See you at yoga tomorrow! 🧘‍♀️', time: '8:15 AM' },
    ]},
];

// ——— App State ———
let state = {
    currentPage: 'home',
    isLoggedIn: true,
    currentUser: { id: 'me', name: 'You', initials: 'YO', color: '#7C3AED', bio: 'Event explorer & community builder', interests: ['Technology','Photography','Music','Startups','Books'] },
    events: [...MOCK_EVENTS],
    groups: [...MOCK_GROUPS],
    notifications: [...MOCK_NOTIFICATIONS],
    chats: [...MOCK_CHATS],
    activeChat: null,
    activeFilter: 'all',
    searchOpen: false,
    notificationsOpen: false,
    map: null,
};

// ——— DOM References ———
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ——— Initialize ———
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        $('#splash-screen').style.display = 'none';
        $('#app').classList.remove('hidden');
        initApp();
    }, 2200);
});

function initApp() {
    renderPage('home');
    bindGlobalEvents();
}

// ——— Global Event Bindings ———
function bindGlobalEvents() {
    // Bottom nav
    $$('.nav-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const page = btn.dataset.page;
            $$('.nav-item').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.activeChat = null;
            renderPage(page);
        });
    });

    // Search toggle
    $('#btn-search-toggle').addEventListener('click', () => {
        state.searchOpen = !state.searchOpen;
        const bar = $('#search-bar');
        bar.classList.toggle('collapsed', !state.searchOpen);
        if (state.searchOpen) $('#search-input').focus();
    });
    $('#btn-search-close').addEventListener('click', () => {
        state.searchOpen = false;
        $('#search-bar').classList.add('collapsed');
        $('#search-input').value = '';
        $('#search-results').innerHTML = '';
    });
    $('#search-input').addEventListener('input', handleSearch);

    // Notifications
    $('#btn-notifications').addEventListener('click', () => {
        state.notificationsOpen = !state.notificationsOpen;
        const panel = $('#notifications-panel');
        panel.classList.toggle('hidden', !state.notificationsOpen);
        if (state.notificationsOpen) renderNotifications();
    });
    $('#btn-notif-close').addEventListener('click', () => {
        state.notificationsOpen = false;
        $('#notifications-panel').classList.add('hidden');
    });

    // Auth modal
    $('#auth-modal-close').addEventListener('click', () => $('#auth-modal').classList.add('hidden'));
    $$('.auth-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            $$('.auth-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            if (tab.dataset.tab === 'login') {
                $('#login-form').classList.remove('hidden');
                $('#signup-form').classList.add('hidden');
            } else {
                $('#login-form').classList.add('hidden');
                $('#signup-form').classList.remove('hidden');
            }
        });
    });
    $('#login-form').addEventListener('submit', handleLogin);
    $('#signup-form').addEventListener('submit', handleSignup);

    // Close modals on overlay click
    ['auth-modal','event-detail-modal','group-detail-modal'].forEach(id => {
        $(`#${id}`).addEventListener('click', (e) => {
            if (e.target.id === id) $(`#${id}`).classList.add('hidden');
        });
    });

    // Social login buttons
    $$('.btn-social').forEach(btn => {
        btn.addEventListener('click', () => {
            state.isLoggedIn = true;
            $('#auth-modal').classList.add('hidden');
            showToast('Logged in successfully!');
        });
    });
}

// ——— Page Router ———
function renderPage(page) {
    state.currentPage = page;
    const container = $('#page-container');
    container.style.animation = 'none';
    container.offsetHeight; // trigger reflow
    container.style.animation = 'pageIn 0.35s ease';

    switch (page) {
        case 'home': renderHome(container); break;
        case 'explore': renderExplore(container); break;
        case 'create': renderCreate(container); break;
        case 'messages': renderMessages(container); break;
        case 'profile': renderProfile(container); break;
    }
}

// ——— HOME PAGE ———
function renderHome(container) {
    const featured = state.events.filter(e => e.featured);
    const upcoming = state.events.slice(0, 6);
    const groups = state.groups.slice(0, 4);

    container.innerHTML = `
        <div class="welcome-banner">
            <h2>👋 Welcome back!</h2>
            <p>Discover events happening around you</p>
        </div>

        <div class="section-title">🔥 Featured Events <span class="see-all" id="see-all-featured">See All</span></div>
        <div class="featured-carousel" id="featured-carousel">
            ${featured.map(ev => renderFeaturedCard(ev)).join('')}
        </div>

        <div class="section-title">📅 Upcoming Events <span class="see-all" id="see-all-upcoming">See All</span></div>
        <div class="events-grid">
            ${upcoming.map(ev => renderEventCard(ev)).join('')}
        </div>

        <div class="section-title">👥 Popular Groups <span class="see-all" id="see-all-groups">See All</span></div>
        <div class="groups-grid">
            ${groups.map(g => renderGroupCard(g)).join('')}
        </div>
    `;

    // Bind event card clicks
    container.querySelectorAll('.event-card').forEach(card => {
        card.addEventListener('click', () => openEventDetail(card.dataset.id));
    });
    container.querySelectorAll('.featured-card').forEach(card => {
        card.addEventListener('click', () => openEventDetail(card.dataset.id));
    });
    container.querySelectorAll('.group-card').forEach(card => {
        card.addEventListener('click', () => openGroupDetail(card.dataset.id));
    });
}

function renderFeaturedCard(ev) {
    const host = MOCK_USERS.find(u => u.id === ev.hostId);
    const cat = CATEGORIES.find(c => c.id === ev.category);
    const dateStr = formatDate(ev.date);
    const gradient = getCategoryGradient(ev.category);
    return `
        <div class="featured-card" data-id="${ev.id}">
            <div class="featured-card-bg" style="background: ${gradient};"></div>
            <div class="featured-card-overlay">
                <div class="event-card-date">${dateStr} · ${ev.time}</div>
                <div class="event-card-title">${ev.title}</div>
                <div class="event-card-meta">
                    <span><i class="fas fa-map-marker-alt"></i> ${ev.location.split(',')[0]}</span>
                    <span><i class="fas fa-users"></i> ${ev.attendees.length}/${ev.maxAttendees}</span>
                </div>
            </div>
        </div>`;
}

function renderEventCard(ev) {
    const cat = CATEGORIES.find(c => c.id === ev.category);
    const dateStr = formatDate(ev.date);
    const gradient = getCategoryGradient(ev.category);
    const avatars = ev.attendees.slice(0, 3).map(uid => {
        const u = MOCK_USERS.find(x => x.id === uid) || state.currentUser;
        return `<div class="attendee-avatar" style="background:linear-gradient(135deg,${u.color},${u.color}dd)">${u.initials}</div>`;
    }).join('');
    return `
        <div class="event-card" data-id="${ev.id}">
            <div class="event-card-img" style="background:${gradient}; display:flex; align-items:center; justify-content:center; font-size:2.5rem; color:rgba(255,255,255,0.3)">
                <i class="${cat ? cat.icon : 'fas fa-calendar'}"></i>
            </div>
            <div class="event-card-body">
                <div class="event-card-date">${dateStr} · ${ev.time}</div>
                <div class="event-card-title">${ev.title}</div>
                <div class="event-card-meta">
                    <span><i class="fas fa-map-marker-alt"></i> ${ev.location.split(',')[0]}</span>
                    <span><i class="fas fa-users"></i> ${ev.attendees.length} going</span>
                </div>
            </div>
            <div class="event-card-footer">
                <div class="attendees-mini">${avatars}<span class="attendees-count">+${Math.max(0, ev.attendees.length - 3)} more</span></div>
                <span class="event-category-tag">${cat ? cat.name : ev.category}</span>
            </div>
        </div>`;
}

function renderGroupCard(g) {
    return `
        <div class="group-card" data-id="${g.id}">
            <div class="group-card-icon" style="background:${g.color}22; color:${g.color}">${g.icon}</div>
            <div class="group-card-name">${g.name}</div>
            <div class="group-card-members">${g.members.length} members</div>
        </div>`;
}

// ——— EXPLORE PAGE ———
function renderExplore(container) {
    container.innerHTML = `
        <div class="section-title">🗺️ Explore Events</div>
        <div class="filter-bar" id="filter-bar">
            ${CATEGORIES.map(c => `<button class="filter-chip ${state.activeFilter === c.id ? 'active' : ''}" data-cat="${c.id}">${c.name}</button>`).join('')}
        </div>
        <div class="map-container" id="explore-map"></div>
        <div class="section-title">Events Near You</div>
        <div id="filtered-events" class="events-grid">
            ${getFilteredEvents().map(ev => renderEventCard(ev)).join('')}
        </div>
    `;

    // Init map
    setTimeout(() => initMap('explore-map'), 100);

    // Filter chips
    container.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            state.activeFilter = chip.dataset.cat;
            container.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            const evContainer = $('#filtered-events');
            evContainer.innerHTML = getFilteredEvents().map(ev => renderEventCard(ev)).join('');
            evContainer.querySelectorAll('.event-card').forEach(card => {
                card.addEventListener('click', () => openEventDetail(card.dataset.id));
            });
            updateMapMarkers();
        });
    });

    container.querySelectorAll('.event-card').forEach(card => {
        card.addEventListener('click', () => openEventDetail(card.dataset.id));
    });
}

function getFilteredEvents() {
    if (state.activeFilter === 'all') return state.events;
    return state.events.filter(e => e.category === state.activeFilter);
}

function initMap(containerId) {
    try {
        if (state.map) { state.map.remove(); state.map = null; }
        const mapEl = document.getElementById(containerId);
        if (!mapEl) return;
        state.map = L.map(containerId).setView([12.9716, 77.5946], 12);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap'
        }).addTo(state.map);
        updateMapMarkers();
    } catch (e) { console.log('Map init error:', e); }
}

function updateMapMarkers() {
    if (!state.map) return;
    state.map.eachLayer(l => { if (l instanceof L.Marker) state.map.removeLayer(l); });
    const events = getFilteredEvents();
    events.forEach(ev => {
        const marker = L.marker([ev.lat, ev.lng]).addTo(state.map);
        marker.bindPopup(`<b>${ev.title}</b><br>${formatDate(ev.date)} · ${ev.time}<br>${ev.location.split(',')[0]}`);
        marker.on('click', () => openEventDetail(ev.id));
    });
}

// ——— CREATE EVENT PAGE ———
function renderCreate(container) {
    container.innerHTML = `
        <div class="create-form" id="create-form-container">
            <h2>✨ Create Event</h2>
            <p style="color:var(--text-secondary); font-size:0.88rem; margin-bottom:8px;">Bring people together for something amazing</p>

            <div class="image-upload-placeholder" id="image-upload">
                <i class="fas fa-cloud-upload-alt"></i>
                <span>Upload cover image</span>
            </div>

            <div class="form-group">
                <label><i class="fas fa-heading"></i> Event Title</label>
                <input type="text" id="create-title" placeholder="Give your event a catchy name" required>
            </div>

            <div class="form-group">
                <label><i class="fas fa-align-left"></i> Description</label>
                <textarea id="create-desc" placeholder="What's this event about? What should attendees expect?"></textarea>
            </div>

            <div class="form-group">
                <label><i class="fas fa-tag"></i> Category</label>
                <select id="create-category">
                    ${CATEGORIES.filter(c => c.id !== 'all').map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
                </select>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label><i class="fas fa-calendar"></i> Date</label>
                    <input type="date" id="create-date" required>
                </div>
                <div class="form-group">
                    <label><i class="fas fa-clock"></i> Time</label>
                    <input type="time" id="create-time" required>
                </div>
            </div>

            <div class="form-group">
                <label><i class="fas fa-map-marker-alt"></i> Location</label>
                <input type="text" id="create-location" placeholder="Where will it happen?">
            </div>

            <div class="form-group">
                <label><i class="fas fa-users"></i> Max Attendees</label>
                <input type="number" id="create-max" placeholder="e.g. 50" min="2" max="1000">
            </div>

            <button type="button" class="btn-primary btn-full" id="btn-create-event" style="margin-top:8px;">Create Event 🎉</button>
        </div>
    `;

    $('#btn-create-event').addEventListener('click', handleCreateEvent);
}

function handleCreateEvent() {
    const title = $('#create-title').value.trim();
    const desc = $('#create-desc').value.trim();
    const category = $('#create-category').value;
    const date = $('#create-date').value;
    const time = $('#create-time').value;
    const location = $('#create-location').value.trim();
    const max = parseInt($('#create-max').value) || 50;

    if (!title || !date || !time) {
        showToast('Please fill in title, date, and time', 'error');
        return;
    }

    const newEvent = {
        id: 'e' + randId(),
        title, description: desc || 'No description provided.',
        category, date, time,
        location: location || 'TBA', city: 'Bangalore',
        lat: 12.9716 + (Math.random()-0.5)*0.05,
        lng: 77.5946 + (Math.random()-0.5)*0.05,
        maxAttendees: max,
        hostId: 'me',
        attendees: ['me'],
        rsvps: { me: 'going' },
        featured: false, image: null
    };
    state.events.unshift(newEvent);

    const container = $('#create-form-container');
    container.innerHTML = `
        <div class="create-success">
            <i class="fas fa-check-circle"></i>
            <h3>Event Created! 🎉</h3>
            <p>"${title}" is now live</p>
            <button class="btn-primary" id="btn-view-event" style="margin-top:20px;">View Event</button>
            <button class="btn-outline" id="btn-create-another" style="margin-top:10px;">Create Another</button>
        </div>`;
    $('#btn-view-event').addEventListener('click', () => openEventDetail(newEvent.id));
    $('#btn-create-another').addEventListener('click', () => renderCreate($('#page-container')));
    showToast('Event created successfully!');
}

// ——— MESSAGES PAGE ———
function renderMessages(container) {
    if (state.activeChat) {
        renderChatView(container, state.activeChat);
        return;
    }
    container.innerHTML = `
        <div class="section-title" style="margin-bottom:16px;">💬 Messages</div>
        <div class="chat-list">
            ${state.chats.map(ch => `
                <div class="chat-item" data-id="${ch.id}">
                    <div class="chat-avatar" style="background:linear-gradient(135deg,${ch.color},${ch.color}cc)">
                        ${ch.isGroup ? ch.icon : (ch.initials || ch.name[0])}
                    </div>
                    <div class="chat-info">
                        <div class="chat-name">${ch.name}</div>
                        <div class="chat-preview">${ch.lastMessage}</div>
                    </div>
                    <div class="chat-meta">
                        <div class="chat-time">${ch.time}</div>
                        ${ch.unread > 0 ? `<div class="chat-unread">${ch.unread}</div>` : ''}
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    container.querySelectorAll('.chat-item').forEach(item => {
        item.addEventListener('click', () => {
            state.activeChat = item.dataset.id;
            renderMessages(container);
        });
    });
}

function renderChatView(container, chatId) {
    const chat = state.chats.find(c => c.id === chatId);
    if (!chat) return;

    container.innerHTML = `
        <div class="chat-view">
            <div class="chat-view-header">
                <button class="chat-back-btn" id="chat-back"><i class="fas fa-arrow-left"></i></button>
                <div class="chat-avatar" style="background:linear-gradient(135deg,${chat.color},${chat.color}cc); width:36px; height:36px; font-size:0.8rem; border-radius:50%; display:flex; align-items:center; justify-content:center; color:#fff;">
                    ${chat.isGroup ? chat.icon : (chat.initials || chat.name[0])}
                </div>
                <div>
                    <div class="chat-name" style="font-size:0.92rem;">${chat.name}</div>
                    <div style="font-size:0.7rem; color:var(--text-muted);">${chat.isGroup ? 'Group chat' : 'Online'}</div>
                </div>
            </div>
            <div class="chat-messages" id="chat-messages">
                ${chat.messages.map(m => {
                    const isSent = m.sender === 'me';
                    const sender = MOCK_USERS.find(u => u.id === m.sender);
                    return `
                        <div class="chat-bubble ${isSent ? 'sent' : 'received'}">
                            ${!isSent && chat.isGroup ? `<div style="font-size:0.7rem; font-weight:600; color:${sender?.color || 'var(--primary-light)'}; margin-bottom:3px;">${sender?.name || 'User'}</div>` : ''}
                            ${m.text}
                            <div class="chat-bubble-time">${m.time}</div>
                        </div>`;
                }).join('')}
            </div>
            <div class="chat-input-bar">
                <input type="text" id="chat-msg-input" placeholder="Type a message...">
                <button class="chat-send-btn" id="chat-send"><i class="fas fa-paper-plane"></i></button>
            </div>
        </div>
    `;

    // Scroll to bottom
    const msgs = $('#chat-messages');
    msgs.scrollTop = msgs.scrollHeight;

    $('#chat-back').addEventListener('click', () => {
        state.activeChat = null;
        renderMessages(container);
    });

    const sendMsg = () => {
        const input = $('#chat-msg-input');
        const text = input.value.trim();
        if (!text) return;
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        chat.messages.push({ sender: 'me', text, time: timeStr });
        input.value = '';
        const msgs = $('#chat-messages');
        msgs.innerHTML += `<div class="chat-bubble sent">${text}<div class="chat-bubble-time">${timeStr}</div></div>`;
        msgs.scrollTop = msgs.scrollHeight;
    };
    $('#chat-send').addEventListener('click', sendMsg);
    $('#chat-msg-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMsg(); });
}

// ——— PROFILE PAGE ———
function renderProfile(container) {
    const u = state.currentUser;
    const joinedGroups = state.groups.filter(g => g.members.includes('me') || g.members.includes(u.id));
    const rsvpEvents = state.events.filter(e => e.attendees.includes('me') || e.attendees.includes(u.id));

    container.innerHTML = `
        <div class="profile-header">
            <div class="profile-avatar">${u.initials}</div>
            <div class="profile-name">${u.name}</div>
            <div class="profile-bio">${u.bio}</div>
            <div class="profile-stats">
                <div class="profile-stat"><div class="profile-stat-num">${rsvpEvents.length}</div><div class="profile-stat-label">Events</div></div>
                <div class="profile-stat"><div class="profile-stat-num">${joinedGroups.length}</div><div class="profile-stat-label">Groups</div></div>
                <div class="profile-stat"><div class="profile-stat-num">${u.interests.length}</div><div class="profile-stat-label">Interests</div></div>
            </div>
        </div>

        <div class="interests-section">
            <div class="section-title">Your Interests</div>
            <div class="interests-grid" id="interests-grid">
                ${INTERESTS.map(i => `<span class="interest-chip ${u.interests.includes(i) ? 'selected' : ''}" data-interest="${i}">${i}</span>`).join('')}
            </div>
        </div>

        <div class="profile-section">
            <h3>My Groups</h3>
            ${joinedGroups.length > 0 ? joinedGroups.map(g => `
                <div class="profile-menu-item group-link" data-id="${g.id}">
                    <i class="fas fa-users" style="background:${g.color}22; color:${g.color}"></i>
                    <span>${g.name}</span>
                    <span class="chevron"><i class="fas fa-chevron-right"></i></span>
                </div>`).join('') : '<p style="color:var(--text-muted); font-size:0.85rem;">No groups joined yet</p>'}
        </div>

        <div class="profile-section">
            <h3>Settings</h3>
            <div class="profile-menu-item" id="btn-edit-profile">
                <i class="fas fa-pen"></i><span>Edit Profile</span><span class="chevron"><i class="fas fa-chevron-right"></i></span>
            </div>
            <div class="profile-menu-item" id="btn-logout">
                <i class="fas fa-sign-out-alt" style="background:rgba(239,68,68,0.12); color:var(--danger)"></i><span>Log Out</span><span class="chevron"><i class="fas fa-chevron-right"></i></span>
            </div>
        </div>
    `;

    // Interest chip toggle
    container.querySelectorAll('.interest-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const interest = chip.dataset.interest;
            chip.classList.toggle('selected');
            if (u.interests.includes(interest)) {
                u.interests = u.interests.filter(i => i !== interest);
            } else {
                u.interests.push(interest);
            }
        });
    });

    // Group links
    container.querySelectorAll('.group-link').forEach(link => {
        link.addEventListener('click', () => openGroupDetail(link.dataset.id));
    });

    // Logout
    $('#btn-logout')?.addEventListener('click', () => {
        state.isLoggedIn = false;
        showToast('Logged out');
        $('#auth-modal').classList.remove('hidden');
    });
}

// ——— EVENT DETAIL MODAL ———
function openEventDetail(eventId) {
    const ev = state.events.find(e => e.id === eventId);
    if (!ev) return;
    const host = MOCK_USERS.find(u => u.id === ev.hostId) || state.currentUser;
    const cat = CATEGORIES.find(c => c.id === ev.category);
    const gradient = getCategoryGradient(ev.category);
    const myRsvp = ev.rsvps['me'] || ev.rsvps[state.currentUser.id] || '';

    const attendeeChips = ev.attendees.slice(0, 8).map(uid => {
        const u = MOCK_USERS.find(x => x.id === uid) || state.currentUser;
        return `<div class="attendee-chip"><div class="attendee-chip-avatar" style="background:linear-gradient(135deg,${u.color},${u.color}dd)">${u.initials}</div>${u.name.split(' ')[0]}</div>`;
    }).join('');

    $('#event-detail-content').innerHTML = `
        <button class="modal-close" id="event-detail-close"><i class="fas fa-times"></i></button>
        <div class="event-detail-hero" style="background:${gradient}; display:flex; align-items:center; justify-content:center; font-size:3rem; color:rgba(255,255,255,0.2)">
            <i class="${cat ? cat.icon : 'fas fa-calendar'}"></i>
        </div>
        <div class="event-detail-body">
            <div class="event-card-date">${formatDate(ev.date)} · ${ev.time}</div>
            <h2>${ev.title}</h2>
            <div class="event-detail-info">
                <div class="event-detail-info-row"><i class="fas fa-map-marker-alt"></i><span>${ev.location}</span></div>
                <div class="event-detail-info-row"><i class="fas fa-users"></i><span>${ev.attendees.length} / ${ev.maxAttendees} attending</span></div>
                <div class="event-detail-info-row"><i class="fas fa-tag"></i><span>${cat ? cat.name : ev.category}</span></div>
            </div>
            <p class="event-detail-desc">${ev.description}</p>
            <div class="event-detail-host">
                <div class="host-avatar" style="background:linear-gradient(135deg,${host.color},${host.color}dd)">${host.initials}</div>
                <div class="host-info">
                    <div class="host-name">${host.name}</div>
                    <div class="host-role">Event Organizer</div>
                </div>
            </div>
            <div class="attendees-section">
                <div class="section-title">Attendees</div>
                <div class="attendees-list">${attendeeChips}</div>
            </div>
            <div class="rsvp-group">
                <button class="rsvp-btn going ${myRsvp === 'going' ? 'active' : ''}" data-rsvp="going">✓ Going</button>
                <button class="rsvp-btn interested ${myRsvp === 'interested' ? 'active' : ''}" data-rsvp="interested">⭐ Interested</button>
                <button class="rsvp-btn not-going ${myRsvp === 'not-going' ? 'active' : ''}" data-rsvp="not-going">✗ Not Going</button>
            </div>
        </div>
    `;

    $('#event-detail-modal').classList.remove('hidden');
    $('#event-detail-close').addEventListener('click', () => $('#event-detail-modal').classList.add('hidden'));

    // RSVP buttons
    $$('#event-detail-content .rsvp-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const rsvpVal = btn.dataset.rsvp;
            $$('#event-detail-content .rsvp-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            ev.rsvps['me'] = rsvpVal;
            if (rsvpVal === 'going' || rsvpVal === 'interested') {
                if (!ev.attendees.includes('me')) ev.attendees.push('me');
            } else {
                ev.attendees = ev.attendees.filter(a => a !== 'me');
            }
            showToast(`RSVP: ${rsvpVal.charAt(0).toUpperCase() + rsvpVal.slice(1).replace('-', ' ')}`);
        });
    });
}

// ——— GROUP DETAIL MODAL ———
function openGroupDetail(groupId) {
    const g = state.groups.find(x => x.id === groupId);
    if (!g) return;
    const isMember = g.members.includes('me') || g.members.includes(state.currentUser.id);
    const groupEvents = state.events.filter(e => g.events.includes(e.id));

    const discussionPosts = [
        { user: MOCK_USERS[0], text: 'Hey everyone! Excited about our upcoming event 🎉', time: '2h ago' },
        { user: MOCK_USERS[1], text: 'Who else is joining? Would love to connect!', time: '4h ago' },
        { user: MOCK_USERS[3], text: 'Great community! Glad to be here.', time: '1d ago' },
    ];

    $('#group-detail-content').innerHTML = `
        <button class="modal-close" id="group-detail-close"><i class="fas fa-times"></i></button>
        <div class="group-detail-banner" style="background:linear-gradient(135deg,${g.color},${g.color}88);">${g.icon}</div>
        <div class="group-detail-body">
            <h2>${g.name}</h2>
            <div class="group-detail-stats">
                <span><i class="fas fa-users"></i> ${g.members.length} members</span>
                <span><i class="fas fa-calendar"></i> ${g.events.length} events</span>
            </div>
            <p class="group-detail-desc">${g.description}</p>
            <div class="group-action-bar">
                <button class="btn-primary btn-sm" id="btn-join-group">${isMember ? '✓ Joined' : 'Join Group'}</button>
                <button class="btn-outline btn-sm" id="btn-share-group"><i class="fas fa-share-alt"></i> Share</button>
            </div>
            <div class="group-tabs">
                <button class="group-tab active" data-gtab="discussion">Discussion</button>
                <button class="group-tab" data-gtab="events">Events</button>
                <button class="group-tab" data-gtab="members">Members</button>
            </div>
            <div id="group-tab-content">
                <div class="discussion-feed">
                    ${discussionPosts.map(p => `
                        <div class="discussion-post">
                            <div class="discussion-post-header">
                                <div class="discussion-post-avatar" style="background:linear-gradient(135deg,${p.user.color},${p.user.color}dd)">${p.user.initials}</div>
                                <div>
                                    <div class="discussion-post-name">${p.user.name}</div>
                                    <div class="discussion-post-time">${p.time}</div>
                                </div>
                            </div>
                            <div class="discussion-post-content">${p.text}</div>
                        </div>`).join('')}
                    <div class="discussion-input-wrap">
                        <input type="text" id="discussion-input" placeholder="Write a post...">
                        <button class="btn-primary btn-sm" id="btn-post-discussion">Post</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    $('#group-detail-modal').classList.remove('hidden');
    $('#group-detail-close').addEventListener('click', () => $('#group-detail-modal').classList.add('hidden'));

    // Join/Leave
    $('#btn-join-group').addEventListener('click', () => {
        const btn = $('#btn-join-group');
        if (g.members.includes('me')) {
            g.members = g.members.filter(m => m !== 'me');
            btn.textContent = 'Join Group';
            btn.classList.remove('btn-outline');
            showToast('Left group');
        } else {
            g.members.push('me');
            btn.textContent = '✓ Joined';
            showToast('Joined group!');
        }
    });

    // Share
    $('#btn-share-group').addEventListener('click', () => showToast('Share link copied!'));

    // Tab switching
    $$('#group-detail-content .group-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            $$('#group-detail-content .group-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const tabContent = $('#group-tab-content');
            if (tab.dataset.gtab === 'events') {
                tabContent.innerHTML = groupEvents.length > 0
                    ? groupEvents.map(ev => `<div class="event-card" data-id="${ev.id}" style="margin-bottom:10px; cursor:pointer;">
                        <div class="event-card-body"><div class="event-card-date">${formatDate(ev.date)} · ${ev.time}</div><div class="event-card-title">${ev.title}</div></div></div>`).join('')
                    : '<div class="empty-state"><p>No upcoming events</p></div>';
                tabContent.querySelectorAll('.event-card').forEach(card => {
                    card.addEventListener('click', () => { $('#group-detail-modal').classList.add('hidden'); openEventDetail(card.dataset.id); });
                });
            } else if (tab.dataset.gtab === 'members') {
                tabContent.innerHTML = `<div class="attendees-list">
                    ${g.members.map(uid => {
                        const u = MOCK_USERS.find(x => x.id === uid) || state.currentUser;
                        return `<div class="attendee-chip"><div class="attendee-chip-avatar" style="background:linear-gradient(135deg,${u.color},${u.color}dd)">${u.initials}</div>${u.name}</div>`;
                    }).join('')}</div>`;
            } else {
                // Re-render discussion
                renderPage(state.currentPage);
                openGroupDetail(groupId);
            }
        });
    });

    // Post discussion
    $('#btn-post-discussion')?.addEventListener('click', () => {
        const input = $('#discussion-input');
        const text = input.value.trim();
        if (!text) return;
        const feed = $('#group-tab-content .discussion-feed');
        const postHtml = `<div class="discussion-post" style="animation: pageIn 0.3s ease;">
            <div class="discussion-post-header">
                <div class="discussion-post-avatar" style="background:linear-gradient(135deg,var(--primary),var(--accent))">${state.currentUser.initials}</div>
                <div><div class="discussion-post-name">${state.currentUser.name}</div><div class="discussion-post-time">Just now</div></div>
            </div>
            <div class="discussion-post-content">${text}</div>
        </div>`;
        feed.insertAdjacentHTML('afterbegin', postHtml);
        input.value = '';
        showToast('Posted!');
    });
}

// ——— NOTIFICATIONS ———
function renderNotifications() {
    const list = $('#notif-list');
    list.innerHTML = state.notifications.map(n => `
        <div class="notif-item">
            <div class="notif-icon ${n.icon}">
                <i class="fas ${n.icon === 'event' ? 'fa-calendar' : n.icon === 'rsvp' ? 'fa-check-circle' : 'fa-users'}"></i>
            </div>
            <div class="notif-text">
                <p>${n.text}</p>
                <div class="notif-time">${n.time}</div>
            </div>
        </div>
    `).join('');
}

// ——— SEARCH ———
function handleSearch() {
    const query = $('#search-input').value.trim().toLowerCase();
    const results = $('#search-results');
    if (!query) { results.innerHTML = ''; return; }

    const matchedEvents = state.events.filter(e => e.title.toLowerCase().includes(query) || e.category.includes(query));
    const matchedGroups = state.groups.filter(g => g.name.toLowerCase().includes(query));

    let html = '';
    matchedEvents.slice(0, 3).forEach(ev => {
        html += `<div class="search-result-item" data-type="event" data-id="${ev.id}">
            <i class="fas fa-calendar" style="color:var(--primary-light)"></i>
            <div><div style="font-weight:600; font-size:0.88rem;">${ev.title}</div><div style="font-size:0.72rem; color:var(--text-muted);">Event · ${formatDate(ev.date)}</div></div>
        </div>`;
    });
    matchedGroups.slice(0, 3).forEach(g => {
        html += `<div class="search-result-item" data-type="group" data-id="${g.id}">
            <span style="font-size:1.2rem;">${g.icon}</span>
            <div><div style="font-weight:600; font-size:0.88rem;">${g.name}</div><div style="font-size:0.72rem; color:var(--text-muted);">Group · ${g.members.length} members</div></div>
        </div>`;
    });
    if (!html) html = '<div style="padding:16px; text-align:center; color:var(--text-muted); font-size:0.85rem;">No results found</div>';
    results.innerHTML = html;

    results.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', () => {
            state.searchOpen = false;
            $('#search-bar').classList.add('collapsed');
            if (item.dataset.type === 'event') openEventDetail(item.dataset.id);
            else openGroupDetail(item.dataset.id);
        });
    });
}

// ——— AUTH ———
function handleLogin(e) {
    e.preventDefault();
    state.isLoggedIn = true;
    $('#auth-modal').classList.add('hidden');
    showToast('Welcome back!');
}
function handleSignup(e) {
    e.preventDefault();
    const name = $('#signup-name').value.trim();
    if (name) {
        state.currentUser.name = name;
        state.currentUser.initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }
    state.isLoggedIn = true;
    $('#auth-modal').classList.add('hidden');
    showToast('Account created! Welcome!');
}

// ——— Utilities ———
function formatDate(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function getCategoryGradient(cat) {
    const gradients = {
        tech: 'linear-gradient(135deg, #5B21B6, #7C3AED)',
        fitness: 'linear-gradient(135deg, #047857, #10B981)',
        photo: 'linear-gradient(135deg, #BE185D, #EC4899)',
        startup: 'linear-gradient(135deg, #B45309, #F59E0B)',
        books: 'linear-gradient(135deg, #1D4ED8, #3B82F6)',
        music: 'linear-gradient(135deg, #6D28D9, #8B5CF6)',
        food: 'linear-gradient(135deg, #B91C1C, #EF4444)',
        art: 'linear-gradient(135deg, #0E7490, #06B6D4)',
        gaming: 'linear-gradient(135deg, #4338CA, #6366F1)',
    };
    return gradients[cat] || 'linear-gradient(135deg, #5B21B6, #1a1a2e)';
}

// Toast notification
function showToast(message, type = 'success') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.cssText = `
        position: fixed; bottom: 90px; left: 50%; transform: translateX(-50%);
        background: ${type === 'error' ? 'var(--danger)' : 'var(--success)'}; color: #fff;
        padding: 12px 24px; border-radius: var(--radius-full); font-size: 0.85rem; font-weight: 600;
        z-index: 500; animation: slideUp 0.3s ease, fadeIn 0.3s ease;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3); max-width: 340px; text-align: center;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.3s'; setTimeout(() => toast.remove(), 300); }, 2500);
}
