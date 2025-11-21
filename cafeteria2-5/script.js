// Datos del menú y productos
const menuData = {
    cafes: [
        { 
            id: 1, 
            name: "Espresso", 
            price: 2800, 
            description: "Café intenso y aromático, perfecto para empezar el día con energía."
        },
        { 
            id: 2, 
            name: "Cappuccino", 
            price: 3900, 
            description: "La combinación perfecta de espresso, leche vaporizada y espuma cremosa."
        },
        { 
            id: 3, 
            name: "Latte", 
            price: 4500, 
            description: "Suave y cremoso, con un toque de arte latte en cada taza."
        },
        { 
            id: 4, 
            name: "Mocha", 
            price: 5000, 
            description: "La deliciosa combinación de espresso, chocolate y leche vaporizada."
        },
        { 
            id: 5, 
            name: "Americano", 
            price: 3300, 
            description: "Café espresso diluido en agua caliente, ideal para quienes prefieren un sabor más suave."
        }
    ],
    bebidas: [
        { 
            id: 6, 
            name: "Té Matcha", 
            price: 4200, 
            description: "Té verde japonés en polvo, rico en antioxidantes y de sabor único."
        },
        { 
            id: 7, 
            name: "Chocolate Caliente", 
            price: 4500, 
            description: "Preparado con auténtico chocolate belga y leche cremosa."
        },
        { 
            id: 8, 
            name: "Smoothie de Frutas", 
            price: 5000, 
            description: "Mezcla refrescante de frutas de temporada y yogur natural."
        },
        { 
            id: 9, 
            name: "Limónada Casera", 
            price: 3600, 
            description: "Refrescante bebida con limones naturales y un toque de menta."
        }
    ],
    comidas: [
        { 
            id: 10, 
            name: "Tostada de Aguacate", 
            price: 7200, 
            description: "Pan artesano tostado con aguacate, tomate cherry y semillas de sésamo."
        },
        { 
            id: 11, 
            name: "Bagel con Salmón", 
            price: 9800, 
            description: "Bagel integral con salmón ahumado, queso crema y alcaparras."
        },
        { 
            id: 12, 
            name: "Ensalada César", 
            price: 8400, 
            description: "Lechuga romana, pollo a la parrilla, crutones y nuestra salsa césar casera."
        },
        { 
            id: 13, 
            name: "Sándwich Club", 
            price: 7800, 
            description: "Tres pisos de pan tostado con pavo, bacon, lechuga, tomate y mayonesa."
        }
    ],
    reposteria: [
        { 
            id: 14, 
            name: "Croissant", 
            price: 2800, 
            description: "Hojaldre crujiente y mantecoso, horneado diariamente."
        },
        { 
            id: 15, 
            name: "Tarta de Queso", 
            price: 5000, 
            description: "Nuestra famosa tarta de queso al horno con base de galleta."
        },
        { 
            id: 16, 
            name: "Brownie de Chocolate", 
            price: 4200, 
            description: "Intenso y jugoso, con trozos de nuez y cobertura de chocolate."
        },
        { 
            id: 17, 
            name: "Magdalena de Arándanos", 
            price: 2500, 
            description: "Esponjosa magdalena con arándanos frescos y crujiente de azúcar."
        }
    ]
};

const promotionsData = [
    { 
        id: 1, 
        name: "Desayuno Completo", 
        price: 6200, 
        description: "Café + Zumo Natural + Tostada con Tomate y Aceite",
        discount: "20%"
    },
    { 
        id: 2, 
        name: "Merienda Dulce", 
        price: 4500, 
        description: "Café o Infusión + Pastel a Elección",
        discount: "15%"
    },
    { 
        id: 3, 
        name: "Combo Parejas", 
        price: 13500, 
        description: "2 Cafés + 2 Porciones de Tarta + 1 Botella de Agua",
        discount: "25%"
    }
];

const servicesData = [
    {
        id: 1,
        icon: "📦",
        title: "Take Away",
        description: "Lleva tu café y comida favorita donde quieras con nuestro servicio para llevar."
    },
    {
        id: 2,
        icon: "🏢",
        title: "Catering Empresas",
        description: "Servicio de desayunos y coffee breaks para empresas y eventos."
    },
    {
        id: 3,
        icon: "🎉",
        title: "Eventos Privados",
        description: "Celebra tus eventos especiales en un ambiente único y acogedor."
    },
    {
        id: 4,
        icon: "🚴",
        title: "Delivery",
        description: "Disfruta de nuestros productos en casa con nuestro servicio a domicilio."
    }
];

