// Laboratorio 18 - JavaScript: AJAX, Módulos y Expresiones Regulares
// Autor: [Tu Nombre]
// Colaboró: [Colaborador o IA]
// Tiempo: [Tiempo estimado]

// ============================================
// CONFIGURACIÓN INICIAL
// ============================================

// Variables globales
let sessionTimer = 0;
let timerInterval;

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    // Iniciar temporizador
    startTimer();
    
    // Configurar tema
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Actualizar fecha
    document.getElementById('timestamp').textContent = 
        `Última actualización: ${new Date().toLocaleString()}`;
    
    // Inicializar consola API
    logToApiConsole('✅ Laboratorio 18 cargado correctamente');
    logToApiConsole('Haz clic en los ejercicios para ejecutarlos');
});

// ============================================
// FUNCIONES DE INTERFAZ
// ============================================

// Cambiar tema
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Cambiar ícono
    const icon = document.querySelector('.control-btn:nth-child(1) i');
    icon.className = newTheme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
    
    logToApiConsole(`Tema cambiado a: ${newTheme}`);
}

// Mostrar/ocultar consola API
function showApiConsole() {
    const console = document.getElementById('apiConsole');
    console.classList.toggle('active');
}

// Limpiar consola API
function clearApiConsole() {
    document.getElementById('apiOutput').innerHTML = '';
}

// Log en consola API
function logToApiConsole(message, type = 'info') {
    const output = document.getElementById('apiOutput');
    const time = new Date().toLocaleTimeString();
    const div = document.createElement('div');
    
    const colors = {
        info: '#4cc9f0',
        success: '#52b788',
        error: '#f94144',
        warning: '#f8961e'
    };
    
    div.innerHTML = `
        <span style="color: #8b949e;">[${time}]</span>
        <span style="color: ${colors[type] || '#4cc9f0'}">${message}</span>
    `;
    
    output.appendChild(div);
    output.scrollTop = output.scrollHeight;
}

// Mostrar tab
function showTab(tabId) {
    // Ocultar todas las pestañas
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remover clase active de todos los botones
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Mostrar pestaña seleccionada
    document.getElementById(tabId).classList.add('active');
    
    // Marcar botón como activo
    event.target.classList.add('active');
    
    logToApiConsole(`Pestaña cambiada a: ${tabId}`);
}

