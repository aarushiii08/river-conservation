// =======================
// Data and State Management
// =======================

// User Data
const users = [
    {
        id: 1,
        name: 'Niket Hasija',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        level: 3,
        levelTitle: 'River Rescuer',
        points: 650,
        bottlesFilled: 2,
        totalPoints: 2650,
        streak: 7,
        rank: 42
    },
    {
        id: 2,
        name: 'Garima Ahluwalia',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        level: 5,
        levelTitle: 'Water Warrior',
        points: 420,
        bottlesFilled: 15,
        totalPoints: 15420,
        streak: 30,
        rank: 1
    },
    {
        id: 3,
        name: 'anshuman verma',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        level: 4,
        levelTitle: 'Ocean Guardian',
        points: 850,
        bottlesFilled: 12,
        totalPoints: 12850,
        streak: 25,
        rank: 2
    },
    {
        id: 4,
        name: 'Apoorva Shrivastava',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        level: 4,
        levelTitle: 'Ocean Guardian',
        points: 230,
        bottlesFilled: 11,
        totalPoints: 11230,
        streak: 20,
        rank: 3
    }
];

// Current user state
let currentUser = users[0];

// Load user data from localStorage if available (from verify page)
function loadUserRewardData() {
    const savedData = localStorage.getItem('userRewardData');
    if (savedData) {
        try {
            const userData = JSON.parse(savedData);
            // Update current user with saved data if it exists
            if (userData.totalPoints !== undefined) {
                currentUser.totalPoints = userData.totalPoints || 0;
                currentUser.points = userData.points || 0;
                currentUser.pendingPoints = userData.pendingPoints || 0;
                currentUser.claimedPoints = userData.claimedPoints || 0;
                currentUser.bottlesFilled = userData.bottlesFilled || 0;
                currentUser.streak = userData.streak || currentUser.streak;
                currentUser.rewards = userData.rewards || [];
                currentUser.couponCodes = userData.couponCodes || [];
            }
        } catch (e) {
            console.log('Could not load user reward data:', e);
        }
    } else {
        // Initialize if no data exists
        currentUser.pendingPoints = 0;
        currentUser.claimedPoints = 0;
        currentUser.rewards = [];
        currentUser.couponCodes = [];
    }
}

// Levels configuration
const levels = [
    { level: 1, title: 'Water Beginner', icon: '💧', bottles: 1 },
    { level: 2, title: 'Stream Saver', icon: '🌊', bottles: 2 },
    { level: 3, title: 'River Rescuer', icon: '🏞️', bottles: 3 },
    { level: 4, title: 'Ocean Guardian', icon: '🌊', bottles: 4 },
    { level: 5, title: 'Water Warrior', icon: '⚡', bottles: 5 }
];

// Activities data
const activities = [
    { id: 1, name: 'Upload polluted site photo', points: 0, icon: '📸', requiresVerification: false },
    { id: 2, name: 'Upload before-after cleanup proof', points: 200, icon: '🔄', requiresVerification: true },
    { id: 3, name: 'Participate in community cleanup', points: 300, icon: '🧹', requiresVerification: true },
    { id: 4, name: 'Recycle plastic bottle/waste', points: 50, icon: '♻️', requiresVerification: true },
    { id: 5, name: 'Invite 3 new volunteers', points: 100, icon: '👥', requiresVerification: false }
];

// Challenges data
const challenges = [
    { id: 2, name: 'Complete 1 cleanup event', points: 500, icon: '🧹', progress: 0, max: 1, requiresVerification: true },
    { id: 3, name: 'Invite 2 friends', points: 200, icon: '👥', progress: 0, max: 2, requiresVerification: false }
];

// Achievements data
const achievements = [
    { id: 1, name: 'First Drop', desc: 'Fill your first bottle', icon: '💧', unlocked: true },
    { id: 2, name: 'Triple Threat', desc: 'Fill 3 bottles', icon: '⚡', unlocked: false },
    { id: 3, name: 'Week Warrior', desc: '7-day streak', icon: '🔥', unlocked: true },
    { id: 4, name: 'Ocean Master', desc: 'Fill 10 bottles', icon: '👑', unlocked: false }
];

// Recent activities log
let recentActivities = [];

// Max points to fill bottle
const MAX_POINTS = 1000;

// =======================
// Initialization
// =======================

document.addEventListener('DOMContentLoaded', () => {
    loadUserRewardData(); // Load saved points from verify page
    initializeWaterBackground();
    initializeUserSwitcher();
    initializeTabs();
    renderActivities();
    renderChallenges();
    renderAchievements();
    renderLevels();
    renderLeaderboard();
    createClaimRewardSection();
    updateUI();
    initializeLiveTimer();
});