// Estado de la aplicación
let cart = [];
let currentCategory = 'cafes';
let currentUser = CURRENT_USER || null;
let currentRating = 0;

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    loadMenu('cafes');
    loadPromotions();
    loadServices();
    updateCart();
    checkLoginStatus();
    setupEventListeners();
});

// Configurar event listeners
function setupEventListeners() {
    // Selector de categorías
    document.querySelectorAll('.category-btn').forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterMenu(category);
        });
    });
    
    // Menú móvil
    document.querySelector('.menu-toggle').addEventListener('click', function() {
        document.querySelector('.nav-menu').classList.toggle('show');
    });
    
    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            document.querySelector('.nav-menu').classList.remove('show');
        });
    });
}

// Funciones del menú
function filterMenu(category) {
    currentCategory = category;
    
    // Actualizar botones activos
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.category-btn[data-category="${category}"]`).classList.add('active');
    
    // Cargar menú
    loadMenu(category);
}

function loadMenu(category) {
    const container = document.querySelector('.menu-container');
    const items = menuData[category];
    
    container.innerHTML = items.map(item => `
    <div class="menu-item">
        <h3>${item.name}</h3>
        <div class="price">$${item.price.toFixed(0)}</div>
        <p class="description">${item.description}</p>
        <button class="add-to-cart" onclick="addToCart(${item.id})">Añadir al Carrito</button>
    </div>
`).join('');
}

function loadPromotions() {
    const container = document.querySelector('.promotions-container');
    
    container.innerHTML = promotionsData.map(promo => `
    <div class="promotion-card">
        <h3>${promo.name}</h3>
        <p>${promo.description}</p>
        <div class="discount">-${promo.discount}</div>
        <div class="price">$${promo.price.toFixed(0)}</div>
        <button class="add-to-cart" onclick="addPromotionToCart(${promo.id})">Aprovechar Oferta</button>
    </div>
`).join('');
}

function loadServices() {
    const container = document.querySelector('.services-grid');
    
    container.innerHTML = servicesData.map(service => `
        <div class="service-card">
            <div class="service-icon">${service.icon}</div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        </div>
    `).join('');
}

// Funciones del carrito
function addToCart(itemId) {
    // Buscar el item en todas las categorías
    let item = null;
    for (const category in menuData) {
        item = menuData[category].find(i => i.id === itemId);
        if (item) break;
    }
    
    if (item) {
        const existingItem = cart.find(cartItem => cartItem.id === itemId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...item,
                quantity: 1
            });
        }
        
        updateCart();
        showNotification(`${item.name} añadido al carrito`);
    }
}

function addPromotionToCart(promoId) {
    const promo = promotionsData.find(p => p.id === promoId);
    
    if (promo) {
        cart.push({
            ...promo,
            quantity: 1,
            isPromotion: true
        });
        
        updateCart();
        showNotification(`Promoción ${promo.name} añadida al carrito`);
    }
}

function updateCart() {
    // Actualizar contador
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
    
    // Actualizar botón de checkout
    document.getElementById('checkoutBtn').disabled = cart.length === 0;
}

function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    sidebar.classList.toggle('open');
    
    if (sidebar.classList.contains('open')) {
        renderCart();
    }
}

function renderCart() {
    const itemsContainer = document.querySelector('.cart-items');
    const totalElement = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p style="text-align: center; padding: 2rem;">Tu carrito está vacío</p>';
        totalElement.textContent = '0.00';
        return;
    }
    
    itemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <span class="cart-item-name">${item.name}</span>
                <span class="cart-item-price">$${item.price.toFixed(0)}</span>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">×</button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalElement.textContent = total.toFixed(2);
}

function increaseQuantity(itemId) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        item.quantity += 1;
        updateCart();
        renderCart();
    }
}

function decreaseQuantity(itemId) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        if (item.quantity > 1) {
            item.quantity -= 1;
        } else {
            removeFromCart(itemId);
            return;
        }
        updateCart();
        renderCart();
    }
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCart();
    renderCart();
    showNotification('Producto eliminado del carrito');
}

// CHECKOUT PRINCIPAL
function checkout() {
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío', 'error');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Simular proceso de pago
    showNotification('Procesando tu pedido...', 'info');
    
    setTimeout(() => {
        // Crear objeto de compra para el ticket
        const compra = {
            id: 'TKT-' + Date.now(),
            fecha: new Date().toLocaleString(),
            cliente: currentUser ? currentUser.nombre : 'Cliente Caféamigo',
            productos: cart.map(item => ({
                nombre: item.name,
                precio: item.price,
                cantidad: item.quantity,
                subtotal: (item.price * item.quantity)
            }))
        };
        
        // Generar y descargar ticket
        generarTicket(compra);
        
        // Aplicar descuento si hay superclásico
        aplicarDescuentoSuperclasico();
        
        alert(`¡Pedido realizado con éxito!\nTotal: $${total.toFixed(0)}\nEl ticket se ha descargado automáticamente.`);
        cart = [];
        updateCart();
        renderCart();
        toggleCart();
    }, 1500);
}

// Función para generar y descargar ticket TXT
function generarTicket(compra) {
    let contenido = `
==================================================
            CAFÉ AROMA & SABOR
==================================================
Fecha: ${compra.fecha}
N° Ticket: ${compra.id}
Cliente: ${compra.cliente}
==================================================
           DETALLE DE PRODUCTOS
==================================================
`;

    let total = 0;
    compra.productos.forEach((producto, index) => {
        const subtotal = producto.precio * producto.cantidad;
        total += subtotal;
       contenido += `
${(index + 1).toString().padStart(2, '0')}. ${producto.nombre}
     Cantidad: ${producto.cantidad} x $${producto.precio.toFixed(0)}
     Subtotal: $${subtotal.toFixed(0)}
`;
    });

    const iva = total * 0.21;
    const totalConIva = total + iva;

    contenido += `
==================================================
SUBTOTAL: $${total.toFixed(0)}
IVA (21%): $${iva.toFixed(0)}
TOTAL: $${totalConIva.toFixed(0)}
==================================================
        
      ¡Gracias por su visita!
   Esperamos verle pronto nuevamente
        
==================================================
    `;

    // Crear y descargar archivo
    const blob = new Blob([contenido], { type: 'text/plain; charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ticket_${compra.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

//  LOGIN
function showLoginModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="closeModal()">&times;</span>
            <h3>Iniciar Sesión</h3>
            <form id="loginForm">
                <input type="email" placeholder="Correo electrónico" required>
                <input type="password" placeholder="Contraseña" required>
                <button type="submit">Ingresar</button>
            </form>
            <p>¿No tienes cuenta? <a href="#" onclick="showRegisterModal()">Regístrate</a></p>
        </div>
    `;
    document.body.appendChild(modal);
    
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        const password = this.querySelector('input[type="password"]').value;
        loginUser(email, password);
    });
}

