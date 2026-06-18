/**
 * API endpoint configuration.
 *
 * Returned from:
 * GET /config
 */
export interface ApiEndpoints {
  /**
   * Config endpoint.
   */
  config: string;

  /**
   * Devices endpoint.
   *
   */
  devices: string;

  /**
   * SSE endpoint.
   *
   */
  events: string;

  /**
   * Order endpoint.
   *
   */
  order: string;
}

/**
 * Runtime application configuration.
 *
 * Returned from:
 * GET https://mock-api.assessment.sfsdm.org/config
 */
export interface AppConfig {
  /**
   * Supported UI languages.
   *
   * Example:
   * ["de", "en"]
   */
  availableLanguages: string[];

  /**
   * Environment identifier.
   *
   * Example:
   * test
   * quality
   * production
   */
  environment: string;

  /**
   * Environment color.
   *
   * Example:
   * blue
   * orange
   * red
   */
  environmentColour: string;

  /**
   * Display label.
   *
   * Example:
   * [TEST]
   * [QUAL]
   * [PROD]
   */
  environmentName: string;

  /**
   * Dynamic API endpoints.
   */
  endpoints: ApiEndpoints;
}
