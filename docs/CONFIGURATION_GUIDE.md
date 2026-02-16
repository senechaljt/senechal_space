# Configuration Guide

This guide provides detailed instructions for creating configuration mappings for the Google Forms Text to Numeric Converter.

## Table of Contents

1. [Configuration Basics](#configuration-basics)
2. [Common Question Types](#common-question-types)
3. [Advanced Configurations](#advanced-configurations)
4. [Best Practices](#best-practices)
5. [Troubleshooting](#troubleshooting)

## Configuration Basics

### Configuration Sheet Structure

The Config sheet has four columns:

| Column | Name | Required | Description |
|--------|------|----------|-------------|
| A | Question Column Name | Yes | Exact column header from Form Responses |
| B | Text Value | Yes | The text response as it appears in your data |
| C | Numeric Value | Yes | The number to convert the text to |
| D | Notes | No | Your notes for reference (not used by script) |

### Key Rules

1. **Exact Column Matching**: Column names must match exactly with your Form Responses headers
   - Case doesn't matter for text values, but does matter for column names
   - Example: If your form says "How satisfied are you?", use exactly that

2. **Text Value Matching**: Text values are matched with:
   - Case-insensitive matching ("Yes" matches "yes", "YES", "Yes")
   - Automatic trimming of leading/trailing spaces
   - Exact text matching otherwise

3. **Numeric Values**: Can be:
   - Integers: 1, 2, 3, 4, 5
   - Decimals: 1.5, 2.75, 3.333
   - Negative numbers: -1, -5, -10
   - Zero: 0

4. **Multiple Questions**: Each question can have its own mapping scheme
   - Group mappings by question for clarity
   - Use blank rows to separate different questions

## Common Question Types

### 1. Likert Scales

#### 5-Point Agreement Scale
```
Question: "I am satisfied with the service"
Strongly Disagree → 1
Disagree → 2
Neither Agree nor Disagree → 3
Agree → 4
Strongly Agree → 5
```

#### 7-Point Satisfaction Scale
```
Question: "How satisfied are you?"
Extremely Dissatisfied → 1
Dissatisfied → 2
Somewhat Dissatisfied → 3
Neutral → 4
Somewhat Satisfied → 5
Satisfied → 6
Extremely Satisfied → 7
```

#### Reverse-Coded Items
For negatively worded questions, reverse the scale:
```
Question: "I found the process confusing" (negative wording)
Strongly Disagree → 5  (Good - they weren't confused)
Disagree → 4
Neither Agree nor Disagree → 3
Agree → 2
Strongly Agree → 1  (Bad - they were confused)
```

### 2. Frequency Scales

#### Standard Frequency
```
Never → 1
Rarely → 2
Sometimes → 3
Often → 4
Always → 5
```

#### Time-Based Frequency
```
Never → 0
Less than once a month → 1
Once a month → 2
2-3 times a month → 3
Once a week → 4
Several times a week → 5
Daily → 6
```

### 3. Net Promoter Score (NPS)

```
Question: "How likely are you to recommend us?"
0 - Not at all likely → 0
1 → 1
2 → 2
...
9 → 9
10 - Extremely likely → 10
```

**NPS Calculation:**
- Promoters (9-10): Happy customers
- Passives (7-8): Satisfied but unenthusiastic
- Detractors (0-6): Unhappy customers
- NPS = % Promoters - % Detractors

### 4. Yes/No Questions

#### Simple Binary
```
Yes → 1
No → 0
```

#### Three-Option
```
Yes → 1
No → 0
Maybe / Not Sure → 0.5
```

### 5. Multiple Choice

#### Unweighted (just numbering)
```
Option A → 1
Option B → 2
Option C → 3
Option D → 4
```

#### Weighted by Preference
```
Most Preferred → 10
Preferred → 7
Neutral → 5
Not Preferred → 3
Least Preferred → 1
```

#### Weighted by Price
```
Basic Package ($10) → 10
Standard Package ($25) → 25
Premium Package ($50) → 50
Enterprise Package ($100) → 100
```

### 6. Demographics

#### Age Groups
```
Under 18 → 1
18-24 → 2
25-34 → 3
35-44 → 4
45-54 → 5
55-64 → 6
65+ → 7
```

#### Education Level
```
High School or Less → 1
Some College → 2
Associate Degree → 3
Bachelor's Degree → 4
Master's Degree → 5
Doctoral Degree → 6
```

#### Income Ranges
Use midpoint or code:
```
Under $25,000 → 1
$25,000 - $49,999 → 2
$50,000 - $74,999 → 3
$75,000 - $99,999 → 4
$100,000 - $149,999 → 5
$150,000 or more → 6
```

## Advanced Configurations

### Handling "Other" Responses

If your form has an "Other" option with text input:
```
Option A → 1
Option B → 2
Option C → 3
Other → 99  (or any distinct code)
```

Then manually review rows coded as 99 and recode if needed.

### Multiple Scales in One Survey

Example: Customer feedback survey with different question types

```csv
Question Column Name,Text Value,Numeric Value,Notes
Overall Satisfaction,Very Dissatisfied,1,5-point satisfaction
Overall Satisfaction,Dissatisfied,2,
Overall Satisfaction,Neutral,3,
Overall Satisfaction,Satisfied,4,
Overall Satisfaction,Very Satisfied,5,
,,
Purchase Frequency,This is my first purchase,1,Frequency
Purchase Frequency,Once a year,2,
Purchase Frequency,Every 6 months,3,
Purchase Frequency,Quarterly,4,
Purchase Frequency,Monthly,5,
Purchase Frequency,Weekly,6,
,,
Recommend to Friend,0,0,NPS 0-10
Recommend to Friend,1,1,
Recommend to Friend,10,10,
,,
Would Purchase Again,Yes,1,Binary
Would Purchase Again,No,0,
```

### Handling Check-All-That-Apply Questions

Google Forms exports these as separate columns. Create separate mappings:

```csv
Question Column Name,Text Value,Numeric Value,Notes
Feature Interest [Price],Price,1,Selected
Feature Interest [Price],,0,Not selected
Feature Interest [Quality],Quality,1,Selected
Feature Interest [Quality],,0,Not selected
Feature Interest [Speed],Speed,1,Selected
Feature Interest [Speed],,0,Not selected
```

### Matrix Questions

Matrix questions create multiple columns with the same response scale.

If you have:
- "Quality of Product" → [1-5 scale]
- "Speed of Delivery" → [1-5 scale]
- "Customer Service" → [1-5 scale]

Create the mapping once and apply to all:

```csv
Question Column Name,Text Value,Numeric Value,Notes
Quality of Product,Poor,1,Shared scale for matrix
Quality of Product,Fair,2,
Quality of Product,Good,3,
Quality of Product,Very Good,4,
Quality of Product,Excellent,5,
Speed of Delivery,Poor,1,Same scale
Speed of Delivery,Fair,2,
Speed of Delivery,Good,3,
Speed of Delivery,Very Good,4,
Speed of Delivery,Excellent,5,
Customer Service,Poor,1,Same scale
Customer Service,Fair,2,
Customer Service,Good,3,
Customer Service,Very Good,4,
Customer Service,Excellent,5,
```

## Best Practices

### 1. Design Forms with Analysis in Mind

**Good Practice:**
- Use consistent response scales across similar questions
- Avoid too many unique response options
- Use standard Likert scale labels

**Example:**
```
Question 1: "Service quality" → 1-5 scale
Question 2: "Product quality" → 1-5 scale (same labels)
Question 3: "Price fairness" → 1-5 scale (same labels)
```

This allows one set of mappings to work for all three questions.

### 2. Document Your Coding Decisions

Use the Notes column to explain:
- Why you chose certain numeric values
- Reverse coding decisions
- Any special handling

```csv
Question,Text,Numeric,Notes
Ease of use,Very Difficult,1,Reverse coded - higher = easier
Ease of use,Difficult,2,
Ease of use,Neutral,3,
Ease of use,Easy,4,
Ease of use,Very Easy,5,
```

### 3. Maintain Consistency Across Surveys

Create template configs for standard question types:
- Save `Config_Likert5_Standard` for 5-point scales
- Save `Config_NPS_Standard` for NPS questions
- Reuse these templates across multiple surveys

### 4. Test with Sample Data

Before running on full dataset:
1. Export a small sample (5-10 responses)
2. Run conversion
3. Manually verify a few rows
4. Check that all expected mappings worked

### 5. Handle Missing Data

Decide how to code missing responses:
- Leave blank (null)
- Code as 0
- Code as -99 (to distinguish from real 0)
- Code as middle value (e.g., 3 on 1-5 scale)

Document your decision in the Notes column.

## Troubleshooting

### Column Name Not Matching

**Problem:** Values aren't converting for a particular question

**Solutions:**
1. Copy the exact column header from your Form Responses sheet
2. Check for extra spaces or special characters
3. Verify spelling matches exactly
4. Check if Google Forms added " [Response]" or similar suffix

**How to check:**
- In Form Responses, click on the column header
- Copy it (Ctrl+C / Cmd+C)
- Paste into Config sheet Column A

### Text Values Not Matching

**Problem:** Some responses aren't converting

**Solutions:**
1. Use the `analyzeUnmappedValues()` function to see what's missing
2. Check for spelling variations
3. Look for extra spaces or punctuation
4. Consider case sensitivity (though script ignores case)

**Common issues:**
- "Strongly Agree" vs "Strongly agree" (script handles this)
- "Yes " (extra space) vs "Yes" (script trims this)
- "5 - Very Satisfied" vs "Very Satisfied" (need exact match)

### Partial Conversions

**Problem:** Only some questions are converting

**Likely cause:** Not all questions have mappings in Config sheet

**Solution:** This is normal behavior. The script only converts columns that are listed in the Config sheet. Other columns pass through unchanged.

### Numbers Not Calculating Correctly

**Problem:** Numeric values don't seem right in analysis

**Check:**
1. Are you using the right scale direction? (1=low, 5=high vs reversed)
2. Did you accidentally code text as text ("1" instead of 1)?
3. Are there any typos in the Numeric Value column?
4. Did you mix positive and negative scales?

### Script Performance on Large Datasets

**Problem:** Script times out or runs slowly

**Solutions:**
1. Google Apps Script has 6-minute execution limit
2. For large datasets (>5000 responses), process in batches
3. Remove unnecessary columns before conversion
4. Simplify configuration (remove unused mappings)

## Example Scenarios

### Scenario 1: Employee Satisfaction Survey

**Questions:**
- Job satisfaction (5-point Likert)
- Work-life balance (5-point Likert)
- Would recommend as employer (Yes/No)
- Department (Multiple choice)

**Configuration approach:**
- Use same 1-5 mapping for both Likert questions
- Yes=1, No=0 for recommendation
- Number departments 1-N

### Scenario 2: Product Feedback Form

**Questions:**
- Overall rating (5 stars)
- Ease of use (7-point scale)
- Would buy again (Yes/Maybe/No)
- How did you hear about us? (Multiple choice)

**Configuration approach:**
- Stars: 1-5
- Ease: 1-7
- Buy again: Yes=1, Maybe=0.5, No=0
- Referral source: Code each option uniquely

### Scenario 3: Academic Survey

**Questions:**
- Agreement with statement (5-point)
- Frequency of behavior (Never to Always)
- Demographic info (Age, Education)
- Open-ended comments

**Configuration approach:**
- Standard 1-5 for agreement
- 1-5 for frequency
- Code demographics by category
- Leave open-ended as text (no mapping needed)

## Getting Help

If you encounter issues:

1. Check the main README troubleshooting section
2. Review this configuration guide
3. Look at example configurations in `/examples`
4. Use `analyzeUnmappedValues()` to debug
5. Start simple and add complexity gradually

## Quick Reference

| Question Type | Typical Range | Example |
|--------------|---------------|---------|
| Likert 5-point | 1-5 | Strongly Disagree to Strongly Agree |
| Likert 7-point | 1-7 | Extended satisfaction scale |
| NPS | 0-10 | Not likely to Extremely likely |
| Frequency | 1-5 | Never to Always |
| Binary | 0-1 | No/Yes |
| Demographics | Varies | Age groups, education levels |
| Multiple Choice | 1-N | Option A, B, C, D |

---

**Remember**: The goal is to convert text into numbers that make sense for your analysis. Choose scales that align with your research questions and statistical methods.