function showRegisterModal() {
    closeModal();
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="closeModal()">&times;</span>
            <h3>Registrarse</h3>
            <form id="registerForm">
                <input type="text" placeholder="Nombre completo" required>
                <input type="email" placeholder="Correo electrónico" required>
                <input type="password" placeholder="Contraseña" required>
                <input type="tel" placeholder="Teléfono">
                <button type="submit">Registrarse</button>
            </form>
        </div>
    `;
    document.body.appendChild(modal);
    
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const nombre = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const password = this.querySelector('input[type="password"]').value;
        const telefono = this.querySelector('input[type="tel"]').value;
        registerUser(nombre, email, password, telefono);
    });
}

function loginUser(email, password) {
    // Simulación de login
    currentUser = {
        nombre: email.split('@')[0],
        email: email,
        telefono: '123-456-789'
    };
    closeModal();
    showNotification(`¡Bienvenido ${currentUser.nombre}!`, 'success');
    updateUserInterface();
}

function registerUser(nombre, email, password, telefono) {
    // Simulación de registro
    currentUser = { nombre, email, telefono };
    closeModal();
    showNotification(`¡Cuenta creada para ${nombre}!`, 'success');
    updateUserInterface();
}

function logoutUser() {
    currentUser = null;
    showNotification('Sesión cerrada', 'info');
    updateUserInterface();
}

function checkLoginStatus() {
    // Verificar si hay usuario en localStorage
    const savedUser = localStorage.getItem('cafeUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserInterface();
    }
}

function updateUserInterface() {
    const loginItem = document.querySelector('.login-item');
    
    if (currentUser) {
        if (loginItem) {
            loginItem.innerHTML = `<a href="#" onclick="logoutUser()">Cerrar Sesión (${currentUser.nombre})</a>`;
        }
    } else {
        if (loginItem) {
            loginItem.innerHTML = '<a href="#" onclick="showLoginModal()">Iniciar Sesión</a>';
        }
    }
    
    // Guardar en localStorage
    if (currentUser) {
        localStorage.setItem('cafeUser', JSON.stringify(currentUser));
    } else {
        localStorage.removeItem('cafeUser');
    }
}

function closeModal() {
    const modal = document.querySelector('.modal');
    if (modal) {
        modal.remove();
    }
}

// SISTEMA DE RESEÑAS
function showReviewsModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="closeModal()">&times;</span>
            <h3>Reseñas de Clientes</h3>
            <div class="reviews-container">
                <div class="review">
                    <div class="review-header">
                        <strong>María González</strong>
                        <div class="rating">★★★★★</div>
                    </div>
                    <p>"El mejor café de la ciudad, sin duda. Ambiente acogedor y atención excelente."</p>
                    <small>Hace 2 días</small>
                </div>
                <div class="review">
                    <div class="review-header">
                        <strong>Carlos López</strong>
                        <div class="rating">★★★★☆</div>
                    </div>
                    <p>"Me encanta venir los fines de semana. Los brownies son increíbles."</p>
                    <small>Hace 1 semana</small>
                </div>
                <div class="review">
                    <div class="review-header">
                        <strong>Ana Martínez</strong>
                        <div class="rating">★★★★★</div>
                    </div>
                    <p>"El servicio delivery es rápido y la comida llega perfecta. ¡Muy recomendable!"</p>
                    <small>Hace 3 días</small>
                </div>
            </div>
            ${currentUser ? `
            <form class="add-review" id="reviewForm">
                <h4>Deja tu reseña</h4>
                <textarea placeholder="Comparte tu experiencia..." required></textarea>
                <div class="rating-input">
                    <span>Calificación:</span>
                    <div class="stars" id="ratingStars">
                        <span onclick="setRating(1)">☆</span>
                        <span onclick="setRating(2)">☆</span>
                        <span onclick="setRating(3)">☆</span>
                        <span onclick="setRating(4)">☆</span>
                        <span onclick="setRating(5)">☆</span>
                    </div>
                </div>
                <button type="submit">Enviar Reseña</button>
            </form>
            ` : '<p><a href="#" onclick="showLoginModal(); closeModal();">Inicia sesión</a> para dejar una reseña</p>'}
        </div>
    `;
    document.body.appendChild(modal);
    
    if (currentUser) {
        document.getElementById('reviewForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const reviewText = this.querySelector('textarea').value;
            if (currentRating === 0) {
                showNotification('Por favor selecciona una calificación', 'error');
                return;
            }
            showNotification('¡Reseña enviada con éxito!', 'success');
            closeModal();
        });
    }
}

