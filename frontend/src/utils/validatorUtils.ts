/**
 * Utility functions for form field validators
 */

/**
 * Validates if the value is not an empty string
 */
export const required = (message: string) =>
  (value: string) => !value.trim() ? message : undefined;

/**
 * Validates if the value is greater than zero
 */
export const greaterThanZero = (message: string) =>
  (value: string) => (!value || Number(value) <= 0) ? message : undefined;

/**
 * Validates if the date is a past date or today
 */
export const pastDayOrToday = (message: string) =>
  (value: string) => (!value || new Date(value) > new Date()) ? message : undefined;