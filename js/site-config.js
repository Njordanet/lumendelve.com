/**
 * Lumendelve — Centralized Site Configuration
 *
 * IMPORTANT (Discord Invite Expiration):
 * The current Discord invite URL below (`https://discord.gg/JygmYR4Qb`) is a
 * 30-day invite created on 2026-12-24 (expires 2027-01-23). Swap this single
 * value for a permanent, non-expiring server invite as soon as one is ready
 * (and update subpage links in /wiki/, /releases/, /support/, /privacy/, /terms/).
 */
(function (global) {
  'use strict';

  var SITE_CONFIG = {
    siteName: 'Lumendelve',
    siteUrl: 'https://lumendelve.com',
    // Expires 30 days from 2026-12-24 (2027-01-23) — replace with permanent invite when ready.
    discordInviteUrl: 'https://discord.gg/JygmYR4Qb',
    supportEmail: 'dev@njorda.net',
    releaseStatus: 'Coming Soon',
    platforms: ['iOS', 'Android', 'macOS', 'Windows'],
    latestVersion: 'v0.104.5',
    releaseCount: 202,
    codexEntries: '6,085',
    routes: {
      wiki: 'wiki/',
      releases: 'releases/',
      support: 'support/',
      privacy: 'privacy/',
      terms: 'terms/',
      accountDeletion: 'account-deletion/'
    }
  };

  global.SITE_CONFIG = Object.freeze(SITE_CONFIG);
})(window);
