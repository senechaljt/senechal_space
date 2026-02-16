# Quick Start Guide

Get your Google Forms data converted to numbers in 5 minutes.

## Step 1: Install the Script (2 minutes)

1. Open your Google Forms response spreadsheet
2. Click **Extensions > Apps Script**
3. Delete any existing code
4. Copy all code from `Code.gs` in this repository
5. Paste into the editor
6. Click **Save** (disk icon or Ctrl+S)
7. Close the Apps Script tab

## Step 2: Set Up Configuration (2 minutes)

1. Back in your spreadsheet, **refresh the page** (F5 or Cmd+R)
2. You'll see a new menu: **Form Converter**
3. Click **Form Converter > Setup Config Sheet**
4. Google will ask for permissions - click through to authorize
5. A new "Config" sheet appears with example mappings

## Step 3: Edit Your Mappings (1 minute)

Replace the examples with your actual question mappings.

**Example:** If your form has:
- Question: "How satisfied are you?"
- Responses: "Very Satisfied", "Satisfied", "Neutral", "Dissatisfied", "Very Dissatisfied"

Your Config sheet should look like:

| Question Column Name | Text Value | Numeric Value | Notes |
|---------------------|------------|---------------|-------|
| How satisfied are you? | Very Dissatisfied | 1 | |
| How satisfied are you? | Dissatisfied | 2 | |
| How satisfied are you? | Neutral | 3 | |
| How satisfied are you? | Satisfied | 4 | |
| How satisfied are you? | Very Satisfied | 5 | |

**Important:**
- Column A must match the exact question text from your Form Responses
- Copy the question header directly from your responses sheet to be sure

## Step 4: Convert Your Data (30 seconds)

1. Go to your "Form Responses 1" sheet (or whatever it's called)
2. Click **Form Converter > Convert to Numeric**
3. Wait a few seconds
4. A new sheet appears with your converted data

## Done!

You now have a sheet with numeric values instead of text. Export it and use it in:
- Excel for analysis
- SPSS, R, Python for statistics
- Tableau, Power BI for visualization
- Any tool that works better with numbers

## Common First-Time Questions

**Q: What if I have multiple questions?**
A: Add all of them to the Config sheet. Group them together for clarity.

**Q: What if my question names are long?**
A: Copy-paste the exact column header from your Form Responses sheet. It must match perfectly.

**Q: Can I reuse this for different surveys?**
A: Yes! Just update the Config sheet with new mappings. You can save template Config sheets for common question types.

**Q: What if some values don't convert?**
A: They'll stay as text. Use the `analyzeUnmappedValues()` function in Apps Script to see what's missing from your Config.

**Q: Will this change my original responses?**
A: No! It creates a new sheet. Your original Form Responses sheet stays untouched.

## Need More Help?

- **Full documentation**: See README.md
- **Detailed examples**: Check `/examples` folder
- **Configuration guide**: Read `/docs/CONFIGURATION_GUIDE.md`
- **Troubleshooting**: README.md has a troubleshooting section

## Tips for Success

1. **Start small**: Test with 2-3 questions first
2. **Copy-paste headers**: Don't type question names manually
3. **Check your data**: Look at the converted sheet to verify it worked
4. **Keep it simple**: Use standard Likert scales when designing forms
5. **Document**: Use the Notes column to remind yourself why you chose certain numbers

---

**Still stuck?** Make sure your Config sheet:
- Has headers in row 1
- Has at least one complete mapping (all 3 columns filled)
- Uses question names that exactly match your Form Responses

Happy analyzing!
