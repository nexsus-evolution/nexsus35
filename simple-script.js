// NEXSUS Evolution Future - JavaScript Semplificato per GitHub Pages
// Versione ottimizzata per compatibilità massima

console.log('🚀 NEXSUS Evolution Future - Caricamento in corso...');

// Matrix Background Animation
function initMatrix() {
    const canvas = document.getElementById('matrixCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Matrix Animation Variables
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVXYZ0123456789';
    const fontSize = 18;
    let columns = canvas.width / fontSize;
    const drops = [];
    const colors = ["#32ff32", "#00ffff"]; // Verde lime e ciano

    // Initialize drops
    for (let x = 0; x < columns; x++) {
        drops[x] = 1;
    }

    // Matrix Draw Function
    function drawMatrix() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = letters[Math.floor(Math.random() * letters.length)];
            ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    // Start Matrix Animation
    setInterval(drawMatrix, 80);

    // Update columns on resize
    window.addEventListener('resize', function() {
        columns = canvas.width / fontSize;
        drops.length = columns;
        for (let x = drops.length; x < columns; x++) {
            drops[x] = 1;
        }
    });

    console.log('✅ Matrix Background: Attivato');
}

// Menu Hamburger Functionality
function initMenu() {
    const hamburgerIcon = document.querySelector('.hamburger-icon');
    if (hamburgerIcon) {
        hamburgerIcon.addEventListener('click', function() {
            showMenuMessage();
        });
        console.log('✅ Menu Hamburger: Attivato');
    }
}

function showMenuMessage() {
    const menuItems = [
        'HOME',
        'TALK RECORD NEXSUS',
        'CONTATTI MANAGER E SEGRETERIA',
        'LIBRERIE NEXSUS',
        'ASSISTENTE ALISON AI',
        'COMMUNITY NEXSUS',
        'ACADEMY NEXSUS',
        'COACHING NEXSUS',
        'NETWORKING NEXSUS',
        'COLLABORA CON NEXSUS',
        'FEEDBACK E NEW LETTER NEXSUS',
        'VINCI & PREMIATI CON NEXSUS',
        'APP NEXSUS',
        'PROJECT ABBONAMENTI E PAGAMENTI NEXSUS',
        'SEZIONI TERRITORIALI',
        'PANEL ADMIN NEXSUS'
    ];
    
    alert('🍔 MENU NEXSUS\n\n' + menuItems.join('\n') + '\n\n🚀 Funzionalità complete in arrivo!');
}

// ALISON AI Functionality
function initAlison() {
    const alisonButton = document.querySelector('.alison-button');
    const aiIcon = document.querySelector('.ai-icon');
    
    if (alisonButton) {
        alisonButton.addEventListener('click', function() {
            showAlisonMessage();
        });
    }
    
    if (aiIcon) {
        aiIcon.addEventListener('click', function() {
            showAlisonMessage();
        });
    }
    
    console.log('✅ ALISON AI: Attivato');
}

function showAlisonMessage() {
    const messages = [
        '🤖 Ciao! Sono ALISON, il tuo assistente NEXSUS!',
        '',
        '💫 La tua scintilla si chiama NEXSUS',
        '',
        '🌟 Servizi disponibili:',
        '• Community - Aiuto di gruppo',
        '• Academy - Formazione digitale',
        '• Coaching - Scopri chi sei',
        '• Networking - Supera i limiti',
        '',
        '💳 Abbonamenti:',
        '• BASIC: €69',
        '• PREMIUM: €149',
        '• ELITE: €199',
        '• ELEGANCE: €249',
        '',
        '📞 Contatti:',
        '• WhatsApp: 3474429091',
        '• Email: evolutionacademy2026@virgilio.it',
        '',
        '🚀 Sistema completo in arrivo!'
    ];
    
    alert(messages.join('\n'));
}

// Admin Panel Functionality
function initAdmin() {
    // Aggiungi listener per eventuali richieste admin
    window.checkAdminAccess = function() {
        const password = prompt('🔐 PANEL ADMIN NEXSUS\n\nInserisci password:');
        
        if (password === 'EVOLUTIONnexsusTEAM2026@') {
            alert('✅ ALISON AI\n\nAccesso autorizzato: giuliano caratelli\n\n🛠️ Pannello admin completo in sviluppo!');
        } else if (password === 'ALISON AI') {
            alert('✅ Verifica completata\n\nAdmin autorizzato: giuliano caratelli');
        } else if (password) {
            alert('❌ Password non corretta\n\n📧 Per reset password contatta:\nevolutionacademy2026@virgilio.it');
        }
    };
    
    console.log('✅ Admin Panel: Attivato');
}

// Performance Monitoring
function initPerformance() {
    // Monitor performance
    if ('performance' in window) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                const perfData = performance.getEntriesByType('navigation')[0];
                if (perfData) {
                    const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
                    console.log('⚡ Page Load Time:', loadTime + 'ms');
                }
            }, 1000);
        });
    }
    
    console.log('✅ Performance Monitor: Attivato');
}

