const fs = require('fs');
const path = require('path');

async function globalTeardown(config) {
  console.log('Starting global teardown...');
  
  // Clean up any temporary files or states
  try {
    const authStatePath = path.join(__dirname, 'auth-state.json');
    if (fs.existsSync(authStatePath)) {
      fs.unlinkSync(authStatePath);
      console.log('Authentication state file cleaned up');
    }
  } catch (error) {
    console.warn('Error cleaning up auth state:', error.message);
  }
  
  // Clean up any temporary test data or artifacts
  try {
    const tempDir = path.join(__dirname, '..', 'temp');
    if (fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
      console.log('Temporary directory cleaned up');
    }
  } catch (error) {
    console.warn('Error cleaning up temp directory:', error.message);
  }
  
  console.log('Global teardown completed');
}

module.exports = globalTeardown;