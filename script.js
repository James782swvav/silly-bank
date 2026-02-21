// State Management
const state = {
    balance: 5700369.00,
    portfolioValue: 2450000.00,
    cryptoTotal: 245890.50,
    pin: '0420',
    enteredPin: '',
    transactions: [
        { id: 'TX001', title: 'Stock Dividend', date: 'Today, 9:41 AM', amount: 320000, type: 'positive', icon: 'green', to: 'AAPL Dividend', note: 'Quarterly payout' },
        { id: 'TX002', title: 'Luxury Asset Purchase', date: 'Yesterday', amount: -800000, type: 'negative', icon: 'red', to: 'Exotic Motors', note: 'Vehicle deposit' },
        { id: 'TX003', title: 'Crypto Wallet Transfer', date: 'Feb 19', amount: 120000, type: 'positive', icon: 'purple', to: 'MetaMask Wallet', note: 'ETH conversion' },
        { id: 'TX004', title: 'Wire Transfer Received', date: 'Feb 18', amount: 5000000, type: 'positive', icon: 'blue', to: 'Silicon Valley VC', note: 'Series A funding' },
        { id: 'TX005', title: 'Private Jet Charter', date: 'Feb 17', amount: -45000, type: 'negative', icon: 'orange', to: 'Sky Luxury Jets', note: 'Miami trip' }
    ],
    notifications: [
        { title: 'Deposit Received', desc: '$50,000 added to your account', time: '2m ago', unread: true },
        { title: 'Stock Alert', desc: 'AAPL up 5.2% today', time: '1h ago', unread: true },
        { title: 'Security', desc: 'New login from iPhone 15 Pro', time: '3h ago', unread: true }
    ],
    crypto: {
        btc: { amount: 2.45, price: 58102.04, change: 5.2 },
        eth: { amount: 15.8, price: 4000.00, change: 3.8 },
        sol: { amount: 420, price: 96.05, change: -2.1 }
    },
    cards: [
        { number: '8891', type: 'premium', holder: 'BRIAN BUENO', expiry: '09/28', cvv: '420' },
        { number: '1337', type: 'virtual', holder: 'BRIAN BUENO', expiry: '12/29', cvv: '069' }
    ]
};

// PIN Authentication
function enterDigit(digit) {
    if (state.enteredPin.length < 4) {
        state.enteredPin += digit.toString();
        updatePinDots();
        
        if (navigator.vibrate) navigator.vibrate(10);
        
        if (state.enteredPin.length === 4) {
            setTimeout(checkPin, 200);
        }
    }
}

function deleteDigit() {
    if (state.enteredPin.length > 0) {
        state.enteredPin = state.enteredPin.slice(0, -1);
        updatePinDots();
        if (navigator.vibrate) navigator.vibrate(10);
    }
}

function updatePinDots() {
    const dots = document.querySelectorAll('.pin-dot');
    dots.forEach((dot, index) => {
        if (index < state.enteredPin.length) {
            dot.classList.add('filled');
        } else {
            dot.classList.remove('filled');
        }
    });
}

function checkPin() {
    if (state.enteredPin === state.pin) {
        unlockApp();
    } else {
        showToast('Incorrect passcode', 'error');
        state.enteredPin = '';
        updatePinDots();
        if (navigator.vibrate) navigator.vibrate([50, 100, 50]);
    }
}

function useFaceId() {
    if (navigator.vibrate) navigator.vibrate([50, 100]);
    unlockApp();
}

function unlockApp() {
    const authScreen = document.getElementById('auth-screen');
    const mainApp = document.getElementById('main-app');
    
    authScreen.classList.add('hidden');
    setTimeout(() => {
        mainApp.classList.add('active');
        renderTransactions();
        startLiveUpdates();
    }, 100);
}

