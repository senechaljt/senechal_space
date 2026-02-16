/**
 * Google Forms Text to Numeric Converter
 *
 * This script converts text responses from Google Forms into numeric values
 * based on mappings defined in a Config sheet.
 *
 * Setup Instructions:
 * 1. Copy this code into Google Apps Script (Extensions > Apps Script)
 * 2. Create a "Config" sheet with your mappings (see README for format)
 * 3. Refresh your spreadsheet and use the "Form Converter" menu
 */

// ========== MENU SETUP ==========

function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('Form Converter')
    .addItem('Convert to Numeric', 'convertFormResponses')
    .addItem('Setup Config Sheet', 'createConfigSheet')
    .addSeparator()
    .addItem('Help', 'showHelp')
    .addToUi();
}

// ========== MAIN CONVERSION FUNCTION ==========

function convertFormResponses() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ui = SpreadsheetApp.getUi();

  // Get the active sheet (assumed to be Form Responses)
  const sourceSheet = ss.getActiveSheet();
  const sourceSheetName = sourceSheet.getName();

  // Check if this looks like a responses sheet
  if (!sourceSheetName.toLowerCase().includes('response') &&
      sourceSheetName !== 'Form Responses 1') {
    const response = ui.alert(
      'Confirm Sheet Selection',
      `You're converting data from "${sourceSheetName}". Is this correct?`,
      ui.ButtonSet.YES_NO
    );
    if (response === ui.Button.NO) {
      return;
    }
  }

  // Load configuration
  const config = loadConfiguration();
  if (!config) {
    ui.alert('Error', 'Could not load configuration. Please set up the Config sheet first.', ui.ButtonSet.OK);
    return;
  }

  // Get source data
  const sourceData = sourceSheet.getDataRange().getValues();
  if (sourceData.length < 2) {
    ui.alert('Error', 'No data found to convert.', ui.ButtonSet.OK);
    return;
  }

  const headers = sourceData[0];
  const dataRows = sourceData.slice(1);

  // Convert the data
  const convertedData = convertData(headers, dataRows, config);

  // Create new sheet with converted data
  const timestamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd_HHmmss');
  const newSheetName = `Numeric_${timestamp}`;
  const newSheet = ss.insertSheet(newSheetName);

  // Write headers and converted data
  newSheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  if (convertedData.length > 0) {
    newSheet.getRange(2, 1, convertedData.length, convertedData[0].length).setValues(convertedData);
  }

  // Format the header row
  const headerRange = newSheet.getRange(1, 1, 1, headers.length);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#4285f4');
  headerRange.setFontColor('#ffffff');

  // Auto-resize columns
  for (let i = 1; i <= headers.length; i++) {
    newSheet.autoResizeColumn(i);
  }

  // Activate the new sheet
  ss.setActiveSheet(newSheet);

  ui.alert('Success!', `Converted ${dataRows.length} responses.\nNew sheet: "${newSheetName}"`, ui.ButtonSet.OK);
}

// ========== CONFIGURATION MANAGEMENT ==========

function loadConfiguration() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let configSheet = ss.getSheetByName('Config');

  if (!configSheet) {
    return null;
  }

  const configData = configSheet.getDataRange().getValues();
  if (configData.length < 2) {
    return null;
  }

  // Parse configuration
  // Expected format: Question Column | Text Value | Numeric Value | Notes (optional)
  const config = {
    mappings: {},
    columnMappings: {}
  };

  for (let i = 1; i < configData.length; i++) {
    const row = configData[i];
    const questionCol = row[0];
    const textValue = row[1];
    const numericValue = row[2];

    if (!questionCol || textValue === '' || numericValue === '') {
      continue; // Skip empty rows
    }

    // Initialize mapping for this question if it doesn't exist
    if (!config.mappings[questionCol]) {
      config.mappings[questionCol] = {};
      config.columnMappings[questionCol] = true;
    }

    // Store the mapping (case-insensitive for matching)
    config.mappings[questionCol][String(textValue).trim().toLowerCase()] = numericValue;
  }

  return config;
}

function createConfigSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ui = SpreadsheetApp.getUi();

  // Check if Config sheet already exists
  let configSheet = ss.getSheetByName('Config');
  if (configSheet) {
    const response = ui.alert(
      'Config Sheet Exists',
      'A Config sheet already exists. Do you want to replace it with a template?',
      ui.ButtonSet.YES_NO
    );
    if (response === ui.Button.NO) {
      return;
    }
    ss.deleteSheet(configSheet);
  }

  // Create new Config sheet
  configSheet = ss.insertSheet('Config');

  // Set up headers
  const headers = [
    ['Question Column Name', 'Text Value', 'Numeric Value', 'Notes']
  ];
  configSheet.getRange(1, 1, 1, 4).setValues(headers);

  // Add example mappings
  const examples = [
    ['Overall satisfaction', 'Very Dissatisfied', 1, 'Standard 5-point Likert scale'],
    ['Overall satisfaction', 'Dissatisfied', 2, ''],
    ['Overall satisfaction', 'Neutral', 3, ''],
    ['Overall satisfaction', 'Satisfied', 4, ''],
    ['Overall satisfaction', 'Very Satisfied', 5, ''],
    ['', '', '', ''],
    ['How likely are you to recommend us?', 'Not at all likely', 0, '0-10 NPS scale'],
    ['How likely are you to recommend us?', 'Extremely likely', 10, ''],
    ['', '', '', ''],
    ['Would you use this again?', 'Yes', 1, 'Simple Yes/No'],
    ['Would you use this again?', 'No', 0, '']
  ];

  configSheet.getRange(2, 1, examples.length, 4).setValues(examples);

  // Format the sheet
  const headerRange = configSheet.getRange(1, 1, 1, 4);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#34a853');
  headerRange.setFontColor('#ffffff');

  // Auto-resize columns
  for (let i = 1; i <= 4; i++) {
    configSheet.autoResizeColumn(i);
  }

  // Set column widths for better readability
  configSheet.setColumnWidth(1, 250);
  configSheet.setColumnWidth(2, 200);
  configSheet.setColumnWidth(3, 120);
  configSheet.setColumnWidth(4, 300);

  // Freeze header row
  configSheet.setFrozenRows(1);

  ss.setActiveSheet(configSheet);

  ui.alert(
    'Config Sheet Created!',
    'A template Config sheet has been created with examples.\n\n' +
    'Replace the examples with your own question mappings:\n' +
    '1. Column 1: Exact question column name from your form\n' +
    '2. Column 2: Text response value\n' +
    '3. Column 3: Numeric value to convert to\n' +
    '4. Column 4: Optional notes for your reference',
    ui.ButtonSet.OK
  );
}