// =======================
// Water Background Animations
// =======================

function initializeWaterBackground() {
    // Create water droplets
    const dropletsContainer = document.getElementById('waterDroplets');
    for (let i = 0; i < 25; i++) {
        const droplet = document.createElement('div');
        droplet.className = 'droplet';
        const size = 4 + Math.random() * 8;
        const left = Math.random() * 100;
        const duration = 2 + Math.random() * 3;
        const delay = Math.random() * 5;
        
        droplet.style.width = `${size}px`;
        droplet.style.height = `${size * 1.5}px`;
        droplet.style.left = `${left}%`;
        droplet.style.animationDuration = `${duration}s`;
        droplet.style.animationDelay = `${delay}s`;
        
        dropletsContainer.appendChild(droplet);
    }

    // Create bubbles
    const bubblesContainer = document.getElementById('bubbles');
    for (let i = 0; i < 20; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        const size = 8 + Math.random() * 24;
        const left = Math.random() * 100;
        const duration = 4 + Math.random() * 4;
        const delay = Math.random() * 8;
        
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${left}%`;
        bubble.style.animationDuration = `${duration}s`;
        bubble.style.animationDelay = `${delay}s`;
        
        bubblesContainer.appendChild(bubble);
    }

    // Create particles
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const duration = 3 + Math.random() * 4;
        const delay = Math.random() * 5;
        
        particle.style.left = `${left}%`;
        particle.style.top = `${top}%`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;
        
        particlesContainer.appendChild(particle);
    }
}

// =======================
// User Switcher
// =======================

function initializeUserSwitcher() {
    const button = document.getElementById('userSwitcherBtn');
    const dropdown = document.getElementById('userDropdown');
    
    // Populate dropdown
    dropdown.innerHTML = users.map(user => `
        <div class="user-option ${user.id === currentUser.id ? 'active' : ''}" onclick="switchUser(${user.id})">
            <img src="${user.avatar}" alt="${user.name}" class="user-avatar">
            <div class="user-info">
                <span class="user-name">${user.name}</span>
                <span class="user-rank">Level ${user.level} • ${user.totalPoints.toLocaleString()} pts</span>
            </div>
        </div>
    `).join('');
    
    // Toggle dropdown
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('active');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
        dropdown.classList.remove('active');
    });
}

function switchUser(userId) {
    currentUser = users.find(u => u.id === userId);
    recentActivities = []; // Reset activities
    updateUI();
    showNotification(`Switched to ${currentUser.name}`, 'info');
    
    // Update dropdown
    const dropdown = document.getElementById('userDropdown');
    dropdown.innerHTML = users.map(user => `
        <div class="user-option ${user.id === currentUser.id ? 'active' : ''}" onclick="switchUser(${user.id})">
            <img src="${user.avatar}" alt="${user.name}" class="user-avatar">
            <div class="user-info">
                <span class="user-name">${user.name}</span>
                <span class="user-rank">Level ${user.level} • ${user.totalPoints.toLocaleString()} pts</span>
            </div>
        </div>
    `).join('');
}

// =======================
// Tabs
// =======================

function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.dataset.tab;
            
            // Remove active class from all
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked
            button.classList.add('active');
            document.getElementById(`tab-${tabName}`).classList.add('active');
        });
    });
}

// =======================
// Render Functions
// =======================

function renderActivities() {
    const container = document.getElementById('activitiesGrid');
    container.innerHTML = activities.map(activity => {
        const verificationStatus = activity.requiresVerification ? '⏳ Pending verification' : '';
        const pointsDisplay = activity.points > 0 
            ? `<div class="activity-points">+${activity.points} points ${verificationStatus ? `<span style="color: #f59e0b; font-size: 11px;">${verificationStatus}</span>` : ''}</div>`
            : `<div class="activity-points" style="color: #999; font-size: 12px;">No points</div>`;
        
        return `
        <div class="activity-item" onclick="handleActivityClick(${activity.id})">
            <div class="activity-icon">${activity.icon}</div>
            <div class="activity-details">
                <div class="activity-name">${activity.name}</div>
                ${pointsDisplay}
            </div>
        </div>
    `;
    }).join('');
}

function renderChallenges() {
    const container = document.getElementById('challengesList');
    container.innerHTML = challenges.map(challenge => {
        const isCompleted = challenge.progress >= challenge.max;
        const verificationText = challenge.requiresVerification && !isCompleted ? '<span style="color: #f59e0b; font-size: 11px;">⏳ Requires verification</span>' : '';
        
        return `
        <div class="challenge-item ${isCompleted ? 'completed' : ''}" id="challenge-${challenge.id}">
            <div class="challenge-header">
                <div class="challenge-icon">${challenge.icon}</div>
                <div class="challenge-info">
                    <div class="challenge-name">${challenge.name} ${verificationText}</div>
                    <div class="challenge-progress-bar">
                        <div class="challenge-progress-fill" style="width: ${(challenge.progress / challenge.max) * 100}%"></div>
                    </div>
                </div>
                <div class="challenge-points">+${challenge.points}</div>
                <button class="challenge-button" onclick="handleChallengeClick(${challenge.id})" ${isCompleted ? 'disabled' : ''}>
                    ${isCompleted ? 'Done' : challenge.id === 3 ? 'Invite' : 'Complete'}
                </button>
            </div>
        </div>
    `;
    }).join('');
}

function renderAchievements() {
    const container = document.getElementById('achievementsGrid');
    const unlockedCount = achievements.filter(a => a.unlocked).length;
    
    document.getElementById('achievementsUnlocked').textContent = unlockedCount;
    
    container.innerHTML = achievements.map(achievement => `
        <div class="achievement-item ${achievement.unlocked ? 'unlocked' : 'locked'}">
            <span class="achievement-icon">${achievement.unlocked ? achievement.icon : '🔒'}</span>
            <div class="achievement-name">${achievement.name}</div>
            <div class="achievement-desc">${achievement.desc}</div>
        </div>
    `).join('');
}

function renderLevels() {
    const container = document.getElementById('levelsList');
    container.innerHTML = levels.map(level => {
        const isUnlocked = currentUser.level >= level.level;
        const isActive = currentUser.level === level.level;
        const className = isActive ? 'active' : isUnlocked ? 'completed' : '';
        
        return `
            <div class="level-item ${className}">
                <div class="level-icon">${isUnlocked ? level.icon : '🔒'}</div>
                <div class="level-details">
                    <div class="level-title">${level.title}</div>
                    <div class="level-requirement">⭐ Requires ${level.bottles} bottle${level.bottles > 1 ? 's' : ''}</div>
                </div>
                <div class="level-badge">Level ${level.level}</div>
            </div>
        `;
    }).join('');
}

function renderLeaderboard() {
    const container = document.getElementById('leaderboardList');
    const sortedUsers = [...users].sort((a, b) => b.totalPoints - a.totalPoints);
    
    container.innerHTML = sortedUsers.map((user, index) => {
        const rank = index + 1;
        const topClass = rank === 1 ? 'top-1' : rank === 2 ? 'top-2' : rank === 3 ? 'top-3' : '';
        const rankDisplay = rank === 1 ? '👑' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`;
        
        return `
            <div class="leaderboard-item ${topClass}">
                <div class="leaderboard-rank">${rankDisplay}</div>
                <img src="${user.avatar}" alt="${user.name}" class="leaderboard-avatar">
                <div class="leaderboard-info">
                    <div class="leaderboard-name">${user.name}</div>
                    <div class="leaderboard-stats">🏆 ${user.bottlesFilled} bottles • 🔥 ${user.streak} days</div>
                </div>
                <div class="leaderboard-points">${user.totalPoints.toLocaleString()}</div>
            </div>
        `;
    }).join('');
}

