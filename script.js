// LUXE FASHION JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // 初期化
    initializeSite();
    
    // セクションの読み込み
    loadSections();
    
    // イベントリスナーの設定
    setupEventListeners();
    
    // アニメーションの設定
    setupAnimations();
});

// セクションの読み込み
async function loadSections() {
    const sectionsContainer = document.getElementById('sections-container');
    const sections = [
        'hero',
        'brands',
        'new-arrivals',
        'limited',
        'ranking',
        'collections',
        'magazine',
        'trending',
        'events',
        'membership',
        'about',
        'contact'
    ];
    
    console.log('セクション読み込み開始...');
    
    for (const section of sections) {
        try {
            console.log(`${section} セクションを読み込み中...`);
            const response = await fetch(`sections/${section}.html`);
            
            if (response.ok) {
                const html = await response.text();
                sectionsContainer.insertAdjacentHTML('beforeend', html);
                console.log(`${section} セクションを読み込み完了`);
                
                // セクション読み込み後の処理
                if (section === 'new-arrivals') {
                    setTimeout(() => setupProductCards(), 100);
                }
                if (section === 'ranking') {
                    setTimeout(() => setupFilterButtons(), 100);
                }
            } else {
                console.error(`${section} セクションの読み込みに失敗: ${response.status}`);
                // フォールバック: 直接HTMLを挿入
                insertFallbackSection(section, sectionsContainer);
            }
        } catch (error) {
            console.error(`セクション ${section} の読み込みに失敗:`, error);
            // フォールバック: 直接HTMLを挿入
            insertFallbackSection(section, sectionsContainer);
        }
    }
    
    // 全セクション読み込み完了後の処理
    setTimeout(() => {
        setupProductCards();
        setupFilterButtons();
        console.log('全セクションの読み込み完了');
    }, 500);
}

// フォールバックセクションの挿入
function insertFallbackSection(sectionName, container) {
    console.log(`${sectionName} セクションのフォールバック処理を実行`);
    
    let fallbackHTML = '';
    
    switch(sectionName) {
        case 'hero':
            fallbackHTML = `
                <section class="relative h-96 bg-gradient-to-r from-purple-900 via-pink-800 to-purple-900 overflow-hidden">
                    <div class="absolute inset-0 bg-black bg-opacity-30"></div>
                    <div class="relative z-10 flex items-center justify-center h-full text-center text-white">
                        <div>
                            <h1 class="text-5xl md:text-6xl font-serif font-bold mb-6">
                                LUXURY FASHION
                            </h1>
                            <p class="text-xl md:text-2xl mb-8 text-purple-100">
                                世界のトップブランドが集う<br>
                                高級ファッションの殿堂
                            </p>
                            <a href="#collections" class="bg-white text-purple-900 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors">
                                コレクションを見る
                            </a>
                        </div>
                    </div>
                </section>
            `;
            break;
            
        case 'brands':
            fallbackHTML = `
                <section id="brands" class="py-16 bg-gray-50">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="text-center mb-12">
                            <h2 class="text-3xl font-serif font-bold text-gray-900 mb-4">HOT BRANDS</h2>
                            <p class="text-gray-600">注目ブランドご紹介</p>
                        </div>
                        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                            <div class="text-center">
                                <div class="w-24 h-24 bg-white rounded-lg shadow-md flex items-center justify-center mb-3 mx-auto">
                                    <span class="text-lg font-bold text-gray-700">CHANEL</span>
                                </div>
                                <p class="text-sm text-gray-600">シャネル</p>
                            </div>
                            <div class="text-center">
                                <div class="w-24 h-24 bg-white rounded-lg shadow-md flex items-center justify-center mb-3 mx-auto">
                                    <span class="text-lg font-bold text-gray-700">DIOR</span>
                                </div>
                                <p class="text-sm text-gray-600">ディオール</p>
                            </div>
                            <div class="text-center">
                                <div class="w-24 h-24 bg-white rounded-lg shadow-md flex items-center justify-center mb-3 mx-auto">
                                    <span class="text-lg font-bold text-gray-700">HERMÈS</span>
                                </div>
                                <p class="text-sm text-gray-600">エルメス</p>
                            </div>
                        </div>
                    </div>
                </section>
            `;
            break;
            
        case 'new-arrivals':
            fallbackHTML = `
                <section id="new-arrivals" class="py-16 bg-white">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="text-center mb-12">
                            <h2 class="text-3xl font-serif font-bold text-gray-900 mb-4">NEW ARRIVALS</h2>
                            <p class="text-gray-600">最新コレクション</p>
                        </div>
                        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <div class="bg-white rounded-lg shadow-lg overflow-hidden product-card">
                                <div class="h-64 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                                    <div class="text-center text-gray-500">
                                        <svg class="w-16 h-16 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                                        </svg>
                                        <p>商品画像</p>
                                    </div>
                                </div>
                                <div class="p-6">
                                    <h3 class="text-lg font-semibold text-gray-900 mb-2">CHANEL クラシックフラップバッグ</h3>
                                    <p class="text-gray-600 text-sm mb-4">永遠の美しさを象徴するクラシックなデザイン</p>
                                    <div class="flex justify-between items-center">
                                        <span class="text-2xl font-bold text-purple-600">¥850,000</span>
                                        <button class="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors">
                                            カートに追加
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            `;
            break;
            
        default:
            fallbackHTML = `
                <section class="py-16 bg-gray-50">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="text-center">
                            <h2 class="text-3xl font-serif font-bold text-gray-900 mb-4">${sectionName.toUpperCase()}</h2>
                            <p class="text-gray-600">このセクションは準備中です</p>
                        </div>
                    </div>
                </section>
            `;
    }
    
    container.insertAdjacentHTML('beforeend', fallbackHTML);
}

