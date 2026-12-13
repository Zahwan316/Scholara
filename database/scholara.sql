/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.20-13.0.2-MariaDB, for Linux (x86_64)
--
-- Host: localhost    Database: scholara
-- ------------------------------------------------------
-- Server version	13.0.2-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*M!100616 SET @OLD_NOTE_VERBOSITY=@@NOTE_VERBOSITY, NOTE_VERBOSITY=0 */;

--
-- Table structure for table `cache`
--

DROP TABLE IF EXISTS `cache`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cache`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `cache` WRITE;
/*!40000 ALTER TABLE `cache` DISABLE KEYS */;
INSERT INTO `cache` VALUES
('5c785c036466adea360111aa28563bfd556b5fba','i:1;',1797160011),
('5c785c036466adea360111aa28563bfd556b5fba:timer','i:1797160011;',1797160011);
/*!40000 ALTER TABLE `cache` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `cache_locks`
--

DROP TABLE IF EXISTS `cache_locks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cache_locks`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `cache_locks` WRITE;
/*!40000 ALTER TABLE `cache_locks` DISABLE KEYS */;
/*!40000 ALTER TABLE `cache_locks` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `failed_jobs`
--

DROP TABLE IF EXISTS `failed_jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `failed_jobs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `failed_jobs`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `failed_jobs` WRITE;
/*!40000 ALTER TABLE `failed_jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `failed_jobs` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `job_batches`
--

