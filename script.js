// Unlock App
function unlockApp() {
    const authScreen = document.getElementById('auth-screen');
    const mainApp = document.getElementById('main-app');
    
    authScreen.classList.add('hidden');
    setTimeout(() => {
        mainApp.classList.add('active');
    }, 300);
}

// Show Notification
function showNotification(message = 'Transaction successful!') {
    const notification = document.getElementById('notification');
    const notificationText = notification.querySelector('.notification-text');
    notificationText.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Show Profile
function showProfile() {
    alert('Profile feature coming soon!');
}

// Open Send Modal
function openSend() {
    const modal = document.getElementById('send-modal');
    modal.classList.add('active');
}

// Open Deposit Modal
function openDeposit() {
    const modal = document.getElementById('deposit-modal');
    modal.classList.add('active');
}

// Open Invest
function openInvest() {
    alert('Investment feature coming soon!');
}

// Show More
function showMore() {
    alert('More features coming soon!');
}

// Close Modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('active');
}

// Select Recipient
function selectRecipient(name) {
    document.getElementById('recipient').value = name;
}

// Confirm Send
function confirmSend() {
    const amount = document.getElementById('send-amount').value;
    const recipient = document.getElementById('recipient').value;
    
    if (!amount || !recipient) {
        alert('Please enter amount and recipient');
        return;
    }
    
    closeModal('send-modal');
    showNotification(`$${amount} sent to ${recipient}!`);
    
    // Reset form
    document.getElementById('send-amount').value = '';
    document.getElementById('recipient').value = '';
}

// Select Deposit Option
function selectDeposit(type) {
    closeModal('deposit-modal');
    
    switch(type) {
        case 'bank':
            showNotification('Bank transfer initiated!');
            break;
        case 'card':
            showNotification('Card deposit initiated!');
            break;
        case 'crypto':
            showNotification('Crypto deposit address copied!');
            break;
    }
}

// View All Transactions
function viewAllTransactions() {
    alert('All transactions view coming soon!');
}

// Show Transaction Detail
function showTransactionDetail(element) {
    const title = element.querySelector('.transaction-title').textContent;
    const amount = element.querySelector('.transaction-amount').textContent;
    alert(`Transaction: ${title}\nAmount: ${amount}`);
}

// Show Founder Detail
function showFounderDetail(founder) {
    if (founder === 'brian') {
        alert('Brian Bueno\nCEO & Founder\n\nVisionary leader of Silly Bank.');
    } else if (founder === 'james') {
        alert('James Anderson\nCo-Founder\n\nProduct Architect and technical lead.');
    }
}

// Switch Tab
function switchTab(tab) {
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Add active class to clicked tab
    event.currentTarget.classList.add('active');
    
    // Show notification for non-home tabs
    if (tab !== 'home') {
        showNotification(`${tab.charAt(0).toUpperCase() + tab.slice(1)} tab coming soon!`);
    }
}

// Close modals when clicking outside
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});
