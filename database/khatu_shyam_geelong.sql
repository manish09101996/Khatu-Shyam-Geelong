-- =====================================================================
-- Khatu Shyam Geelong - Cultural and Educational Society, Australia
-- Complete MySQL / MariaDB Schema & Verified Seed Data
-- Compatible with XAMPP phpMyAdmin, MySQL 8+, and MariaDB 10.4+
-- Generated: 2027-01-02 (Australia/Melbourne)
-- =====================================================================

CREATE DATABASE IF NOT EXISTS `khatu_shyam_geelong` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `khatu_shyam_geelong`;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS `users` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `role` varchar(32) NOT NULL DEFAULT 'staff',
  `phone` varchar(40) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text,
  `payload` longtext NOT NULL,
  `last_activity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint unsigned NOT NULL,
  `reserved_at` int unsigned DEFAULT NULL,
  `available_at` int unsigned NOT NULL,
  `created_at` int unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `failed_jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `personal_access_tokens` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint unsigned NOT NULL,
  `name` text NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `site_settings` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `key` varchar(100) NOT NULL,
  `value` text,
  `group` varchar(50) NOT NULL DEFAULT 'general',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `site_settings_key_unique` (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `home_banners` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `eyebrow_en` varchar(255) DEFAULT NULL,
  `eyebrow_hi` varchar(255) DEFAULT NULL,
  `heading_en` varchar(255) NOT NULL,
  `heading_hi` varchar(255) DEFAULT NULL,
  `subheading_en` text,
  `subheading_hi` text,
  `hindi_verse` varchar(255) DEFAULT NULL,
  `image_url` varchar(255) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `sort_order` int unsigned NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `page_blocks` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `page_slug` varchar(80) NOT NULL,
  `section_key` varchar(80) NOT NULL,
  `title_en` varchar(255) NOT NULL,
  `title_hi` varchar(255) DEFAULT NULL,
  `body_en` longtext NOT NULL,
  `body_hi` longtext,
  `image_url` varchar(255) DEFAULT NULL,
  `cta_label` varchar(120) DEFAULT NULL,
  `cta_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `page_blocks_page_slug_section_key_unique` (`page_slug`,`section_key`),
  KEY `page_blocks_page_slug_index` (`page_slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `announcements` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title_en` varchar(255) NOT NULL,
  `title_hi` varchar(255) DEFAULT NULL,
  `message_en` text NOT NULL,
  `message_hi` text,
  `link_url` varchar(255) DEFAULT NULL,
  `link_label` varchar(100) DEFAULT NULL,
  `priority` varchar(20) NOT NULL DEFAULT 'info',
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `starts_at` datetime DEFAULT NULL,
  `ends_at` datetime DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `temple_timings` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `category` varchar(40) NOT NULL,
  `title_en` varchar(255) NOT NULL,
  `title_hi` varchar(255) DEFAULT NULL,
  `day_label` varchar(120) NOT NULL,
  `time_label` varchar(160) NOT NULL,
  `notes` text,
  `is_placeholder` tinyint(1) NOT NULL DEFAULT 0,
  `sort_order` int unsigned NOT NULL DEFAULT 1,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `temple_timings_category_index` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `events` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title_en` varchar(255) NOT NULL,
  `title_hi` varchar(255) DEFAULT NULL,
  `slug` varchar(255) NOT NULL,
  `category` varchar(80) NOT NULL DEFAULT 'Festival',
  `event_date` date NOT NULL,
  `start_time` varchar(20) NOT NULL DEFAULT '18:00',
  `end_time` varchar(20) DEFAULT NULL,
  `timezone` varchar(60) NOT NULL DEFAULT 'Australia/Melbourne',
  `location` varchar(255) NOT NULL DEFAULT 'Geelong, Victoria (Venue TBC)',
  `is_location_tbc` tinyint(1) NOT NULL DEFAULT 1,
  `short_description_en` text NOT NULL,
  `short_description_hi` text,
  `description_en` longtext NOT NULL,
  `description_hi` longtext,
  `image_url` varchar(255) DEFAULT NULL,
  `poster_url` varchar(255) DEFAULT NULL,
  `registration_open` tinyint(1) NOT NULL DEFAULT 1,
  `max_capacity` int unsigned DEFAULT NULL,
  `is_featured` tinyint(1) NOT NULL DEFAULT 0,
  `is_published` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `events_slug_unique` (`slug`),
  KEY `events_event_date_index` (`event_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `event_registrations` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `event_id` bigint unsigned NOT NULL,
  `full_name` varchar(150) NOT NULL,
  `email` varchar(190) NOT NULL,
  `phone` varchar(40) DEFAULT NULL,
  `attendees_count` smallint unsigned NOT NULL DEFAULT 1,
  `notes` text,
  `status` varchar(30) NOT NULL DEFAULT 'confirmed',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `event_registrations_event_id_foreign` (`event_id`),
  CONSTRAINT `event_registrations_event_id_foreign` FOREIGN KEY (`event_id`) REFERENCES `events` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `programs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title_en` varchar(255) NOT NULL,
  `title_hi` varchar(255) DEFAULT NULL,
  `slug` varchar(255) NOT NULL,
  `category` varchar(80) NOT NULL DEFAULT 'Culture',
  `schedule_label` varchar(150) NOT NULL DEFAULT 'Proposed - Schedule TBC',
  `audience` varchar(120) NOT NULL DEFAULT 'All Ages',
  `summary_en` text NOT NULL,
  `summary_hi` text,
  `description_en` longtext NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `status` varchar(30) NOT NULL DEFAULT 'proposed',
  `sort_order` int unsigned NOT NULL DEFAULT 1,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `programs_slug_unique` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `gallery_items` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title_en` varchar(255) NOT NULL,
  `title_hi` varchar(255) DEFAULT NULL,
  `category` varchar(40) NOT NULL,
  `media_type` varchar(20) NOT NULL DEFAULT 'image',
  `media_url` varchar(255) NOT NULL,
  `thumbnail_url` varchar(255) DEFAULT NULL,
  `caption` text,
  `sort_order` int unsigned NOT NULL DEFAULT 1,
  `is_featured` tinyint(1) NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `gallery_items_category_index` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `donations` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `receipt_number` varchar(60) NOT NULL,
  `donor_name` varchar(150) NOT NULL,
  `donor_email` varchar(190) NOT NULL,
  `donor_phone` varchar(40) DEFAULT NULL,
  `amount_aud` decimal(10,2) NOT NULL,
  `frequency` varchar(20) NOT NULL DEFAULT 'one_time',
  `purpose` varchar(120) NOT NULL DEFAULT 'General Temple & Community Fund',
  `payment_provider` varchar(30) NOT NULL DEFAULT 'pledge',
  `payment_status` varchar(30) NOT NULL DEFAULT 'pending',
  `transaction_ref` varchar(190) DEFAULT NULL,
  `message` text,
  `is_anonymous` tinyint(1) NOT NULL DEFAULT 0,
  `receipt_sent_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `donations_receipt_number_unique` (`receipt_number`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `members` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `full_name` varchar(150) NOT NULL,
  `email` varchar(190) NOT NULL,
  `phone` varchar(40) DEFAULT NULL,
  `suburb` varchar(120) DEFAULT NULL,
  `membership_type` varchar(40) NOT NULL DEFAULT 'individual',
  `family_count` smallint unsigned NOT NULL DEFAULT 1,
  `notes` text,
  `status` varchar(30) NOT NULL DEFAULT 'pending',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `volunteers` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `full_name` varchar(150) NOT NULL,
  `email` varchar(190) NOT NULL,
  `phone` varchar(40) DEFAULT NULL,
  `type` varchar(30) NOT NULL DEFAULT 'volunteer',
  `area_of_interest` varchar(160) DEFAULT NULL,
  `availability` varchar(160) DEFAULT NULL,
  `sponsorship_event` varchar(190) DEFAULT NULL,
  `notes` text,
  `status` varchar(30) NOT NULL DEFAULT 'pending',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `contact_enquiries` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `full_name` varchar(150) NOT NULL,
  `email` varchar(190) NOT NULL,
  `phone` varchar(40) DEFAULT NULL,
  `subject` varchar(190) NOT NULL,
  `message` longtext NOT NULL,
  `status` varchar(30) NOT NULL DEFAULT 'new',
  `admin_notes` text,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `newsletter_subscribers` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `email` varchar(190) NOT NULL,
  `name` varchar(150) DEFAULT NULL,
  `status` varchar(30) NOT NULL DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `newsletter_subscribers_email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================================
-- SEED DATA (Verified official contact info; no fake donations/stats)
-- =====================================================================

-- Data for table `users`
DELETE FROM `users`;
INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`, `role`, `phone`, `is_active`) VALUES (1, 'Society Administrator', 'admin@khatushyamgeelong.org.au', NULL, '$2y$12$xZLRANZN2jANTGcpuBE14e1JwpxeJcQ1yajgUOfqzvMiOcbOXZZl2', NULL, '2027-01-01 18:38:21', '2027-01-01 18:48:26', 'super_admin', NULL, 1);
INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`, `role`, `phone`, `is_active`) VALUES (2, 'Committee Coordinator', 'staff@khatushyamgeelong.org.au', NULL, '$2y$12$pNrXIQgm426uRikPvqBKFuGJtX3h7Gz97Z9xhvnIe8aSQcyMI6KEG', NULL, '2027-01-01 18:38:21', '2027-01-01 18:48:26', 'staff', NULL, 1);

-- Data for table `site_settings`
DELETE FROM `site_settings`;
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (1, 'org_name', 'Khatu Shyam Geelong – Cultural and Educational Society', 'general', '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (2, 'org_name_hi', 'खाटू श्याम जिलॉन्ग – कल्चरल एंड एजुकेशनल सोसाइटी', 'general', '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (3, 'tagline', 'Faith, Devotion & Community in Geelong, Victoria, Australia', 'general', '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (4, 'address', '240 Emmersons Road, Lovely Banks VIC 3213', 'contact', '2027-01-01 18:38:21', '2027-01-01 18:48:05');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (5, 'address_verified', 'true', 'contact', '2027-01-01 18:38:21', '2027-01-01 18:48:05');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (6, 'suburb', 'Lovely Banks, Geelong, Victoria, Australia', 'contact', '2027-01-01 18:38:21', '2027-01-01 18:48:05');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (7, 'phone', '0430 331 187', 'contact', '2027-01-01 18:38:21', '2027-01-01 18:48:05');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (8, 'whatsapp', '61430331187', 'contact', '2027-01-01 18:38:21', '2027-01-01 18:48:05');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (9, 'email', 'ishan@arklehomes.com.au', 'contact', '2027-01-01 18:38:21', '2027-01-01 18:48:05');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (10, 'google_maps_embed_url', 'https://maps.google.com/maps?q=240+Emmersons+Road,+Lovely+Banks+VIC+3213,+Australia&t=&z=15&ie=UTF8&iwloc=&output=embed', 'contact', '2027-01-01 18:38:21', '2027-01-01 18:48:05');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (11, 'youtube_live_url', '', 'media', '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (12, 'social_facebook', '', 'social', '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (13, 'social_instagram', '', 'social', '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (14, 'social_youtube', '', 'social', '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (15, 'social_whatsapp', 'https://wa.me/61430331187', 'social', '2027-01-01 18:38:21', '2027-01-01 18:48:05');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (16, 'abn_placeholder', 'ABN 70 785 503 882', 'legal', '2027-01-01 18:38:21', '2027-01-01 18:48:05');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (17, 'tax_deductible_status', 'false', 'donations', '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (18, 'donation_notice', 'Donations support spiritual, cultural, educational, and community programs. Do not assume tax-deductible status unless officially confirmed by the Society.', 'donations', '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (19, 'seo_title', 'Khatu Shyam Geelong | Cultural and Educational Society, Australia', 'seo', '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (20, 'seo_description', 'Official website of Khatu Shyam Geelong – Cultural and Educational Society. Hindu spirituality, Shri Khatu Shyam Ji devotion, temple darshan updates, events, Hindi education, and community programs in Geelong, Victoria, Australia.', 'seo', '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (21, 'ga_measurement_id', '', 'seo', '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (22, 'gsc_verification', '', 'seo', '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (23, 'timezone', 'Australia/Melbourne', 'general', '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `site_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES (24, 'currency', 'AUD', 'general', '2027-01-01 18:38:21', '2027-01-01 18:38:21');

-- Data for table `home_banners`
DELETE FROM `home_banners`;
INSERT INTO `home_banners` (`id`, `eyebrow_en`, `eyebrow_hi`, `heading_en`, `heading_hi`, `subheading_en`, `subheading_hi`, `hindi_verse`, `image_url`, `is_active`, `sort_order`, `created_at`, `updated_at`) VALUES (1, 'Welcome to Khatu Shyam Geelong', 'खाटू श्याम जिलॉन्ग में आपका स्वागत है', 'Faith, Devotion & Community', 'श्रद्धा, भक्ति और समुदाय', 'Bringing spirituality, Indian culture, education, and community together in the heart of Geelong, Australia.', 'जिलॉन्ग, ऑस्ट्रेलिया के हृदय में आध्यात्मिकता, भारतीय संस्कृति, शिक्षा और समुदाय को एक साथ लाना।', 'हारे का सहारा, बाबा श्याम हमारा।', '/images/hero-shyam-temple.jpg', 1, 1, '2027-01-01 18:38:21', '2027-01-01 18:38:21');

-- Data for table `page_blocks`
DELETE FROM `page_blocks`;
INSERT INTO `page_blocks` (`id`, `page_slug`, `section_key`, `title_en`, `title_hi`, `body_en`, `body_hi`, `image_url`, `cta_label`, `cta_url`, `created_at`, `updated_at`) VALUES (1, 'home', 'welcome', 'Welcome to Khatu Shyam Geelong', 'खाटू श्याम जिलॉन्ग में आपका स्वागत है', 'Khatu Shyam Geelong – Cultural and Educational Society is a dedicated community initiative bringing together devotion, Indian cultural heritage, education, and compassionate service in Geelong, Victoria, Australia. Guided by the timeless blessings of Shri Khatu Shyam Ji, we aim to nurture a welcoming spiritual sanctuary where families, elders, youth, and children can gather in harmony, celebrate sacred festivals, learn cultural traditions, and support one another.', 'खाटू श्याम जिलॉन्ग – कल्चरल एंड एजुकेशनल सोसाइटी जिलॉन्ग, विक्टोरिया, ऑस्ट्रेलिया में भक्ति, भारतीय सांस्कृतिक विरासत, शिक्षा और सेवा को एक साथ लाने की एक समर्पित सामुदायिक पहल है।', '/images/welcome-aarti.jpg', 'Read More', '/about', '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `page_blocks` (`id`, `page_slug`, `section_key`, `title_en`, `title_hi`, `body_en`, `body_hi`, `image_url`, `cta_label`, `cta_url`, `created_at`, `updated_at`) VALUES (2, 'home', 'deity', 'About Shri Khatu Shyam Ji', 'श्री खाटू श्याम जी के बारे में', 'Revered across India and worldwide as \'Haare Ka Sahara\' — the compassionate support of those who feel weary or defeated — Shri Khatu Shyam Ji is the divine manifestation of Barbarika, the grandson of the mighty Pandava warrior Bhima. Remembered in the Mahabharata tradition for his unmatched strength, unwavering devotion, and selfless sacrifice to uphold dharma, Barbarika was blessed by Lord Shri Krishna with His own name \'Shyam\' and the eternal promise that devotees who call upon Him with a pure heart will receive grace, courage, and peace.', '‘हारे का सहारा, बाबा श्याम हमारा’ के रूप में पूजनीय श्री खाटू श्याम जी महाबली भीम के पौत्र बर्बरीक का दिव्य स्वरूप हैं।', '/images/shyam-baba-portrait.jpg', 'Learn More', '/shri-khatu-shyam-ji', '2027-01-01 18:38:21', '2027-01-01 18:38:21');

-- Data for table `announcements`
DELETE FROM `announcements`;
INSERT INTO `announcements` (`id`, `title_en`, `title_hi`, `message_en`, `message_hi`, `link_url`, `link_label`, `priority`, `is_active`, `starts_at`, `ends_at`, `created_at`, `updated_at`) VALUES (1, 'Jai Shri Shyam', 'जय श्री श्याम', 'Visit us at 240 Emmersons Road, Lovely Banks VIC 3213. Upcoming Bhajan Sandhya and festival schedules are now open for registration.', 'हमारा पता: 240 Emmersons Road, Lovely Banks VIC 3213। आगामी भजन संध्या और उत्सवों के लिए पंजीकरण प्रारंभ है।', '/events', 'Explore Events', 'info', 1, NULL, NULL, '2027-01-01 18:38:21', '2027-01-01 18:48:26');

-- Data for table `temple_timings`
DELETE FROM `temple_timings`;
INSERT INTO `temple_timings` (`id`, `category`, `title_en`, `title_hi`, `day_label`, `time_label`, `notes`, `is_placeholder`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES (1, 'opening_hours', 'Temple Opening Hours', 'मंदिर खुलने का समय', 'Monday – Sunday', 'To Be Confirmed (editable via Admin)', 'Official opening hours will be updated once the venue schedule is finalised.', 1, 1, 1, '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `temple_timings` (`id`, `category`, `title_en`, `title_hi`, `day_label`, `time_label`, `notes`, `is_placeholder`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES (2, 'aarti', 'Morning Aarti (Mangala / Shringar)', 'प्रातः आरती (मंगला / शृंगार)', 'Daily', 'To Be Confirmed (AEST/AEDT)', 'Update this timing from Admin → Temple & Darshan.', 1, 2, 1, '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `temple_timings` (`id`, `category`, `title_en`, `title_hi`, `day_label`, `time_label`, `notes`, `is_placeholder`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES (3, 'aarti', 'Evening Aarti (Sandhya / Shayan)', 'संध्या आरती (शयन आरती)', 'Daily', 'To Be Confirmed (AEST/AEDT)', 'Evening aarti timing will be confirmed prior to regular gatherings.', 1, 3, 1, '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `temple_timings` (`id`, `category`, `title_en`, `title_hi`, `day_label`, `time_label`, `notes`, `is_placeholder`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES (4, 'darshan', 'Special Darshan & Ekadashi', 'विशेष दर्शन एवं एकादशी', 'Shukla Paksha Ekadashi & Festivals', 'Announced prior to each occasion', 'Check our Events & Festivals page or announcements bar for special darshan notices.', 1, 4, 1, '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `temple_timings` (`id`, `category`, `title_en`, `title_hi`, `day_label`, `time_label`, `notes`, `is_placeholder`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES (5, 'bhajan', 'Bhajan & Kirtan Gatherings', 'भजन एवं कीर्तन संध्या', 'Scheduled Community Gatherings', 'Dates announced via Events page', 'Families and devotees across Geelong and Victoria are warmly welcomed.', 1, 5, 1, '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `temple_timings` (`id`, `category`, `title_en`, `title_hi`, `day_label`, `time_label`, `notes`, `is_placeholder`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES (6, 'visitor_info', 'Visitor Etiquette & Guidance', 'आगंतुक दिशानिर्देश', 'All Visits', 'Modest traditional attire appreciated', 'Please remove footwear before entering the prayer hall, keep mobile phones on silent, and follow volunteer guidance.', 0, 6, 1, '2027-01-01 18:38:21', '2027-01-01 18:38:21');

-- Data for table `events`
DELETE FROM `events`;
INSERT INTO `events` (`id`, `title_en`, `title_hi`, `slug`, `category`, `event_date`, `start_time`, `end_time`, `timezone`, `location`, `is_location_tbc`, `short_description_en`, `short_description_hi`, `description_en`, `description_hi`, `image_url`, `poster_url`, `registration_open`, `max_capacity`, `is_featured`, `is_published`, `created_at`, `updated_at`) VALUES (1, 'Shri Shyam Bhajan Sandhya', 'श्री श्याम भजन संध्या', 'shri-shyam-bhajan-sandhya', 'Bhajan Sandhya', '2027-02-20', '18:00', '21:00', 'Australia/Melbourne', 'Geelong Community Venue (TBC)', 1, 'An uplifting evening of devotional hymns, collective prayer, aarti, and community prasad dedicated to Baba Shyam.', 'बाबा श्याम को समर्पित भजन, सामूहिक प्रार्थना, आरती और प्रसाद की एक पावन संध्या।', 'Join devotees from Geelong and surrounding regions for an evening filled with devotional singing, sacred aarti, and warm fellowship. Exact venue and timings will be confirmed and updated through the admin dashboard prior to the gathering.', 'जिलॉन्ग और आसपास के क्षेत्रों के भक्तों के साथ भक्ति संगीत, पावन आरती और सामुदायिक मिलन में शामिल हों।', '/images/event-bhajan-sandhya.jpg', '/images/event-bhajan-sandhya.jpg', 1, NULL, 1, 1, '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `events` (`id`, `title_en`, `title_hi`, `slug`, `category`, `event_date`, `start_time`, `end_time`, `timezone`, `location`, `is_location_tbc`, `short_description_en`, `short_description_hi`, `description_en`, `description_hi`, `image_url`, `poster_url`, `registration_open`, `max_capacity`, `is_featured`, `is_published`, `created_at`, `updated_at`) VALUES (2, 'Phalguna Mahotsav', 'फाल्गुन महोत्सव', 'phalguna-mahotsav', 'Major Festival', '2027-03-19', '10:00', '16:00', 'Australia/Melbourne', 'Geelong, Victoria (Venue TBC)', 1, 'Our annual devotional celebration honouring Shri Khatu Shyam Ji with floral shringar, Nishan procession traditions, and bhajans.', 'पुष्प शृंगार, निशान परंपरा और भजनों के साथ श्री खाटू श्याम जी का वार्षिक उत्सव।', 'Celebrating the auspicious month of Phalguna with devotion, sacred songs, cultural reflections, and family participation. Please register your interest so the committee can share confirmed venue and schedule updates.', 'श्रद्धा, भक्ति संगीत, सांस्कृतिक प्रस्तुतियों और पारिवारिक सहभागिता के साथ पावन फाल्गुन माह का उत्सव।', '/images/event-phalguna-festival.jpg', '/images/event-phalguna-festival.jpg', 1, NULL, 1, 1, '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `events` (`id`, `title_en`, `title_hi`, `slug`, `category`, `event_date`, `start_time`, `end_time`, `timezone`, `location`, `is_location_tbc`, `short_description_en`, `short_description_hi`, `description_en`, `description_hi`, `image_url`, `poster_url`, `registration_open`, `max_capacity`, `is_featured`, `is_published`, `created_at`, `updated_at`) VALUES (3, 'Ekadashi Celebrations', 'एकादशी उत्सव', 'ekadashi-celebrations', 'Ekadashi', '2027-02-04', '18:30', '20:30', 'Australia/Melbourne', 'Geelong, Victoria (Venue TBC)', 1, 'Monthly Shukla Paksha Ekadashi prayer gathering with Shyam Path, bhajans, and evening aarti.', 'श्याम पाठ, भजन और संध्या आरती के साथ मासिक शुक्ल पक्ष एकादशी सत्संग।', 'Ekadashi holds deep spiritual importance for devotees of Shri Khatu Shyam Ji. Register to receive confirmed venue details and updates for upcoming monthly gatherings.', 'श्री खाटू श्याम जी के भक्तों के लिए एकादशी का विशेष आध्यात्मिक महत्व है।', '/images/welcome-aarti.jpg', '/images/welcome-aarti.jpg', 1, NULL, 1, 1, '2027-01-01 18:38:21', '2027-01-01 18:38:21');
INSERT INTO `events` (`id`, `title_en`, `title_hi`, `slug`, `category`, `event_date`, `start_time`, `end_time`, `timezone`, `location`, `is_location_tbc`, `short_description_en`, `short_description_hi`, `description_en`, `description_hi`, `image_url`, `poster_url`, `registration_open`, `max_capacity`, `is_featured`, `is_published`, `created_at`, `updated_at`) VALUES (4, 'Holi Celebrations', 'होली उत्सव', 'holi-celebrations', 'Festival', '2027-03-22', '11:00', '14:00', 'Australia/Melbourne', 'Geelong, Victoria (Venue TBC)', 1, 'Family-friendly festival of colours with flower Holi traditions, bhajans, and cultural fellowship.', 'फूलों की होली, भजनों और सामुदायिक मिलन के साथ पारिवारिक होली उत्सव।', 'Welcome the spirit of joy, unity, and devotion with traditional music and gentle community celebrations suitable for all ages.', 'सभी आयु वर्ग के लिए पारंपरिक संगीत और भक्तिमय होली उत्सव।', '/images/event-phalguna-festival.jpg', '/images/event-phalguna-festival.jpg', 1, NULL, 0, 1, '2027-01-01 18:38:22', '2027-01-01 18:38:22');
INSERT INTO `events` (`id`, `title_en`, `title_hi`, `slug`, `category`, `event_date`, `start_time`, `end_time`, `timezone`, `location`, `is_location_tbc`, `short_description_en`, `short_description_hi`, `description_en`, `description_hi`, `image_url`, `poster_url`, `registration_open`, `max_capacity`, `is_featured`, `is_published`, `created_at`, `updated_at`) VALUES (5, 'Janmashtami Celebration', 'जन्माष्टमी महोत्सव', 'janmashtami-celebration', 'Major Festival', '2027-08-25', '17:30', '22:30', 'Australia/Melbourne', 'Geelong, Victoria (Venue TBC)', 1, 'Celebrating the divine birth of Lord Shri Krishna with devotional chanting, children\'s cultural presentations, and midnight aarti.', 'भजन-कीर्तन, बच्चों की सांस्कृतिक प्रस्तुतियों और मध्यरात्रि आरती के साथ श्रीकृष्ण जन्माष्टमी।', 'A sacred night of devotion honouring Lord Krishna with kirtan, cultural storytelling, and community prayers.', 'कीर्तन, सांस्कृतिक कथाओं और सामुदायिक प्रार्थना की पावन रात्रि।', '/images/shyam-baba-portrait.jpg', '/images/shyam-baba-portrait.jpg', 1, NULL, 0, 1, '2027-01-01 18:38:22', '2027-01-01 18:38:22');
INSERT INTO `events` (`id`, `title_en`, `title_hi`, `slug`, `category`, `event_date`, `start_time`, `end_time`, `timezone`, `location`, `is_location_tbc`, `short_description_en`, `short_description_hi`, `description_en`, `description_hi`, `image_url`, `poster_url`, `registration_open`, `max_capacity`, `is_featured`, `is_published`, `created_at`, `updated_at`) VALUES (6, 'Diwali Celebrations', 'दीपावली उत्सव', 'diwali-celebrations', 'Major Festival', '2027-10-29', '17:30', '21:30', 'Australia/Melbourne', 'Geelong, Victoria (Venue TBC)', 1, 'Festival of lights bringing together families in Geelong for Lakshmi-Ganesh pooja, diya lighting, and cultural programs.', 'लक्ष्मी-गणेश पूजन, दीप प्रज्वलन और सांस्कृतिक कार्यक्रमों के साथ दीपावली उत्सव।', 'Celebrate the triumph of light, wisdom, and harmony with community prayers, traditional decorations, and cultural fellowship.', 'प्रकाश, ज्ञान और सद्भाव के इस पर्व को परिवारों के साथ मनाएं।', '/images/welcome-aarti.jpg', '/images/welcome-aarti.jpg', 1, NULL, 0, 1, '2027-01-01 18:38:22', '2027-01-01 18:38:22');
INSERT INTO `events` (`id`, `title_en`, `title_hi`, `slug`, `category`, `event_date`, `start_time`, `end_time`, `timezone`, `location`, `is_location_tbc`, `short_description_en`, `short_description_hi`, `description_en`, `description_hi`, `image_url`, `poster_url`, `registration_open`, `max_capacity`, `is_featured`, `is_published`, `created_at`, `updated_at`) VALUES (7, 'Community Satsang & Cultural Program', 'सामुदायिक सत्संग एवं सांस्कृतिक कार्यक्रम', 'community-satsang', 'Satsang', '2027-05-15', '16:00', '18:30', 'Australia/Melbourne', 'Geelong, Victoria (Venue TBC)', 1, 'An afternoon of spiritual dialogue, collective prayers, youth cultural sharing, and afternoon tea.', 'आध्यात्मिक संवाद, सामूहिक प्रार्थना और युवा सांस्कृतिक सहभागिता।', 'Open to all families and community members wishing to connect, reflect, and share in our growing cultural circle.', 'सभी परिवारों और समुदाय के सदस्यों का हार्दिक स्वागत है।', '/images/activity-cultural-education.jpg', '/images/activity-cultural-education.jpg', 1, NULL, 0, 1, '2027-01-01 18:38:22', '2027-01-01 18:38:22');

-- Data for table `programs`
DELETE FROM `programs`;
INSERT INTO `programs` (`id`, `title_en`, `title_hi`, `slug`, `category`, `schedule_label`, `audience`, `summary_en`, `summary_hi`, `description_en`, `image_url`, `status`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES (1, 'Hindi Language Classes', 'हिंदी भाषा कक्षाएं', 'hindi-language-classes', 'Language & Heritage', 'Proposed — Schedule TBC', 'Children & Beginners', 'Engaging Hindi reading, writing, and conversational classes helping young Australians stay connected to their heritage.', 'बच्चों और शुरुआती सीखने वालों के लिए हिंदी पढ़ने, लिखने और बोलने की कक्षाएं।', 'Our proposed Hindi classes will focus on foundational Devanagari literacy, everyday vocabulary, storytelling, and respectful cultural communication in a welcoming environment.', '/images/activity-cultural-education.jpg', 'proposed', 1, 1, '2027-01-01 18:38:22', '2027-01-01 18:38:22');
INSERT INTO `programs` (`id`, `title_en`, `title_hi`, `slug`, `category`, `schedule_label`, `audience`, `summary_en`, `summary_hi`, `description_en`, `image_url`, `status`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES (2, 'Indian Cultural Education', 'भारतीय सांस्कृतिक शिक्षा', 'indian-cultural-education', 'Culture', 'Proposed — Monthly Workshops', 'Families & Youth', 'Interactive sessions exploring Indian festivals, traditions, classical music appreciation, values, and living heritage.', 'भारतीय त्योहारों, परंपराओं, संगीत और जीवन मूल्यों पर आधारित संवादात्मक सत्र।', 'Helping families understand the meaning behind sacred celebrations, rituals, and regional traditions across India.', '/images/event-phalguna-festival.jpg', 'proposed', 2, 1, '2027-01-01 18:38:22', '2027-01-01 18:38:22');
INSERT INTO `programs` (`id`, `title_en`, `title_hi`, `slug`, `category`, `schedule_label`, `audience`, `summary_en`, `summary_hi`, `description_en`, `image_url`, `status`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES (3, 'Spiritual Workshops', 'आध्यात्मिक कार्यशालाएं', 'spiritual-workshops', 'Spirituality', 'Proposed — Quarterly Sessions', 'All Ages', 'Guided reflections on the Bhagavad Gita, teachings of Shri Khatu Shyam Ji, and practical dharma for modern family life.', 'भगवद्गीता, श्री खाटू श्याम जी के संदेश और जीवन मूल्यों पर आधारित सत्र।', 'Creating peaceful spaces for enquiry, gratitude, contemplation, and timeless spiritual wisdom.', '/images/welcome-aarti.jpg', 'proposed', 3, 1, '2027-01-01 18:38:22', '2027-01-01 18:38:22');
INSERT INTO `programs` (`id`, `title_en`, `title_hi`, `slug`, `category`, `schedule_label`, `audience`, `summary_en`, `summary_hi`, `description_en`, `image_url`, `status`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES (4, 'Children\'s Cultural Activities', 'बाल सांस्कृतिक गतिविधियाँ', 'childrens-cultural-activities', 'Youth', 'Proposed — Festival Seasons', 'Ages 5–14', 'Creative arts, festival storytelling, devotional songs, and traditional crafts designed to nurture confidence and belonging.', 'बच्चों के लिए कला, उत्सव कथाएं, भजन और पारंपरिक शिल्प गतिविधियाँ।', 'Inspiring the next generation through joyful cultural participation and community friendships.', '/images/activity-cultural-education.jpg', 'proposed', 4, 1, '2027-01-01 18:38:22', '2027-01-01 18:38:22');
INSERT INTO `programs` (`id`, `title_en`, `title_hi`, `slug`, `category`, `schedule_label`, `audience`, `summary_en`, `summary_hi`, `description_en`, `image_url`, `status`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES (5, 'Yoga & Meditation', 'योग एवं ध्यान', 'yoga-and-meditation', 'Wellbeing', 'Proposed — Weekend Mornings', 'Adults & Seniors', 'Gentle community yoga, pranayama breathing, and guided mindfulness sessions promoting physical and emotional balance.', 'शारीरिक और मानसिक संतुलन के लिए सामुदायिक योग, प्राणायाम और ध्यान सत्र।', 'Rooted in traditional Indian wellness principles and accessible for beginners of all backgrounds.', '/images/hero-shyam-temple.jpg', 'proposed', 5, 1, '2027-01-01 18:38:22', '2027-01-01 18:38:22');
INSERT INTO `programs` (`id`, `title_en`, `title_hi`, `slug`, `category`, `schedule_label`, `audience`, `summary_en`, `summary_hi`, `description_en`, `image_url`, `status`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES (6, 'Religious Education & Awareness', 'धार्मिक शिक्षा एवं जागरूकता', 'religious-education', 'Spirituality', 'Proposed — Ongoing', 'Families', 'Accessible study circles introducing shlokas, prayer etiquette, and community awareness programs in English and Hindi.', 'हिंदी और अंग्रेजी में श्लोक, प्रार्थना परंपरा और सामुदायिक जागरूकता कार्यक्रम।', 'Supporting intergenerational learning and community wellbeing in an inclusive Australian setting.', '/images/event-bhajan-sandhya.jpg', 'proposed', 6, 1, '2027-01-01 18:38:22', '2027-01-01 18:38:22');

-- Data for table `gallery_items`
DELETE FROM `gallery_items`;
INSERT INTO `gallery_items` (`id`, `title_en`, `title_hi`, `category`, `media_type`, `media_url`, `thumbnail_url`, `caption`, `sort_order`, `is_featured`, `is_active`, `created_at`, `updated_at`) VALUES (1, 'Shri Khatu Shyam Ji – Divine Darshan', 'श्री खाटू श्याम जी – दिव्य दर्शन', 'deity', 'image', '/images/shyam-baba-portrait.jpg', NULL, 'Devotional artwork representing Shri Khatu Shyam Ji adorned in marigold and rose shringar.', 1, 1, 1, '2027-01-01 18:38:22', '2027-01-01 18:38:22');
INSERT INTO `gallery_items` (`id`, `title_en`, `title_hi`, `category`, `media_type`, `media_url`, `thumbnail_url`, `caption`, `sort_order`, `is_featured`, `is_active`, `created_at`, `updated_at`) VALUES (2, 'Sacred Temple Sanctuary Ambience', 'पावन मंदिर वातावरण', 'temple', 'image', '/images/hero-shyam-temple.jpg', NULL, 'Traditional temple arches, warm golden illumination, and floral devotion.', 2, 1, 1, '2027-01-01 18:38:22', '2027-01-01 18:38:22');
INSERT INTO `gallery_items` (`id`, `title_en`, `title_hi`, `category`, `media_type`, `media_url`, `thumbnail_url`, `caption`, `sort_order`, `is_featured`, `is_active`, `created_at`, `updated_at`) VALUES (3, 'Aarti Thali & Ghee Diyas', 'आरती थाली एवं दीप', 'temple', 'image', '/images/welcome-aarti.jpg', NULL, 'Evening prayers with brass lamps, incense, and fresh marigold offerings.', 3, 1, 1, '2027-01-01 18:38:22', '2027-01-01 18:38:22');
INSERT INTO `gallery_items` (`id`, `title_en`, `title_hi`, `category`, `media_type`, `media_url`, `thumbnail_url`, `caption`, `sort_order`, `is_featured`, `is_active`, `created_at`, `updated_at`) VALUES (4, 'Bhajan Sandhya Evening Setup', 'भजन संध्या की पावन तैयारी', 'bhajan', 'image', '/images/event-bhajan-sandhya.jpg', NULL, 'Traditional harmonium, tabla, and marigold garlands prepared for devotional singing.', 4, 1, 1, '2027-01-01 18:38:22', '2027-01-01 18:38:22');
INSERT INTO `gallery_items` (`id`, `title_en`, `title_hi`, `category`, `media_type`, `media_url`, `thumbnail_url`, `caption`, `sort_order`, `is_featured`, `is_active`, `created_at`, `updated_at`) VALUES (5, 'Phalguna Mahotsav Decor', 'फाल्गुन महोत्सव सज्जा', 'celebrations', 'image', '/images/event-phalguna-festival.jpg', NULL, 'Maroon and gold Nishan flags with floral torans celebrating sacred traditions.', 5, 1, 1, '2027-01-01 18:38:22', '2027-01-01 18:38:22');
INSERT INTO `gallery_items` (`id`, `title_en`, `title_hi`, `category`, `media_type`, `media_url`, `thumbnail_url`, `caption`, `sort_order`, `is_featured`, `is_active`, `created_at`, `updated_at`) VALUES (6, 'Cultural & Educational Heritage', 'सांस्कृतिक एवं शैक्षिक विरासत', 'cultural', 'image', '/images/activity-cultural-education.jpg', NULL, 'Nurturing Hindi literacy, spiritual study, and Indian cultural values in Geelong.', 6, 1, 1, '2027-01-01 18:38:22', '2027-01-01 18:38:22');

SET FOREIGN_KEY_CHECKS = 1;