DROP TABLE IF EXISTS `job_batches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_batches`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `job_batches` WRITE;
/*!40000 ALTER TABLE `job_batches` DISABLE KEYS */;
/*!40000 ALTER TABLE `job_batches` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `jobs`
--

DROP TABLE IF EXISTS `jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `jobs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) unsigned NOT NULL,
  `reserved_at` int(10) unsigned DEFAULT NULL,
  `available_at` int(10) unsigned NOT NULL,
  `created_at` int(10) unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jobs`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `jobs` WRITE;
/*!40000 ALTER TABLE `jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `jobs` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `kbks`
--

DROP TABLE IF EXISTS `kbks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `kbks` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `coordinator_name` varchar(255) DEFAULT NULL,
  `color_tag` varchar(20) NOT NULL DEFAULT '#7C6FF6',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `kbks`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `kbks` WRITE;
/*!40000 ALTER TABLE `kbks` DISABLE KEYS */;
INSERT INTO `kbks` VALUES
(1,'Rekayasa Perangkat Lunak','Pengembangan, pengujian, dan evolusi perangkat lunak yang andal serta mudah dipelihara.','Dr. Budi Santoso, M.Kom.','#7C6FF6','2026-12-12 01:21:37','2026-12-12 01:21:37'),
(2,'Kecerdasan Buatan','Pembelajaran mesin, pengolahan bahasa alami, visi komputer, dan sistem cerdas.','Prof. Dr. Siti Aminah, M.T.','#3B82F6','2026-12-12 01:21:37','2026-12-12 01:21:37'),
(3,'Sistem Informasi & Jaringan','Tata kelola sistem informasi, keamanan siber, infrastruktur, dan jaringan komputer.','Dr. Rina Kartika, M.Kom.','#14B8A6','2026-12-12 01:21:37','2026-12-12 01:21:37');
/*!40000 ALTER TABLE `kbks` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `lecturer_bookmarks`
--

DROP TABLE IF EXISTS `lecturer_bookmarks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `lecturer_bookmarks` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `student_id` bigint(20) unsigned NOT NULL,
  `lecturer_id` bigint(20) unsigned NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `lecturer_bookmarks_student_id_lecturer_id_unique` (`student_id`,`lecturer_id`),
  KEY `lecturer_bookmarks_lecturer_id_foreign` (`lecturer_id`),
  CONSTRAINT `lecturer_bookmarks_lecturer_id_foreign` FOREIGN KEY (`lecturer_id`) REFERENCES `lecturers` (`id`) ON DELETE CASCADE,
  CONSTRAINT `lecturer_bookmarks_student_id_foreign` FOREIGN KEY (`student_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `lecturer_bookmarks`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `lecturer_bookmarks` WRITE;
/*!40000 ALTER TABLE `lecturer_bookmarks` DISABLE KEYS */;
INSERT INTO `lecturer_bookmarks` VALUES
(1,2,1,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(2,2,2,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(3,2,5,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(4,3,3,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(5,3,5,'2026-12-12 01:21:40','2026-12-12 01:21:40');
/*!40000 ALTER TABLE `lecturer_bookmarks` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `lecturers`
--

DROP TABLE IF EXISTS `lecturers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `lecturers` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) unsigned NOT NULL,
  `kbk_id` bigint(20) unsigned DEFAULT NULL,
  `nidn` varchar(30) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `functional_position` varchar(255) NOT NULL DEFAULT 'Asisten Ahli',
  `education` text DEFAULT NULL,
  `bio` text DEFAULT NULL,
  `expertise` varchar(255) DEFAULT NULL,
  `photo_url` varchar(255) DEFAULT NULL,
  `sinta_id` varchar(40) DEFAULT NULL,
  `scholar_id` varchar(80) DEFAULT NULL,
  `sinta_score_overall` decimal(7,2) NOT NULL DEFAULT 0.00,
  `sinta_score_3yr` decimal(7,2) NOT NULL DEFAULT 0.00,
  `h_index` smallint(5) unsigned NOT NULL DEFAULT 0,
  `total_citations` int(10) unsigned NOT NULL DEFAULT 0,
  `last_synced_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `lecturers_user_id_unique` (`user_id`),
  UNIQUE KEY `lecturers_nidn_unique` (`nidn`),
  KEY `lecturers_kbk_id_foreign` (`kbk_id`),
  KEY `lecturers_sinta_id_index` (`sinta_id`),
  KEY `lecturers_scholar_id_index` (`scholar_id`),
  CONSTRAINT `lecturers_kbk_id_foreign` FOREIGN KEY (`kbk_id`) REFERENCES `kbks` (`id`) ON DELETE SET NULL,
  CONSTRAINT `lecturers_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `lecturers`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `lecturers` WRITE;
/*!40000 ALTER TABLE `lecturers` DISABLE KEYS */;
INSERT INTO `lecturers` VALUES
(1,4,1,'0412038501','Dr.','Lektor Kepala','S3 Ilmu Komputer — Institut Teknologi Bandung (2016)\nS2 Ilmu Komputer — Universitas Indonesia (2009)\nS1 Teknik Informatika — Universitas Pendidikan Indonesia (2005)','Fokus pada rekayasa perangkat lunak, arsitektur aplikasi modular, dan otomatisasi pengujian. Aktif membina tim pengembang mahasiswa serta kolaborasi industri.','Software Engineering, Clean Architecture, DevOps',NULL,'6012345','AbCdEf1234',742.50,318.40,12,486,'2026-12-09 01:21:38','2026-12-12 01:21:38','2026-12-12 01:21:38'),
(2,5,2,'0021057802','Prof. Dr.','Guru Besar','S3 Computer Science — University of Tokyo (2012)\nS2 Informatika — Institut Teknologi Bandung (2006)\nS1 Ilmu Komputer — Universitas Pendidikan Indonesia (2003)','Meneliti penerapan deep learning untuk pertanian presisi, klasifikasi citra medis, dan sistem cerdas yang dapat dijelaskan (explainable AI).','Deep Learning, Computer Vision, Smart Agriculture',NULL,'6019876','JkLmNo5678',1120.80,502.70,21,1240,'2026-11-22 01:21:39','2026-12-12 01:21:39','2026-12-12 01:21:39'),
(3,6,3,'0315098703','Dr.','Lektor','S3 Teknik Informatika — Institut Teknologi Sepuluh Nopember (2019)\nS2 Ilmu Komputer — Universitas Indonesia (2011)\nS1 Sistem Informasi — Universitas Pendidikan Indonesia (2008)','Mengembangkan penelitian keamanan jaringan kampus, segmentasi trafik, dan monitoring infrastruktur berbasis IoT.','Network Security, Zero Trust, IoT Infrastructure',NULL,'6023456','PqRsTu9012',588.20,276.50,9,312,'2026-10-31 01:21:39','2026-12-12 01:21:39','2026-12-12 01:21:39'),
(4,7,1,'0508119004',NULL,'Asisten Ahli','S2 Ilmu Komputer — Universitas Pendidikan Indonesia (2017)\nS1 Teknik Informatika — Universitas Pendidikan Indonesia (2013)','Berfokus pada pengembangan aplikasi mobile, perancangan pengalaman pengguna, dan pendampingan digitalisasi UMKM.','Mobile Development, UI/UX, Digitalisasi UMKM',NULL,'6034567','VwXyZa3456',221.40,180.20,4,96,'2026-10-18 01:21:39','2026-12-12 01:21:39','2026-12-12 01:21:39'),
(5,8,2,'0612078805','Dr.','Lektor Kepala','S3 Computational Linguistics — Universiteit van Amsterdam (2018)\nS2 Computer Science — Universitas Gadjah Mada (2010)\nS1 Ilmu Komputer — Universitas Pendidikan Indonesia (2007)','Meneliti pemrosesan bahasa alami untuk bahasa Indonesia, chatbot akademik, deteksi plagiarisme, dan evaluasi model bahasa besar.','Natural Language Processing, Large Language Models, Text Mining',NULL,'6045678','BcDeFg7890',775.50,402.30,15,731,'2026-12-12 01:22:08','2026-12-12 01:21:39','2026-12-12 01:22:08'),
(6,9,3,'0714129306',NULL,'Asisten Ahli','S2 Teknik Informatika — Institut Teknologi Bandung (2020)\nS1 Teknik Komputer — Universitas Pendidikan Indonesia (2016)','Mengelola laboratorium jaringan dan meneliti kinerja server web, load balancing, serta monitoring ruang server berbasis IoT.','Computer Networks, Load Balancing, IoT Monitoring',NULL,'6056789','HiJkLm2468',198.60,165.70,3,64,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40');
/*!40000 ALTER TABLE `lecturers` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `migrations` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `migrations`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `migrations` WRITE;
/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` VALUES
(1,'0001_01_01_000000_create_users_table',1),
(2,'0001_01_01_000001_create_cache_table',1),
(3,'0001_01_01_000002_create_jobs_table',1),
(4,'2026_12_12_081209_create_personal_access_tokens_table',1),
(5,'2026_12_12_090001_create_kbks_table',1),
(6,'2026_12_12_090002_create_lecturers_table',1),
(7,'2026_12_12_090003_create_publications_table',1),
(8,'2026_12_12_090004_create_researches_table',1),
(9,'2026_12_12_090005_create_thesis_topics_table',1),
(10,'2026_12_12_090006_create_topic_applications_table',1),
(11,'2026_12_12_090007_create_research_news_table',1),
(12,'2026_12_12_090008_create_lecturer_bookmarks_table',1),
(13,'2026_12_12_090009_create_sync_logs_table',1);
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `password_reset_tokens`
--

DROP TABLE IF EXISTS `password_reset_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `password_reset_tokens`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `password_reset_tokens` WRITE;
/*!40000 ALTER TABLE `password_reset_tokens` DISABLE KEYS */;
/*!40000 ALTER TABLE `password_reset_tokens` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `personal_access_tokens`
--

DROP TABLE IF EXISTS `personal_access_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) unsigned NOT NULL,
  `name` text NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  KEY `personal_access_tokens_expires_at_index` (`expires_at`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `personal_access_tokens`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `personal_access_tokens` WRITE;
/*!40000 ALTER TABLE `personal_access_tokens` DISABLE KEYS */;
INSERT INTO `personal_access_tokens` VALUES
(3,'App\\Models\\User',1,'scholara-spa','0514b837c55c9924ac9f184ebaeff468ff0df8e0865c8d5e0885802dbfa326fa','[\"*\"]','2026-12-13 04:05:52',NULL,'2026-12-13 04:05:51','2026-12-13 04:05:52');
/*!40000 ALTER TABLE `personal_access_tokens` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `publications`
--

DROP TABLE IF EXISTS `publications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `publications` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `lecturer_id` bigint(20) unsigned NOT NULL,
  `title` varchar(255) NOT NULL,
  `year` smallint(5) unsigned NOT NULL,
  `venue` varchar(255) NOT NULL,
  `citations` int(10) unsigned NOT NULL DEFAULT 0,
  `source` enum('sinta','scholar','manual') NOT NULL DEFAULT 'manual',
  `link` text DEFAULT NULL,
  `sinta_tier` tinyint(3) unsigned DEFAULT NULL,
  `is_scopus` tinyint(1) NOT NULL DEFAULT 0,
  `is_featured` tinyint(1) NOT NULL DEFAULT 0,
  `external_id` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `publications_lecturer_id_foreign` (`lecturer_id`),
  KEY `publications_year_index` (`year`),
  KEY `publications_source_index` (`source`),
  CONSTRAINT `publications_lecturer_id_foreign` FOREIGN KEY (`lecturer_id`) REFERENCES `lecturers` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=30 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `publications`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `publications` WRITE;
/*!40000 ALTER TABLE `publications` DISABLE KEYS */;
INSERT INTO `publications` VALUES
(1,1,'Analisis Kualitas Perangkat Lunak Menggunakan Metode SonarQube pada Sistem Informasi Akademik',2024,'Jurnal Sistem Informasi (JSI)',28,'sinta','https://scholar.google.com/scholar?q=Analisis+Kualitas+Perangkat+Lunak+Menggunakan+Metode+SonarQube+pada+Sistem+Informasi+Akademik',2,0,1,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(2,1,'Penerapan Clean Architecture pada Pengembangan Aplikasi Web Modular',2023,'Jurnal Teknologi Informasi dan Ilmu Komputer (JTIIK)',34,'scholar','https://scholar.google.com/scholar?q=Penerapan+Clean+Architecture+pada+Pengembangan+Aplikasi+Web+Modular',2,0,1,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(3,1,'Pengujian Otomatis REST API dengan Pendekatan Behavior-Driven Development',2025,'International Journal of Software Engineering',12,'scholar','https://scholar.google.com/scholar?q=Pengujian+Otomatis+REST+API+dengan+Pendekatan+Behavior-Driven+Development',1,1,0,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(4,1,'Refactoring Berbasis Code Smell untuk Meningkatkan Maintainability Aplikasi Laravel',2022,'Jurnal Edukasi dan Penelitian Informatika',19,'sinta','https://scholar.google.com/scholar?q=Refactoring+Berbasis+Code+Smell+untuk+Meningkatkan+Maintainability+Aplikasi+Laravel',3,0,0,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(5,1,'Model DevOps untuk Percepatan Rilis Perangkat Lunak di Lingkungan Pendidikan',2026,'Jurnal RESTI',4,'sinta','https://scholar.google.com/scholar?q=Model+DevOps+untuk+Percepatan+Rilis+Perangkat+Lunak+di+Lingkungan+Pendidikan',2,0,0,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(6,2,'Deteksi Dini Penyakit Daun Padi Menggunakan Convolutional Neural Network',2024,'IEEE Access',86,'scholar','https://scholar.google.com/scholar?q=Deteksi+Dini+Penyakit+Daun+Padi+Menggunakan+Convolutional+Neural+Network',1,1,1,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(7,2,'Optimasi Hyperparameter CNN dengan Algoritma Genetika untuk Klasifikasi Citra Medis',2023,'International Journal of Intelligent Systems',64,'scholar','https://scholar.google.com/scholar?q=Optimasi+Hyperparameter+CNN+dengan+Algoritma+Genetika+untuk+Klasifikasi+Citra+Medis',1,1,1,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(8,2,'Analisis Sentimen Kebijakan Pendidikan pada Media Sosial X Menggunakan IndoBERT',2025,'Jurnal Ilmu Komputer dan Informasi',31,'sinta','https://scholar.google.com/scholar?q=Analisis+Sentimen+Kebijakan+Pendidikan+pada+Media+Sosial+X+Menggunakan+IndoBERT',2,0,0,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(9,2,'Sistem Rekomendasi Mata Kuliah Pilihan Berbasis Collaborative Filtering',2022,'Jurnal Teknologi Informasi dan Pendidikan',22,'sinta','https://scholar.google.com/scholar?q=Sistem+Rekomendasi+Mata+Kuliah+Pilihan+Berbasis+Collaborative+Filtering',2,0,0,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(10,2,'Explainable AI untuk Transparansi Model Prediksi Kelulusan Mahasiswa',2026,'Jurnal RESTI',7,'sinta','https://scholar.google.com/scholar?q=Explainable+AI+untuk+Transparansi+Model+Prediksi+Kelulusan+Mahasiswa',2,0,0,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(11,2,'Segmentasi Citra Histopatologi dengan U-Net dan Attention Gate',2021,'Computers in Biology and Medicine',118,'scholar','https://scholar.google.com/scholar?q=Segmentasi+Citra+Histopatologi+dengan+U-Net+dan+Attention+Gate',1,1,0,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(12,3,'Evaluasi Keamanan Jaringan Kampus Menggunakan Metode Penetration Testing',2023,'Jurnal Sistem Informasi dan Teknologi',17,'sinta','https://scholar.google.com/scholar?q=Evaluasi+Keamanan+Jaringan+Kampus+Menggunakan+Metode+Penetration+Testing',3,0,1,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(13,3,'Implementasi Software Defined Network pada Laboratorium Komputer',2024,'International Journal of Computer Networks',25,'scholar','https://scholar.google.com/scholar?q=Implementasi+Software+Defined+Network+pada+Laboratorium+Komputer',2,1,1,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(14,3,'Analisis Kinerja Protokol MQTT untuk Sistem Monitoring IoT',2025,'Jurnal Teknik Informatika',9,'scholar','https://scholar.google.com/scholar?q=Analisis+Kinerja+Protokol+MQTT+untuk+Sistem+Monitoring+IoT',3,0,0,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(15,3,'Klasifikasi Trafik Jaringan Menggunakan Machine Learning',2022,'Jurnal Media Informatika',14,'sinta','https://scholar.google.com/scholar?q=Klasifikasi+Trafik+Jaringan+Menggunakan+Machine+Learning',4,0,0,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(16,4,'Pengembangan Aplikasi Mobile Learning Berbasis Flutter untuk Pembelajaran Daring',2024,'Jurnal Pendidikan Teknologi Informasi',11,'sinta','https://scholar.google.com/scholar?q=Pengembangan+Aplikasi+Mobile+Learning+Berbasis+Flutter+untuk+Pembelajaran+Daring',3,0,1,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(17,4,'Perancangan UI/UX Aplikasi Koperasi Sekolah dengan Metode Design Thinking',2025,'Jurnal Desain Komunikasi Visual',5,'sinta','https://scholar.google.com/scholar?q=Perancangan+UI%2FUX+Aplikasi+Koperasi+Sekolah+dengan+Metode+Design+Thinking',4,0,0,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(18,4,'Implementasi Microservices pada Sistem Informasi Perpustakaan',2023,'Jurnal Informatika',8,'scholar','https://scholar.google.com/scholar?q=Implementasi+Microservices+pada+Sistem+Informasi+Perpustakaan',3,0,0,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(19,5,'Penerapan Natural Language Processing untuk Chatbot Layanan Akademik',2024,'International Journal of Advanced Computer Science',50,'scholar','https://scholar.google.com/scholar?q=Penerapan+Natural+Language+Processing+untuk+Chatbot+Layanan+Akademik',1,1,1,NULL,'2026-12-12 01:21:40','2026-12-12 01:22:08'),
(20,5,'Deteksi Plagiarisme Teks Bahasa Indonesia Menggunakan Sentence-BERT',2023,'Jurnal Ilmu Komputer dan Informasi',29,'sinta','https://scholar.google.com/scholar?q=Deteksi+Plagiarisme+Teks+Bahasa+Indonesia+Menggunakan+Sentence-BERT',2,0,1,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(21,5,'Prediksi Prestasi Mahasiswa Menggunakan Ensemble Learning',2025,'Jurnal RESTI',18,'sinta','https://scholar.google.com/scholar?q=Prediksi+Prestasi+Mahasiswa+Menggunakan+Ensemble+Learning',2,0,0,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(22,5,'Augmentasi Data untuk Meningkatkan Robustness Model Klasifikasi Teks',2022,'Jurnal Teknologi Informasi',13,'scholar','https://scholar.google.com/scholar?q=Augmentasi+Data+untuk+Meningkatkan+Robustness+Model+Klasifikasi+Teks',3,0,0,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(23,5,'Analisis Emosi Ulasan E-Commerce Menggunakan IndoBERT',2026,'Jurnal Sistem Informasi',3,'sinta','https://scholar.google.com/scholar?q=Analisis+Emosi+Ulasan+E-Commerce+Menggunakan+IndoBERT',2,0,0,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(24,6,'Implementasi Load Balancing pada Server Web Menggunakan Nginx',2025,'Jurnal Sistem Informasi & Jaringan',4,'manual','https://scholar.google.com/scholar?q=Implementasi+Load+Balancing+pada+Server+Web+Menggunakan+Nginx',4,0,1,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(25,6,'Monitoring Suhu dan Kelembaban Ruang Server Berbasis IoT',2024,'Jurnal Teknik Elektro',6,'sinta','https://scholar.google.com/scholar?q=Monitoring+Suhu+dan+Kelembaban+Ruang+Server+Berbasis+IoT',3,0,0,NULL,'2026-12-12 01:21:40','2026-12-12 01:21:40'),
(26,5,'Peningkatan Akurasi Klasifikasi Teks Bahasa Indonesia dengan Data Augmentasi',2025,'International Journal of Advanced Computer Science',22,'sinta','https://scholar.google.com/scholar?q=Peningkatan+Akurasi+Klasifikasi+Teks+Bahasa+Indonesia+dengan+Data+Augmentasi',2,0,0,'SINTA-5-1','2026-12-12 01:22:08','2026-12-12 01:22:08'),
(27,5,'Penerapan Retrieval-Augmented Generation untuk Asisten Akademik',2024,'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',18,'sinta','https://scholar.google.com/scholar?q=Penerapan+Retrieval-Augmented+Generation+untuk+Asisten+Akademik',3,1,0,'SINTA-5-2','2026-12-12 01:22:08','2026-12-12 01:22:08'),
(28,5,'Optimasi Hyperparameter Model Ensemble untuk Prediksi Kelulusan',2024,'Jurnal Ilmu Komputer dan Informasi',45,'scholar','https://scholar.google.com/scholar?q=Optimasi+Hyperparameter+Model+Ensemble+untuk+Prediksi+Kelulusan',2,0,0,'SCHOLAR-5-1','2026-12-12 01:22:08','2026-12-12 01:22:08'),
(29,5,'Deteksi Objek Real-Time pada Perangkat Tepi Menggunakan MobileNet-SSD',2026,'Jurnal Sistem Informasi dan Teknologi',51,'scholar','https://scholar.google.com/scholar?q=Deteksi+Objek+Real-Time+pada+Perangkat+Tepi+Menggunakan+MobileNet-SSD',3,1,0,'SCHOLAR-5-2','2026-12-12 01:22:08','2026-12-12 01:22:08');
/*!40000 ALTER TABLE `publications` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `research_news`
--

DROP TABLE IF EXISTS `research_news`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `research_news` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `author_id` bigint(20) unsigned DEFAULT NULL,
  `title` varchar(255) NOT NULL,
  `content` longtext NOT NULL,
  `category` varchar(255) NOT NULL DEFAULT 'Pengumuman',
  `published_at` date DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `research_news_author_id_foreign` (`author_id`),
  CONSTRAINT `research_news_author_id_foreign` FOREIGN KEY (`author_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `research_news`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `research_news` WRITE;
/*!40000 ALTER TABLE `research_news` DISABLE KEYS */;
INSERT INTO `research_news` VALUES
(1,1,'Pendaftaran Hibah Penelitian DRPM 2027 Dibuka','Pendaftaran hibah penelitian dan pengabdian masyarakat DRPM Kemdikbudristek tahun 2027 resmi dibuka. Dosen diharapkan menyiapkan proposal dan berkoordinasi dengan koordinator KBK masing-masing sebelum batas pengumpulan internal.','Hibah','2026-12-08','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(2,1,'Seminar Nasional Riset Informatika 2026','Program Studi Ilmu Komputer akan menyelenggarakan Seminar Nasional Riset Informatika 2026 dengan tema \"AI for Sustainable Society\". Kegiatan menghadirkan pembicara dari industri dan akademisi nasional.','Seminar','2026-12-05','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(3,1,'Dosen Ilmu Komputer Raih Best Paper di ICACSIS 2026','Tim peneliti dari KBK Kecerdasan Buatan meraih Best Paper Award pada konferensi ICACSIS 2026 untuk penelitian deteksi dini penyakit tanaman berbasis deep learning.','Prestasi','2026-11-28','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(4,1,'Batas Pengumpulan Proposal Skripsi Ganjil 2026/2027','Mahasiswa tingkat akhir diharapkan mengumpulkan proposal skripsi paling lambat 20 Desember 2026. Pastikan topik telah disetujui oleh dosen pembimbing melalui portal pengajuan minat.','Akademik','2026-12-10','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(5,1,'Workshop Penulisan Artikel Ilmiah Terindeks Scopus','Workshop penulisan artikel ilmiah akan dilaksanakan secara hybrid pada 15 Januari 2027. Peserta akan mendapatkan pendampingan struktur artikel, pemilihan jurnal, dan strategi respons reviewer.','Workshop','2026-11-20','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(6,1,'Kerja Sama Riset dengan Universitas di Jepang','Prodi Ilmu Komputer menjalin kerja sama riset bidang computer vision dan smart agriculture dengan universitas mitra di Jepang. Peluang mobilitas dosen dan mahasiswa akan diumumkan pada semester berikutnya.','Kerja Sama','2026-11-12','2026-12-12 01:21:40','2026-12-12 01:21:40');
/*!40000 ALTER TABLE `research_news` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `researches`
--

DROP TABLE IF EXISTS `researches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `researches` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `lecturer_id` bigint(20) unsigned NOT NULL,
  `title` varchar(255) NOT NULL,
  `type` enum('penelitian','abdimas') NOT NULL DEFAULT 'penelitian',
  `funding_source` varchar(255) DEFAULT NULL,
  `year` smallint(5) unsigned NOT NULL,
  `role` varchar(255) NOT NULL DEFAULT 'Ketua',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `researches_lecturer_id_foreign` (`lecturer_id`),
  KEY `researches_type_index` (`type`),
  CONSTRAINT `researches_lecturer_id_foreign` FOREIGN KEY (`lecturer_id`) REFERENCES `lecturers` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `researches`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `researches` WRITE;
/*!40000 ALTER TABLE `researches` DISABLE KEYS */;
INSERT INTO `researches` VALUES
(1,1,'Pengembangan Framework Pengujian Otomatis Aplikasi Web Berbasis AI','penelitian','Hibah Penelitian Internal UPI',2025,'Ketua','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(2,1,'Pelatihan DevOps untuk Guru SMK di Jawa Barat','abdimas','DRPM Kemdikbudristek',2024,'Ketua','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(3,2,'Model Deteksi Dini Hama Tanaman Berbasis Deep Learning','penelitian','Hibah Penelitian Dasar Unggulan',2025,'Ketua','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(4,2,'Implementasi Smart Farming di Desa Cibiru','abdimas','Program Kemitraan Masyarakat',2024,'Anggota','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(5,3,'Optimasi Keamanan Jaringan Kampus Berbasis Zero Trust','penelitian','Hibah Penelitian Internal UPI',2024,'Ketua','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(6,3,'Pelatihan Keamanan Digital untuk Perangkat Desa','abdimas','DRPM Kemdikbudristek',2025,'Ketua','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(7,4,'Aplikasi Digitalisasi UMKM Berbasis Web dan Mobile','abdimas','Hibah Abdimas Terpadu',2025,'Ketua','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(8,5,'Chatbot Akademik Multibahasa Berbasis Large Language Model','penelitian','Hibah Kompetitif Nasional',2026,'Ketua','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(9,5,'Pengembangan Korpus Bahasa Indonesia untuk Evaluasi Model Bahasa','penelitian','Kerja Sama Internasional',2024,'Anggota','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(10,6,'Sistem Monitoring Infrastruktur Jaringan Berbasis IoT','penelitian','Hibah Penelitian Internal UPI',2024,'Anggota','2026-12-12 01:21:40','2026-12-12 01:21:40');
/*!40000 ALTER TABLE `researches` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `sessions`
--

DROP TABLE IF EXISTS `sessions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) unsigned DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sessions`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `sessions` WRITE;
/*!40000 ALTER TABLE `sessions` DISABLE KEYS */;
/*!40000 ALTER TABLE `sessions` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `sync_logs`
--

DROP TABLE IF EXISTS `sync_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `sync_logs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `lecturer_id` bigint(20) unsigned DEFAULT NULL,
  `lecturer_name` varchar(255) NOT NULL,
  `source` enum('sinta','scholar','both') NOT NULL DEFAULT 'both',
  `status` enum('success','error') NOT NULL DEFAULT 'success',
  `message` text DEFAULT NULL,
  `publications_added` smallint(5) unsigned NOT NULL DEFAULT 0,
  `publications_updated` smallint(5) unsigned NOT NULL DEFAULT 0,
  `triggered_by` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `sync_logs_lecturer_id_foreign` (`lecturer_id`),
  KEY `sync_logs_status_index` (`status`),
  CONSTRAINT `sync_logs_lecturer_id_foreign` FOREIGN KEY (`lecturer_id`) REFERENCES `lecturers` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sync_logs`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `sync_logs` WRITE;
/*!40000 ALTER TABLE `sync_logs` DISABLE KEYS */;
INSERT INTO `sync_logs` VALUES
(1,1,'Dr. Budi Santoso, M.Kom.','both','success','3 publikasi baru • 2 publikasi diperbarui',3,2,'Dr. Budi Santoso, M.Kom.','2026-12-10 01:21:40','2026-12-10 01:21:40'),
(2,5,'Dr. Dewi Lestari, M.Sc.','both','success','2 publikasi baru • 4 publikasi diperbarui',2,4,'Dr. Budi Santoso, M.Kom.','2026-12-07 01:21:40','2026-12-07 01:21:40'),
(3,2,'Prof. Dr. Siti Aminah, M.T.','both','success','1 publikasi baru • 3 publikasi diperbarui',1,3,'Admin Prodi','2026-11-23 01:21:40','2026-11-23 01:21:40'),
(4,3,'Dr. Rina Kartika, M.Kom.','sinta','error','SINTA: koneksi timeout setelah 12 detik. Data cache lama dipertahankan.',0,0,'Admin Prodi','2026-11-02 01:21:40','2026-11-02 01:21:40'),
(5,4,'Ahmad Fauzi, M.Kom.','both','success','2 publikasi baru • 1 publikasi diperbarui',2,1,'Admin Prodi','2026-10-19 01:21:40','2026-10-19 01:21:40'),
(6,1,'Dr. Budi Santoso, M.Kom.','both','success','4 publikasi baru • 1 publikasi diperbarui',4,1,'Dr. Budi Santoso, M.Kom.','2026-12-06 01:21:40','2026-12-06 01:21:40'),
(7,6,'Rizky Pratama, M.T.','sinta','error','SCHOLAR: ID Google Scholar belum diisi.',0,0,'Admin Prodi','2026-10-13 01:21:40','2026-10-13 01:21:40'),
(8,3,'Dr. Rina Kartika, M.Kom.','both','success','3 publikasi baru • 2 publikasi diperbarui',3,2,'Admin Prodi','2026-11-01 01:21:40','2026-11-01 01:21:40'),
(9,5,'Dr. Dewi Lestari, M.Sc.','both','success','4 publikasi baru • 1 publikasi diperbarui',4,1,'Admin Prodi','2026-12-12 01:22:08','2026-12-12 01:22:08');
/*!40000 ALTER TABLE `sync_logs` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `thesis_topics`
--

DROP TABLE IF EXISTS `thesis_topics`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `thesis_topics` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `lecturer_id` bigint(20) unsigned NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `quota` tinyint(3) unsigned NOT NULL DEFAULT 1,
  `status` enum('tersedia','penuh','ditutup') NOT NULL DEFAULT 'tersedia',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `thesis_topics_lecturer_id_foreign` (`lecturer_id`),
  KEY `thesis_topics_status_index` (`status`),
  CONSTRAINT `thesis_topics_lecturer_id_foreign` FOREIGN KEY (`lecturer_id`) REFERENCES `lecturers` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `thesis_topics`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `thesis_topics` WRITE;
/*!40000 ALTER TABLE `thesis_topics` DISABLE KEYS */;
INSERT INTO `thesis_topics` VALUES
(1,1,'Pengembangan Sistem Informasi Akademik Berbasis Microservices','Perancangan dan implementasi sistem informasi akademik modular menggunakan arsitektur microservices, API gateway, dan container orchestration.',3,'tersedia','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(2,1,'Otomatisasi Pengujian Perangkat Lunak Menggunakan AI','Eksplorasi pemanfaatan model bahasa besar untuk membangkitkan skenario pengujian dan mendeteksi kerentanan pada aplikasi web.',2,'tersedia','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(3,2,'Deteksi Objek Berbasis Deep Learning untuk Pertanian','Implementasi model deteksi objek real-time untuk identifikasi hama dan penyakit tanaman pada citra drone maupun kamera lapangan.',3,'tersedia','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(4,2,'Analisis Sentimen Media Sosial Berbahasa Indonesia','Pengembangan pipeline analisis sentimen untuk kebijakan publik menggunakan IndoBERT dan teknik domain adaptation.',2,'tersedia','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(5,3,'Implementasi Zero Trust Network pada Kampus','Perancangan arsitektur keamanan Zero Trust untuk lingkungan kampus dengan identitas terpusat dan segmentasi akses.',2,'tersedia','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(6,3,'Monitoring Jaringan Berbasis Machine Learning','Deteksi anomali trafik jaringan menggunakan model unsupervised learning dan visualisasi dashboard real-time.',1,'penuh','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(7,4,'Aplikasi Mobile untuk Digitalisasi UMKM','Perancangan aplikasi mobile pencatatan transaksi dan katalog produk untuk UMKM dengan pendekatan design thinking.',2,'tersedia','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(8,5,'Chatbot Akademik Berbasis Large Language Model','Pengembangan asisten virtual akademik dengan retrieval-augmented generation dan evaluasi kualitas jawaban.',3,'tersedia','2026-12-12 01:21:40','2026-12-12 01:21:40'),
(9,5,'Deteksi Plagiarisme Teks Bahasa Indonesia','Implementasi model sentence embedding untuk mendeteksi kemiripan semantik pada dokumen akademik berbahasa Indonesia.',1,'tersedia','2026-12-12 01:21:40','2026-12-12 01:21:40');
/*!40000 ALTER TABLE `thesis_topics` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `topic_applications`
--

DROP TABLE IF EXISTS `topic_applications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `topic_applications` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `topic_id` bigint(20) unsigned NOT NULL,
  `student_id` bigint(20) unsigned NOT NULL,
  `proposal_summary` text NOT NULL,
  `status` enum('menunggu','disetujui','revisi','ditolak') NOT NULL DEFAULT 'menunggu',
  `lecturer_note` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `topic_applications_topic_id_student_id_unique` (`topic_id`,`student_id`),
  KEY `topic_applications_student_id_foreign` (`student_id`),
  KEY `topic_applications_status_index` (`status`),
  CONSTRAINT `topic_applications_student_id_foreign` FOREIGN KEY (`student_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `topic_applications_topic_id_foreign` FOREIGN KEY (`topic_id`) REFERENCES `thesis_topics` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `topic_applications`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `topic_applications` WRITE;
/*!40000 ALTER TABLE `topic_applications` DISABLE KEYS */;
INSERT INTO `topic_applications` VALUES
(1,3,2,'Rencana penelitian mencakup studi literatur, perancangan model, implementasi prototipe, evaluasi, dan penyusunan laporan akhir sesuai dengan topik yang diajukan.','disetujui','Silakan lanjutkan proposal Bab 1-3 dan koordinasikan jadwal bimbingan minggu depan.','2026-11-24 01:21:40','2026-11-24 01:21:40'),
(2,1,2,'Rencana penelitian mencakup studi literatur, perancangan model, implementasi prototipe, evaluasi, dan penyusunan laporan akhir sesuai dengan topik yang diajukan.','menunggu',NULL,'2026-12-06 01:21:40','2026-12-06 01:21:40'),
(3,5,2,'Rencana penelitian mencakup studi literatur, perancangan model, implementasi prototipe, evaluasi, dan penyusunan laporan akhir sesuai dengan topik yang diajukan.','ditolak','Topik kurang sesuai dengan rekam jejak riset Anda. Silakan pertimbangkan topik monitoring jaringan.','2026-11-17 01:21:40','2026-11-17 01:21:40'),
(4,8,3,'Rencana penelitian mencakup studi literatur, perancangan model, implementasi prototipe, evaluasi, dan penyusunan laporan akhir sesuai dengan topik yang diajukan.','menunggu',NULL,'2026-12-08 01:21:40','2026-12-08 01:21:40'),
(5,4,3,'Rencana penelitian mencakup studi literatur, perancangan model, implementasi prototipe, evaluasi, dan penyusunan laporan akhir sesuai dengan topik yang diajukan.','revisi','Perjelas sumber data dan metrik evaluasi yang akan digunakan pada proposal.','2026-11-30 01:21:40','2026-11-30 01:21:40'),
(6,6,3,'Rencana penelitian mencakup studi literatur, perancangan model, implementasi prototipe, evaluasi, dan penyusunan laporan akhir sesuai dengan topik yang diajukan.','disetujui','Diterima. Mohon siapkan dataset trafik lab untuk bimbingan pertama.','2026-11-12 01:21:40','2026-11-12 01:21:40');
/*!40000 ALTER TABLE `topic_applications` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `nim` varchar(20) DEFAULT NULL,
  `role` enum('admin','dosen','mahasiswa') NOT NULL DEFAULT 'mahasiswa',
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `photo_url` varchar(255) DEFAULT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`),
  UNIQUE KEY `users_nim_unique` (`nim`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES
(1,'Admin Prodi','admin@scholara.test',NULL,'admin',1,NULL,NULL,'$2y$12$kJ2b3BOOsaFyMJccW8xEZeUgYt8NGwVzECbnMFaMBLoRDHpNun.KO',NULL,'2026-12-12 01:21:37','2026-12-13 04:03:10'),
(2,'Muhammad Zahwan Sidqi','zahwan@scholara.test','2506630','mahasiswa',1,NULL,NULL,'$2y$12$ujdZZvcPqjwOsmioSODIIeNXsUUklTE2Awv8wFLbw6F7AZ7OYQIXq',NULL,'2026-12-12 01:21:38','2026-12-13 04:03:10'),
(3,'Nadia Putri Ramadhani','nadia@scholara.test','2506612','mahasiswa',1,NULL,NULL,'$2y$12$QJsmM1pcnccpaJetE1QpaOJ5wK/wKZ5NPMXrupv4fMAqPjOqSpsIq',NULL,'2026-12-12 01:21:38','2026-12-13 04:03:10'),
(4,'Budi Santoso, M.Kom.','budi@scholara.test',NULL,'dosen',1,NULL,NULL,'$2y$12$MXcgSrepPujodYbGCdSE4eRlC8XjTQvNm2cHSMzY9NNPaKjvpBr4W',NULL,'2026-12-12 01:21:38','2026-12-13 04:03:10'),
(5,'Siti Aminah, M.T.','siti@scholara.test',NULL,'dosen',1,NULL,NULL,'$2y$12$/RXq6/8dlUKAbNSQeqCjYeT7XwicoAPvq.WTYiagAxtwluIQ7SfzK',NULL,'2026-12-12 01:21:39','2026-12-13 04:03:11'),
(6,'Rina Kartika, M.Kom.','rina@scholara.test',NULL,'dosen',1,NULL,NULL,'$2y$12$HmqjzjZy3srkuxmwGymrPutSjIMadp81y0HPaq6Go5oQPeL6Xcg4a',NULL,'2026-12-12 01:21:39','2026-12-13 04:03:11'),
(7,'Ahmad Fauzi, M.Kom.','ahmad@scholara.test',NULL,'dosen',1,NULL,NULL,'$2y$12$tTwQI.6eswpc90KwJFcHw./i/uc3hWxWKzzuze1PfbiovRxsuYX1e',NULL,'2026-12-12 01:21:39','2026-12-13 04:03:11'),
(8,'Dewi Lestari, M.Sc.','dewi@scholara.test',NULL,'dosen',1,NULL,NULL,'$2y$12$HnebdXmXfpXyXMYvDWNWNun19VD2yG3ahYplrlJvkJh.M3jdK7iES',NULL,'2026-12-12 01:21:39','2026-12-13 04:03:11'),
(9,'Rizky Pratama, M.T.','rizky@scholara.test',NULL,'dosen',1,NULL,NULL,'$2y$12$/Tk3l4rXnk4ybbZF0jgjF.JOfqeOXzeQFh0MMvMUTrGIflhaTbRim',NULL,'2026-12-12 01:21:40','2026-12-13 04:03:12');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2026-12-13 18:15:45