// サイト初期化
function initializeSite() {
    console.log('LUXE FASHION サイトを初期化中...');
    
    // カートの初期化
    initializeCart();
    
    // 検索機能の初期化
    initializeSearch();
    
    // フィルター機能の初期化
    initializeFilters();
}

// イベントリスナーの設定
function setupEventListeners() {
    // ナビゲーションリンク
    setupNavigation();
    
    // カートボタン
    setupCartButtons();
    
    // 検索フォーム
    setupSearchForm();
    
    // スクロールイベント
    setupScrollEvents();
}

// ナビゲーション設定
function setupNavigation() {
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // アクティブ状態の更新
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // スムーススクロール
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// 商品カード設定
function setupProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    console.log(`商品カード設定: ${productCards.length}個見つかりました`);
    
    productCards.forEach(card => {
        // ホバーエフェクト
        card.addEventListener('mouseenter', function() {
            this.classList.add('hover-lift');
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('hover-lift');
        });
        
        // クリックイベント
        card.addEventListener('click', function() {
            const productName = this.querySelector('h3').textContent;
            console.log(`商品を選択: ${productName}`);
            // ここで商品詳細ページへの遷移やモーダル表示を行う
        });
    });
}

// カート機能の初期化
function initializeCart() {
    // ローカルストレージからカート情報を読み込み
    const cart = JSON.parse(localStorage.getItem('luxeFashionCart')) || [];
    updateCartBadge(cart.length);
    
    console.log('カートを初期化しました');
}

// カートボタンの設定
function setupCartButtons() {
    // 動的に読み込まれるセクションのボタンも含めるため、遅延実行
    setTimeout(() => {
        const addToCartButtons = document.querySelectorAll('button');
        console.log(`カートボタン設定: ${addToCartButtons.length}個のボタンが見つかりました`);
        
        addToCartButtons.forEach(button => {
            if (button.textContent.includes('カートに追加')) {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    const productCard = this.closest('.product-card') || this.closest('.bg-white');
                    const productName = productCard.querySelector('h3').textContent;
                    const productPrice = productCard.querySelector('.text-2xl').textContent;
                    
                    addToCart(productName, productPrice);
                    
                    // ボタンの一時的な無効化
                    this.disabled = true;
                    this.textContent = '追加済み';
                    this.classList.add('btn-disabled');
                    
                    setTimeout(() => {
                        this.disabled = false;
                        this.textContent = 'カートに追加';
                        this.classList.remove('btn-disabled');
                    }, 2000);
                });
            }
        });
    }, 1000);
}

// カートに商品を追加
function addToCart(productName, productPrice) {
    const cart = JSON.parse(localStorage.getItem('luxeFashionCart')) || [];
    
    const product = {
        id: Date.now(),
        name: productName,
        price: productPrice,
        quantity: 1,
        addedAt: new Date().toISOString()
    };
    
    cart.push(product);
    localStorage.setItem('luxeFashionCart', JSON.stringify(cart));
    
    updateCartBadge(cart.length);
    
    // 成功メッセージの表示
    showNotification(`${productName} をカートに追加しました`, 'success');
    
    console.log('商品をカートに追加:', product);
}

// カートバッジの更新
function updateCartBadge(count) {
    const cartBadge = document.querySelector('.cart-badge');
    if (cartBadge) {
        cartBadge.textContent = count;
        cartBadge.classList.add('cart-badge');
    }
}