// ========== DATA CONVERSION LOGIC ==========

function convertData(headers, dataRows, config) {
  const convertedRows = [];

  // Create a map of column names to indices
  const columnIndexMap = {};
  headers.forEach((header, index) => {
    columnIndexMap[header] = index;
  });

  // Process each row
  for (let i = 0; i < dataRows.length; i++) {
    const row = dataRows[i];
    const convertedRow = [...row]; // Clone the row

    // Check each configured question column
    for (const questionCol in config.mappings) {
      const colIndex = columnIndexMap[questionCol];

      if (colIndex !== undefined) {
        const cellValue = row[colIndex];

        if (cellValue !== null && cellValue !== undefined && cellValue !== '') {
          const cellValueLower = String(cellValue).trim().toLowerCase();
          const mapping = config.mappings[questionCol];

          if (mapping.hasOwnProperty(cellValueLower)) {
            convertedRow[colIndex] = mapping[cellValueLower];
          } else {
            // Value not found in mapping - keep original and log warning
            Logger.log(`Warning: No mapping found for "${cellValue}" in column "${questionCol}" (Row ${i + 2})`);
          }
        }
      }
    }

    convertedRows.push(convertedRow);
  }

  return convertedRows;
}

// ========== HELP DIALOG ==========

function showHelp() {
  const ui = SpreadsheetApp.getUi();
  const helpText =
    'GOOGLE FORMS TEXT TO NUMERIC CONVERTER\n\n' +
    'SETUP:\n' +
    '1. Click "Form Converter > Setup Config Sheet"\n' +
    '2. Edit the Config sheet with your question mappings\n' +
    '3. Make sure column names match exactly with your form responses\n\n' +
    'USAGE:\n' +
    '1. Open your Form Responses sheet\n' +
    '2. Click "Form Converter > Convert to Numeric"\n' +
    '3. A new sheet will be created with converted numeric values\n\n' +
    'CONFIG FORMAT:\n' +
    '• Column 1: Question column name (must match exactly)\n' +
    '• Column 2: Text value from responses\n' +
    '• Column 3: Numeric value to convert to\n' +
    '• Column 4: Optional notes\n\n' +
    'For more help, see the README file in the project repository.';

  ui.alert('Help - Form Converter', helpText, ui.ButtonSet.OK);
}

// ========== UTILITY FUNCTIONS ==========

/**
 * Generate a report of unmapped values
 * This can help identify responses that don't have configured mappings
 */
function analyzeUnmappedValues() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sourceSheet = ss.getActiveSheet();
  const config = loadConfiguration();

  if (!config) {
    SpreadsheetApp.getUi().alert('Error', 'No configuration found.', SpreadsheetApp.getUi().ButtonSet.OK);
    return;
  }

  const sourceData = sourceSheet.getDataRange().getValues();
  const headers = sourceData[0];
  const dataRows = sourceData.slice(1);

  const unmappedValues = {};

  headers.forEach((header, colIndex) => {
    if (config.mappings[header]) {
      unmappedValues[header] = new Set();

      dataRows.forEach(row => {
        const cellValue = row[colIndex];
        if (cellValue !== null && cellValue !== undefined && cellValue !== '') {
          const cellValueLower = String(cellValue).trim().toLowerCase();
          if (!config.mappings[header].hasOwnProperty(cellValueLower)) {
            unmappedValues[header].add(cellValue);
          }
        }
      });
    }
  });

  // Display results
  let report = 'UNMAPPED VALUES REPORT\n\n';
  let foundUnmapped = false;

  for (const question in unmappedValues) {
    if (unmappedValues[question].size > 0) {
      foundUnmapped = true;
      report += `${question}:\n`;
      unmappedValues[question].forEach(value => {
        report += `  • ${value}\n`;
      });
      report += '\n';
    }
  }

  if (!foundUnmapped) {
    report += 'All values in configured columns have mappings! ✓';
  } else {
    report += 'Add these values to your Config sheet to include them in the conversion.';
  }

  Logger.log(report);
  SpreadsheetApp.getUi().alert('Unmapped Values', report, SpreadsheetApp.getUi().ButtonSet.OK);
}
