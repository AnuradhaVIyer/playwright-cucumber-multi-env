// src/pages/home.page.ts
import { Page, Locator } from 'playwright';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
    // Locators for key elements on the homepage
    private readonly destinationInput: Locator;
    private readonly checkInDateInput: Locator;
    private readonly checkOutDateInput: Locator;
    private readonly searchButton: Locator;

    constructor(page: Page) {
        super(page); // Call the constructor of the parent class (BasePage)
        this.destinationInput = page.getByPlaceholder('Destination, landmark, hotel');
        this.checkInDateInput = page.getByLabel('Check-in Date');
        this.checkOutDateInput = page.getByLabel('Check-out Date');
        this.searchButton = page.getByRole('button', { name: 'Find Hotels' });
    }

    /**
     * Enters the destination into the search bar.
     * @param location The name of the destination.
     */
    async enterDestination(location: string): Promise<void> {
        await this.destinationInput.fill(location);
    }

    /**
     * Selects the check-in and check-out dates.
     * @param checkInDate The check-in date (e.g., '10/25/2025').
     * @param checkOutDate The check-out date (e.g., '10/30/2025').
     */
    async selectDates(checkInDate: string, checkOutDate: string): Promise<void> {
        await this.checkInDateInput.fill(checkInDate);
        await this.checkOutDateInput.fill(checkOutDate);
    }

    /**
     * Clicks the search button to initiate the hotel search.
     */
    async clickSearch(): Promise<void> {
        await this.searchButton.click();
    }
}