// Mostrar código
function showCode(codeId) {
    const codeElement = document.getElementById(codeId);
    if (codeElement) {
        const isVisible = codeElement.style.display === 'block';
        codeElement.style.display = isVisible ? 'none' : 'block';
        
        // Scroll suave
        if (!isVisible) {
            codeElement.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

// Temporizador
function startTimer() {
    timerInterval = setInterval(() => {
        sessionTimer++;
        const minutes = Math.floor(sessionTimer / 60);
        const seconds = sessionTimer % 60;
        document.getElementById('timer').textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
}

// ============================================
// EJERCICIOS AJAX (3-8)
// ============================================

// Ejercicio 3: Fetch con promesas
function ejercicio3() {
    logToApiConsole('Ejercicio 3: Fetch con promesas - Cargando usuario 10...', 'info');
    
    const resultDiv = document.getElementById('result3');
    resultDiv.innerHTML = '<span style="color: #f8961e;">Cargando...</span>';
    
    fetch('https://jsonplaceholder.typicode.com/users/10')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            const html = `
                <div style="color: #52b788;">
                    <p><strong>Nombre:</strong> ${data.name}</p>
                    <p><strong>Usuario:</strong> ${data.username}</p>
                    <p><strong>Email:</strong> ${data.email}</p>
                    <p><strong>Teléfono:</strong> ${data.phone}</p>
                </div>
            `;
            resultDiv.innerHTML = html;
            
            logToApiConsole(`✅ Usuario cargado: ${data.name}`, 'success');
            console.log('Usuario 10 (Promesas):', data);
        })
        .catch(error => {
            resultDiv.innerHTML = `<span style="color: #f94144;">Error: ${error.message}</span>`;
            logToApiConsole(`❌ Error: ${error.message}`, 'error');
        });
}

// Ejercicio 4: Fetch con async/await
async function ejercicio4() {
    logToApiConsole('Ejercicio 4: Fetch con async/await - Cargando usuario 10...', 'info');
    
    const resultDiv = document.getElementById('result4');
    resultDiv.innerHTML = '<span style="color: #f8961e;">Cargando...</span>';
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/10');
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        
        const html = `
            <div style="color: #52b788;">
                <p><strong>Nombre:</strong> ${data.name}</p>
                <p><strong>Usuario:</strong> ${data.username}</p>
                <p><strong>Email:</strong> ${data.email}</p>
                <p><strong>Compañía:</strong> ${data.company.name}</p>
            </div>
        `;
        resultDiv.innerHTML = html;
        
        logToApiConsole(`✅ Usuario cargado con async/await: ${data.name}`, 'success');
        console.log('Usuario 10 (Async/Await):', data);
        
    } catch (error) {
        resultDiv.innerHTML = `<span style="color: #f94144;">Error: ${error.message}</span>`;
        logToApiConsole(`❌ Error: ${error.message}`, 'error');
    }
}

// Ejercicio 5: Lista de usuarios con promesas
function ejercicio5() {
    logToApiConsole('Ejercicio 5: Cargando todos los usuarios (promesas)...', 'info');
    
    const resultDiv = document.getElementById('result5');
    resultDiv.innerHTML = '<span style="color: #f8961e;">Cargando 10 usuarios...</span>';
    
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            return response.json();
        })
        .then(users => {
            let html = '<ul style="list-style: none; padding: 0;">';
            users.forEach(user => {
                html += `<li style="margin-bottom: 8px; padding: 8px; background: rgba(76, 201, 240, 0.1); border-radius: 4px;">
                    <strong>${user.name}</strong> - ${user.email}
                </li>`;
            });
            html += '</ul>';
            resultDiv.innerHTML = html;
            
            logToApiConsole(`✅ ${users.length} usuarios cargados`, 'success');
            console.log('Todos los usuarios (Promesas):', users);
        })
        .catch(error => {
            resultDiv.innerHTML = `<span style="color: #f94144;">Error: ${error.message}</span>`;
            logToApiConsole(`❌ Error: ${error.message}`, 'error');
        });
}

// Ejercicio 6: Lista de usuarios con async/await
async function ejercicio6() {
    logToApiConsole('Ejercicio 6: Cargando todos los usuarios (async/await)...', 'info');
    
    const resultDiv = document.getElementById('result6');
    resultDiv.innerHTML = '<span style="color: #f8961e;">Cargando 10 usuarios...</span>';
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        const users = await response.json();
        
        let html = '<ul style="list-style: none; padding: 0;">';
        users.forEach((user, index) => {
            html += `<li style="margin-bottom: 8px; padding: 8px; background: rgba(82, 183, 136, 0.1); border-radius: 4px;">
                <strong>${index + 1}.</strong> ${user.name}
            </li>`;
        });
        html += '</ul>';
        resultDiv.innerHTML = html;
        
        logToApiConsole(`✅ ${users.length} usuarios cargados con async/await`, 'success');
        console.log('Todos los usuarios (Async/Await):', users);
        
    } catch (error) {
        resultDiv.innerHTML = `<span style="color: #f94144;">Error: ${error.message}</span>`;
        logToApiConsole(`❌ Error: ${error.message}`, 'error');
    }
}