function updateActivityLog() {
    const container = document.getElementById('activityLog');
    
    if (recentActivities.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">💧</div>
                <p>No activities yet</p>
                <p class="empty-subtitle">Complete an action above to start earning points!</p>
            </div>
        `;
    } else {
        container.innerHTML = recentActivities.map(activity => `
            <div class="log-item">
                <div class="log-icon">${activity.icon}</div>
                <div class="log-details">
                    <div class="log-name">${activity.name}</div>
                    <div class="log-time">
                        ${activity.status === 'verified' ? '✅ Verified' : activity.status === 'pending' ? '⏳ Pending verification' : 'Just now'}
                    </div>
                </div>
                <div class="log-points">${activity.status === 'verified' ? `+${activity.points}` : activity.points > 0 ? '⏳ Pending' : '0'}</div>
            </div>
        `).join('');
    }
}

// =======================
// Activity and Challenge Completion
// =======================

function handleActivityClick(activityId) {
    const activity = activities.find(a => a.id === activityId);
    if (!activity) return;
    
    // Check if verification is required
    if (activity.requiresVerification && activity.points > 0) {
        showVerificationModal(activity);
    } else if (activity.id === 5) {
        // Invite friends activity
        openInviteDialog();
    } else {
        // No points activity or already verified
        if (activity.points === 0) {
            showNotification('This activity does not award points. Please upload photos in the report section.', 'info');
        } else {
            completeActivity(activityId);
        }
    }
}

function handleChallengeClick(challengeId) {
    const challenge = challenges.find(c => c.id === challengeId);
    if (!challenge || challenge.progress >= challenge.max) return;
    
    if (challengeId === 3) {
        // Invite friends challenge
        openInviteDialog(challenge);
    } else if (challenge.requiresVerification) {
        showVerificationModal(challenge, true);
    } else {
        completeChallenge(challengeId);
    }
}

function completeActivity(activityId) {
    const activity = activities.find(a => a.id === activityId);
    if (!activity) return;
    
    // Mark as verified (in real app, this would be done by admin)
    activity.verified = true;
    
    // Add points only if verified
    if (activity.verified && activity.points > 0) {
        addPoints(activity.points, activity.name);
        
        // Add to recent activities
        recentActivities.unshift({
            ...activity,
            status: 'verified'
        });
        if (recentActivities.length > 10) recentActivities.pop();
        
        updateActivityLog();
    }
}

function completeChallenge(challengeId) {
    const challenge = challenges.find(c => c.id === challengeId);
    if (!challenge || challenge.progress >= challenge.max) return;
    
    // Complete challenge
    challenge.progress = challenge.max;
    
    // Add points only after verification
    if (challenge.verified || !challenge.requiresVerification) {
        addPoints(challenge.points, challenge.name);
    }
    
    // Re-render
    renderChallenges();
}

function addPoints(points, activityName) {
    // Don't add points instantly - add to pending points
    currentUser.pendingPoints = (currentUser.pendingPoints || 0) + points;
    
    // Save to localStorage
    saveUserRewardData();
    
    // Show notification about pending points
    showNotification(`+${points} points added (pending claim) for ${activityName}`, 'info');
    
    // Update UI to show claim button if there are pending points
    updateUI();
    renderClaimRewardSection();
}

// Save user reward data to localStorage
function saveUserRewardData() {
    const userData = {
        totalPoints: currentUser.totalPoints || 0,
        points: currentUser.points || 0,
        pendingPoints: currentUser.pendingPoints || 0,
        claimedPoints: currentUser.claimedPoints || 0,
        bottlesFilled: currentUser.bottlesFilled || 0,
        streak: currentUser.streak || 0,
        rewards: currentUser.rewards || [],
        couponCodes: currentUser.couponCodes || []
    };
    localStorage.setItem('userRewardData', JSON.stringify(userData));
}

function checkLevelUp() {
    const newLevel = levels.find(l => l.bottles === currentUser.bottlesFilled);
    if (newLevel && newLevel.level > currentUser.level) {
        setTimeout(() => {
            currentUser.level = newLevel.level;
            currentUser.levelTitle = newLevel.title;
            showNotification(`🎊 Level Up! Now ${newLevel.title}!`, 'achievement');
            updateUI();
            renderLevels();
        }, 2000);
    }
}

// =======================
// UI Update Functions
// =======================

function updateUI() {
    // Update user switcher
    document.getElementById('currentUserName').textContent = currentUser.name;
    document.getElementById('currentUserRank').textContent = currentUser.rank;
    
    // Update stats
    document.getElementById('streakValue').textContent = currentUser.streak;
    document.getElementById('totalPointsValue').textContent = (currentUser.totalPoints || 0).toLocaleString();
    document.getElementById('bottlesFilledValue').textContent = currentUser.bottlesFilled;
    document.getElementById('rankValue').textContent = currentUser.rank;
    
    // Update profile
    document.getElementById('profileAvatar').src = currentUser.avatar;
    document.getElementById('profileLevel').textContent = currentUser.level;
    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileBadge').textContent = `${levels[currentUser.level - 1].icon} ${currentUser.levelTitle}`;
    document.getElementById('currentPoints').textContent = currentUser.points || 0;
    
    // Update progress bar
    const fillPercentage = ((currentUser.points || 0) / MAX_POINTS) * 100;
    document.getElementById('profileProgressFill').style.width = `${fillPercentage}%`;
    
    // Update bottle
    document.getElementById('bottlePoints').textContent = currentUser.points || 0;
    document.getElementById('pointsNeeded').textContent = MAX_POINTS - (currentUser.points || 0);
    document.getElementById('bottlePercentage').textContent = `${Math.round(fillPercentage)}%`;
    
    // Update water fill in bottle
    updateWaterFill(fillPercentage);
    
    // Render claim reward section
    renderClaimRewardSection();
}

function updateWaterFill(percentage) {
    const waterFill = document.getElementById('waterFill');
    const newY = 320 - (percentage / 100) * 225;
    waterFill.setAttribute('y', newY);
}

// =======================
// Notifications
// =======================

function showNotification(message, type = 'success') {
    const container = document.getElementById('notificationBar');
    const id = Date.now();
    
    const icons = {
        success: '✅',
        info: 'ℹ️',
        achievement: '🏆'
    };
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.id = `notification-${id}`;
    notification.innerHTML = `
        <div class="notification-icon">${icons[type]}</div>
        <div class="notification-message">${message}</div>
        <button class="notification-close" onclick="closeNotification(${id})">✕</button>
    `;
    
    container.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        closeNotification(id);
    }, 5000);
}

function closeNotification(id) {
    const notification = document.getElementById(`notification-${id}`);
    if (notification) {
        notification.style.animation = 'notification-slide-in 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }
}

// =======================
// Reward Modal
// =======================

function showRewardModal() {
    const modal = document.getElementById('rewardModal');
    modal.classList.add('active');
    
    // Add confetti
    const confettiContainer = document.getElementById('modalConfetti');
    confettiContainer.innerHTML = '';
    
    for (let i = 0; i < 40; i++) {
        const piece = document.createElement('div');
        piece.className = 'modal-confetti-piece';
        const colors = ['#fbbf24', '#ec4899', '#3b82f6', '#10b981', '#8b5cf6', '#f97316'];
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.top = `${Math.random() * 30}%`;
        piece.style.animationDelay = `${Math.random() * 2}s`;
        confettiContainer.appendChild(piece);
    }
}

function closeRewardModal() {
    const modal = document.getElementById('rewardModal');
    modal.classList.remove('active');
}

// =======================
// Bottle Confetti
// =======================

function showBottleConfetti() {
    const container = document.getElementById('bottleConfetti');
    container.innerHTML = '';
    
    for (let i = 0; i < 20; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        const colors = ['#fbbf24', '#ec4899', '#3b82f6', '#10b981', '#8b5cf6'];
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.left = `${50 + (Math.random() - 0.5) * 40}%`;
        piece.style.top = '50%';
        piece.style.animationDelay = `${Math.random() * 0.5}s`;
        container.appendChild(piece);
    }
    
    setTimeout(() => {
        container.innerHTML = '';
    }, 2000);
}

// =======================
// Initialize on load
// =======================

// Update achievement status based on progress
function updateAchievements() {
    achievements[0].unlocked = currentUser.bottlesFilled >= 1;
    achievements[1].unlocked = currentUser.bottlesFilled >= 3;
    achievements[2].unlocked = currentUser.streak >= 7;
    achievements[3].unlocked = currentUser.bottlesFilled >= 10;
    renderAchievements();
}

// Call updateAchievements after updating user
setInterval(() => {
    updateAchievements();
}, 1000);

// =======================
// Live Timer for Daily Challenges
// =======================

function initializeLiveTimer() {
    updateTimer();
    setInterval(updateTimer, 1000); // Update every second
}

function updateTimer() {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0); // Reset to midnight
    
    const diff = tomorrow - now;
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    const timeRemainingEl = document.getElementById('timeRemaining');
    if (timeRemainingEl) {
        timeRemainingEl.textContent = `⏰ ${hours}h ${minutes}m ${seconds}s left`;
    }
}

// =======================
// Verification Modal
// =======================

function showVerificationModal(item, isChallenge = false) {
    const modal = document.createElement('div');
    modal.className = 'verification-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    modal.innerHTML = `
        <div style="background: white; border-radius: 20px; padding: 40px; max-width: 500px; width: 90%; text-align: center; box-shadow: 0 20px 60px rgba(0,0,0,0.3);">
            <div style="font-size: 64px; margin-bottom: 20px;">⏳</div>
            <h2 style="color: #8B5CF6; margin-bottom: 15px;">Verification Required</h2>
            <p style="color: #666; margin-bottom: 25px; line-height: 1.6;">
                "${item.name}" requires verification before points can be awarded.
                <br><br>
                ${isChallenge ? 'Complete the activity and submit for verification.' : 'Your submission will be reviewed by our team.'}
                <br><br>
                <strong>Points will be awarded after verification:</strong> +${item.points} points
            </p>
            <div style="display: flex; gap: 10px; justify-content: center;">
                <button onclick="this.closest('.verification-modal').remove()" style="
                    padding: 12px 30px;
                    border: 2px solid #8B5CF6;
                    background: white;
                    color: #8B5CF6;
                    border-radius: 10px;
                    cursor: pointer;
                    font-weight: 600;
                ">Cancel</button>
                <button onclick="submitForVerification(${item.id}, ${isChallenge})" style="
                    padding: 12px 30px;
                    border: none;
                    background: linear-gradient(135deg, #8B5CF6, #6366F1);
                    color: white;
                    border-radius: 10px;
                    cursor: pointer;
                    font-weight: 600;
                ">Submit for Verification</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function submitForVerification(itemId, isChallenge) {
    const item = isChallenge 
        ? challenges.find(c => c.id === itemId)
        : activities.find(a => a.id === itemId);
    
    if (!item) return;
    
    // Mark as pending verification
    item.status = 'pending';
    if (!isChallenge) {
        // Add to recent activities with pending status
        recentActivities.unshift({
            ...item,
            status: 'pending'
        });
        if (recentActivities.length > 10) recentActivities.pop();
        updateActivityLog();
    }
    
    // In a real app, this would send a request to the backend
    showNotification(`${item.name} submitted for verification. Points will be awarded after review.`, 'info');
    
    // Close modal
    document.querySelector('.verification-modal')?.remove();
    
    // For demo: simulate verification after 3 seconds
    setTimeout(() => {
        if (isChallenge) {
            if (itemId === 2) {
                // Cleanup event challenge
                item.progress = Math.min(item.progress + 1, item.max);
                if (item.progress >= item.max) {
                    item.verified = true;
                    item.status = 'verified';
                    completeChallenge(itemId);
                    showNotification(`✅ ${item.name} verified! +${item.points} points awarded!`, 'success');
                }
                renderChallenges();
            }
        } else {
            // Activity verification
            item.verified = true;
            item.status = 'verified';
            completeActivity(itemId);
            showNotification(`✅ ${item.name} verified! +${item.points} points awarded!`, 'success');
            renderActivities();
        }
    }, 3000);
}

// =======================
// Invite Friends Dialog
// =======================

function openInviteDialog(challenge = null) {
    const modal = document.createElement('div');
    modal.className = 'invite-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    const inviteMessage = `Join me in making a difference! 🌊

I'm using the Chhattisgarh River Conservation app to help protect our rivers and environment. 

Together we can:
💧 Report pollution
🧹 Organize cleanups
📊 Track our impact
🏆 Earn rewards

Join now and let's make our rivers cleaner! 💚

Download the app: [Your App Link Here]`;
    
    modal.innerHTML = `
        <div style="background: white; border-radius: 20px; padding: 40px; max-width: 600px; width: 90%; box-shadow: 0 20px 60px rgba(0,0,0,0.3);">
            <h2 style="color: #8B5CF6; margin-bottom: 20px; text-align: center;">👥 Invite Friends to Join</h2>
            <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #333;">Invite Message:</label>
                <textarea id="inviteMessageText" style="
                    width: 100%;
                    min-height: 150px;
                    padding: 15px;
                    border: 2px solid #e0e0e0;
                    border-radius: 10px;
                    font-family: inherit;
                    font-size: 14px;
                    resize: vertical;
                ">${inviteMessage}</textarea>
            </div>
            <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #333;">Send to:</label>
                <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                    <button onclick="shareInvite('whatsapp')" style="
                        flex: 1;
                        min-width: 120px;
                        padding: 12px;
                        border: none;
                        background: #25D366;
                        color: white;
                        border-radius: 10px;
                        cursor: pointer;
                        font-weight: 600;
                    ">📱 WhatsApp</button>
                    <button onclick="shareInvite('email')" style="
                        flex: 1;
                        min-width: 120px;
                        padding: 12px;
                        border: none;
                        background: #4285F4;
                        color: white;
                        border-radius: 10px;
                        cursor: pointer;
                        font-weight: 600;
                    ">📧 Email</button>
                    <button onclick="shareInvite('copy')" style="
                        flex: 1;
                        min-width: 120px;
                        padding: 12px;
                        border: none;
                        background: #6366F1;
                        color: white;
                        border-radius: 10px;
                        cursor: pointer;
                        font-weight: 600;
                    ">📋 Copy Link</button>
                </div>
            </div>
            <div style="display: flex; gap: 10px; justify-content: center; margin-top: 10px;">
                <button onclick="this.closest('.invite-modal').remove()" style="
                    padding: 12px 30px;
                    border: 2px solid #8B5CF6;
                    background: white;
                    color: #8B5CF6;
                    border-radius: 10px;
                    cursor: pointer;
                    font-weight: 600;
                    transition: all 0.3s ease;
                " onmouseover="this.style.background='#f3f4f6'" onmouseout="this.style.background='white'">Close</button>
            </div>
            ${challenge ? `<p style="text-align: center; margin-top: 15px; color: #666; font-size: 13px;">Progress: ${challenge.progress}/${challenge.max} friends invited</p>` : ''}
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Store challenge reference
    if (challenge) {
        modal.dataset.challengeId = challenge.id;
    }
    
    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// =======================
// Claim Reward Section
// =======================

function createClaimRewardSection() {
    // Add claim reward section to actions tab
    const actionsTab = document.getElementById('tab-actions');
    if (actionsTab && !document.getElementById('claimRewardSection')) {
        const claimSection = document.createElement('div');
        claimSection.id = 'claimRewardSection';
        claimSection.className = 'activities-card';
        claimSection.style.marginTop = '20px';
        claimSection.innerHTML = `
            <h3>🎁 Claim Rewards</h3>
            <p class="subtitle">Convert your pending points into rewards!</p>
            <div id="claimRewardContent">
                <!-- Content will be rendered by renderClaimRewardSection -->
            </div>
        `;
        actionsTab.insertBefore(claimSection, actionsTab.firstChild);
    }
}

function renderClaimRewardSection() {
    const claimContent = document.getElementById('claimRewardContent');
    if (!claimContent) return;
    
    const pendingPoints = currentUser.pendingPoints || 0;
    const totalPoints = currentUser.totalPoints || 0;
    const claimedPoints = currentUser.claimedPoints || 0;
    
    if (pendingPoints > 0) {
        claimContent.innerHTML = `
            <div style="background: linear-gradient(135deg, #fef3c7, #fde68a); border: 2px solid #f59e0b; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                    <div>
                        <h4 style="margin: 0; color: #92400e;">⏳ Pending Points</h4>
                        <p style="margin: 5px 0 0 0; color: #78350f; font-size: 14px;">Points waiting to be claimed</p>
                    </div>
                    <div style="font-size: 32px; font-weight: bold; color: #92400e;">${pendingPoints}</div>
                </div>
                <button onclick="claimReward()" style="
                    width: 100%;
                    padding: 15px;
                    background: linear-gradient(135deg, #8B5CF6, #6366F1);
                    color: white;
                    border: none;
                    border-radius: 10px;
                    font-size: 16px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 8px 20px rgba(139, 92, 246, 0.4)'" 
                   onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none'">
                    🎁 Claim ${pendingPoints} Points as Reward
                </button>
            </div>
        `;
    } else {
        claimContent.innerHTML = `
            <div style="background: #f3f4f6; border-radius: 12px; padding: 20px; text-align: center; color: #6b7280;">
                <p>No pending points to claim. Complete activities to earn points!</p>
            </div>
        `;
    }
    
    // Show reward history if there are any
    if (currentUser.couponCodes && currentUser.couponCodes.length > 0) {
        const historyHTML = `
            <div style="margin-top: 20px; background: white; border: 2px solid #e5e7eb; border-radius: 12px; padding: 20px;">
                <h4 style="margin: 0 0 15px 0; color: #374151;">📜 Reward History</h4>
                <div id="rewardHistory">
                    ${currentUser.couponCodes.map((reward, index) => `
                        <div style="padding: 15px; background: #f9fafb; border-radius: 8px; margin-bottom: 10px; border-left: 4px solid #8B5CF6;">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <div>
                                    <strong style="color: #374151;">🎟️ Coupon Code</strong>
                                    <div style="font-family: monospace; font-size: 18px; font-weight: bold; color: #8B5CF6; margin-top: 5px;">
                                        ${reward.code}
                                    </div>
                                    <div style="font-size: 12px; color: #6b7280; margin-top: 5px;">
                                        Claimed: ${new Date(reward.date).toLocaleString()}
                                    </div>
                                </div>
                                <button onclick="copyCouponCode('${reward.code}')" style="
                                    padding: 8px 16px;
                                    background: #8B5CF6;
                                    color: white;
                                    border: none;
                                    border-radius: 6px;
                                    cursor: pointer;
                                    font-size: 12px;
                                ">Copy</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        claimContent.innerHTML += historyHTML;
    }
}

function claimReward() {
    const pendingPoints = currentUser.pendingPoints || 0;
    if (pendingPoints === 0) {
        showNotification('No pending points to claim!', 'info');
        return;
    }
    
    // Generate coupon code
    const couponCode = generateCouponCode();
    
    // Move pending points to claimed
    currentUser.claimedPoints = (currentUser.claimedPoints || 0) + pendingPoints;
    currentUser.totalPoints = (currentUser.totalPoints || 0) + pendingPoints;
    currentUser.points = (currentUser.points || 0) + pendingPoints;
    
    // Add to coupon codes
    if (!currentUser.couponCodes) {
        currentUser.couponCodes = [];
    }
    currentUser.couponCodes.unshift({
        code: couponCode,
        points: pendingPoints,
        date: new Date().toISOString()
    });
    
    // Reset pending points
    currentUser.pendingPoints = 0;
    
    // Save to localStorage
    saveUserRewardData();
    
    // Show coupon code modal
    showCouponCodeModal(couponCode, pendingPoints);
    
    // Update UI
    updateUI();
    
    // Check if bottle is filled
    if (currentUser.points >= MAX_POINTS) {
        const overflow = currentUser.points - MAX_POINTS;
        currentUser.points = overflow;
        currentUser.bottlesFilled++;
        saveUserRewardData();
        showRewardModal();
        showNotification('🎉 Bottle Filled! Reward Unlocked!', 'achievement');
        showBottleConfetti();
        checkLevelUp();
    }
}

function generateCouponCode() {
    const prefix = 'RIVER';
    const timestamp = Date.now().toString(36).toUpperCase().slice(-4);
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
}

function showCouponCodeModal(couponCode, points) {
    const modal = document.createElement('div');
    modal.className = 'coupon-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    modal.innerHTML = `
        <div style="background: white; border-radius: 20px; padding: 40px; max-width: 500px; width: 90%; text-align: center; box-shadow: 0 20px 60px rgba(0,0,0,0.3);">
            <div style="font-size: 64px; margin-bottom: 20px;">🎉</div>
            <h2 style="color: #8B5CF6; margin-bottom: 15px;">Reward Claimed!</h2>
            <p style="color: #666; margin-bottom: 25px;">
                You've successfully claimed <strong>${points} points</strong>!
            </p>
            <div style="background: linear-gradient(135deg, #fef3c7, #fde68a); border: 3px dashed #f59e0b; border-radius: 12px; padding: 25px; margin: 20px 0;">
                <p style="margin: 0 0 10px 0; color: #78350f; font-size: 14px; font-weight: 600;">YOUR COUPON CODE</p>
                <div style="font-family: monospace; font-size: 28px; font-weight: bold; color: #92400e; letter-spacing: 2px;">
                    ${couponCode}
                </div>
            </div>
            <p style="color: #666; font-size: 14px; margin-bottom: 25px;">
                Use this code to redeem rewards at our partner stores!
            </p>
            <div style="display: flex; gap: 10px; justify-content: center;">
                <button onclick="copyCouponCode('${couponCode}')" style="
                    padding: 12px 30px;
                    border: none;
                    background: linear-gradient(135deg, #8B5CF6, #6366F1);
                    color: white;
                    border-radius: 10px;
                    cursor: pointer;
                    font-weight: 600;
                ">📋 Copy Code</button>
                <button onclick="this.closest('.coupon-modal').remove()" style="
                    padding: 12px 30px;
                    border: 2px solid #8B5CF6;
                    background: white;
                    color: #8B5CF6;
                    border-radius: 10px;
                    cursor: pointer;
                    font-weight: 600;
                ">Close</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function copyCouponCode(code) {
    navigator.clipboard.writeText(code).then(() => {
        showNotification('Coupon code copied to clipboard!', 'success');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = code;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('Coupon code copied to clipboard!', 'success');
    });
}

function shareInvite(method) {
    const messageText = document.getElementById('inviteMessageText').value;
    const modal = document.querySelector('.invite-modal');
    const challengeId = modal ? parseInt(modal.dataset.challengeId) : null;
    
    const appLink = window.location.origin; // Replace with actual app link
    const fullMessage = `${messageText}\n\n${appLink}`;
    
    switch(method) {
        case 'whatsapp':
            window.open(`https://wa.me/?text=${encodeURIComponent(fullMessage)}`, '_blank');
            break;
        case 'email':
            window.location.href = `mailto:?subject=Join me in River Conservation&body=${encodeURIComponent(fullMessage)}`;
            break;
        case 'copy':
            navigator.clipboard.writeText(fullMessage).then(() => {
                showNotification('Invite message copied to clipboard!', 'success');
            });
            break;
    }
    
    // Update challenge progress if it's the invite challenge
    if (challengeId === 3) {
        const challenge = challenges.find(c => c.id === challengeId);
        if (challenge && challenge.progress < challenge.max) {
            challenge.progress = Math.min(challenge.progress + 1, challenge.max);
            renderChallenges();
            
            if (challenge.progress >= challenge.max) {
                setTimeout(() => {
                    challenge.verified = true;
                    completeChallenge(challengeId);
                    showNotification(`✅ Challenge completed! +${challenge.points} points awarded!`, 'success');
                }, 500);
            } else {
                showNotification(`Friend invited! Progress: ${challenge.progress}/${challenge.max}`, 'success');
            }
        }
    } else {
        // Activity invite (id 5)
        const activity = activities.find(a => a.id === 5);
        if (activity) {
            showNotification('Invite sent! Points will be awarded when friends join and register.', 'info');
            // In real app, track invites and award points when friends register
        }
    }
    
    // Close modal after a delay
    setTimeout(() => {
        modal?.remove();
    }, 1000);
}
