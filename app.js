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

        // Historical data baselines - UPDATED with recent performance
const historicalData = {
    tesco: { 
        campaigns: 107,  // Recent 6-month average
        hours: 428,      // 107 campaigns * 4 hours
        avgHours: 4.0, 
        fte: 2.7,        // Actual current
        p25: 340,        // 85 campaigns * 4 hours
        p50: 428,        // 107 campaigns * 4 hours
        p90: 624         // 156 campaigns * 4 hours
    },
    kroger: { 
        campaigns: 100,  // Estimated based on Tesco
        hours: 450,      // Larger network projection
        avgHours: 4.5, 
        fte: 2.8,
        p25: 360,
        p50: 450,
        p90: 630
    },
    unite: {         // Updated name from unilever
        campaigns: 170,  // Based on 850 hours recent
        hours: 850,      // Recent 2-month average
        avgHours: 5.0, 
        fte: 5.3,
        p25: 110,
        p50: 315,
        p90: 850
    },
    barrows: {
        campaigns: 96,   // Based on 480 hours
        hours: 480,      // Current steady state
        avgHours: 5.0,
        fte: 3.0,
        p25: 350,
        p50: 480,
        p90: 900         // With Clicks win
    },
    walgreens: {
        campaigns: 35,
        hours: 210,      // Current 2 FTE worth
        avgHours: 6.0,
        fte: 1.3,
        p25: 70,
        p50: 210,
        p90: 420
    },
    others: { 
        hours: 1600,     // Remaining accounts
        fte: 10.0,       // Current allocation
        accounts: 8
    }
};

// Top accounts for volume chart - UPDATED with recent data
const topAccounts = [
    { name: 'Unite/BNA Studio', hours: 850, percentage: 100 },
    { name: 'Barrows SA', hours: 480, percentage: 56 },
    { name: 'Tesco', hours: 428, percentage: 50 },
    { name: 'Kroger (Jan 2025)', hours: 450, percentage: 53 },
    { name: 'Walgreens', hours: 210, percentage: 25 }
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
    // Volume chart is now static HTML in dashboard.html
    // No need to generate it dynamically
}

// ===== Initialize Charts and Pivot Table =====
function initializeCharts() {
    // Create Pivot Table
    createPivotTable();
}