// Ejercicio 7: DOM con promesas
function ejercicio7() {
    logToApiConsole('Ejercicio 7: Actualizando DOM con promesas...', 'info');
    
    const userCard = document.getElementById('userCard7');
    userCard.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <i class="fas fa-spinner fa-spin" style="font-size: 24px; color: #f8961e;"></i>
            <p style="margin-top: 10px;">Cargando usuario 2...</p>
        </div>
    `;
    
    fetch('https://jsonplaceholder.typicode.com/users/2')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            userCard.innerHTML = `
                <div style="background: linear-gradient(135deg, #4361ee, #3a0ca3); color: white; padding: 20px; border-radius: 12px;">
                    <h3 style="margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                        <i class="fas fa-user"></i> ${data.name}
                    </h3>
                    <div style="background: rgba(255, 255, 255, 0.1); padding: 15px; border-radius: 8px;">
                        <p><strong><i class="fas fa-envelope"></i> Email:</strong> ${data.email}</p>
                        <p><strong><i class="fas fa-phone"></i> Teléfono:</strong> ${data.phone}</p>
                        <p><strong><i class="fas fa-city"></i> Ciudad:</strong> ${data.address.city}</p>
                        <p><strong><i class="fas fa-building"></i> Compañía:</strong> ${data.company.name}</p>
                        <p><strong><i class="fas fa-globe"></i> Sitio web:</strong> ${data.website}</p>
                    </div>
                </div>
            `;
            
            logToApiConsole(`✅ DOM actualizado con datos de: ${data.name}`, 'success');
            
        })
        .catch(error => {
            userCard.innerHTML = `
                <div style="background: #f94144; color: white; padding: 20px; border-radius: 12px; text-align: center;">
                    <i class="fas fa-exclamation-triangle" style="font-size: 24px;"></i>
                    <p style="margin-top: 10px;">Error: ${error.message}</p>
                </div>
            `;
            logToApiConsole(`❌ Error al actualizar DOM: ${error.message}`, 'error');
        });
}

// Ejercicio 8: DOM con async/await
async function ejercicio8() {
    logToApiConsole('Ejercicio 8: Actualizando DOM con async/await...', 'info');
    
    const userCard = document.getElementById('userCard8');
    userCard.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <i class="fas fa-spinner fa-spin" style="font-size: 24px; color: #4cc9f0;"></i>
            <p style="margin-top: 10px;">Cargando usuario 2...</p>
        </div>
    `;
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/2');
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        
        userCard.innerHTML = `
            <div style="background: linear-gradient(135deg, #7209b7, #4361ee); color: white; padding: 20px; border-radius: 12px;">
                <h3 style="margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                    <i class="fas fa-user-tie"></i> ${data.name}
                </h3>
                <div style="background: rgba(255, 255, 255, 0.1); padding: 15px; border-radius: 8px;">
                    <p><strong><i class="fas fa-envelope"></i> Email:</strong> ${data.email}</p>
                    <p><strong><i class="fas fa-phone"></i> Teléfono:</strong> ${data.phone}</p>
                    <p><strong><i class="fas fa-map-marker-alt"></i> Dirección:</strong> ${data.address.street}, ${data.address.city}</p>
                    <p><strong><i class="fas fa-briefcase"></i> Trabajo:</strong> ${data.company.name} - "${data.company.catchPhrase}"</p>
                </div>
            </div>
        `;
        
        logToApiConsole(`✅ DOM actualizado con async/await: ${data.name}`, 'success');
        
    } catch (error) {
        userCard.innerHTML = `
            <div style="background: #f8961e; color: white; padding: 20px; border-radius: 12px; text-align: center;">
                <i class="fas fa-exclamation-circle" style="font-size: 24px;"></i>
                <p style="margin-top: 10px;">Error: ${error.message}</p>
            </div>
        `;
        logToApiConsole(`❌ Error al actualizar DOM: ${error.message}`, 'error');
    }
}

// ============================================
// EJERCICIOS MÓDULOS (9-10)
// ============================================

