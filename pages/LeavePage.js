import { expect } from '@playwright/test';

export class LeavePage {
  constructor(page) {
    this.page = page;

    // Locators
    this.startDateContainer = '#zp_field_11653000000036109-container';
    this.endDateContainer = '#zp_field_11653000000036111-container';
    this.startDateInput = '#zp_field_11653000000036109-container input';
    this.endDateInput = '#zp_field_11653000000036111-container input';
    this.reasonContainer = '#reg_req_reason_0-container';
  }
  async mandatoryFieldCheck(){
  await expect(this.page.locator('text=Leave type')).toBeVisible();
  await expect(this.page.locator('text=From is required')).toBeVisible();
  await expect(this.page.locator('text=To is required')).toBeVisible();
  await expect(this.page.locator('text=Reason for leave')).toBeVisible();
  }

  async clickSubmitButton() {
    await this.page.getByRole('button', { name: /submit|apply/i }).click();
    await this.page.waitForTimeout(1000);
  }

  async verifyMandatoryErrors() {
    await this.mandatoryFieldCheck();
  }

  async clickQuickActions() {
    await this.page.getByRole('button', { name: 'Quick Actions' }).click();
  }
async selectLeaveOption() {
    await this.page.locator('#leave').getByText('Leave', { exact: true }).click();
    await this.page.waitForLoadState('load');
    await this.page.waitForTimeout(1000);
  }

  async selectLeaveType(leaveType) {
    await this.page.getByText('Select').click();
    await this.page.waitForTimeout(500);
    await this.page.getByText(leaveType).click();
    await this.page.waitForTimeout(800);
  }

  async selectStartDate(date) {
    await this.page.locator(this.startDateContainer).click();
    await this.page.waitForTimeout(800);
    await this.#selectDateFromCalendar(date);
    await this.page.waitForTimeout(1000);
  }

  async selectEndDate(date) {
    await this.page.locator(this.endDateContainer).click();
    await this.page.waitForTimeout(800);

    // If end month differs from start month, navigate forward in calendar
    const startDateInput = this.page.locator(this.startDateInput).first();
    const startVal = await startDateInput.inputValue();
    if (startVal) {
      const [sDay, sMonth, sYear] = startVal.split('-');
      const [eDay, eMonth, eYear] = date.split('-');
      const startMonthNum = new Date(`${sMonth} 1, ${sYear}`).getMonth() + 1;
      const endMonthNum = parseInt(eMonth);
      const monthDiff = (parseInt(eYear) - parseInt(sYear)) * 12 + (endMonthNum - startMonthNum);
      for (let i = 0; i < monthDiff; i++) {
        const nextBtn = this.page.getByRole('button', { name: /next|→|forward/i });
        if (await nextBtn.count() > 0) {
          await nextBtn.first().click();
          await this.page.waitForTimeout(500);
        }
      }
    }

    await this.#selectDateFromCalendar(date);
    await this.page.waitForTimeout(800);
  }

  async openStartDateCalendar() {
    await this.page.locator(this.startDateContainer).click();
    await this.page.waitForTimeout(800);
  }

  async selectDate(date) {
    await this.#selectDateFromCalendar(date);
  }

  async getStartDateValue() {
    return await this.page.locator(this.startDateInput).first().inputValue();
  }

  async getEndDateValue() {
    return await this.page.locator(this.endDateInput).first().inputValue();
  }

  async verifyStartDateNotEmpty() {
    await expect(this.page.locator(this.startDateInput).first()).not.toHaveValue('', { timeout: 10000 });
  }

  async verifyEndDateNotEmpty() {
    await expect(this.page.locator(this.endDateInput).first()).not.toHaveValue('', { timeout: 10000 });
  }

  async verifyStartDateValue(expectedValue) {
    await expect(this.page.locator(this.startDateInput).first()).toHaveValue(expectedValue, { timeout: 10000 });
  }

  async verifyEndDateValue(expectedValue) {
    await expect(this.page.locator(this.endDateInput).first()).toHaveValue(expectedValue, { timeout: 10000 });
  }

  async verifySubmitButtonVisible() {
    await expect(this.page.getByRole('button', { name: /submit|apply/i })).toBeVisible({ timeout: 10000 });
  }

  async verifySubmitButtonEnabled() {
    await expect(this.page.getByRole('button', { name: /submit|apply/i })).toBeEnabled({ timeout: 10000 });
  }

  async verifyDatesInDifferentMonths() {
    const startVal = await this.getStartDateValue();
    const endVal = await this.getEndDateValue();
    const startMonth = startVal.split('-')[1];
    const endMonth = endVal.split('-')[1];
    expect(startMonth).not.toBe(endMonth);
  }

  async verifySelectedDateHighlighted() {
    const selectedDate = this.page.locator('.selected, [aria-selected="true"], .zp-selectedDate');
    await expect(selectedDate.first()).toBeVisible();
  }

  async enterDescription(description) {
    await this.page.locator(`${this.reasonContainer} textarea, ${this.reasonContainer} input`).first().fill(description);
  }

  async verifyValidationError() {
    const errorMessage = this.page.locator('.error, [role="alert"], .zp-errorMsg');
    await expect(errorMessage.first()).toBeVisible({ timeout: 10000 });
  }

  async clickLeaveTypeDropdown() {
    await this.page.getByText('Select').click();
    await this.page.waitForTimeout(500);
  }

  async selectOption(option) {
    await this.page.getByText(option).click();
    await this.page.waitForTimeout(500);
  }

  async verifyLeaveTypeDisplayed(leaveType) {
    await expect(this.page.getByText(leaveType)).toBeVisible();
  }

  async clickLeaveMenu() {
    await this.page.getByRole('link', { name: 'Leave' }).click();
    await this.page.waitForLoadState('load');
  }

  async verifyOnLeavePage() {
    await expect(this.page).toHaveURL(/leave/i, { timeout: 15000 });
  }

  // Private helper
  async #selectDateFromCalendar(dateStr) {
    const [day] = dateStr.split('-');
    const dayNum = parseInt(day);
    await this.page.waitForTimeout(200);
    const dayCell = this.page.getByRole('gridcell', { name: String(dayNum) }).first();
    const span = dayCell.locator('span').first();
    if (await span.count() > 0) {
      await span.click();
    } else {
      await dayCell.click();
    }
    await this.page.waitForTimeout(400);
  }
}
