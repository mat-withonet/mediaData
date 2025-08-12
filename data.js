                    'Looping': 80,
                    'Design': 99
                }
            },
            'SAB': {
                totalJobs: 367,
                totalHours: 1332.7,
                avgHoursPerJob: 3.63,
                monthlyAvg: 22,
                jobTypes: {
                    'Adapt': 226,
                    'Looping': 98,
                    'Design': 31
                }
            },
            'Barrows_UK': {
                totalJobs: 287,
                totalHours: 1002.5,
                avgHoursPerJob: 3.49,
                monthlyAvg: 17,
                jobTypes: {
                    'Adapt': 207,
                    'Looping': 51,
                    'Sizzle Video': 8
                }
            },
            'Dis-Chem': {
                totalJobs: 261,
                totalHours: 1256.5,
                avgHoursPerJob: 4.81,
                monthlyAvg: 15,
                jobTypes: {
                    'Adapt': 161,
                    'Looping': 68,
                    'Design': 22
                }
            },
            'Unite': {
                totalJobs: 243,
                totalHours: 1163.5,
                avgHoursPerJob: 4.79,
                monthlyAvg: 14,
                jobTypes: {
                    'Adapt': 142,
                    'Storeback': 28,
                    'Design': 25
                }
            },
            'Tops': {
                totalJobs: 239,
                totalHours: 689.0,
                avgHoursPerJob: 2.88,
                monthlyAvg: 14,
                jobTypes: {
                    'Adapt': 147,
                    'Looping': 62,
                    'Design': 20
                }
            },
            'Spar': {
                totalJobs: 237,
                totalHours: 791.0,
                avgHoursPerJob: 3.34,
                monthlyAvg: 14,
                jobTypes: {
                    'Adapt': 146,
                    'Looping': 61,
                    'Design': 20
                }
            },
            'Walgreens': {
                totalJobs: 152,
                totalHours: 514.0,
                avgHoursPerJob: 3.38,
                monthlyAvg: 9,
                jobTypes: {
                    'Storyboarding': 50,
                    'Looping': 47,
                    'Adapt': 45
                }
            },
            'Waitrose': {
                totalJobs: 133,
                totalHours: 563.0,
                avgHoursPerJob: 4.23,
                monthlyAvg: 8,
                jobTypes: {
                    'Looping': 76,
                    'Adapt': 48,
                    'Storyboarding': 4
                }
            },
            'Coke': {
                totalJobs: 125,
                totalHours: 500.5,
                avgHoursPerJob: 4.00,
                monthlyAvg: 7,
                jobTypes: {
                    'Adapt': 77,
                    'Looping': 33,
                    'Design': 10
                }
            }
        };
        
        // Job complexity distribution from the CSV
        this.complexityDistribution = {
            'Basic': { count: 5459, percentage: 66.5 },
            'Premium': { count: 1212, percentage: 14.8 },
            'Standard': { count: 1115, percentage: 13.6 },
            'Advanced': { count: 112, percentage: 1.4 },
            'Free': { count: 157, percentage: 1.9 },
            'N/A': { count: 148, percentage: 1.8 }
        };
        
        // Monthly trend data (based on your provided numbers)
        this.monthlyTrends = {
            'Tesco': {
                'January': 96,
                'February': 87,
                'March': 85,
                'April': 137,
                'May': 110,
                'June': 107,
                'July': 156,
                'August': 79,
                'September': 44,
                'October': 25,
                'November': 8,
                'December': 10
            },
            'Brand_Bookings': {
                'January': 96,
                'February': 72,
                'March': 80,
                'April': 131,
                'May': 85,
                'June': 88,
                'July': 110,
                'August': 79,
                'September': 44,
                'October': 25,
                'November': 8,
                'December': 10
            }
        };
        
        // Quarterly Media and Mops time
        this.quarterlyData = {
            'Media_Time': {
                'Q1': 479,
                'Q2': 525,
                'Q3': 588,
                'Q4': 747
            },
            'Mops_Time': {
                'Q1': 318,
                'Q2': 277,
                'Q3': 244,
                'Q4': 147
            }
        };
    },
    
    // Calculate FTE requirements based on percentiles
    calculateScenarios() {
        const scenarios = {
            low: {},
            medium: {},
            high: {}
        };
        
        // For each major account, calculate scenarios
        Object.keys(this.accounts).forEach(account => {
            const accountData = this.accounts[account];
            const monthlyHours = accountData.totalHours / 17; // Assuming 17 months of data
            
            // Simple percentile estimation
            scenarios.low[account] = {
                hours: monthlyHours * 0.75, // P25 approximation
                fte: (monthlyHours * 0.75) / 160
            };
            
            scenarios.medium[account] = {
                hours: monthlyHours, // P50 approximation
                fte: monthlyHours / 160
            };
            
            scenarios.high[account] = {
                hours: monthlyHours * 1.5, // P90 approximation
                fte: (monthlyHours * 1.5) / 160
            };
        });
        
        return scenarios;
    },
    
    // Get account statistics
    getAccountStats(accountName) {
        const account = this.accounts[accountName];
        if (!account) return null;
        
        return {
            totalJobs: account.totalJobs,
            totalHours: account.totalHours,
            avgHoursPerJob: account.avgHoursPerJob,
            monthlyAvg: account.monthlyAvg,
            estimatedFTE: (account.totalHours / 17) / 160, // Monthly hours / hours per FTE
            topJobTypes: Object.entries(account.jobTypes)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3)
                .map(([type, count]) => ({
                    type,
                    count,
                    percentage: ((count / account.totalJobs) * 100).toFixed(1)
                }))
        };
    },
    
    // Export summary data for dashboard
    exportSummary() {
        const totalJobs = Object.values(this.accounts)
            .reduce((sum, account) => sum + account.totalJobs, 0);
        
        const totalHours = Object.values(this.accounts)
            .reduce((sum, account) => sum + account.totalHours, 0);
        
        const avgHoursPerJob = totalHours / totalJobs;
        
        const topAccounts = Object.entries(this.accounts)
            .sort((a, b) => b[1].totalHours - a[1].totalHours)
            .slice(0, 5)
            .map(([name, data]) => ({
                name,
                hours: data.totalHours,
                jobs: data.totalJobs,
                fte: (data.totalHours / 17) / 160
            }));
        
        return {
            totalJobs,
            totalHours,
            avgHoursPerJob,
            totalAccounts: Object.keys(this.accounts).length,
            topAccounts,
            complexityDistribution: this.complexityDistribution,
            quarterlyData: this.quarterlyData,
            monthlyTrends: this.monthlyTrends
        };
    }
};

