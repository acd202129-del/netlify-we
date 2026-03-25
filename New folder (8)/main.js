document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

const hero = document.querySelector('.hero');
if (hero) {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    });
}

const animateCards = () => {
    const cards = document.querySelectorAll('.feature-card, .product-card, .feature-item, .rules-box');
    
    if (cards.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px)';
            card.style.transition = 'all 0.6s ease';
            observer.observe(card);
        });
    }
};

const addButtonEffects = () => {
    const buttons = document.querySelectorAll('button, .discord-btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
            this.style.boxShadow = '0 5px 15px var(--glow-color)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
};

const connectToServer = () => {
    const serverIP = 'connect 89.190.158.118'; // هنا حط ip السيرفر حقك
    window.location.href = `fivem://connect/${serverIP}`;
};

document.addEventListener('DOMContentLoaded', () => {
    const connectButton = document.querySelector('.fivem-btn');
    if (connectButton) {
        connectButton.addEventListener('click', connectToServer);
    }
    
    animateCards();
    addButtonEffects();
    
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});
const preloadImage = (url) => {
    const img = new Image();
    img.src = url;
};

window.addEventListener('load', () => {
    preloadImage('../images/hero-optimized.webp');
    preloadImage('../images/hero@2x.webp');
});

document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
  });
  
  document.addEventListener('dragstart', function(e) {
    e.preventDefault();
  });
  document.addEventListener('copy', function(e) {
    e.preventDefault();
    alert('لا يمكن نسخ المحتوى!');
  });

  // ==================== حماية ضد فتح أدوات المطور ====================
(function() {
    'use strict';
    
    const blockDevTools = () => {
        const devToolsOpened = () => {
            return window.outerWidth - window.innerWidth > 150 || 
                   window.outerHeight - window.innerHeight > 150 ||
                   (window.Firebug && window.Firebug.chrome && window.Firebug.chrome.isInitialized);
        };
        
        if (devToolsOpened()) {
            document.body.innerHTML = '<h1 style="color:red;text-align:center;margin-top:20%">⚠️ تم حظر الوصول لأسباب أمنية</h1>';
            window.location.href = "about:blank";
        }
    };
    
    setInterval(blockDevTools, 1000);
    window.addEventListener('resize', blockDevTools);

    const _0x3a9d = ['\x63\x61\x6C\x63\x75\x6C\x61\x74\x65', '\x73\x65\x63\x72\x65\x74'];
    const secretAlgorithm = () => {
        const _0x1234 = [0x7B, 0x1C8];
        return _0x1234[0] * _0x1234[1];
    };

    Object.freeze(Object.prototype);
    Object.freeze(Array.prototype);
})();

// ==================== وظائف الموقع الأساسية ====================
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 300);

    ['contextmenu', 'copy', 'cut', 'dragstart'].forEach(event => {
        document.addEventListener(event, e => {
            e.preventDefault();
            if (event === 'copy') {
                alert('النصوص محمية ضد النسخ!');
            }
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            if (target === '#secret') {
                if (!confirm('هذا الرابط يحتوي على محتوى خاص. هل تريد المتابعة؟')) return;
            }
            document.querySelector(target).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    const animateElements = () => {
        const elements = document.querySelectorAll('.feature-card, .product-card');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)';
            observer.observe(el);
        });
    };

    const secureConnect = () => {
        const serverIP = '89.190.158.118';
        const token = btoa(Date.now() + ':' + navigator.userAgent);
        localStorage.setItem('connection_token', token);
        window.location.href = `fivem://connect/${serverIP}?token=${token}`;
    };

    document.querySelector('.fivem-btn')?.addEventListener('click', secureConnect);

    const secureImageLoader = (url) => {
        return new Promise((resolve) => {
            const img = new Image();
            img.src = url;
            img.onload = () => {
                URL.revokeObjectURL(url);
                resolve(true);
            };
            img.onerror = () => {
                console.error('Failed to load secure image');
                resolve(false);
            };
        });
    };

    if (window.CryptoJS) {
        const encryptedData = localStorage.getItem('secure_data');
        if (encryptedData) {
            try {
                const data = CryptoJS.AES.decrypt(encryptedData, 'your-secret-key').toString(CryptoJS.enc.Utf8);
                if (data) JSON.parse(data);
            } catch (e) {
                localStorage.removeItem('secure_data');
            }
        }
    }

    const sanitizeInput = (input) => {
        return input.replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, '')
                   .replace(/javascript:/gi, '')
                   .replace(/on\w+="[^"]*"/gi, '');
    };

    animateElements();
    animateCards();
    addButtonEffects();
});

// ==================== WebAssembly Protection ====================
(async function() {
    try {
        const wasmResponse = await fetch('secure.wasm');
        const wasmBuffer = await wasmResponse.arrayBuffer();
        const wasmModule = await WebAssembly.instantiate(wasmBuffer, {
            env: {
                abort: () => console.error('WASM Error')
            }
        });
        window.secureWASM = wasmModule.instance.exports;
    } catch (e) {
        console.error('Failed to load WASM module');
    }
})();

// ==================== Server-Side Validation ====================
const validateRequest = async (data) => {
    const response = await fetch('/api/validate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Security-Token': btoa(navigator.userAgent + Date.now())
        },
        body: JSON.stringify(data)
    });
    return response.json();
};