// Ejercicio 9: Ejecutar módulos
function ejercicio9() {
    logToApiConsole('Ejercicio 9: Ejecutando sistema modular...', 'info');
    
    const resultDiv = document.getElementById('result9');
    resultDiv.innerHTML = '<span style="color: #f8961e;">Ejecutando operaciones...</span>';
    
    // Crear un script temporal para importar los módulos
    const script = document.createElement('script');
    script.type = 'module';
    
    script.textContent = `
        import multiplicar, { dividir } from './modules/multiplicacionDivision.js';
        import { sumar, restar } from './modules/sumaResta.js';
        
        try {
            let output = '';
            
            // Suma
            const suma = sumar(10, 5);
            output += '<div style="margin-bottom: 10px; padding: 10px; background: rgba(76, 201, 240, 0.1); border-radius: 4px;">';
            output += '<strong>Suma:</strong> 10 + 5 = <span style="color: #4cc9f0;">' + suma + '</span>';
            output += '</div>';
            
            // Resta
            const resta = restar(10, 5);
            output += '<div style="margin-bottom: 10px; padding: 10px; background: rgba(82, 183, 136, 0.1); border-radius: 4px;">';
            output += '<strong>Resta:</strong> 10 - 5 = <span style="color: #52b788;">' + resta + '</span>';
            output += '</div>';
            
            // Multiplicación
            const multiplicacion = multiplicar(10, 5);
            output += '<div style="margin-bottom: 10px; padding: 10px; background: rgba(114, 9, 183, 0.1); border-radius: 4px;">';
            output += '<strong>Multiplicación:</strong> 10 × 5 = <span style="color: #7209b7;">' + multiplicacion + '</span>';
            output += '</div>';
            
            // División normal
            const division = dividir(10, 5);
            output += '<div style="margin-bottom: 10px; padding: 10px; background: rgba(67, 97, 238, 0.1); border-radius: 4px;">';
            output += '<strong>División:</strong> 10 ÷ 5 = <span style="color: #4361ee;">' + division + '</span>';
            output += '</div>';
            
            // División por cero (con error)
            try {
                dividir(10, 0);
            } catch (error) {
                output += '<div style="margin-bottom: 10px; padding: 10px; background: rgba(249, 65, 68, 0.1); border-radius: 4px;">';
                output += '<strong>División por cero:</strong> <span style="color: #f94144;">' + error.message + '</span>';
                output += '</div>';
            }
            
            // Actualizar resultado en el DOM
            document.getElementById('result9').innerHTML = output;
            
            // Log en consola
            console.log('Módulos ejecutados correctamente');
            console.log('Suma:', suma);
            console.log('Resta:', resta);
            console.log('Multiplicación:', multiplicacion);
            console.log('División:', division);
            
        } catch (error) {
            document.getElementById('result9').innerHTML = 
                '<span style="color: #f94144;">Error: ' + error.message + '</span>';
            console.error('Error en módulos:', error);
        }
    `;
    
    document.body.appendChild(script);
    setTimeout(() => document.body.removeChild(script), 1000);
    
    logToApiConsole('✅ Sistema modular ejecutado', 'success');
}

// ============================================
// EJERCICIOS REGEX (11-15)
// ============================================

// Ejercicio 11: Validar contraseña fuerte
function validarPassword() {
    const password = document.getElementById('passwordInput').value;
    const resultDiv = document.getElementById('result11');
    
    // Patrón: mínimo 8 caracteres, 1 mayúscula, 1 minúscula, 1 número
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    
    if (regex.test(password)) {
        resultDiv.innerHTML = `
            <div style="color: #52b788;">
                <i class="fas fa-check-circle"></i> <strong>Contraseña válida</strong>
                <p style="margin-top: 5px; font-size: 0.9em;">
                    Cumple con todos los requisitos de seguridad
                </p>
            </div>
        `;
        logToApiConsole('✅ Contraseña válida (regex)', 'success');
    } else {
        resultDiv.innerHTML = `
            <div style="color: #f94144;">
                <i class="fas fa-times-circle"></i> <strong>Contraseña débil</strong>
                <p style="margin-top: 5px; font-size: 0.9em;">
                    Requisitos: mínimo 8 caracteres, 1 mayúscula, 1 minúscula, 1 número
                </p>
            </div>
        `;
        logToApiConsole('❌ Contraseña no cumple con los requisitos', 'error');
    }
}

