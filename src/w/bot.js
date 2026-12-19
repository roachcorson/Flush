// Test-bot hook for the regression scripts: shot.py inserts this file into the test copy (w/t.html).
// The original was lost from the backup; the whole suite passes with it empty. Add test-only helpers here if needed.

// the suite starts its checks on the range, so the main menu is put away first
window.closeHome&&closeHome();