// Initialize data on load
document.addEventListener('DOMContentLoaded', function() {
    csvData.loadCSVFiles();
    
    // Export to global scope for use in app.js
    window.csvData = csvData;
    
    // Update dashboard with actual data
    const summary = csvData.exportSummary();
    
    // Update metric cards with actual data
    if (document.getElementById('total-jobs')) {
        document.getElementById('total-jobs').textContent = summary.totalJobs.toLocaleString();
    }
    if (document.getElementById('total-hours')) {
        document.getElementById('total-hours').textContent = Math.round(summary.totalHours).toLocaleString();
    }
    if (document.getElementById('avg-hours')) {
        document.getElementById('avg-hours').textContent = summary.avgHoursPerJob.toFixed(2);
    }
    if (document.getElementById('key-accounts')) {
        document.getElementById('key-accounts').textContent = summary.totalAccounts;
    }
    
    // Create historical table
    const historicalTableContainer = document.getElementById('historical-table-container');
    if (historicalTableContainer) {
        let tableHTML = `
            <table>
                <thead>
                    <tr>
                        <th>Account</th>
                        <th>Total Jobs</th>
                        <th>Total Hours</th>
                        <th>Avg Hours/Job</th>
                        <th>Monthly Avg</th>
                        <th>Est. FTE</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        Object.entries(csvData.accounts)
            .sort((a, b) => b[1].totalJobs - a[1].totalJobs)
            .forEach(([account, data]) => {
                const fte = ((data.totalHours / 17) / 160).toFixed(1);
                tableHTML += `
                    <tr>
                        <td><strong>${account}</strong></td>
                        <td>${data.totalJobs}</td>
                        <td>${Math.round(data.totalHours)}</td>
                        <td>${data.avgHoursPerJob.toFixed(2)}</td>
                        <td>${data.monthlyAvg}</td>
                        <td>${fte}</td>
                    </tr>
                `;
            });
        
        tableHTML += `
                </tbody>
            </table>
        `;
        
        historicalTableContainer.innerHTML = tableHTML;
    }
});