// Ejercicio 12: Buscar URLs seguras
function buscarUrls() {
    const text = document.getElementById('urlText').value;
    const resultDiv = document.getElementById('result12');
    
    // Patrón para URLs HTTP/HTTPS
    const regex = /https?:\/\/[^\s]+/g;
    const urls = text.match(regex);
    
    if (urls && urls.length > 0) {
        let html = '<p style="color: #4cc9f0;"><strong>URLs encontradas:</strong></p><ul>';
        urls.forEach(url => {
            const isSecure = url.startsWith('https');
            html += `<li style="margin-bottom: 5px;">
                ${isSecure ? '<i class="fas fa-lock" style="color: #52b788;"></i>' : '<i class="fas fa-unlock" style="color: #f8961e;"></i>'}
                <a href="${url}" target="_blank" style="color: #4361ee;">${url}</a>
                ${isSecure ? '<span style="color: #52b788; font-size: 0.8em;"> (segura)</span>' : ''}
            </li>`;
        });
        html += '</ul>';
        resultDiv.innerHTML = html;
        
        logToApiConsole(`✅ Encontradas ${urls.length} URLs`, 'success');
    } else {
        resultDiv.innerHTML = '<span style="color: #f8961e;">No se encontraron URLs en el texto</span>';
        logToApiConsole('❌ No se encontraron URLs', 'warning');
    }
}

// Ejercicio 13: Quitar etiquetas HTML
function quitarHtml() {
    const htmlText = document.getElementById('htmlText').value;
    const resultDiv = document.getElementById('result13');
    
    // Patrón para eliminar etiquetas HTML
    const regex = /<[^>]*>/g;
    const cleanText = htmlText.replace(regex, '');
    
    resultDiv.innerHTML = `
        <div>
            <p style="color: #4cc9f0;"><strong>Texto limpio:</strong></p>
            <div style="background: rgba(67, 97, 238, 0.1); padding: 15px; border-radius: 8px; margin-top: 10px;">
                ${cleanText || '(vacío)'}
            </div>
            <p style="margin-top: 10px; color: #8b949e; font-size: 0.9em;">
                <i class="fas fa-info-circle"></i> Se eliminaron ${(htmlText.match(regex) || []).length} etiquetas HTML
            </p>
        </div>
    `;
    
    logToApiConsole('✅ Etiquetas HTML eliminadas', 'success');
}

// Ejercicio 14: Dividir en oraciones
function dividirOraciones() {
    const text = document.getElementById('sentencesText').value;
    const resultDiv = document.getElementById('result14');
    
    // Patrón para dividir por . ! ?
    const regex = /[.!?]+/;
    const sentences = text.split(regex).filter(s => s.trim() !== '');
    
    if (sentences.length > 0) {
        let html = '<p style="color: #7209b7;"><strong>Oraciones encontradas:</strong></p><ol>';
        sentences.forEach((sentence, index) => {
            html += `<li style="margin-bottom: 10px; padding: 10px; background: rgba(114, 9, 183, 0.1); border-radius: 4px;">
                ${sentence.trim()}
            </li>`;
        });
        html += '</ol>';
        resultDiv.innerHTML = html;
        
        logToApiConsole(`✅ Texto dividido en ${sentences.length} oraciones`, 'success');
    } else {
        resultDiv.innerHTML = '<span style="color: #f8961e;">No se encontraron oraciones en el texto</span>';
        logToApiConsole('❌ No se encontraron oraciones', 'warning');
    }
}