// Navigation
function switchTab(tab) {
    document.getElementById('dashboard-view').style.display = 'none';
    document.getElementById('cards-view').style.display = 'none';
    document.getElementById('analytics-view').style.display = 'none';
    document.getElementById('profile-view').style.display = 'none';
    
    if (tab === 'dashboard') {
        document.getElementById('dashboard-view').style.display = 'block';
    } else if (tab === 'cards') {
        document.getElementById('cards-view').style.display = 'block';
        renderCardsView();
    } else if (tab === 'analytics') {
        document.getElementById('analytics-view').style.display = 'block';
        setTimeout(renderAnalytics, 100);
    } else if (tab === 'profile') {
        document.getElementById('profile-view').style.display = 'block';
    }
    
    document.querySelectorAll('.nav-item').forEach((item, index) => {
        item.classList.remove('active');
        if ((tab === 'dashboard' && index === 0) ||
            (tab === 'cards' && index === 1) ||
            (tab === 'analytics' && index === 2) ||
            (tab === 'profile' && index === 3)) {
            item.classList.add('active');
        }
    });
    
    if (navigator.vibrate) navigator.vibrate(10);
}

// Balance Management
function toggleBalance() {
    const balanceEl = document.getElementById('total-balance');
    balanceEl.classList.toggle('hidden');
    if (navigator.vibrate) navigator.vibrate(10);
}

function updateBalanceDisplay() {
    const balanceEl = document.getElementById('total-balance');
    balanceEl.style.transform = 'scale(1.1)';
    setTimeout(() => {
        balanceEl.textContent = '$' + state.balance.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
        balanceEl.style.transform = 'scale(1)';
    }, 150);
}

// Send Money
function openSend() {
    document.getElementById('send-modal').classList.add('active');
    setTimeout(() => document.getElementById('send-amount').focus(), 100);
    if (navigator.vibrate) navigator.vibrate(10);
}

function setAmount(amt) {
    document.getElementById('send-amount').value = amt;
    if (navigator.vibrate) navigator.vibrate(10);
}

function selectRecipient(name, avatar) {
    document.getElementById('recipient').value = name;
    document.querySelectorAll('.recipient-chip').forEach(chip => {
        chip.classList.remove('selected');
        if (chip.querySelector('span').textContent === name.split(' ')[0]) {
            chip.classList.add('selected');
        }
    });
    if (navigator.vibrate) navigator.vibrate(10);
}

function searchRecipients(query) {
    const results = document.getElementById('recipient-results');
    const recent = document.getElementById('recent-recipients');
    
    if (query.length > 0) {
        results.style.display = 'block';
        recent.style.display = 'none';
        
        const mockResults = [
            { name: 'James Anderson', handle: '@james', avatar: 'JA' },
            { name: 'Sarah Johnson', handle: '@sarahj', avatar: 'SJ' },
            { name: 'Mike Chen', handle: '@mchen', avatar: 'MC' }
        ].filter(r => r.name.toLowerCase().includes(query.toLowerCase()));
        
        results.innerHTML = mockResults.map(r => `
            <div class="recipient-result-item" onclick="selectRecipient('${r.name}', '${r.avatar}')">
                <div class="chip-avatar">${r.avatar}</div>
                <div>
                    <div style="font-weight: 600;">${r.name}</div>
                    <div style="font-size: 13px; color: var(--text-secondary);">${r.handle}</div>
                </div>
            </div>
        `).join('');
    } else {
        results.style.display = 'none';
        recent.style.display = 'block';
    }
}

