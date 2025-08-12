// ===== Authentication Check =====
(function() {
    const SESSION_KEY = 'resourceDashboardAuth';
    const authData = sessionStorage.getItem(SESSION_KEY);
    
    if (!authData) {
        window.location.href = 'index.html';
        return;
    }
    
    const authObj = JSON.parse(authData);
    if (new Date().getTime() >= authObj.expiry) {
        sessionStorage.removeItem(SESSION_KEY);
        window.location.href = 'index.html';
        return;
    }
})();

// ===== Global Variables =====
const HOURS_PER_FTE_MONTH = 160;
const MONTHS_PER_YEAR = 12;

// Historical data baselines
const historicalData = {
    tesco: { 
        campaigns: 138, 
        hours: 553, 
        avgHours: 4.0, 
        fte: 3.6,
        p25: 479,
        p50: 581,
        p90: 747
    },
    kroger: { 
        campaigns: 39, 
        hours: 161, 
        avgHours: 4.1, 
        fte: 0.7,
        p25: 47,
        p50: 116,
        p90: 424
    },
    unilever: { 
        campaigns: 70, 
        hours: 179, 
        avgHours: 2.5, 
        fte: 1.0,
        p25: 108,
        p50: 163,
        p90: 342
    },
    barrows: {
        campaigns: 45,
        hours: 223,
        avgHours: 4.9,
        fte: 1.3,
        p25: 138,
        p50: 206,
        p90: 423
    },
    others: { 
        hours: 820, 
        fte: 5.1,
        accounts: 11
    }
};

// Top accounts for volume chart
const topAccounts = [
    { name: 'Tesco/TESCO Combined', hours: 882, percentage: 100 },
    { name: 'Barrows US', hours: 223, percentage: 25 },
    { name: 'Unilever', hours: 179, percentage: 20 },
    { name: 'Unite', hours: 166, percentage: 19 },
    { name: 'Kroger', hours: 161, percentage: 18 }
];

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', function() {
    // Hide loader and show app after a short delay
    setTimeout(() => {
        document.getElementById('loader').style.display = 'none';
        document.getElementById('app').style.display = 'block';
        
        // Initialize dashboard
        initializeDashboard();
        initializeScenarioBuilder();
        initializeCharts();
    }, 1500);
});

// ===== Tab Switching =====
function switchTab(event, tabName) {
    // Hide all content
    const contents = document.querySelectorAll('.content');
    contents.forEach(content => {
        content.classList.remove('active');
    });
    
    // Remove active from all tabs
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected content
    document.getElementById(tabName).classList.add('active');
    
    // Add active to clicked tab
    event.currentTarget.classList.add('active');
}

// ===== Initialize Dashboard =====
function initializeDashboard() {
    // Create volume chart
    const volumeChart = document.getElementById('volume-chart');
    if (volumeChart) {
        volumeChart.innerHTML = topAccounts.map(account => `
            <div class="bar" style="width: ${account.percentage}%;">
                <span>${account.name}</span>
                <span>${account.hours} hours/month</span>
            </div>
        `).join('');
    }
}

// ===== Initialize Charts =====
function initializeCharts() {
    // Complexity chart
    const complexityChart = document.getElementById('complexity-chart');
    if (complexityChart) {
        const complexityData = [
            { name: 'Basic', value: 66.5, color: '#4CAF50' },
            { name: 'Premium', value: 14.8, color: '#2196F3' },
            { name: 'Standard', value: 13.6, color: '#FF9800' },
            { name: 'Advanced', value: 1.4, color: '#F44336' }
        ];
        
        complexityChart.innerHTML = complexityData.map(item => `
            <div style="margin: 10px 0;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span>${item.name}</span>
                    <span>${item.value}%</span>
                </div>
                <div style="background: rgba(255,255,255,0.1); height: 8px; border-radius: 4px; overflow: hidden;">
                    <div style="width: ${item.value}%; height: 100%; background: ${item.color};"></div>
                </div>
            </div>
        `).join('');
    }
    
    // Job type chart
    const jobtypeChart = document.getElementById('jobtype-chart');
    if (jobtypeChart) {
        const jobtypeData = [
            { name: 'Adapt', value: 61.5, color: '#667eea' },
            { name: 'Looping', value: 35.9, color: '#764ba2' },
            { name: 'Storyboarding', value: 15.2, color: '#f093fb' },
            { name: 'Design', value: 8.4, color: '#4CAF50' },
            { name: 'Sizzle Video', value: 6.1, color: '#FF5722' }
        ];
        
        jobtypeChart.innerHTML = jobtypeData.map(item => `
            <div style="margin: 10px 0;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span>${item.name}</span>
                    <span>${item.value}%</span>
                </div>
                <div style="background: rgba(255,255,255,0.1); height: 8px; border-radius: 4px; overflow: hidden;">
                    <div style="width: ${item.value}%; height: 100%; background: ${item.color};"></div>
                </div>
            </div>
        `).join('');
    }
}