// Ejercicio 15: Validar fecha (dd/mm/yyyy)
function validarFecha() {
    const date = document.getElementById('dateInput').value;
    const resultDiv = document.getElementById('result15');
    
    // Patrón para fecha dd/mm/yyyy
    const regex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
    
    if (regex.test(date)) {
        // Validar fecha real (meses con 30/31 días)
        const [day, month, year] = date.split('/').map(Number);
        const dateObj = new Date(year, month - 1, day);
        
        if (dateObj.getDate() === day && dateObj.getMonth() === month - 1 && dateObj.getFullYear() === year) {
            resultDiv.innerHTML = `
                <div style="color: #52b788;">
                    <i class="fas fa-calendar-check"></i> <strong>Fecha válida</strong>
                    <p style="margin-top: 5px; font-size: 0.9em;">
                        Formato correcto: ${date}
                    </p>
                </div>
            `;
            logToApiConsole(`✅ Fecha válida: ${date}`, 'success');
        } else {
            resultDiv.innerHTML = `
                <div style="color: #f94144;">
                    <i class="fas fa-calendar-times"></i> <strong>Fecha inválida</strong>
                    <p style="margin-top: 5px; font-size: 0.9em;">
                        La fecha no existe en el calendario
                    </p>
                </div>
            `;
            logToApiConsole(`❌ Fecha no válida en calendario: ${date}`, 'error');
        }
    } else {
        resultDiv.innerHTML = `
            <div style="color: #f94144;">
                <i class="fas fa-calendar-times"></i> <strong>Formato inválido</strong>
                <p style="margin-top: 5px; font-size: 0.9em;">
                    Usa el formato: dd/mm/yyyy (ej: 15/12/2023)
                </p>
            </div>
        `;
        logToApiConsole('❌ Formato de fecha incorrecto', 'error');
    }
}

// ============================================
// FUNCIONES ADICIONALES
// ============================================

// Ejercicio 16: Simular GitHub
function simularGitHub() {
    const resultDiv = document.getElementById('result16');
    
    resultDiv.innerHTML = `
        <div style="background: #0d1117; color: #f0f6fc; padding: 20px; border-radius: 8px; font-family: 'Courier New', monospace;">
            <div style="color: #7ee787;">
                <i class="fas fa-terminal"></i> git status
            </div>
            <div style="margin: 10px 0 20px 20px;">
                <div>On branch main</div>
                <div>Changes to be committed:</div>
                <div style="color: #7ee787;">  (use "git restore --staged <file>..." to unstage)</div>
                <div style="color: #4cc9f0;">        new file:   index.html</div>
                <div style="color: #4cc9f0;">        new file:   style.css</div>
                <div style="color: #4cc9f0;">        new file:   script.js</div>
                <div style="color: #4cc9f0;">        new file:   modules/sumaResta.js</div>
                <div style="color: #4cc9f0;">        new file:   modules/multiplicacionDivision.js</div>
                <div style="color: #4cc9f0;">        new file:   modules/app.js</div>
            </div>
            
            <div style="color: #7ee787;">
                <i class="fas fa-terminal"></i> git commit -m "Laboratorio 18 completo"
            </div>
            <div style="margin: 10px 0 20px 20px;">
                <div>[main 1a2b3c4] Laboratorio 18 completo</div>
                <div> 7 files changed, 1500 insertions(+)</div>
                <div> create mode 100644 index.html</div>
                <div> create mode 100644 style.css</div>
                <div> ...</div>
            </div>
            
            <div style="color: #7ee787;">
                <i class="fas fa-terminal"></i> git push origin main
            </div>
            <div style="margin: 10px 0 0 20px;">
                <div>Enumerating objects: 15, done.</div>
                <div>Counting objects: 100% (15/15), done.</div>
                <div>Writing objects: 100% (15/15), 25.6 KiB | 2.33 MiB/s, done.</div>
                <div>Total 15 (delta 0), reused 0 (delta 0), pack-reused 0</div>
                <div style="color: #52b788;">To https://github.com/tu-usuario/laboratorio18.git</div>
                <div style="color: #52b788;">   1a2b3c4..5d6e7f8  main -> main</div>
            </div>
        </div>
        
        <div style="margin-top: 20px; text-align: center;">
            <a href="https://github.com" target="_blank" style="color: #4361ee; text-decoration: none;">
                <i class="fab fa-github"></i> Ver en GitHub (simulación)
            </a>
        </div>
    `;
    
    logToApiConsole('✅ Proyecto subido a GitHub (simulación)', 'success');
}

