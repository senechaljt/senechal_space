# Google Forms Text to Numeric Converter

A Google Apps Script tool that converts text-based responses from Google Forms into numeric values for easier statistical analysis.

## Problem It Solves

When you collect data using Google Forms, responses like "Strongly Agree", "Very Satisfied", or "Yes" are stored as text. For statistical analysis, you need numeric values (e.g., 5, 4, 3, 2, 1 for Likert scales). This tool automates that conversion based on your custom mappings.

## Features

- **Flexible Configuration**: Define your own text-to-number mappings via a Config sheet
- **Multiple Question Types**: Support for Likert scales, Yes/No, NPS, multiple choice, and custom scales
- **Non-Destructive**: Creates a new sheet with converted data, preserving your original responses
- **Easy to Use**: Custom menu in Google Sheets for one-click conversion
- **Column-Specific Mapping**: Different questions can use different conversion schemes
- **Unmapped Value Detection**: Built-in utility to identify responses without configured mappings

## Installation

### Step 1: Copy the Script to Your Google Sheet

1. Open your Google Form responses spreadsheet
2. Go to **Extensions > Apps Script**
3. Delete any code in the editor
4. Copy the entire contents of `Code.gs` from this repository
5. Paste it into the Apps Script editor
6. Click the **Save** icon (or Ctrl+S / Cmd+S)
7. Name your project (e.g., "Form Response Converter")

### Step 2: Authorize the Script

1. Close the Apps Script tab and return to your spreadsheet
2. Refresh the page
3. You should see a new menu called **"Form Converter"** appear in the menu bar
4. Click **Form Converter > Setup Config Sheet**
5. Google will ask you to authorize the script - click through the authorization flow

## Setup

### Create Your Configuration

1. Click **Form Converter > Setup Config Sheet**
   - This creates a template Config sheet with examples

2. Edit the Config sheet with your own mappings:

   | Question Column Name | Text Value | Numeric Value | Notes |
   |---------------------|------------|---------------|-------|
   | Overall satisfaction | Very Dissatisfied | 1 | 5-point Likert |
   | Overall satisfaction | Dissatisfied | 2 | |
   | Overall satisfaction | Neutral | 3 | |
   | Overall satisfaction | Satisfied | 4 | |
   | Overall satisfaction | Very Satisfied | 5 | |
   | Would you recommend us? | Yes | 1 | Binary yes/no |
   | Would you recommend us? | No | 0 | |

3. **Important**: Column names in the Config sheet must exactly match the column headers in your Form Responses sheet

### Configuration Sheet Format

- **Column 1 (Question Column Name)**: The exact name of the question column from your form responses
- **Column 2 (Text Value)**: The text value as it appears in responses
- **Column 3 (Numeric Value)**: The number you want to convert it to
- **Column 4 (Notes)**: Optional notes for your reference (not used by the script)

**Tips:**
- Text matching is case-insensitive ("Strongly Agree" matches "strongly agree")
- Leading and trailing spaces are automatically trimmed
- You can use any numeric values (integers, decimals, negative numbers)
- Leave blank rows to organize different question sections

## Usage

### Basic Conversion

1. Open the sheet containing your Form Responses (usually "Form Responses 1")
2. Click **Form Converter > Convert to Numeric**
3. The script will:
   - Read your configuration
   - Convert text values to numbers
   - Create a new sheet with timestamp (e.g., "Numeric_2026-02-16_143022")
   - Preserve all original data in the source sheet

### Advanced: Analyze Unmapped Values

If you want to check for response values that don't have configured mappings:

1. Open the Apps Script editor (**Extensions > Apps Script**)
2. Run the function `analyzeUnmappedValues()`
3. View the results in the execution log or popup dialog

This helps you identify missing mappings before running the conversion.

## Common Use Cases

### Likert Scales

Standard 5-point agreement scale:
```
Strongly Disagree → 1
Disagree → 2
Neutral → 3
Agree → 4
Strongly Agree → 5
```

Reverse coding (for negatively worded questions):
```
Strongly Disagree → 5
Disagree → 4
Neutral → 3
Agree → 2
Strongly Agree → 1
```

### Net Promoter Score (NPS)

```
Not at all likely → 0
[responses 1-9] → 1-9
Extremely likely → 10
```

### Frequency Scales

```
Never → 1
Rarely → 2
Sometimes → 3
Often → 4
Always → 5
```

### Multiple Choice with Weights

```
Option A → 10
Option B → 20
Option C → 15
Option D → 5
```

## Troubleshooting

### "Could not load configuration" error

- Make sure you have a sheet named exactly "Config"
- Check that the Config sheet has headers in row 1
- Ensure there's at least one mapping row with all required columns filled

### Values not converting

- Verify the question column name in Config matches exactly with the Form Responses header
- Check for extra spaces or typos in column names
- Text values are matched case-insensitively, but must match exactly otherwise
- Use the `analyzeUnmappedValues()` function to identify problematic values

### Script authorization issues

- You may need to go through Google's authorization flow the first time
- If you see a warning about the app not being verified, click "Advanced" then "Go to [Project Name] (unsafe)"
- This is normal for personal scripts that haven't been published to the Google Workspace Marketplace

## Customization

### Modify the Script

You can customize the behavior by editing `Code.gs`:

- **Change output sheet naming**: Edit line 67 (the `newSheetName` variable)
- **Add custom validation**: Modify the `convertData()` function
- **Change header formatting**: Edit lines 75-78 (formatting section)
- **Add logging**: Use `Logger.log()` to debug or track conversions

### Creating Templates

Save commonly used configurations:
1. Set up your Config sheet
2. Make a copy of it (right-click sheet tab > "Copy to...")
3. Rename it as a template (e.g., "Config_Template_Likert5")
4. When starting a new survey, duplicate your template and rename it to "Config"

## Best Practices

1. **Test First**: Run the conversion on a small sample before processing large datasets
2. **Keep Originals**: Never delete your original Form Responses sheet
3. **Document Mappings**: Use the Notes column to explain your coding decisions
4. **Consistent Scales**: Use the same numeric scale for similar questions across surveys
5. **Check for Updates**: Review unmapped values after each data collection period

## Example Workflow

1. **Design your form** with clear, consistent response options
2. **Collect responses** through Google Forms
3. **Set up Config sheet** with your desired mappings
4. **Run conversion** to create numeric dataset
5. **Export to analysis tool** (Excel, R, SPSS, Python, etc.)
6. **Run statistical analysis** with numeric data

## File Structure

```
senechal_space/
├── Code.gs                    # Main Google Apps Script file
├── README.md                  # This file
├── examples/
│   ├── config_likert5.csv     # Example 5-point Likert config
│   ├── config_nps.csv         # Example NPS config
│   └── config_mixed.csv       # Example with multiple question types
└── docs/
    └── CONFIGURATION_GUIDE.md # Detailed configuration examples
```

## Contributing

Found a bug or have a feature request? This is a personal project, but feel free to fork and modify for your needs.

## License

Free to use and modify for personal or commercial purposes.

## Version History

- **v1.0** (2026-02-16): Initial release
  - Basic text-to-numeric conversion
  - Configuration via Config sheet
  - Custom menu interface
  - Unmapped value analysis

## Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review the Configuration Guide in `docs/`
3. Check the example configurations in `examples/`

---

**Quick Start**: Extensions > Apps Script > Paste code > Save > Refresh sheet > Form Converter > Setup Config Sheet > Edit mappings > Convert to Numeric
