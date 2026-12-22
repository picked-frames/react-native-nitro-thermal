/**
 * Thermal state of the device.
 *
 * - `nominal`  – No thermal issues; the device is running normally.
 * - `fair`     – Slightly elevated temperature; performance may begin to be throttled.
 * - `serious`  – High temperature; the system is actively throttling performance.
 * - `critical` – Very high temperature; the system may shut down if it gets hotter.
 * - `unknown`  – The thermal state could not be determined.
 */
export type ThermalState = 'nominal' | 'fair' | 'serious' | 'critical' | 'unknown'