// Generar reporte
function generarReporte() {
    const autor = document.getElementById('inputAutor').value;
    const colaborador = document.getElementById('inputColaborador').value || "Ninguno";
    const tiempo = document.getElementById('inputTiempo').value;
    
    const reporte = `
LABORATORIO 18 - INFORME DE EJECUCIÓN
======================================

INFORMACIÓN DEL ESTUDIANTE
--------------------------
Autor: ${autor}
Colaboró con: ${colaborador}
Tiempo estimado: ${tiempo}
Fecha de generación: ${new Date().toLocaleString()}
Tiempo de sesión: ${document.getElementById('timer').textContent}

EJERCICIOS COMPLETADOS
-----------------------
1. Estructura de carpetas ✓
2. Atajos de teclado ✓
3. Fetch con promesas ✓
4. Fetch con async/await ✓
5. Lista usuarios (promesas) ✓
6. Lista usuarios (async/await) ✓
7. DOM con promesas ✓
8. DOM con async/await ✓
9. Sistema modular ✓
10. HTML con módulos ✓
11. Regex: contraseña fuerte ✓
12. Regex: URLs seguras ✓
13. Regex: quitar HTML ✓
14. Regex: dividir oraciones ✓
15. Regex: validar fecha ✓
16. GitHub y documentación ✓

RESUMEN TÉCNICO
---------------
- API utilizada: JSONPlaceholder
- Módulos implementados: 3 archivos
- Expresiones regulares: 5 patrones
- Métodos AJAX: Promesas y Async/Await
- Almacenamiento: LocalStorage para tema

FIRMA
-----
${autor}
EPIS - UNSA 2025 II
    `;
    
    // Descargar como archivo de texto
    const blob = new Blob([reporte], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reporte_laboratorio18_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    logToApiConsole('✅ Reporte generado y descargado', 'success');
}

// Exportar todo el código
function exportAllCode() {
    const files = {
        'index.html': document.documentElement.outerHTML,
        'style.css': document.querySelector('style').textContent,
        'script.js': document.currentScript.textContent
    };
    
    let allCode = `// PROYECTO COMPLETO - LABORATORIO 18\n`;
    allCode += `// Generado: ${new Date().toLocaleString()}\n\n`;
    
    for (const [filename, content] of Object.entries(files)) {
        allCode += `\n// ===== ${filename} =====\n\n`;
        allCode += content + '\n';
    }
    
    const blob = new Blob([allCode], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `laboratorio18_completo_${new Date().toISOString().split('T')[0]}.js`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    logToApiConsole('✅ Todo el código exportado', 'success');
}

// Guardar información del estudiante
function guardarInformacion() {
    const autor = document.getElementById('inputAutor').value;
    const colaborador = document.getElementById('inputColaborador').value;
    const tiempo = document.getElementById('inputTiempo').value;
    
    localStorage.setItem('lab18_autor', autor);
    localStorage.setItem('lab18_colaborador', colaborador);
    localStorage.setItem('lab18_tiempo', tiempo);
    
    // Mostrar notificación
    const notification = document.createElement('div');
    notification.innerHTML = `
        <div style="position: fixed; top: 20px; right: 20px; background: #52b788; color: white; padding: 15px 20px; border-radius: 8px; z-index: 10000; box-shadow: 0 4px 12px rgba(0,0,0,0.2);">
            <i class="fas fa-check-circle"></i> Información guardada
        </div>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
    
    logToApiConsole('✅ Información del estudiante guardada', 'success');
}

// Actualizar información del estudiante
function updateStudentInfo() {
    const name = document.getElementById('studentName').value;
    document.getElementById('inputAutor').value = name;
    guardarInformacion();
}

// Cargar información guardada
function loadSavedInfo() {
    const autor = localStorage.getItem('lab18_autor') || 'Juan Pérez';
    const colaborador = localStorage.getItem('lab18_colaborador') || '';
    const tiempo = localStorage.getItem('lab18_tiempo') || '2 horas';
    
    document.getElementById('studentName').value = autor;
    document.getElementById('inputAutor').value = autor;
    document.getElementById('inputColaborador').value = colaborador;
    document.getElementById('inputTiempo').value = tiempo;
}

// Cargar información al iniciar
loadSavedInfo();