// 検索機能の初期化
function initializeSearch() {
    console.log('検索機能を初期化しました');
}

// 検索フォームの設定
function setupSearchForm() {
    const searchForm = document.querySelector('#search');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchTerm = this.querySelector('input').value;
            performSearch(searchTerm);
        });
    }
}

// 検索実行
function performSearch(searchTerm) {
    console.log(`検索実行: ${searchTerm}`);
    // ここで実際の検索処理を行う
    showNotification(`"${searchTerm}" で検索中...`, 'info');
}

// フィルター機能の初期化
function initializeFilters() {
    console.log('フィルター機能を初期化しました');
}

// フィルターボタンの設定
function setupFilterButtons() {
    // 動的に読み込まれるセクションのボタンも含めるため、遅延実行
    setTimeout(() => {
        const filterButtons = document.querySelectorAll('.bg-gray-100 button');
        console.log(`フィルターボタン設定: ${filterButtons.length}個のボタンが見つかりました`);
        
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // アクティブ状態の切り替え
                const parent = this.parentElement;
                parent.querySelectorAll('button').forEach(btn => {
                    btn.classList.remove('bg-purple-600', 'text-white');
                    btn.classList.add('text-gray-700', 'hover:text-purple-600');
                });
                
                this.classList.remove('text-gray-700', 'hover:text-purple-600');
                this.classList.add('bg-purple-600', 'text-white');
                
                // フィルター適用
                const filterType = this.textContent;
                applyFilter(filterType);
            });
        });
    }, 1000);
}

// フィルター適用
function applyFilter(filterType) {
    console.log(`フィルター適用: ${filterType}`);
    // ここで実際のフィルター処理を行う
    showNotification(`${filterType} フィルターを適用しました`, 'info');
}

// アニメーション設定
function setupAnimations() {
    // スクロールアニメーション
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
            }
        });
    }, observerOptions);
    
    // アニメーション対象要素の監視
    const animatedElements = document.querySelectorAll('.bg-white, .bg-gray-50');
    animatedElements.forEach(el => observer.observe(el));
}

// スクロールイベントの設定
function setupScrollEvents() {
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const header = document.querySelector('header');
        
        // ヘッダーの背景変更
        if (scrollTop > 100) {
            header.classList.add('bg-white/95', 'backdrop-blur-md');
        } else {
            header.classList.remove('bg-white/95', 'backdrop-blur-md');
        }
        
        // スクロール方向の検出
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // 下スクロール
            header.style.transform = 'translateY(-100%)';
        } else {
            // 上スクロール
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// 通知表示
function showNotification(message, type = 'info') {
    // 既存の通知を削除
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // 通知要素の作成
    const notification = document.createElement('div');
    notification.className = `notification fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full`;
    
    // タイプに応じたスタイル設定
    switch (type) {
        case 'success':
            notification.className += ' bg-green-500 text-white';
            break;
        case 'error':
            notification.className += ' bg-red-500 text-white';
            break;
        case 'warning':
            notification.className += ' bg-yellow-500 text-white';
            break;
        default:
            notification.className += ' bg-blue-500 text-white';
    }
    
    notification.textContent = message;
    
    // DOMに追加
    document.body.appendChild(notification);
    
    // アニメーション表示
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // 自動削除
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// 商品の詳細表示
function showProductDetail(productId) {
    console.log(`商品詳細表示: ${productId}`);
    // ここで商品詳細モーダルやページ遷移を実装
}

// カートの表示
function showCart() {
    const cart = JSON.parse(localStorage.getItem('luxeFashionCart')) || [];
    
    if (cart.length === 0) {
        showNotification('カートは空です', 'info');
        return;
    }
    
    console.log('カート内容:', cart);
    // ここでカートモーダルを表示
}

// ユーティリティ関数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 価格フォーマット
function formatPrice(price) {
    return new Intl.NumberFormat('ja-JP', {
        style: 'currency',
        currency: 'JPY'
    }).format(price);
}

// 日付フォーマット
function formatDate(dateString) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('ja-JP', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(date);
}

// エラーハンドリング
window.addEventListener('error', function(e) {
    console.error('エラーが発生しました:', e.error);
    showNotification('エラーが発生しました', 'error');
});

// ページ離脱時の処理
window.addEventListener('beforeunload', function() {
    // 必要に応じてデータを保存
    console.log('ページを離脱します');
});

console.log('LUXE FASHION JavaScript が読み込まれました');