function setRating(rating) {
    currentRating = rating;
    const stars = document.querySelectorAll('#ratingStars span');
    stars.forEach((star, index) => {
        star.textContent = index < rating ? '★' : '☆';
        star.classList.toggle('active', index < rating);
    });
}

// DESCUENTO SUPERCLÁSICO
function aplicarDescuentoSuperclasico() {
    // Simular si ganó el superclásico (50% de probabilidad)
    const ganoSuperclasico = Math.random() > 0.5;
    
    if (ganoSuperclasico) {
        showNotification('🎉 ¡Felicidades! Por ganar el superclásico tienes 20% de descuento en tu próxima visita!', 'success');
    }
}

// IMPRIMIR MENÚ
function imprimirMenu() {
    const ventanaImpresion = window.open('', '_blank');
    ventanaImpresion.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Menú - Cafetería Aroma & Sabor</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #8B4513; text-align: center; }
                .categoria { margin: 20px 0; }
                .producto { margin: 10px 0; }
                .precio { float: right; font-weight: bold; }
                @media print { body { margin: 0; } }
            </style>
        </head>
        <body>
            <h1>Menú - Cafetería Aroma & Sabor</h1>
            ${Object.entries(menuData).map(([categoria, productos]) => `
                <div class="categoria">
                    <h2>${categoria.toUpperCase()}</h2>
                    ${productos.map(producto => `
                        <div class="producto">
                            <strong>${producto.name}</strong>
                            <span class="precio">$${producto.price.toFixed(0)}</span>
                            <br><em>${producto.description}</em>
                        </div>
                    `).join('')}
                </div>
            `).join('')}
        </body>
        </html>
    `);
    ventanaImpresion.document.close();
    ventanaImpresion.print();
}

// TRABAJA CON NOSOTROS MEJORADO
function showJobsModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="closeModal()">&times;</span>
            <h3>Trabaja con Nosotros</h3>
            <p>¿Te apasiona el café y el servicio al cliente? ¡Únete a nuestro equipo!</p>
            <form id="jobForm">
                <input type="text" placeholder="Nombre completo" required>
                <input type="email" placeholder="Correo electrónico" required>
                <input type="tel" placeholder="Teléfono" required>
                
                <select required>
                    <option value="">Selecciona puesto</option>
                    <option value="barista">Barista</option>
                    <option value="cocina">Ayudante de Cocina</option>
                    <option value="mesero">Mesero/a</option>
                    <option value="cajero">Cajero/a</option>
                    <option value="limpieza">Personal de Limpieza</option>
                    <option value="gerente">Gerente</option>
                </select>
                
                <textarea placeholder="Experiencia previa y por qué quieres trabajar con nosotros..." rows="4" required></textarea>
                
                <!-- SUBIR FOTO/CV -->
                <div class="file-upload" onclick="document.getElementById('cvUpload').click()">
                    <span class="upload-icon">📎</span>
                    <strong>Subir CV (Opcional)</strong>
                    <p>Haz clic para seleccionar archivo</p>
                    <input type="file" id="cvUpload" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" onchange="showFileName(this)">
                    <small>Formatos: PDF, DOC, JPG, PNG (Máx. 5MB)</small>
                </div>
                <div id="fileName" style="margin-top: 0.5rem; font-size: 0.9rem; color: #666;"></div>
                
                <div class="file-upload" onclick="document.getElementById('photoUpload').click()">
                    <span class="upload-icon">📷</span>
                    <strong>Subir Foto Personal (Opcional)</strong>
                    <p>Haz clic para seleccionar foto</p>
                    <input type="file" id="photoUpload" accept=".jpg,.jpeg,.png" onchange="showPhotoName(this)">
                    <small>Formatos: JPG, PNG (Máx. 2MB)</small>
                </div>
                <div id="photoName" style="margin-top: 0.5rem; font-size: 0.9rem; color: #666;"></div>
                
                <button type="submit">Enviar Solicitud</button>
            </form>
        </div>
    `;
    document.body.appendChild(modal);
    
    document.getElementById('jobForm').addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('¡Solicitud enviada con éxito! Revisaremos tu información y te contactaremos.', 'success');
        closeModal();
    });
}

