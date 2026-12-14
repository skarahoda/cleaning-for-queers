# SEO audit fixes

**Pending deployment.** Public access to cleaningforqueers.ca is blocked by DNS and HTTPS errors. A PostHog project and a Search Console property are unavailable in this workspace.

- Measure completed quote requests per organic landing session on `/` and `/services`. Attribute a successful request to its landing session and count at most one success per session. Verify the successful submission event and exclude staff and test traffic before using the rate.
- Compare Google Search Console clicks, impressions and click-through rate for both landing pages. Check that the sitemap and four public URLs are accessible and that URL Inspection reports the expected canonicals.
- Use 14 complete pre-release days as a baseline when comparable data exists. If the site had no public traffic, start measuring at launch. Review after 7, 14 and 28 complete days in America/Toronto, starting the day after the verified release.