// ===== Create Pivot Table =====
function createPivotTable() {
    const pivotContainer = document.getElementById('pivot-table-container');
    if (!pivotContainer) return;
    
    // Pivot data based on your screenshot
    const pivotData = [
        { jobType: '3D', complexity: '', mediaTime: 28, count: 18, avgTime: 1.56 },
        { jobType: '3D', complexity: 'Basic', mediaTime: 108, count: 8, avgTime: 13.50 },
        { jobType: '3D', complexity: 'Free', mediaTime: 73, count: 4, avgTime: 18.25 },
        { jobType: '3D', complexity: 'Premium', mediaTime: 777, count: 40, avgTime: 19.43 },
        { jobType: '3D', complexity: 'Standard', mediaTime: 94, count: 5, avgTime: 18.80 },
        { jobType: 'Adapt', complexity: '', mediaTime: 95.5, count: 82, avgTime: 1.16 },
        { jobType: 'Adapt', complexity: 'Advanced', mediaTime: 325, count: 66, avgTime: 4.92 },
        { jobType: 'Adapt', complexity: 'Basic', mediaTime: 4079.7, count: 3541, avgTime: 1.15 },
        { jobType: 'Adapt', complexity: 'Free', mediaTime: 102, count: 91, avgTime: 1.12 },
        { jobType: 'Adapt', complexity: 'Premium', mediaTime: 362.5, count: 146, avgTime: 2.48 },
        { jobType: 'Adapt', complexity: 'Standard', mediaTime: 2035, count: 715, avgTime: 2.85 },
        { jobType: 'Admin', complexity: '', mediaTime: 863, count: 61, avgTime: 14.15 },
        { jobType: 'B-Link', complexity: '', mediaTime: 1359.5, count: 166, avgTime: 8.19 },
        { jobType: 'Deck', complexity: '', mediaTime: 513, count: 71, avgTime: 7.23 },
        { jobType: 'Design', complexity: '', mediaTime: 719.5, count: 82, avgTime: 8.77 },
        { jobType: 'Dynamic', complexity: '', mediaTime: 134, count: 19, avgTime: 7.05 },
        { jobType: 'LABS', complexity: '', mediaTime: 58, count: 15, avgTime: 3.87 },
        { jobType: 'Looping', complexity: '', mediaTime: 4, count: 3, avgTime: 1.33 },
        { jobType: 'Looping', complexity: 'Advanced', mediaTime: 394, count: 25, avgTime: 15.76 },
        { jobType: 'Looping', complexity: 'Basic', mediaTime: 8362, count: 1344, avgTime: 6.22 },
        { jobType: 'Looping', complexity: 'Free', mediaTime: 107, count: 11, avgTime: 9.73 },
        { jobType: 'Looping', complexity: 'Premium', mediaTime: 1741.5, count: 183, avgTime: 9.52 },
        { jobType: 'Looping', complexity: 'Standard', mediaTime: 2288.5, count: 268, avgTime: 8.54 },
        { jobType: 'RnD', complexity: '', mediaTime: 249, count: 22, avgTime: 11.32 },
        { jobType: 'Sizzle Video', complexity: '', mediaTime: 7, count: 1, avgTime: 7.00 },
        { jobType: 'Sizzle Video', complexity: 'Basic', mediaTime: 98, count: 3, avgTime: 32.67 },
        { jobType: 'Sizzle Video', complexity: 'Free', mediaTime: 6, count: 1, avgTime: 6.00 },
        { jobType: 'Sizzle Video', complexity: 'Premium', mediaTime: 3928, count: 208, avgTime: 18.88 },
        { jobType: 'Storeback', complexity: '', mediaTime: 485, count: 302, avgTime: 1.61 },
        { jobType: 'Storyboarding', complexity: '', mediaTime: 373.5, count: 106, avgTime: 3.52 },
        { jobType: 'Video Edit', complexity: '', mediaTime: 269, count: 28, avgTime: 9.61 }
    ];
    
    // Group data by job type for summary
    const jobTypeSummary = {};
    pivotData.forEach(row => {
        if (!jobTypeSummary[row.jobType]) {
            jobTypeSummary[row.jobType] = {
                totalTime: 0,
                totalCount: 0,
                complexities: []
            };
        }
        jobTypeSummary[row.jobType].totalTime += row.mediaTime;
        jobTypeSummary[row.jobType].totalCount += row.count;
        if (row.complexity) {
            jobTypeSummary[row.jobType].complexities.push(row);
        }
    });
    
    // Create the HTML table
    let tableHTML = `
        <table style="width: 100%; font-size: 0.9rem;">
            <thead>
                <tr>
                    <th style="text-align: left;">Job Type</th>
                    <th style="text-align: left;">Complexity</th>
                    <th style="text-align: right;">Media Hours</th>
                    <th style="text-align: right;">Job Count</th>
                    <th style="text-align: right;">Avg Hours/Job</th>
                    <th style="text-align: right;">% of Total</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    const grandTotal = { time: 30043.2, count: 7636 };
    
    // Sort job types by total count
    const sortedJobTypes = Object.entries(jobTypeSummary)
        .sort((a, b) => b[1].totalCount - a[1].totalCount);
    
    sortedJobTypes.forEach(([jobType, summary]) => {
        // Job type summary row
        const percentage = ((summary.totalCount / grandTotal.count) * 100).toFixed(1);
        const avgTime = (summary.totalTime / summary.totalCount).toFixed(2);
        
        tableHTML += `
            <tr style="background: rgba(102, 126, 234, 0.1); font-weight: 600;">
                <td><strong>${jobType}</strong></td>
                <td>Total</td>
                <td style="text-align: right;">${summary.totalTime.toFixed(1)}</td>
                <td style="text-align: right;">${summary.totalCount}</td>
                <td style="text-align: right;">${avgTime}</td>
                <td style="text-align: right;">${percentage}%</td>
            </tr>
        `;
        
        // Complexity breakdown for this job type
        const complexities = pivotData.filter(row => row.jobType === jobType && row.complexity);
        complexities.sort((a, b) => b.count - a.count);
        
        complexities.forEach(row => {
            const rowPercentage = ((row.count / grandTotal.count) * 100).toFixed(2);
            tableHTML += `
                <tr>
                    <td style="padding-left: 20px;"></td>
                    <td>${row.complexity || '-'}</td>
                    <td style="text-align: right;">${row.mediaTime.toFixed(1)}</td>
                    <td style="text-align: right;">${row.count}</td>
                    <td style="text-align: right;">${row.avgTime.toFixed(2)}</td>
                    <td style="text-align: right; color: #888;">${rowPercentage}%</td>
                </tr>
            `;
        });
    });
    
    // Grand total row
    tableHTML += `
            <tr style="background: rgba(102, 126, 234, 0.2); font-weight: bold; border-top: 2px solid rgba(102, 126, 234, 0.3);">
                <td><strong>GRAND TOTAL</strong></td>
                <td></td>
                <td style="text-align: right;"><strong>${grandTotal.time.toFixed(1)}</strong></td>
                <td style="text-align: right;"><strong>${grandTotal.count}</strong></td>
                <td style="text-align: right;"><strong>${(grandTotal.time / grandTotal.count).toFixed(2)}</strong></td>
                <td style="text-align: right;"><strong>100%</strong></td>
            </tr>
        </tbody>
    </table>
    `;
    
    pivotContainer.innerHTML = tableHTML;
}

// ===== Initialize Scenario Builder =====
function initializeScenarioBuilder() {
    const accountAdjusters = document.getElementById('account-adjusters');
    if (!accountAdjusters) return;
    
    // Create adjusters for main accounts - UPDATED
    const accounts = [
        {
            id: 'tesco',
            name: 'Tesco',
            icon: '🏪',
            data: historicalData.tesco
        },
        {
            id: 'kroger',
            name: 'Kroger (Jan 2025 Start)',
            icon: '🚀',
            data: historicalData.kroger
        },
        {
            id: 'unite',
            name: 'Unite/BNA Studio',
            icon: '🎨',
            data: historicalData.unite
        },
        {
            id: 'barrows',
            name: 'Barrows SA',
            icon: '🏢',
            data: historicalData.barrows
        },
        {
            id: 'walgreens',
            name: 'Walgreens',
            icon: '💊',
            data: historicalData.walgreens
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
                        ${account.id === 'tesco' ? `
                        <div class="upstream-info" style="background: rgba(102, 126, 234, 0.1); padding: 10px; border-radius: 8px; margin-bottom: 15px;">
                            <div style="font-size: 0.85rem; color: #888; margin-bottom: 5px;">Upstream Work (2024 avg)</div>
                            <div style="display: flex; justify-content: space-around;">
                                <div>
                                    <span style="color: #667eea; font-weight: 600;">GD: 72%</span>
                                    <span style="color: #888; font-size: 0.8rem;"> (2.2 hrs/job)</span>
                                </div>
                                <div>
                                    <span style="color: #764ba2; font-weight: 600;">AD: 53%</span>
                                    <span style="color: #888; font-size: 0.8rem;"> (1.9 hrs/job)</span>
                                </div>
                            </div>
                        </div>
                        ` : ''}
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
    const accounts = ['tesco', 'kroger', 'unite', 'barrows', 'walgreens'];
    let totalBaseFTE = 0;
    let totalHours = 0;
    let totalCampaigns = 0;
    
    accounts.forEach(account => {
        const campaignsEl = document.getElementById(`${account}-campaigns`);
        const hoursEl = document.getElementById(`${account}-hours`);
        
        if (campaignsEl && hoursEl) {
            const campaigns = parseFloat(campaignsEl.value);
            const hours = parseFloat(hoursEl.value);
            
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
        }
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
        const campaigns = document.getElementById(`${account}-campaigns-num`).value;
        const hours = document.getElementById(`${account}-hours-num`).value;
        
        if (document.getElementById(`${account}-campaigns`)) {
            document.getElementById(`${account}-campaigns`).value = campaigns;
        }
        if (document.getElementById(`${account}-hours`)) {
            document.getElementById(`${account}-hours`).value = hours;
        }
    }
    updateProjections();
}

function updateComparisonTable() {
    const table = document.getElementById('comparison-table');
    if (!table) return;
    
    const accounts = ['tesco', 'kroger', 'unite', 'barrows', 'walgreens'];
    let totalHistorical = 0;
    let totalProjected = 0;
    
    let tableHTML = `
        <thead>
            <tr>
                <th>Account</th>
                <th>Current FTE</th>
                <th>Projected FTE</th>
                <th>Change</th>
            </tr>
        </thead>
        <tbody>
    `;
    
    accounts.forEach(account => {
        const historical = historicalData[account].fte;
        const campaignsEl = document.getElementById(`${account}-campaigns`);
        const hoursEl = document.getElementById(`${account}-hours`);
        
        if (campaignsEl && hoursEl) {
            const campaigns = parseFloat(campaignsEl.value || historicalData[account].campaigns);
            const hours = parseFloat(hoursEl.value || historicalData[account].avgHours);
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
            
            const displayName = account.charAt(0).toUpperCase() + account.slice(1);
            const accountName = displayName === 'Unite' ? 'Unite/BNA' : 
                               displayName === 'Barrows' ? 'Barrows SA' : 
                               displayName;
            
            tableHTML += `
                <tr>
                    <td>${accountName}</td>
                    <td>${historical.toFixed(1)}</td>
                    <td>${projected.toFixed(1)}</td>
                    <td style="color: ${changeClass === 'increase' ? '#FF5722' : changeClass === 'decrease' ? '#4CAF50' : '#888'};">
                        ${changeText}
                    </td>
                </tr>
            `;
        }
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
            tesco: { campaigns: 107, hours: 4 },
            kroger: { campaigns: 0, hours: 4.5 },  // Not started yet
            unite: { campaigns: 170, hours: 5 },   // 850 hours current
            barrows: { campaigns: 96, hours: 5 },  // 480 hours current
            walgreens: { campaigns: 35, hours: 6 },
            others: { growth: 1 }
        },
        growth: {
            tesco: { campaigns: 120, hours: 4 },
            kroger: { campaigns: 120, hours: 4.5 }, // Jan 2025 launch
            unite: { campaigns: 170, hours: 5 },    // Maintaining high level
            barrows: { campaigns: 96, hours: 5 },
            walgreens: { campaigns: 40, hours: 6 },
            others: { growth: 1.2 }
        },
        aggressive: {
            tesco: { campaigns: 150, hours: 4 },
            kroger: { campaigns: 150, hours: 4.5 }, // Full scale
            unite: { campaigns: 200, hours: 5 },    // Further growth
            barrows: { campaigns: 180, hours: 5 },  // Wins Clicks
            walgreens: { campaigns: 50, hours: 6 },
            others: { growth: 1.5 }
        },
        kroger90: {
            tesco: { campaigns: 107, hours: 4 },
            kroger: { campaigns: 90, hours: 4.5 },  // Your specific scenario
            unite: { campaigns: 170, hours: 5 },
            barrows: { campaigns: 96, hours: 5 },
            walgreens: { campaigns: 35, hours: 6 },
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