// RESERVA DE MESA
function showReservaModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="closeModal()">&times;</span>
            <h3>Reservar Mesa</h3>
            <form id="reservaForm">
                <input type="text" placeholder="Nombre completo" required>
                <input type="email" placeholder="Correo electrónico" required>
                <input type="tel" placeholder="Teléfono" required>
                <input type="date" required min="${new Date().toISOString().split('T')[0]}">
                <select required>
                    <option value="">Selecciona horario</option>
                    <option value="08:00">08:00 AM</option>
                    <option value="09:00">09:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="13:00">01:00 PM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="15:00">03:00 PM</option>
                    <option value="16:00">04:00 PM</option>
                    <option value="17:00">05:00 PM</option>
                    <option value="18:00">06:00 PM</option>
                    <option value="19:00">07:00 PM</option>
                </select>
                <select required>
                    <option value="">Número de personas</option>
                    <option value="1">1 persona</option>
                    <option value="2">2 personas</option>
                    <option value="3">3 personas</option>
                    <option value="4">4 personas</option>
                    <option value="5">5 personas</option>
                    <option value="6">6 personas</option>
                </select>
                <textarea placeholder="Comentarios adicionales (opcional)" rows="3"></textarea>
                <button type="submit">Confirmar Reserva</button>
            </form>
        </div>
    `;
    document.body.appendChild(modal);
    
    document.getElementById('reservaForm').addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('¡Mesa reservada con éxito! Te esperamos.', 'success');
        closeModal();
    });
}

// Funciones para mostrar nombres de archivos
function showFileName(input) {
    const fileNameDiv = document.getElementById('fileName');
    if (input.files.length > 0) {
        fileNameDiv.innerHTML = `<strong>Archivo seleccionado:</strong> ${input.files[0].name}`;
    }
}

function showPhotoName(input) {
    const photoNameDiv = document.getElementById('photoName');
    if (input.files.length > 0) {
        photoNameDiv.innerHTML = `<strong>Foto seleccionada:</strong> ${input.files[0].name}`;
    }
}

// Utilidades
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    
    // Configurar colores según el tipo
    if (type === 'error') {
        notification.style.background = '#ff4444';
    } else if (type === 'info') {
        notification.style.background = '#3388ff';
    } else {
        notification.style.background = '#2E8B57';
    }
    
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Navegación suave para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});