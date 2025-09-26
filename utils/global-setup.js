const { chromium } = require('@playwright/test');
const ConfigLoader = require('./config-loader');

async function globalSetup(config) {
  console.log('Starting global setup...');
  
  // Initialize configuration
  const configLoader = ConfigLoader.getInstance();
  const testConfig = configLoader.loadConfig();
  
  console.log('Test configuration loaded successfully');
  console.log(`Base URL: ${testConfig.urls.backAdminLoginPage}`);
  console.log(`Timeouts: ${JSON.stringify(testConfig.timeouts)}`);
  
  // Optional: Pre-authenticate and save storage state
  // This can speed up individual tests by reusing login state
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  
  try {
    // Perform login once and save the authentication state
    console.log('Pre-authenticating for faster test execution...');
    await page.goto(testConfig.urls.backAdminLoginPage, { 
      waitUntil: 'networkidle',
      timeout: testConfig.timeouts.pageLoad 
    });
    
    // Fill credentials
    await page.waitForSelector(testConfig.selectors.login.usernameFieldBackup, { 
      state: 'visible',
      timeout: testConfig.timeouts.wait 
    });
    await page.locator(testConfig.selectors.login.usernameFieldBackup).fill(testConfig.credentials.demo.usernameBackup);
    await page.locator(testConfig.selectors.login.passwordFieldBackup).fill(testConfig.credentials.demo.passwordBackup);
    await page.locator(testConfig.selectors.login.submitButtonBackup).click();
    
    // Wait for successful login
    await page.waitForLoadState('networkidle', { timeout: testConfig.timeouts.pageLoad });
    
    // Save authenticated state
    await context.storageState({ path: './utils/auth-state.json' });
    console.log('Authentication state saved to utils/auth-state.json');
    
  } catch (error) {
    console.warn('Global authentication setup failed:', error.message);
    console.warn('Tests will need to handle authentication individually');
  } finally {
    await browser.close();
  }
  
  console.log('Global setup completed');
}

module.exports = globalSetup;