// Welcome Message
function showWelcomeMessage() {
    setTimeout(function() {
        console.log('🎉 NEXSUS Evolution Future - ONLINE!');
        console.log('💫 La tua scintilla si chiama NEXSUS');
        console.log('🌟 Next Level - Vision - Strategy - Future');
        console.log('🤝 Community - Academy - Coaching - Networking');
        console.log('');
        console.log('📞 Contatti:');
        console.log('• WhatsApp: 3474429091');
        console.log('• Email: evolutionacademy2026@virgilio.it');
        console.log('');
        console.log('🔐 Admin Password: EVOLUTIONnexsusTEAM2026@');
        console.log('✅ Verifica: admin autorizzato giuliano caratelli');
    }, 2000);
}

// Error Handling
function initErrorHandling() {
    window.addEventListener('error', function(e) {
        console.error('❌ NEXSUS Error:', e.error);
    });

    window.addEventListener('unhandledrejection', function(e) {
        console.error('❌ NEXSUS Promise Rejection:', e.reason);
        e.preventDefault();
    });
    
    console.log('✅ Error Handling: Attivato');
}

// Keyboard Shortcuts
function initKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Alt + M = Menu
        if (e.altKey && e.key === 'm') {
            e.preventDefault();
            showMenuMessage();
        }
        
        // Alt + A = ALISON
        if (e.altKey && e.key === 'a') {
            e.preventDefault();
            showAlisonMessage();
        }
        
        // Alt + P = Admin Panel
        if (e.altKey && e.key === 'p') {
            e.preventDefault();
            if (typeof checkAdminAccess === 'function') {
                checkAdminAccess();
            }
        }
    });
    
    console.log('✅ Keyboard Shortcuts: Attivati');
    console.log('⌨️ Alt+M = Menu | Alt+A = ALISON | Alt+P = Admin');
}

// Mobile Touch Gestures
function initTouchGestures() {
    let touchStartX = 0;
    let touchStartY = 0;

    document.addEventListener('touchstart', function(e) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    });

    document.addEventListener('touchend', function(e) {
        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;
        
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        
        // Swipe right = Menu
        if (deltaX > 100 && Math.abs(deltaY) < 50) {
            showMenuMessage();
        }
        
        // Swipe up = ALISON
        if (deltaY < -100 && Math.abs(deltaX) < 50) {
            showAlisonMessage();
        }
    });
    
    console.log('✅ Touch Gestures: Attivati');
    console.log('👆 Swipe Right = Menu | Swipe Up = ALISON');
}

// Initialize All Systems
function initNexsus() {
    console.log('🚀 Inizializzazione NEXSUS Evolution Future...');
    
    try {
        initMatrix();
        initMenu();
        initAlison();
        initAdmin();
        initPerformance();
        initErrorHandling();
        initKeyboardShortcuts();
        initTouchGestures();
        showWelcomeMessage();
        
        console.log('✅ NEXSUS Evolution Future: COMPLETAMENTE CARICATO!');
        
    } catch (error) {
        console.error('❌ Errore inizializzazione NEXSUS:', error);
    }
}

// Start when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNexsus);
} else {
    initNexsus();
}

// Backup initialization on window load
window.addEventListener('load', function() {
    setTimeout(function() {
        if (!window.nexsusInitialized) {
            console.log('🔄 Backup initialization...');
            initNexsus();
        }
        window.nexsusInitialized = true;
    }, 1000);
});

// Export functions for global access
window.NEXSUS = {
    showMenu: showMenuMessage,
    showAlison: showAlisonMessage,
    checkAdmin: function() {
        if (typeof checkAdminAccess === 'function') {
            checkAdminAccess();
        }
    },
    version: '1.0.0-simple',
    motto: 'La tua scintilla si chiama NEXSUS'
};

console.log('📦 NEXSUS Script: Caricato e pronto!');
console.log('🌟 Usa NEXSUS.showMenu(), NEXSUS.showAlison(), NEXSUS.checkAdmin()');

// NEXSUS Evolution Future - JavaScript Semplificato
// Next Level - Vision - Strategy - Future
// La tua scintilla si chiama NEXSUS