function confirmSend() {
    const amount = parseFloat(document.getElementById('send-amount').value);
    const recipient = document.getElementById('recipient').value;
    const note = document.getElementById('transaction-note').value || 'Payment';
    
    if (!amount || amount <= 0) {
        showToast('Please enter an amount', 'error');
        return;
    }
    
    if (!recipient) {
        showToast('Please select a recipient', 'error');
        return;
    }
    
    if (amount > state.balance) {
        showToast('Insufficient funds', 'error');
        return;
    }
    
    showLoading(true);
    
    setTimeout(() => {
        state.balance -= amount;
        updateBalanceDisplay();
        
        const newTx = {
            id: 'TX' + Date.now(),
            title: `Sent to ${recipient.split(' ')[0]}`,
            date: 'Just now',
            amount: -amount,
            type: 'negative',
            icon: 'red',
            to: recipient,
            note: note
        };
        state.transactions.unshift(newTx);
        renderTransactions();
        
        closeModal('send-modal');
        document.getElementById('send-amount').value = '';
        document.getElementById('recipient').value = '';
        document.getElementById('transaction-note').value = '';
        document.querySelectorAll('.recipient-chip').forEach(c => c.classList.remove('selected'));
        
        showLoading(false);
        showToast(`Sent $${amount.toLocaleString()} to ${recipient.split(' ')[0]}`);
        
        if (navigator.vibrate) navigator.vibrate([50, 100, 50]);
    }, 1500);
}

// Deposit
function openDeposit() {
    document.getElementById('deposit-modal').classList.add('active');
    if (navigator.vibrate) navigator.vibrate(10);
}

function setDepositAmount(amt) {
    document.getElementById('deposit-amount').value = amt;
    if (navigator.vibrate) navigator.vibrate(10);
}

function selectMethod(el, method) {
    document.querySelectorAll('.deposit-method').forEach(m => m.classList.remove('active'));
    el.classList.add('active');
    if (navigator.vibrate) navigator.vibrate(10);
}

function confirmDeposit() {
    const amount = parseFloat(document.getElementById('deposit-amount').value);
    
    if (!amount || amount <= 0) {
        showToast('Please enter an amount', 'error');
        return;
    }
    
    showLoading(true);
    
    setTimeout(() => {
        const methodEl = document.querySelector('.deposit-method.active');
        let fee = 0;
        if (methodEl && methodEl.textContent.includes('Card')) {
            fee = amount * 0.015;
        }
        
        const finalAmount = amount - fee;
        state.balance += finalAmount;
        updateBalanceDisplay();
        
        const methodNames = {
            'bank': 'Bank Transfer',
            'card': 'Card Deposit',
            'crypto': 'Crypto Deposit'
        };
        
        let methodKey = 'bank';
        if (methodEl) {
            if (methodEl.textContent.includes('Card')) methodKey = 'card';
            if (methodEl.textContent.includes('Crypto')) methodKey = 'crypto';
        }
        
        const newTx = {
            id: 'TX' + Date.now(),
            title: methodNames[methodKey],
            date: 'Just now',
            amount: finalAmount,
            type: 'positive',
            icon: 'green',
            to: 'Silly Bank Account',
            note: `Added $${amount.toLocaleString()}`
        };
        state.transactions.unshift(newTx);
        renderTransactions();
        
        closeModal('deposit-modal');
        document.getElementById('deposit-amount').value = '';
        showLoading(false);
        showToast(`Added $${finalAmount.toLocaleString()}`);
        
        if (navigator.vibrate) navigator.vibrate([50, 100, 50]);
    }, 2000);
}

// Invest
function openInvest() {
    document.getElementById('invest-modal').classList.add('active');
    updatePortfolioDisplay();
    if (navigator.vibrate) navigator.vibrate(10);
}

function updatePortfolioDisplay() {
    document.getElementById('portfolio-value').textContent = '$' + state.portfolioValue.toLocaleString('en-US', {minimumFractionDigits: 2});
}

function openStockTrading() {
    closeModal('invest-modal');
    showToast('Stock trading platform loading...');
    setTimeout(() => showToast('Connected to NYSE', 'success'), 1500);
}

function openCryptoTrading() {
    closeModal('invest-modal');
    showToast('Crypto exchange opening...');
}

function openETFs() {
    closeModal('invest-modal');
    showToast('ETF marketplace loading...');
}