// ===== Initialize Scenario Builder =====
function initializeScenarioBuilder() {
    const accountAdjusters = document.getElementById('account-adjusters');
    if (!accountAdjusters) return;
    
    // Create adjusters for main accounts
    const accounts = [
        {
            id: 'tesco',
            name: 'Tesco (Combined)',
            icon: '🏪',
            data: historicalData.tesco
        },
        {
            id: 'kroger',
            name: 'Kroger',
            icon: '🚀',
            data: historicalData.kroger
        },
        {
            id: 'unilever',
            name: 'Unilever',
            icon: '🧼',
            data: historicalData.unilever
        },
        {
            id: 'barrows',
            name: 'Barrows US',
            icon: '🏢',
            data: historicalData.barrows
        }
    ];
    
    accountAdjusters.innerHTML = accounts.map(account => `
        <div class="account-adjuster">
            <h3>${account.icon} ${account.name}</h3>
            <div class="baseline-info">
                <div class="baseline-stat">
                    <div class="baseline-label">Historical</div>
                    <div class="baseline-value">${account.data.campaigns} jobs/mo</div>
                </div>
                <div class="baseline-stat">
                    <div class="baseline-label">Avg Hours</div>
                    <div class="baseline-value">${account.data.hours} hrs/mo</div>
                </div>
                <div class="baseline-stat">
                    <div class="baseline-label">Current FTE</div>
                    <div class="baseline-value">${account.data.fte}</div>
                </div>
            </div>
            <div class="control-group">
                <label>Projected Monthly Campaigns</label>
                <div class="control-row">
                    <input type="range" 
                           id="${account.id}-campaigns" 
                           min="${Math.floor(account.data.campaigns * 0.5)}" 
                           max="${Math.ceil(account.data.campaigns * 2)}" 
                           value="${account.data.campaigns}" 
                           oninput="updateProjections()">
                    <input type="number" 
                           id="${account.id}-campaigns-num" 
                           min="${Math.floor(account.data.campaigns * 0.5)}" 
                           max="${Math.ceil(account.data.campaigns * 2)}" 
                           value="${account.data.campaigns}" 
                           oninput="updateFromNumber('${account.id}')">
                    <div class="output-value" id="${account.id}-fte">${account.data.fte} FTE</div>
                </div>
            </div>
            <div class="control-group">
                <label>Avg Hours per Campaign</label>
                <div class="control-row">
                    <input type="range" 
                           id="${account.id}-hours" 
                           min="2" 
                           max="8" 
                           step="0.5" 
                           value="${account.data.avgHours}" 
                           oninput="updateProjections()">
                    <input type="number" 
                           id="${account.id}-hours-num" 
                           min="2" 
                           max="8" 
                           step="0.5" 
                           value="${account.data.avgHours}" 
                           oninput="updateFromNumber('${account.id}')">
                    <div class="output-value" id="${account.id}-hours-display">${account.data.avgHours} hrs</div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add Other Accounts adjuster
    accountAdjusters.innerHTML += `
        <div class="account-adjuster">
            <h3>📊 All Other Accounts</h3>
            <div class="baseline-info">
                <div class="baseline-stat">
                    <div class="baseline-label">Accounts</div>
                    <div class="baseline-value">${historicalData.others.accounts}</div>
                </div>
                <div class="baseline-stat">
                    <div class="baseline-label">Total Hours</div>
                    <div class="baseline-value">${historicalData.others.hours} hrs/mo</div>
                </div>
                <div class="baseline-stat">
                    <div class="baseline-label">Current FTE</div>
                    <div class="baseline-value">${historicalData.others.fte}</div>
                </div>
            </div>
            <div class="control-group">
                <label>Growth Factor</label>
                <div class="control-row">
                    <input type="range" 
                           id="others-growth" 
                           min="0.5" 
                           max="2" 
                           step="0.1" 
                           value="1" 
                           oninput="updateProjections()">
                    <input type="number" 
                           id="others-growth-num" 
                           min="0.5" 
                           max="2" 
                           step="0.1" 
                           value="1" 
                           oninput="updateFromNumber('others')">
                    <div class="output-value" id="others-fte">${historicalData.others.fte} FTE</div>
                </div>
            </div>
        </div>
    `;
    
    // Initialize comparison table
    updateComparisonTable();
    
    // Initial projections update
    updateProjections();
}

// ===== Update Functions =====
function updateProjections() {
    const accounts = ['tesco', 'kroger', 'unilever', 'barrows'];
    let totalBaseFTE = 0;
    let totalHours = 0;
    let totalCampaigns = 0;
    
    accounts.forEach(account => {
        const campaigns = parseFloat(document.getElementById(`${account}-campaigns`).value);
        const hours = parseFloat(document.getElementById(`${account}-hours`).value);
        
        // Update number inputs
        document.getElementById(`${account}-campaigns-num`).value = campaigns;
        document.getElementById(`${account}-hours-num`).value = hours;
        
        // Calculate monthly hours and FTE
        const monthlyHours = campaigns * hours;
        const fte = monthlyHours / HOURS_PER_FTE_MONTH;
        
        // Update displays
        document.getElementById(`${account}-fte`).textContent = fte.toFixed(1) + ' FTE';
        document.getElementById(`${account}-hours-display`).textContent = hours.toFixed(1) + ' hrs';
        
        totalBaseFTE += fte;
        totalHours += monthlyHours;
        totalCampaigns += campaigns;
    });
    
    // Handle Others
    const othersGrowth = parseFloat(document.getElementById('others-growth').value);
    document.getElementById('others-growth-num').value = othersGrowth;
    
    const othersMonthlyHours = historicalData.others.hours * othersGrowth;
    const othersFTE = othersMonthlyHours / HOURS_PER_FTE_MONTH;
    
    document.getElementById('others-fte').textContent = othersFTE.toFixed(1) + ' FTE';
    
    totalBaseFTE += othersFTE;
    totalHours += othersMonthlyHours;
    
    // Update totals
    const totalRecommended = totalBaseFTE * 1.2; // 20% buffer
    const totalPeak = totalBaseFTE * 1.5; // 50% peak coverage
    
    document.getElementById('total-base').textContent = totalBaseFTE.toFixed(1);
    document.getElementById('total-recommended').textContent = totalRecommended.toFixed(1);
    document.getElementById('total-peak').textContent = totalPeak.toFixed(1);
    
    // Update capacity metrics
    const utilization = (totalHours / (totalBaseFTE * HOURS_PER_FTE_MONTH) * 100).toFixed(0);
    
    document.getElementById('total-hours-scenario').textContent = totalHours.toFixed(0);
    document.getElementById('utilization').textContent = utilization + '%';
    document.getElementById('campaigns-total').textContent = totalCampaigns.toFixed(0);
    
    // Update comparison table
    updateComparisonTable();
}

function updateFromNumber(account) {
    if (account === 'others') {
        document.getElementById('others-growth').value = document.getElementById('others-growth-num').value;
    } else {
        document.getElementById(`${account}-campaigns`).value = document.getElementById(`${account}-campaigns-num`).value;
        document.getElementById(`${account}-hours`).value = document.getElementById(`${account}-hours-num`).value;
    }
    updateProjections();
}

function updateComparisonTable() {
    const table = document.getElementById('comparison-table');
    if (!table) return;
    
    const accounts = ['tesco', 'kroger', 'unilever', 'barrows'];
    let totalHistorical = 0;
    let totalProjected = 0;
    
    let tableHTML = `
        <thead>
            <tr>
                <th>Account</th>
                <th>Historical FTE</th>
                <th>Projected FTE</th>
                <th>Change</th>
            </tr>
        </thead>
        <tbody>
    `;
    
    accounts.forEach(account => {
        const historical = historicalData[account].fte;
        const campaigns = parseFloat(document.getElementById(`${account}-campaigns`)?.value || historicalData[account].campaigns);
        const hours = parseFloat(document.getElementById(`${account}-hours`)?.value || historicalData[account].avgHours);
        const projected = (campaigns * hours) / HOURS_PER_FTE_MONTH;
        const change = ((projected - historical) / historical * 100).toFixed(0);
        
        totalHistorical += historical;
        totalProjected += projected;
        
        let changeClass = 'neutral';
        let changeText = 'No change';
        
        if (Math.abs(change) >= 5) {
            if (change > 0) {
                changeClass = 'increase';
                changeText = `+${change}%`;
            } else {
                changeClass = 'decrease';
                changeText = `${change}%`;
            }
        }
        
        tableHTML += `
            <tr>
                <td>${account.charAt(0).toUpperCase() + account.slice(1)}</td>
                <td>${historical.toFixed(1)}</td>
                <td>${projected.toFixed(1)}</td>
                <td style="color: ${changeClass === 'increase' ? '#FF5722' : changeClass === 'decrease' ? '#4CAF50' : '#888'};">
                    ${changeText}
                </td>
            </tr>
        `;
    });
    
    // Add Others
    const othersHistorical = historicalData.others.fte;
    const othersGrowth = parseFloat(document.getElementById('others-growth')?.value || 1);
    const othersProjected = othersHistorical * othersGrowth;
    const othersChange = ((othersProjected - othersHistorical) / othersHistorical * 100).toFixed(0);
    
    totalHistorical += othersHistorical;
    totalProjected += othersProjected;
    
    tableHTML += `
        <tr>
            <td>Other Accounts</td>
            <td>${othersHistorical.toFixed(1)}</td>
            <td>${othersProjected.toFixed(1)}</td>
            <td style="color: ${Math.abs(othersChange) >= 5 ? (othersChange > 0 ? '#FF5722' : '#4CAF50') : '#888'};">
                ${Math.abs(othersChange) >= 5 ? (othersChange > 0 ? `+${othersChange}%` : `${othersChange}%`) : 'No change'}
            </td>
        </tr>
        <tr style="font-weight: bold; background: rgba(255, 255, 255, 0.05);">
            <td>TOTAL</td>
            <td>${totalHistorical.toFixed(1)}</td>
            <td>${totalProjected.toFixed(1)}</td>
            <td style="color: ${totalProjected > totalHistorical * 1.05 ? '#FF5722' : totalProjected < totalHistorical * 0.95 ? '#4CAF50' : '#888'};">
                ${totalProjected > totalHistorical * 1.05 ? `+${((totalProjected - totalHistorical) / totalHistorical * 100).toFixed(0)}%` : 
                  totalProjected < totalHistorical * 0.95 ? `${((totalProjected - totalHistorical) / totalHistorical * 100).toFixed(0)}%` : 
                  'No change'}
            </td>
        </tr>
    `;
    
    tableHTML += '</tbody>';
    table.innerHTML = tableHTML;
}

// ===== Preset Scenarios =====
function loadPreset(preset) {
    const scenarios = {
        current: {
            tesco: { campaigns: 138, hours: 4 },
            kroger: { campaigns: 39, hours: 4 },
            unilever: { campaigns: 70, hours: 2.5 },
            barrows: { campaigns: 45, hours: 4.9 },
            others: { growth: 1 }
        },
        growth: {
            tesco: { campaigns: 160, hours: 4 },
            kroger: { campaigns: 60, hours: 4.5 },
            unilever: { campaigns: 85, hours: 2.5 },
            barrows: { campaigns: 55, hours: 5 },
            others: { growth: 1.2 }
        },
        aggressive: {
            tesco: { campaigns: 180, hours: 4.5 },
            kroger: { campaigns: 90, hours: 5 },
            unilever: { campaigns: 100, hours: 3 },
            barrows: { campaigns: 70, hours: 5.5 },
            others: { growth: 1.5 }
        },
        kroger90: {
            tesco: { campaigns: 138, hours: 4 },
            kroger: { campaigns: 90, hours: 4.5 },
            unilever: { campaigns: 70, hours: 2.5 },
            barrows: { campaigns: 45, hours: 4.9 },
            others: { growth: 1.1 }
        }
    };
    
    const scenario = scenarios[preset];
    if (!scenario) return;
    
    // Set values for each account
    Object.keys(scenario).forEach(account => {
        if (account === 'others') {
            document.getElementById('others-growth').value = scenario[account].growth;
        } else {
            document.getElementById(`${account}-campaigns`).value = scenario[account].campaigns;
            document.getElementById(`${account}-hours`).value = scenario[account].hours;
        }
    });
    
    // Update projections
    updateProjections();
}