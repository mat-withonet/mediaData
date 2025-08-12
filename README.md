# Resource Planning Dashboard 2025

## Overview
A comprehensive resource planning tool that combines historical data analysis with interactive scenario planning for workforce management.

## Features

### 📈 Dashboard Overview
- Key performance metrics at a glance
- Total jobs, hours tracked, and FTE requirements
- Visual representation of top accounts by volume
- Quick reference table for all scenarios

### 📊 Historical Analysis
- Detailed performance metrics by account
- Job complexity distribution analysis
- Job type breakdown and trends
- Based on actual CSV data (8,203 jobs, 32,260 hours)

### 🚀 Scenario Builder
- Interactive sliders to model different business scenarios
- Real-time FTE calculations
- Preset scenarios including:
  - Current State
  - Moderate Growth
  - Aggressive Growth
  - Kroger 90 Campaigns (specific business case)
- Account-by-account adjustments for:
  - Monthly campaign volume
  - Average hours per campaign
  - Growth factors

### 💡 Strategic Insights
- Key findings from data analysis
- Growth opportunities identification
- Risk factors and mitigation strategies
- Scenario planning matrix
- Strategic recommendations

## Data Sources

The dashboard uses two CSV files:
1. `Media 2025 Matrix - MEDIA - Both boards combines (1).csv` - Historical job data
2. `Media 2025 Matrix - Resource Calculator.csv` - Resource planning calculations

## Key Metrics

### Current Scenarios (Based on Historical Data)
- **LOW (P25)**: 7.5 FTEs base, 9.0 with buffer
- **MEDIUM (P50)**: 11.5 FTEs base, 13.8 with buffer
- **HIGH (P90)**: 25.7 FTEs base, 30.9 with buffer

### Top Accounts by Volume
1. Tesco/TESCO Combined: 882 hours/month
2. Barrows US: 223 hours/month
3. Unilever: 179 hours/month
4. Unite: 166 hours/month
5. Kroger: 161 hours/month

## Usage

### Opening the Dashboard
1. Open `index.html` in a modern web browser (Chrome, Firefox, Safari, Edge)
2. The dashboard will load with a brief loading animation
3. Navigate between tabs using the top navigation

### Using the Scenario Builder
1. Go to the "Scenario Builder" tab
2. Use the preset buttons for quick scenarios or adjust individual accounts
3. Slide or type values to see real-time FTE impact
4. The comparison table shows changes from historical baseline

### Example: Kroger 90 Campaigns Scenario
- Click "Kroger 90 Campaigns" preset
- Kroger increases from 39 to 90 campaigns/month
- FTE requirement increases from 0.7 to 2.5
- Total team needs increase from 10.4 to 12.2 FTEs

## Technical Details

### File Structure
```
ResourcePlanner/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── app.js             # Core functionality and interactions
├── data.js            # CSV data processing
├── README.md          # This file
└── *.csv              # Data files
```

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Technologies Used
- Vanilla JavaScript (no frameworks required)
- CSS3 with animations
- HTML5
- Responsive design for mobile/tablet/desktop

## Customization

### Adding New Accounts
Edit `app.js` in the `initializeScenarioBuilder()` function to add new accounts to the scenario builder.

### Modifying Scenarios
Edit the `loadPreset()` function in `app.js` to create custom preset scenarios.

### Updating Historical Data
Update the data structures in `data.js` with new CSV data as it becomes available.

## Future Enhancements

Potential additions for future versions:
- CSV file upload and real-time processing
- Export functionality for reports
- Additional visualization charts
- Team skill matrix integration
- Cost calculations and budgeting
- API integration for real-time data

## Support

For questions or issues, please check:
1. Browser console for any error messages
2. Ensure all files are in the same directory
3. Use a modern, updated web browser
4. Check that CSV files are present if modifying data

## Version
Current Version: 1.0.0
Last Updated: January 2025

---

Built with focus on usability, performance, and actionable insights for resource planning.