// More Menu
function openMore() {
    document.getElementById('more-modal').classList.add('active');
    if (navigator.vibrate) navigator.vibrate(10);
}

function openBills() {
    closeModal('more-modal');
    showToast('Bill pay coming in v2.0');
}

function openTransfer() {
    closeModal('more-modal');
    openSend();
}

function openCheckDeposit() {
    closeModal('more-modal');
    showToast('Camera initializing...');
    setTimeout(() => {
        showToast('Check scanned successfully!');
        state.balance += 2500;
        updateBalanceDisplay();
    }, 2000);
}

function openStatements() {
    closeModal('more-modal');
    showToast('Generating statement...');
    setTimeout(() => showToast('PDF downloaded'), 1000);
}

function openSupport() {
    closeModal('more-modal');
    showToast('Connecting to support...');
}

function openSettings() {
    closeModal('more-modal');
    switchTab('profile');
}

// Card Management
function flipCard(card) {
    card.classList.toggle('flipped');
    if (navigator.vibrate) navigator.vibrate(20);
}

function openCardManager() {
    switchTab('cards');
}

function renderCardsView() {
    const list = document.getElementById('full-card-list');
    if (!list) return;
    
    list.innerHTML = state.cards.map((card, index) => `
        <div class="bank-card ${card.type}" onclick="flipCard(this)" style="margin-bottom: 16px; min-width: auto;">
            <div class="card-inner">
                <div class="card-front">
                    <div class="card-shine"></div>
                    <div class="card-top">
                        <div class="card-chip ${card.type === 'virtual' ? 'virtual-chip' : ''}"></div>
                        <div class="card-logo">${card.type === 'virtual' ? 'VIRTUAL' : 'SB'}</div>
                    </div>
                    <div class="card-number">•••• •••• •••• ${card.number}</div>
                    <div class="card-bottom">
                        <div class="card-holder">${card.holder}</div>
                        <div class="card-expiry">${card.expiry}</div>
                    </div>
                </div>
                <div class="card-back">
                    <div class="card-stripe"></div>
                    <div class="card-cvv">CVV: ${card.cvv}</div>
                    <div class="card-info">${card.type === 'virtual' ? 'For online purchases only' : 'Premium Member since 2024'}</div>
                </div>
            </div>
        </div>
    `).join('');
}

function addNewCard() {
    showToast('Virtual card generator...');
    setTimeout(() => {
        const newCard = {
            number: Math.floor(1000 + Math.random() * 9000).toString(),
            type: 'virtual',
            holder: 'BRIAN BUENO',
            expiry: '12/30',
            cvv: Math.floor(100 + Math.random() * 900).toString()
        };
        state.cards.push(newCard);
        renderCardsView();
        showToast('New virtual card created!');
    }, 1500);
}

// Crypto
function openCryptoDetail(coin) {
    const data = state.crypto[coin];
    const names = { btc: 'Bitcoin', eth: 'Ethereum', sol: 'Solana' };
    showToast(`${names[coin]}: $${data.price.toLocaleString()} (${data.change > 0 ? '+' : ''}${data.change}%)`);
}

// Transactions
function renderTransactions() {
    const list = document.getElementById('transactions-list');
    if (!list) return;
    
    list.innerHTML = state.transactions.slice(0, 5).map(tx => `
        <div class="transaction-item" onclick="showTransactionDetail('${tx.id}')">
            <div class="transaction-icon ${tx.icon}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    ${getIconPath(tx.icon)}
                </svg>
            </div>
            <div class="transaction-info">
                <div class="transaction-title">${tx.title}</div>
                <div class="transaction-date">${tx.date}</div>
            </div>
            <div class="transaction-amount ${tx.type}">
                ${tx.amount > 0 ? '+' : ''}$${Math.abs(tx.amount).toLocaleString('en-US', {minimumFractionDigits: 2})}
            </div>
        </div
