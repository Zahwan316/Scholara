/*M!999999\- enable the sandbox mode */ 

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

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `scholara` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */;

USE `scholara`;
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

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `cache` WRITE;
/*!40000 ALTER TABLE `cache` DISABLE KEYS */;
/*!40000 ALTER TABLE `cache` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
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

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `cache_locks` WRITE;
/*!40000 ALTER TABLE `cache_locks` DISABLE KEYS */;
/*!40000 ALTER TABLE `cache_locks` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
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

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `failed_jobs` WRITE;
/*!40000 ALTER TABLE `failed_jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `failed_jobs` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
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

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `job_batches` WRITE;
/*!40000 ALTER TABLE `job_batches` DISABLE KEYS */;
/*!40000 ALTER TABLE `job_batches` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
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

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `jobs` WRITE;
/*!40000 ALTER TABLE `jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `jobs` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
DROP TABLE IF EXISTS `kbks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `kbks` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `study_program` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `scope` text DEFAULT NULL,
  `roadmap_image` varchar(255) DEFAULT NULL,
  `coordinator_name` varchar(255) DEFAULT NULL,
  `color_tag` varchar(20) NOT NULL DEFAULT '#7C6FF6',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `kbks` WRITE;
/*!40000 ALTER TABLE `kbks` DISABLE KEYS */;
INSERT INTO `kbks` VALUES
(1,'Rekayasa Perangkat Lunak dan Manajemen Informasi','S1 Ilmu Komputer','Rekayasa perangkat lunak, sistem informasi, tata kelola TI, dan manajemen data.','Software engineering, information systems, IT governance, data management.',NULL,'Dr. Asep Wahyudin, M.T.','#00559A','2026-12-14 04:11:38','2026-12-14 04:11:38'),
(2,'Multimedia dan Jaringan','S1 Ilmu Komputer','Multimedia, jaringan komputer, keamanan, IoT, dan komputasi layanan.','Multimedia, computer networking, security, IoT, service computing.',NULL,'Dr. Eddy Prasetyo Nugroho, M.T.','#0F766E','2026-12-14 04:11:38','2026-12-14 04:11:38'),
(3,'Kecerdasan Artifisial','S1 Ilmu Komputer','Machine learning, NLP, computer vision, data science, dan optimasi.','Machine learning, natural language processing, computer vision, data science.',NULL,'Prof. Dr. Lala Septem Riza, M.T.','#6D5BD0','2026-12-14 04:11:38','2026-12-14 04:11:38'),
(4,'Digital, Pedagogical, and Didactical','S1 Pendidikan Ilmu Komputer','Pedagogi digital, evaluasi pembelajaran, dan pendidikan ilmu komputer.','Digital pedagogy, didactics, assessment, computing education.',NULL,'Drs. H. Eka Fitrajaya Rahman, M.T.','#B45309','2026-12-14 04:11:38','2026-12-14 04:11:38'),
(5,'Smart Learning Environment','S1 Pendidikan Ilmu Komputer','Lingkungan belajar cerdas, e-learning, dan manajemen sistem informasi pendidikan.','Smart learning environment, e-learning, education information systems.',NULL,'Dr. H. Enjang Ali Nurdin, M.Kom.','#2563EB','2026-12-14 04:11:38','2026-12-14 04:11:38'),
(6,'STEAM Model for Computer Science Learning','S1 Pendidikan Ilmu Komputer','Model STEAM untuk pembelajaran ilmu komputer.','STEAM integration in computer science learning.',NULL,'Dr. Wahyudin, M.T.','#BE185D','2026-12-14 04:11:38','2026-12-14 04:11:38'),
(7,'Technology Based Learning System','S2 Pendidikan Ilmu Komputer','Sistem pembelajaran berbasis teknologi.','Technology-based learning systems and digital learning environments.',NULL,'Prof. Dr. Munir, M.IT.','#15803D','2026-12-14 04:11:38','2026-12-14 04:11:38'),
(8,'Educational Policy and ICT Education Management','S2 Pendidikan Ilmu Komputer','Kebijakan pendidikan dan manajemen pendidikan TIK.','Education policy, ICT education management, quality assurance.',NULL,'Dr. H. Enjang Ali Nurdin, M.Kom.','#475569','2026-12-14 04:11:38','2026-12-14 04:11:38');
/*!40000 ALTER TABLE `kbks` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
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

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `lecturer_bookmarks` WRITE;
/*!40000 ALTER TABLE `lecturer_bookmarks` DISABLE KEYS */;
INSERT INTO `lecturer_bookmarks` VALUES
(1,2,2,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(2,2,3,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(3,2,11,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(4,3,10,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(5,3,1,'2026-12-14 04:11:49','2026-12-14 04:11:49');
/*!40000 ALTER TABLE `lecturer_bookmarks` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
DROP TABLE IF EXISTS `lecturers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `lecturers` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) unsigned NOT NULL,
  `kbk_id` bigint(20) unsigned DEFAULT NULL,
  `study_programs` varchar(255) DEFAULT NULL,
  `nidn` varchar(30) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `functional_position` varchar(255) NOT NULL DEFAULT 'Asisten Ahli',
  `education` text DEFAULT NULL,
  `bio` text DEFAULT NULL,
  `expertise` varchar(255) DEFAULT NULL,
  `subjects` text DEFAULT NULL,
  `photo_url` varchar(255) DEFAULT NULL,
  `sinta_id` varchar(40) DEFAULT NULL,
  `scopus_id` varchar(40) DEFAULT NULL,
  `scholar_id` varchar(80) DEFAULT NULL,
  `orcid` varchar(60) DEFAULT NULL,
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
) ENGINE=InnoDB AUTO_INCREMENT=28 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `lecturers` WRITE;
/*!40000 ALTER TABLE `lecturers` DISABLE KEYS */;
INSERT INTO `lecturers` VALUES
(1,4,2,'S1 Ilmu Komputer, S2 Pendidikan Ilmu Komputer','UPI-CS-001','Prof. Dr.','Guru Besar','S3 Computer Science\nS2 Information Technology\nS1 Pendidikan Ilmu Komputer','Dosen Departemen Pendidikan Ilmu Komputer FPMIPA UPI. Bidang: ICT for Education, Multimedia.','ICT for Education, Multimedia','Multimedia, E-Learning, Teknologi Pendidikan',NULL,'5974517','56891476200','aUeztWYAAAAJ',NULL,980.40,410.20,18,1320,'2026-12-14 05:21:53','2026-12-14 04:11:40','2026-12-14 05:21:53'),
(2,5,3,'S1 Ilmu Komputer, S1 Pendidikan Ilmu Komputer, S2 Pendidikan Ilmu Komputer','UPI-CS-002','Prof. Dr.','Guru Besar','S3 Computer Science\nS2 Teknik Informatika\nS1 Pendidikan Matematika','Dosen S1 Ilmu Komputer, S1 Pendidikan Ilmu Komputer, dan S2 Pendidikan Ilmu Komputer UPI. Bidang: AI, Machine Learning, Big Data Analysis.','AI, Machine Learning, Big Data Analysis','Machine Learning, Big Data, Kecerdasan Buatan',NULL,'5975668','55243551900','VeS0axqQAAAAJ','0000-0002-5324-8208',1120.80,502.70,21,1540,'2026-12-14 05:21:53','2026-12-14 04:11:40','2026-12-14 05:21:53'),
(3,6,3,'S1 Ilmu Komputer','UPI-CS-003','Dr.','Lektor','S3 Ilmu Komputer\nS2 Informatika\nS1 Teknik Informatika','Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Natural Language Processing.','Natural Language Processing','Natural Language Processing, Text Mining',NULL,'260167','56466035300','gdw3PgAAAAJ',NULL,641.75,293.00,10,540,'2026-12-14 05:21:53','2026-12-14 04:11:40','2026-12-14 05:21:53'),
(4,7,2,'S1 Ilmu Komputer, S2 Pendidikan Ilmu Komputer','UPI-CS-004','Dr.','Lektor','S3 Ilmu Komputer\nS2 Informatika\nS1 Ilmu Komputer','Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Electronics, Security, Cryptology.','Electronics, Security, Cryptology','Keamanan Informasi, Kriptografi, Elektronika',NULL,'6143456','57188382400','L-vI5RgAAAAJ',NULL,540.80,337.96,15,426,'2026-12-14 05:21:53','2026-12-14 04:11:41','2026-12-14 05:21:53'),
(5,8,3,'S1 Ilmu Komputer, S2 Pendidikan Ilmu Komputer','UPI-CS-005','Dr.','Lektor','S3 Ilmu Komputer\nS2 Informatika\nS1 Ilmu Komputer','Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Meeting Scheduling Negotiation, Graph Coloring.','Meeting Scheduling Negotiation, Graph Coloring','Algoritma, Teori Graf, Optimasi',NULL,'5992674','57189246291','P2_NPMUAAAAJ',NULL,620.35,416.72,15,486,'2026-12-14 05:21:53','2026-12-14 04:11:41','2026-12-14 05:21:53'),
(6,9,1,'S1 Ilmu Komputer, S2 Pendidikan Ilmu Komputer','UPI-CS-006','Dr.','Lektor Kepala','S3 Ilmu Komputer\nS2 Informatika\nS1 Ilmu Komputer','Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Information System, IT Governance, Business Intelligence.','Information System, IS/IT Strategic Plan, IT/IS Governance, BI','Sistem Informasi, Tata Kelola TI, Business Intelligence',NULL,'5991982','25646715100','9wZGvEEAAAAJ',NULL,623.30,384.16,12,430,'2026-12-14 05:21:53','2026-12-14 04:11:41','2026-12-14 05:21:53'),
(7,10,1,'S1 Ilmu Komputer, S2 Pendidikan Ilmu Komputer','UPI-CS-007','Dr.','Lektor','S3 Pendidikan Ilmu Komputer\nS2 Informatika\nS1 Ilmu Komputer','Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Digital Learning Technology.','Digital Learning Technology','Teknologi Pembelajaran Digital, Media Pembelajaran',NULL,'5990962','57193141643','noUN9QIAAAAJ',NULL,739.15,293.08,12,421,'2026-12-14 05:21:53','2026-12-14 04:11:42','2026-12-14 05:21:53'),
(8,11,1,'S1 Ilmu Komputer','UPI-CS-008',NULL,'Asisten Ahli','S2 Informatika\nS1 Ilmu Komputer','Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Information System.','Information System','Sistem Informasi',NULL,NULL,NULL,NULL,NULL,603.65,431.28,16,355,'2026-12-14 05:21:53','2026-12-14 04:11:42','2026-12-14 05:21:53'),
(9,12,1,'S1 Ilmu Komputer','UPI-CS-009',NULL,'Asisten Ahli','S2 Ilmu Komputer\nS1 Ilmu Komputer','Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: KMS, Database, Information System.','KMS, Database, Information System','Basis Data, Knowledge Management System, Sistem Informasi',NULL,'5993953',NULL,NULL,NULL,548.30,389.16,16,439,'2026-12-14 05:21:53','2026-12-14 04:11:42','2026-12-14 05:21:53'),
(10,13,2,'S1 Ilmu Komputer','UPI-CS-010','Dr.','Lektor','S3 Ilmu Komputer\nS2 Teknik Elektro\nS1 Ilmu Komputer','Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Software Engineering, Computer Networking.','Software Engineering, Computer Networking','Rekayasa Perangkat Lunak, Jaringan Komputer',NULL,'5990993','57193737597','QQusQwoAAAAJ',NULL,810.60,265.32,12,571,'2026-12-14 05:21:53','2026-12-14 04:11:43','2026-12-14 05:21:53'),
(11,14,1,'S1 Ilmu Komputer','UPI-CS-011',NULL,'Lektor Kepala','S2 Informatika\nS1 Ilmu Komputer','Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Computing Education, Programming, Software Engineering, NLP.','Computing Education, Programming, SE, NLP','Pemrograman, Rekayasa Perangkat Lunak, Pendidikan Komputasi',NULL,'5974496','57193871344','61vphz0AAAAJ',NULL,575.55,246.96,11,367,'2026-12-14 05:21:53','2026-12-14 04:11:43','2026-12-14 05:21:53'),
(12,15,3,'S1 Ilmu Komputer','UPI-CS-012',NULL,'Lektor','S2 Ilmu Komputer\nS1 Ilmu Komputer','Dosen Program Studi S1 Ilmu Komputer UPI. Bidang: Computer Vision, Machine Learning.','Computer Vision, Machine Learning','Computer Vision, Machine Learning',NULL,'5994413','57189244462','R28SJKYAAAAJ','0000-0001-7971-7466',871.70,302.24,17,468,'2026-12-14 05:21:53','2026-12-14 04:11:43','2026-12-14 05:21:53'),
(13,16,4,'S1 Pendidikan Ilmu Komputer','UPI-CS-013','Drs. H. Dr.','Lektor Kepala','S3 Pendidikan Ilmu Komputer\nS2 Informatika\nS1 Pendidikan Ilmu Komputer','Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Education, Education Technology.','Education, Education Technology','Teknologi Pendidikan, Media Pembelajaran',NULL,'6038107','57192690574','QyEaS8wAAAAJ',NULL,672.15,303.48,14,414,'2026-12-14 05:21:53','2026-12-14 04:11:44','2026-12-14 05:21:53'),
(14,17,5,'S1 Pendidikan Ilmu Komputer, S2 Pendidikan Ilmu Komputer','UPI-CS-014','Dr. H.','Lektor Kepala','S3 Pendidikan\nS2 Ilmu Komputer\nS1 Pendidikan Ilmu Komputer','Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Education IS Management, E-learning.','Education IS Management, E-learning','Manajemen Sistem Informasi Pendidikan, E-Learning',NULL,'6141098','57208560608','nUQzKL4AAAAJ',NULL,860.00,437.00,14,497,'2026-12-14 05:21:53','2026-12-14 04:11:44','2026-12-14 05:21:53'),
(15,18,2,'S1 Pendidikan Ilmu Komputer, S2 Pendidikan Ilmu Komputer','UPI-CS-015','Dr.','Lektor Kepala','S3 Pendidikan Ilmu Komputer\nS2 Informatika\nS1 Pendidikan Ilmu Komputer','Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: IT of Education, Multimedia.','IT of Education, Multimedia','Multimedia Pembelajaran, TI Pendidikan',NULL,'5979725','57203080467','rrTDqQ4AAAAJ','0000-0002-0750-1292',760.80,330.40,13,690,'2026-12-14 05:21:53','2026-12-14 04:11:44','2026-12-14 05:21:53'),
(16,19,1,'S1 Pendidikan Ilmu Komputer','UPI-CS-016','Dr.','Lektor','S3 Ilmu Komputer\nS2 Informatika\nS1 Pendidikan Ilmu Komputer','Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Software Engineering, Information System, Multimedia.','Software Engineering, Information System, Multimedia','Rekayasa Perangkat Lunak, Sistem Informasi, Multimedia',NULL,'5989839','57100941542','taeQW0AAAAJ',NULL,697.30,292.96,15,438,'2026-12-14 05:21:54','2026-12-14 04:11:45','2026-12-14 05:21:54'),
(17,20,1,'S1 Pendidikan Ilmu Komputer','UPI-CS-017','Dr.','Lektor','S3 Pendidikan\nS2 Informatika\nS1 Ilmu Komputer','Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Education, Information System.','Education, Information System','Sistem Informasi, Pendidikan',NULL,'5991008','57193880372','3YFIydUAAAAJ',NULL,713.35,344.92,16,506,'2026-12-14 05:21:54','2026-12-14 04:11:45','2026-12-14 05:21:54'),
(18,21,4,'S1 Pendidikan Ilmu Komputer','UPI-CS-018','Dr.','Lektor','S3 Pendidikan\nS2 Pendidikan Ilmu Komputer\nS1 Matematika','Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: CS Education, Mathematics Education, Evaluation.','CS Education, Mathematics Education, Evaluation','Pendidikan Ilmu Komputer, Evaluasi Pembelajaran',NULL,'5981240','57190939845','hvxL7q0AAAAJ',NULL,820.65,320.88,13,516,'2026-12-14 05:21:54','2026-12-14 04:11:46','2026-12-14 05:21:54'),
(19,22,5,'S1 Pendidikan Ilmu Komputer, S2 Pendidikan Ilmu Komputer','UPI-CS-019','Dr.','Lektor','S3 Pendidikan Ilmu Komputer\nS2 Informatika\nS1 Ilmu Komputer','Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Learning Technology, Service Computing, Information System.','Learning Technology, Service Computing, IS','Teknologi Pembelajaran, Service Computing, Sistem Informasi',NULL,'5993187','57190936968','rpJd1CoAAAAJ',NULL,731.10,336.92,8,380,'2026-12-14 05:21:54','2026-12-14 04:11:46','2026-12-14 05:21:54'),
(20,23,3,'S1 Pendidikan Ilmu Komputer','UPI-CS-020',NULL,'Lektor','S2 Matematika\nS1 Matematika','Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Simulation and Modelling, Optimization, Statistics.','Simulation and Modelling, Optimization, Statistics','Simulasi dan Pemodelan, Optimasi, Statistika',NULL,'5992648','57193152181','AQOLTYAAAAJ',NULL,597.40,249.68,11,582,'2026-12-14 05:21:54','2026-12-14 04:11:46','2026-12-14 05:21:54'),
(21,24,1,'S1 Pendidikan Ilmu Komputer','UPI-CS-021','Dr.','Lektor','S3 Pendidikan Ilmu Komputer\nS2 Ilmu Komputer\nS1 Pendidikan Ilmu Komputer','Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Information System.','Information System','Sistem Informasi',NULL,'6111743','57190064976','0Ex8bLEAAAAJ',NULL,813.25,418.20,12,406,'2026-12-14 05:21:54','2026-12-14 04:11:47','2026-12-14 05:21:54'),
(22,25,3,'S1 Pendidikan Ilmu Komputer','UPI-CS-022',NULL,'Lektor','S2 Informatika\nS1 Ilmu Komputer','Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Data Science, Business Intelligence.','Data Science, Business Intelligent','Data Science, Business Intelligence',NULL,'6143243','57193714299','zn2mof4AAAAJ',NULL,771.70,380.04,14,363,'2026-12-14 05:21:54','2026-12-14 04:11:47','2026-12-14 05:21:54'),
(23,26,1,'S1 Pendidikan Ilmu Komputer','UPI-CS-023',NULL,'Asisten Ahli','S2 Informatika\nS1 Ilmu Komputer','Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Mobile Programming, Mobile Learning, Information System, Software Engineering, VR.','Mobile Programming, Mobile Learning, IS, SE, VR','Mobile Programming, Mobile Learning, VR',NULL,'6653131','57209023101','Tn7V5kEAAAAJ',NULL,736.05,403.76,9,553,'2026-12-14 05:21:54','2026-12-14 04:11:47','2026-12-14 05:21:54'),
(24,27,1,'S1 Pendidikan Ilmu Komputer','UPI-CS-024',NULL,'Lektor','S2 Informatika\nS1 Pendidikan Ilmu Komputer','Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Natural Language Interface to Database, Business Intelligence, Software Engineering.','Natural Language Interface to DB, BI, SE','Basis Data, Business Intelligence, Rekayasa Perangkat Lunak',NULL,NULL,NULL,'Ma6n600AAAAJ',NULL,857.40,424.48,9,488,'2026-12-14 05:21:54','2026-12-14 04:11:48','2026-12-14 05:21:54'),
(25,28,2,'S1 Pendidikan Ilmu Komputer','UPI-CS-025',NULL,'Asisten Ahli','S2 Desain\nS1 Desain','Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Graphic Design, Multimedia.','Graphic Design, Multimedia','Desain Grafis, Multimedia',NULL,NULL,NULL,'d2yneW4AAAAJ',NULL,620.85,336.12,18,416,'2026-12-14 05:21:54','2026-12-14 04:11:48','2026-12-14 05:21:54'),
(26,29,4,'S1 Pendidikan Ilmu Komputer','UPI-CS-026',NULL,'Asisten Ahli','S2 Pendidikan\nS1 Pendidikan Ilmu Komputer','Dosen Program Studi S1 Pendidikan Ilmu Komputer UPI. Bidang: Education, Multimedia.','Education, Multimedia','Pendidikan, Multimedia',NULL,NULL,NULL,'UL4edlJAAAAJ',NULL,637.50,333.40,16,475,'2026-12-14 05:21:54','2026-12-14 04:11:48','2026-12-14 05:21:54'),
(27,30,2,'S2 Pendidikan Ilmu Komputer','UPI-CS-027','Dr.','Lektor Kepala','S3 Engineering\nS2 Teknik Elektro\nS1 Pendidikan Teknik Elektro','Dosen pengampu Program Studi S2 Pendidikan Ilmu Komputer UPI. Bidang: Internet of Things (IoT).','Internet of Things (IoT)','Internet of Things, Sistem Embedded',NULL,'5979316','56032914600','McZmgU4AAAAJ',NULL,834.25,414.40,16,519,'2026-12-14 05:21:54','2026-12-14 04:11:49','2026-12-14 05:21:54');
/*!40000 ALTER TABLE `lecturers` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `migrations` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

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
(13,'2026_12_12_090009_create_sync_logs_table',1),
(14,'2026_12_14_000010_add_profile_fields_to_lecturers_table',1),
(15,'2026_12_14_000011_add_kbk_fields_table',1);
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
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

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `password_reset_tokens` WRITE;
/*!40000 ALTER TABLE `password_reset_tokens` DISABLE KEYS */;
/*!40000 ALTER TABLE `password_reset_tokens` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `personal_access_tokens` WRITE;
/*!40000 ALTER TABLE `personal_access_tokens` DISABLE KEYS */;
/*!40000 ALTER TABLE `personal_access_tokens` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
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
) ENGINE=InnoDB AUTO_INCREMENT=143 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `publications` WRITE;
/*!40000 ALTER TABLE `publications` DISABLE KEYS */;
INSERT INTO `publications` VALUES
(1,1,'Multimedia Learning System for Computer Science Education',2024,'Jurnal Pendidikan Teknologi dan Kejuruan',36,'scholar','https://scholar.google.com/scholar?q=Multimedia+Learning+System+for+Computer+Science+Education',2,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:53'),
(2,1,'Pengembangan Media Pembelajaran Interaktif Berbasis Web',2023,'Jurnal Edukasi dan Penelitian Informatika',21,'sinta','https://scholar.google.com/scholar?q=Pengembangan+Media+Pembelajaran+Interaktif+Berbasis+Web',2,0,1,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(3,1,'Model E-Learning Adaptif untuk Pembelajaran Pemrograman',2025,'International Journal of Emerging Technologies in Learning',18,'scholar','https://scholar.google.com/scholar?q=Model+E-Learning+Adaptif+untuk+Pembelajaran+Pemrograman',1,1,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(4,2,'Rough Set Based Feature Selection for Student Performance Prediction',2024,'IEEE Access',96,'scholar','https://scholar.google.com/scholar?q=Rough+Set+Based+Feature+Selection+for+Student+Performance+Prediction',1,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(5,2,'Machine Learning for Educational Data Mining: A Survey',2023,'Expert Systems with Applications',74,'scholar','https://scholar.google.com/scholar?q=Machine+Learning+for+Educational+Data+Mining%3A+A+Survey',1,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(6,2,'Big Data Analytics Framework for Academic Quality Assurance',2025,'Jurnal RESTI',15,'sinta','https://scholar.google.com/scholar?q=Big+Data+Analytics+Framework+for+Academic+Quality+Assurance',2,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(7,3,'Named Entity Recognition untuk Teks Bahasa Indonesia Menggunakan BiLSTM-CRF',2024,'Jurnal Ilmu Komputer dan Informasi',31,'sinta','https://scholar.google.com/scholar?q=Named+Entity+Recognition+untuk+Teks+Bahasa+Indonesia+Menggunakan+BiLSTM-CRF',2,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:53'),
(8,3,'Klasifikasi Teks Berita Bahasa Indonesia dengan Transformer',2023,'Jurnal Teknologi Informasi dan Ilmu Komputer',19,'scholar','https://scholar.google.com/scholar?q=Klasifikasi+Teks+Berita+Bahasa+Indonesia+dengan+Transformer',2,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(9,4,'Analisis Keamanan Algoritma Kriptografi pada Sistem E-Voting',2024,'Jurnal Sistem Informasi',14,'sinta','https://scholar.google.com/scholar?q=Analisis+Keamanan+Algoritma+Kriptografi+pada+Sistem+E-Voting',3,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:53'),
(10,4,'Implementasi Secure Hash untuk Integritas Data Akademik',2022,'Jurnal Informatika',11,'sinta','https://scholar.google.com/scholar?q=Implementasi+Secure+Hash+untuk+Integritas+Data+Akademik',3,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(11,5,'Graph Coloring Approach for Course Timetabling Problem',2023,'International Journal of Computer Science',42,'scholar','https://scholar.google.com/scholar?q=Graph+Coloring+Approach+for+Course+Timetabling+Problem',2,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:53'),
(12,5,'Negotiation Model for Automated Meeting Scheduling',2025,'Jurnal RESTI',9,'sinta','https://scholar.google.com/scholar?q=Negotiation+Model+for+Automated+Meeting+Scheduling',2,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(13,6,'Evaluasi Tata Kelola TI Menggunakan COBIT pada Perguruan Tinggi',2024,'Jurnal Sistem Informasi (JSI)',28,'sinta','https://scholar.google.com/scholar?q=Evaluasi+Tata+Kelola+TI+Menggunakan+COBIT+pada+Perguruan+Tinggi',2,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:53'),
(14,6,'Perencanaan Strategis SI/TI untuk Program Studi Berbasis TOGAF',2023,'Jurnal Teknologi Informasi dan Ilmu Komputer',17,'scholar','https://scholar.google.com/scholar?q=Perencanaan+Strategis+SI%2FTI+untuk+Program+Studi+Berbasis+TOGAF',2,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(15,7,'Digital Learning Technology Adoption in Higher Education',2024,'Jurnal Pendidikan Teknologi Informasi',23,'sinta','https://scholar.google.com/scholar?q=Digital+Learning+Technology+Adoption+in+Higher+Education',2,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:53'),
(16,7,'Model Blended Learning untuk Mata Kuliah Pemrograman',2022,'Jurnal Edukasi dan Penelitian Informatika',13,'sinta','https://scholar.google.com/scholar?q=Model+Blended+Learning+untuk+Mata+Kuliah+Pemrograman',3,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(17,8,'Perancangan Sistem Informasi Monitoring Tugas Akhir',2024,'Jurnal Informatika UPI',44,'manual','https://scholar.google.com/scholar?q=Perancangan+Sistem+Informasi+Monitoring+Tugas+Akhir',4,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:53'),
(18,9,'Knowledge Management System untuk Dokumentasi Penelitian Dosen',2024,'Jurnal Sistem Informasi',33,'sinta','https://scholar.google.com/scholar?q=Knowledge+Management+System+untuk+Dokumentasi+Penelitian+Dosen',3,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:53'),
(19,9,'Perancangan Basis Data Akademik Berbasis Microservices',2025,'Jurnal Teknologi Informasi',4,'manual','https://scholar.google.com/scholar?q=Perancangan+Basis+Data+Akademik+Berbasis+Microservices',4,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(20,10,'Network Monitoring System Using SNMP for Campus Infrastructure',2024,'International Journal of Computer Networks',45,'scholar','https://scholar.google.com/scholar?q=Network+Monitoring+System+Using+SNMP+for+Campus+Infrastructure',2,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:53'),
(21,10,'Software Engineering Practices in Student Project Management',2023,'Jurnal Edukasi dan Penelitian Informatika',12,'sinta','https://scholar.google.com/scholar?q=Software+Engineering+Practices+in+Student+Project+Management',3,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(22,11,'Evaluasi Usability Aplikasi Pembelajaran Pemrograman',2024,'Jurnal Teknologi Informasi dan Ilmu Komputer',23,'sinta','https://scholar.google.com/scholar?q=Evaluasi+Usability+Aplikasi+Pembelajaran+Pemrograman',2,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:53'),
(23,11,'Model Pembelajaran Pemrograman Berbasis Computational Thinking',2023,'Jurnal Pendidikan Teknologi Informasi',16,'sinta','https://scholar.google.com/scholar?q=Model+Pembelajaran+Pemrograman+Berbasis+Computational+Thinking',2,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(24,12,'Deteksi Objek pada Citra Pertanian Menggunakan YOLO',2024,'Jurnal Ilmu Komputer dan Informasi',46,'sinta','https://scholar.google.com/scholar?q=Deteksi+Objek+pada+Citra+Pertanian+Menggunakan+YOLO',2,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:53'),
(25,12,'Machine Learning untuk Klasifikasi Citra Daun Tanaman',2025,'Jurnal RESTI',10,'sinta','https://scholar.google.com/scholar?q=Machine+Learning+untuk+Klasifikasi+Citra+Daun+Tanaman',2,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(26,13,'Technology Acceptance Model for E-Learning in Higher Education',2023,'Jurnal Pendidikan Teknologi dan Kejuruan',35,'sinta','https://scholar.google.com/scholar?q=Technology+Acceptance+Model+for+E-Learning+in+Higher+Education',2,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:53'),
(27,13,'Evaluasi Media Pembelajaran Digital pada Mata Kuliah Jaringan',2024,'Jurnal Edukasi dan Penelitian Informatika',14,'sinta','https://scholar.google.com/scholar?q=Evaluasi+Media+Pembelajaran+Digital+pada+Mata+Kuliah+Jaringan',3,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(28,14,'Manajemen Sistem Informasi Pendidikan di Perguruan Tinggi',2024,'Jurnal Administrasi Pendidikan',43,'sinta','https://scholar.google.com/scholar?q=Manajemen+Sistem+Informasi+Pendidikan+di+Perguruan+Tinggi',2,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:53'),
(29,14,'E-Learning Readiness pada Program Studi Pendidikan Ilmu Komputer',2023,'Jurnal Pendidikan Teknologi Informasi',15,'sinta','https://scholar.google.com/scholar?q=E-Learning+Readiness+pada+Program+Studi+Pendidikan+Ilmu+Komputer',2,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(30,15,'Multimedia Interaktif untuk Pembelajaran Algoritma dan Pemrograman',2024,'Jurnal Teknologi Informasi dan Ilmu Komputer',33,'sinta','https://scholar.google.com/scholar?q=Multimedia+Interaktif+untuk+Pembelajaran+Algoritma+dan+Pemrograman',2,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:53'),
(31,15,'Penerapan Gamifikasi pada Media Pembelajaran Berbasis Web',2023,'Jurnal Edukasi dan Penelitian Informatika',24,'sinta','https://scholar.google.com/scholar?q=Penerapan+Gamifikasi+pada+Media+Pembelajaran+Berbasis+Web',2,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(32,16,'Analisis Kualitas Kode Perangkat Lunak Mahasiswa Menggunakan Static Analysis',2024,'Jurnal Sistem Informasi',48,'sinta','https://scholar.google.com/scholar?q=Analisis+Kualitas+Kode+Perangkat+Lunak+Mahasiswa+Menggunakan+Static+Analysis',3,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:53'),
(33,16,'Pengembangan Learning Management System dengan Arsitektur Modular',2025,'Jurnal RESTI',8,'sinta','https://scholar.google.com/scholar?q=Pengembangan+Learning+Management+System+dengan+Arsitektur+Modular',2,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(34,17,'Sistem Informasi Monitoring Capaian Pembelajaran Lulusan',2024,'Jurnal Sistem Informasi',36,'sinta','https://scholar.google.com/scholar?q=Sistem+Informasi+Monitoring+Capaian+Pembelajaran+Lulusan',3,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:54'),
(35,17,'Evaluasi Implementasi Kurikulum Berbasis Outcome Based Education',2023,'Jurnal Pendidikan Teknologi Informasi',9,'sinta','https://scholar.google.com/scholar?q=Evaluasi+Implementasi+Kurikulum+Berbasis+Outcome+Based+Education',3,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(36,18,'Computational Thinking Assessment for Computer Science Education Students',2024,'Jurnal Pendidikan Teknologi dan Kejuruan',32,'sinta','https://scholar.google.com/scholar?q=Computational+Thinking+Assessment+for+Computer+Science+Education+Students',2,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:54'),
(37,18,'Evaluasi Pembelajaran Pemrograman dengan Pendekatan Formatif',2023,'Jurnal Edukasi dan Penelitian Informatika',11,'sinta','https://scholar.google.com/scholar?q=Evaluasi+Pembelajaran+Pemrograman+dengan+Pendekatan+Formatif',3,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(38,19,'Service Computing for Learning Analytics Platform',2024,'Jurnal Teknologi Informasi dan Ilmu Komputer',29,'sinta','https://scholar.google.com/scholar?q=Service+Computing+for+Learning+Analytics+Platform',2,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:54'),
(39,19,'Implementasi Dashboard Monitoring Pembelajaran Daring',2025,'Jurnal Sistem Informasi',7,'sinta','https://scholar.google.com/scholar?q=Implementasi+Dashboard+Monitoring+Pembelajaran+Daring',3,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(40,20,'Optimasi Penjadwalan Kuliah Menggunakan Algoritma Genetika',2024,'Jurnal Ilmu Komputer dan Informasi',48,'sinta','https://scholar.google.com/scholar?q=Optimasi+Penjadwalan+Kuliah+Menggunakan+Algoritma+Genetika',2,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:54'),
(41,20,'Model Simulasi Antrian Layanan Akademik',2023,'Jurnal RESTI',9,'sinta','https://scholar.google.com/scholar?q=Model+Simulasi+Antrian+Layanan+Akademik',3,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(42,21,'Perancangan Sistem Informasi Tracer Study Program Studi',2024,'Jurnal Sistem Informasi',45,'sinta','https://scholar.google.com/scholar?q=Perancangan+Sistem+Informasi+Tracer+Study+Program+Studi',3,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:54'),
(43,21,'Evaluasi Kepuasan Pengguna Sistem Informasi Akademik',2023,'Jurnal Teknologi Informasi',8,'sinta','https://scholar.google.com/scholar?q=Evaluasi+Kepuasan+Pengguna+Sistem+Informasi+Akademik',3,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(44,22,'Business Intelligence Dashboard for Student Academic Performance',2024,'Jurnal Ilmu Komputer dan Informasi',43,'sinta','https://scholar.google.com/scholar?q=Business+Intelligence+Dashboard+for+Student+Academic+Performance',2,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:54'),
(45,22,'Data Mining untuk Prediksi Kelulusan Mahasiswa Tepat Waktu',2025,'Jurnal RESTI',11,'sinta','https://scholar.google.com/scholar?q=Data+Mining+untuk+Prediksi+Kelulusan+Mahasiswa+Tepat+Waktu',2,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(46,23,'Pengembangan Aplikasi Mobile Learning untuk Pembelajaran Jaringan',2024,'Jurnal Pendidikan Teknologi Informasi',51,'sinta','https://scholar.google.com/scholar?q=Pengembangan+Aplikasi+Mobile+Learning+untuk+Pembelajaran+Jaringan',3,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:54'),
(47,23,'Virtual Reality untuk Simulasi Praktikum Jaringan Komputer',2025,'Jurnal Edukasi dan Penelitian Informatika',5,'sinta','https://scholar.google.com/scholar?q=Virtual+Reality+untuk+Simulasi+Praktikum+Jaringan+Komputer',3,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(48,24,'Natural Language Interface untuk Basis Data Akademik',2023,'Jurnal Teknologi Informasi dan Ilmu Komputer',30,'sinta','https://scholar.google.com/scholar?q=Natural+Language+Interface+untuk+Basis+Data+Akademik',3,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:54'),
(49,24,'Rancang Bangun Aplikasi Pembelajaran Pemrograman Berbasis Web',2024,'Jurnal Edukasi dan Penelitian Informatika',6,'sinta','https://scholar.google.com/scholar?q=Rancang+Bangun+Aplikasi+Pembelajaran+Pemrograman+Berbasis+Web',4,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(50,25,'Desain Antarmuka Media Pembelajaran Interaktif untuk Siswa SMK',2024,'Jurnal Desain Komunikasi Visual',51,'sinta','https://scholar.google.com/scholar?q=Desain+Antarmuka+Media+Pembelajaran+Interaktif+untuk+Siswa+SMK',4,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:54'),
(51,26,'Pengembangan Multimedia Pembelajaran untuk Mata Kuliah Desain Web',2024,'Jurnal Pendidikan Teknologi Informasi',31,'sinta','https://scholar.google.com/scholar?q=Pengembangan+Multimedia+Pembelajaran+untuk+Mata+Kuliah+Desain+Web',4,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:54'),
(52,27,'IoT-Based Monitoring System for Smart Campus Environment',2024,'International Journal of Electrical and Computer Engineering',40,'scholar','https://scholar.google.com/scholar?q=IoT-Based+Monitoring+System+for+Smart+Campus+Environment',1,1,1,NULL,'2026-12-14 04:11:49','2026-12-14 05:21:54'),
(53,27,'Edge Computing Architecture for Smart Classroom',2023,'Jurnal RESTI',22,'sinta','https://scholar.google.com/scholar?q=Edge+Computing+Architecture+for+Smart+Classroom',2,0,0,NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(54,1,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',32,'sinta','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',2,0,0,'SINTA-1-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(55,1,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',49,'sinta','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',3,1,0,'SINTA-1-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(56,2,'Pengukuran Produktivitas Tim Pengembang dengan Metrik DORA',2024,'Jurnal Ilmu Komputer dan Informasi',45,'sinta','https://scholar.google.com/scholar?q=Pengukuran+Produktivitas+Tim+Pengembang+dengan+Metrik+DORA',2,0,0,'SINTA-2-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(57,2,'Penerapan Domain-Driven Design pada Sistem Informasi Akademik Terintegrasi',2026,'Jurnal Sistem Informasi dan Teknologi',27,'sinta','https://scholar.google.com/scholar?q=Penerapan+Domain-Driven+Design+pada+Sistem+Informasi+Akademik+Terintegrasi',3,1,0,'SINTA-2-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(58,2,'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',2025,'International Journal of Advanced Computer Science',23,'scholar','https://scholar.google.com/scholar?q=Analisis+Teknis+Debt+pada+Aplikasi+Monolitik+Menuju+Arsitektur+Modular',3,1,0,'SCHOLAR-2-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(59,3,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',49,'sinta','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',2,0,0,'SINTA-3-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(60,3,'Pengukuran Produktivitas Tim Pengembang dengan Metrik DORA',2024,'Jurnal Ilmu Komputer dan Informasi',45,'sinta','https://scholar.google.com/scholar?q=Pengukuran+Produktivitas+Tim+Pengembang+dengan+Metrik+DORA',3,1,0,'SINTA-3-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(61,3,'Pengujian Regresi Otomatis untuk API Publik Menggunakan Kontrak OpenAPI',2024,'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',31,'scholar','https://scholar.google.com/scholar?q=Pengujian+Regresi+Otomatis+untuk+API+Publik+Menggunakan+Kontrak+OpenAPI',2,0,0,'SCHOLAR-3-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(62,3,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',37,'scholar','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',3,1,0,'SCHOLAR-3-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(63,4,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',46,'sinta','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',2,0,0,'SINTA-4-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(64,4,'Pengukuran Produktivitas Tim Pengembang dengan Metrik DORA',2024,'Jurnal Ilmu Komputer dan Informasi',15,'sinta','https://scholar.google.com/scholar?q=Pengukuran+Produktivitas+Tim+Pengembang+dengan+Metrik+DORA',3,1,0,'SINTA-4-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(65,4,'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',2025,'International Journal of Advanced Computer Science',28,'scholar','https://scholar.google.com/scholar?q=Analisis+Teknis+Debt+pada+Aplikasi+Monolitik+Menuju+Arsitektur+Modular',2,0,0,'SCHOLAR-4-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(66,4,'Pengujian Regresi Otomatis untuk API Publik Menggunakan Kontrak OpenAPI',2024,'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',25,'scholar','https://scholar.google.com/scholar?q=Pengujian+Regresi+Otomatis+untuk+API+Publik+Menggunakan+Kontrak+OpenAPI',3,1,0,'SCHOLAR-4-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(67,5,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',50,'sinta','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',2,0,0,'SINTA-5-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(68,5,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',9,'sinta','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',3,1,0,'SINTA-5-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(69,5,'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',2025,'International Journal of Advanced Computer Science',31,'scholar','https://scholar.google.com/scholar?q=Analisis+Teknis+Debt+pada+Aplikasi+Monolitik+Menuju+Arsitektur+Modular',2,0,0,'SCHOLAR-5-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(70,5,'Pengujian Regresi Otomatis untuk API Publik Menggunakan Kontrak OpenAPI',2024,'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',43,'scholar','https://scholar.google.com/scholar?q=Pengujian+Regresi+Otomatis+untuk+API+Publik+Menggunakan+Kontrak+OpenAPI',3,1,0,'SCHOLAR-5-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(71,6,'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',2025,'International Journal of Advanced Computer Science',31,'sinta','https://scholar.google.com/scholar?q=Analisis+Teknis+Debt+pada+Aplikasi+Monolitik+Menuju+Arsitektur+Modular',2,0,0,'SINTA-6-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(72,6,'Pengujian Regresi Otomatis untuk API Publik Menggunakan Kontrak OpenAPI',2024,'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',19,'sinta','https://scholar.google.com/scholar?q=Pengujian+Regresi+Otomatis+untuk+API+Publik+Menggunakan+Kontrak+OpenAPI',3,1,0,'SINTA-6-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(73,6,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',28,'scholar','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',3,1,0,'SCHOLAR-6-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(74,7,'Pengujian Regresi Otomatis untuk API Publik Menggunakan Kontrak OpenAPI',2024,'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',35,'sinta','https://scholar.google.com/scholar?q=Pengujian+Regresi+Otomatis+untuk+API+Publik+Menggunakan+Kontrak+OpenAPI',2,0,0,'SINTA-7-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(75,7,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',37,'sinta','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',3,1,0,'SINTA-7-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(76,8,'Pengukuran Produktivitas Tim Pengembang dengan Metrik DORA',2024,'Jurnal Ilmu Komputer dan Informasi',9,'sinta','https://scholar.google.com/scholar?q=Pengukuran+Produktivitas+Tim+Pengembang+dengan+Metrik+DORA',2,1,0,'SINTA-8-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(77,8,'Penerapan Domain-Driven Design pada Sistem Informasi Akademik Terintegrasi',2026,'Jurnal Sistem Informasi dan Teknologi',46,'sinta','https://scholar.google.com/scholar?q=Penerapan+Domain-Driven+Design+pada+Sistem+Informasi+Akademik+Terintegrasi',3,1,0,'SINTA-8-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(78,8,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',5,'scholar','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',2,0,0,'SCHOLAR-8-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(79,9,'Penerapan Domain-Driven Design pada Sistem Informasi Akademik Terintegrasi',2026,'Jurnal Sistem Informasi dan Teknologi',37,'sinta','https://scholar.google.com/scholar?q=Penerapan+Domain-Driven+Design+pada+Sistem+Informasi+Akademik+Terintegrasi',2,0,0,'SINTA-9-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(80,9,'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',2025,'International Journal of Advanced Computer Science',22,'sinta','https://scholar.google.com/scholar?q=Analisis+Teknis+Debt+pada+Aplikasi+Monolitik+Menuju+Arsitektur+Modular',3,1,0,'SINTA-9-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(81,10,'Penerapan Domain-Driven Design pada Sistem Informasi Akademik Terintegrasi',2026,'Jurnal Sistem Informasi dan Teknologi',51,'sinta','https://scholar.google.com/scholar?q=Penerapan+Domain-Driven+Design+pada+Sistem+Informasi+Akademik+Terintegrasi',2,0,0,'SINTA-10-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(82,10,'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',2025,'International Journal of Advanced Computer Science',51,'sinta','https://scholar.google.com/scholar?q=Analisis+Teknis+Debt+pada+Aplikasi+Monolitik+Menuju+Arsitektur+Modular',3,1,0,'SINTA-10-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(83,11,'Pengukuran Produktivitas Tim Pengembang dengan Metrik DORA',2024,'Jurnal Ilmu Komputer dan Informasi',46,'sinta','https://scholar.google.com/scholar?q=Pengukuran+Produktivitas+Tim+Pengembang+dengan+Metrik+DORA',2,0,0,'SINTA-11-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(84,11,'Penerapan Domain-Driven Design pada Sistem Informasi Akademik Terintegrasi',2026,'Jurnal Sistem Informasi dan Teknologi',39,'sinta','https://scholar.google.com/scholar?q=Penerapan+Domain-Driven+Design+pada+Sistem+Informasi+Akademik+Terintegrasi',3,1,0,'SINTA-11-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(85,11,'Pengujian Regresi Otomatis untuk API Publik Menggunakan Kontrak OpenAPI',2024,'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',16,'scholar','https://scholar.google.com/scholar?q=Pengujian+Regresi+Otomatis+untuk+API+Publik+Menggunakan+Kontrak+OpenAPI',2,0,0,'SCHOLAR-11-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(86,11,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',17,'scholar','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',3,1,0,'SCHOLAR-11-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(87,12,'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',2025,'International Journal of Advanced Computer Science',51,'sinta','https://scholar.google.com/scholar?q=Analisis+Teknis+Debt+pada+Aplikasi+Monolitik+Menuju+Arsitektur+Modular',2,0,0,'SINTA-12-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(88,12,'Pengujian Regresi Otomatis untuk API Publik Menggunakan Kontrak OpenAPI',2024,'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',45,'sinta','https://scholar.google.com/scholar?q=Pengujian+Regresi+Otomatis+untuk+API+Publik+Menggunakan+Kontrak+OpenAPI',3,1,0,'SINTA-12-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(89,12,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',36,'scholar','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',2,0,0,'SCHOLAR-12-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(90,12,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',38,'scholar','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',3,1,0,'SCHOLAR-12-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(91,13,'Pengujian Regresi Otomatis untuk API Publik Menggunakan Kontrak OpenAPI',2024,'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',31,'sinta','https://scholar.google.com/scholar?q=Pengujian+Regresi+Otomatis+untuk+API+Publik+Menggunakan+Kontrak+OpenAPI',2,0,0,'SINTA-13-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(92,13,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',43,'sinta','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',3,1,0,'SINTA-13-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(93,13,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',4,'scholar','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',3,1,0,'SCHOLAR-13-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(94,14,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',32,'sinta','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',2,0,0,'SINTA-14-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(95,14,'Pengukuran Produktivitas Tim Pengembang dengan Metrik DORA',2024,'Jurnal Ilmu Komputer dan Informasi',40,'sinta','https://scholar.google.com/scholar?q=Pengukuran+Produktivitas+Tim+Pengembang+dengan+Metrik+DORA',3,1,0,'SINTA-14-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(96,15,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',28,'sinta','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',2,0,0,'SINTA-15-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(97,15,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',31,'sinta','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',3,1,0,'SINTA-15-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(98,15,'Penerapan Domain-Driven Design pada Sistem Informasi Akademik Terintegrasi',2026,'Jurnal Sistem Informasi dan Teknologi',7,'scholar','https://scholar.google.com/scholar?q=Penerapan+Domain-Driven+Design+pada+Sistem+Informasi+Akademik+Terintegrasi',2,0,0,'SCHOLAR-15-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(99,15,'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',2025,'International Journal of Advanced Computer Science',10,'scholar','https://scholar.google.com/scholar?q=Analisis+Teknis+Debt+pada+Aplikasi+Monolitik+Menuju+Arsitektur+Modular',3,1,0,'SCHOLAR-15-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(100,16,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',35,'sinta','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',2,0,0,'SINTA-16-1','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(101,16,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',37,'sinta','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',3,1,0,'SINTA-16-2','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(102,17,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',31,'sinta','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',2,1,0,'SINTA-17-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(103,17,'Pengukuran Produktivitas Tim Pengembang dengan Metrik DORA',2024,'Jurnal Ilmu Komputer dan Informasi',19,'sinta','https://scholar.google.com/scholar?q=Pengukuran+Produktivitas+Tim+Pengembang+dengan+Metrik+DORA',3,1,0,'SINTA-17-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(104,17,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',32,'scholar','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',2,0,0,'SCHOLAR-17-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(105,18,'Pengukuran Produktivitas Tim Pengembang dengan Metrik DORA',2024,'Jurnal Ilmu Komputer dan Informasi',7,'sinta','https://scholar.google.com/scholar?q=Pengukuran+Produktivitas+Tim+Pengembang+dengan+Metrik+DORA',2,0,0,'SINTA-18-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(106,18,'Penerapan Domain-Driven Design pada Sistem Informasi Akademik Terintegrasi',2026,'Jurnal Sistem Informasi dan Teknologi',40,'sinta','https://scholar.google.com/scholar?q=Penerapan+Domain-Driven+Design+pada+Sistem+Informasi+Akademik+Terintegrasi',3,1,0,'SINTA-18-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(107,18,'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',2025,'International Journal of Advanced Computer Science',29,'scholar','https://scholar.google.com/scholar?q=Analisis+Teknis+Debt+pada+Aplikasi+Monolitik+Menuju+Arsitektur+Modular',2,0,0,'SCHOLAR-18-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(108,18,'Pengujian Regresi Otomatis untuk API Publik Menggunakan Kontrak OpenAPI',2024,'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',37,'scholar','https://scholar.google.com/scholar?q=Pengujian+Regresi+Otomatis+untuk+API+Publik+Menggunakan+Kontrak+OpenAPI',3,1,0,'SCHOLAR-18-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(109,19,'Pengujian Regresi Otomatis untuk API Publik Menggunakan Kontrak OpenAPI',2024,'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',43,'sinta','https://scholar.google.com/scholar?q=Pengujian+Regresi+Otomatis+untuk+API+Publik+Menggunakan+Kontrak+OpenAPI',2,1,0,'SINTA-19-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(110,19,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',14,'sinta','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',3,1,0,'SINTA-19-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(111,19,'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',2025,'International Journal of Advanced Computer Science',30,'scholar','https://scholar.google.com/scholar?q=Analisis+Teknis+Debt+pada+Aplikasi+Monolitik+Menuju+Arsitektur+Modular',2,0,0,'SCHOLAR-19-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(112,20,'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',2025,'International Journal of Advanced Computer Science',17,'sinta','https://scholar.google.com/scholar?q=Analisis+Teknis+Debt+pada+Aplikasi+Monolitik+Menuju+Arsitektur+Modular',2,0,0,'SINTA-20-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(113,20,'Pengujian Regresi Otomatis untuk API Publik Menggunakan Kontrak OpenAPI',2024,'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',11,'sinta','https://scholar.google.com/scholar?q=Pengujian+Regresi+Otomatis+untuk+API+Publik+Menggunakan+Kontrak+OpenAPI',3,1,0,'SINTA-20-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(114,20,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',27,'scholar','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',2,0,0,'SCHOLAR-20-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(115,20,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',48,'scholar','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',3,1,0,'SCHOLAR-20-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(116,21,'Penerapan Domain-Driven Design pada Sistem Informasi Akademik Terintegrasi',2026,'Jurnal Sistem Informasi dan Teknologi',45,'sinta','https://scholar.google.com/scholar?q=Penerapan+Domain-Driven+Design+pada+Sistem+Informasi+Akademik+Terintegrasi',2,0,0,'SINTA-21-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(117,21,'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',2025,'International Journal of Advanced Computer Science',45,'sinta','https://scholar.google.com/scholar?q=Analisis+Teknis+Debt+pada+Aplikasi+Monolitik+Menuju+Arsitektur+Modular',3,1,0,'SINTA-21-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(118,21,'Pengujian Regresi Otomatis untuk API Publik Menggunakan Kontrak OpenAPI',2024,'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',18,'scholar','https://scholar.google.com/scholar?q=Pengujian+Regresi+Otomatis+untuk+API+Publik+Menggunakan+Kontrak+OpenAPI',3,1,0,'SCHOLAR-21-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(119,22,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',32,'sinta','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',2,0,0,'SINTA-22-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(120,22,'Pengukuran Produktivitas Tim Pengembang dengan Metrik DORA',2024,'Jurnal Ilmu Komputer dan Informasi',7,'sinta','https://scholar.google.com/scholar?q=Pengukuran+Produktivitas+Tim+Pengembang+dengan+Metrik+DORA',3,1,0,'SINTA-22-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(121,22,'Penerapan Domain-Driven Design pada Sistem Informasi Akademik Terintegrasi',2026,'Jurnal Sistem Informasi dan Teknologi',12,'scholar','https://scholar.google.com/scholar?q=Penerapan+Domain-Driven+Design+pada+Sistem+Informasi+Akademik+Terintegrasi',2,0,0,'SCHOLAR-22-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(122,22,'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',2025,'International Journal of Advanced Computer Science',5,'scholar','https://scholar.google.com/scholar?q=Analisis+Teknis+Debt+pada+Aplikasi+Monolitik+Menuju+Arsitektur+Modular',3,1,0,'SCHOLAR-22-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(123,23,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',28,'sinta','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',2,0,0,'SINTA-23-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(124,23,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',49,'sinta','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',3,1,0,'SINTA-23-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(125,23,'Penerapan Domain-Driven Design pada Sistem Informasi Akademik Terintegrasi',2026,'Jurnal Sistem Informasi dan Teknologi',15,'scholar','https://scholar.google.com/scholar?q=Penerapan+Domain-Driven+Design+pada+Sistem+Informasi+Akademik+Terintegrasi',2,0,0,'SCHOLAR-23-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(126,23,'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',2025,'International Journal of Advanced Computer Science',23,'scholar','https://scholar.google.com/scholar?q=Analisis+Teknis+Debt+pada+Aplikasi+Monolitik+Menuju+Arsitektur+Modular',3,1,0,'SCHOLAR-23-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(127,24,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',19,'sinta','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',2,0,0,'SINTA-24-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(128,24,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',35,'sinta','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',3,1,0,'SINTA-24-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(129,24,'Pengukuran Produktivitas Tim Pengembang dengan Metrik DORA',2024,'Jurnal Ilmu Komputer dan Informasi',12,'scholar','https://scholar.google.com/scholar?q=Pengukuran+Produktivitas+Tim+Pengembang+dengan+Metrik+DORA',2,0,0,'SCHOLAR-24-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(130,24,'Penerapan Domain-Driven Design pada Sistem Informasi Akademik Terintegrasi',2026,'Jurnal Sistem Informasi dan Teknologi',11,'scholar','https://scholar.google.com/scholar?q=Penerapan+Domain-Driven+Design+pada+Sistem+Informasi+Akademik+Terintegrasi',3,1,0,'SCHOLAR-24-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(131,25,'Penerapan Domain-Driven Design pada Sistem Informasi Akademik Terintegrasi',2026,'Jurnal Sistem Informasi dan Teknologi',15,'sinta','https://scholar.google.com/scholar?q=Penerapan+Domain-Driven+Design+pada+Sistem+Informasi+Akademik+Terintegrasi',2,0,0,'SINTA-25-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(132,25,'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',2025,'International Journal of Advanced Computer Science',5,'sinta','https://scholar.google.com/scholar?q=Analisis+Teknis+Debt+pada+Aplikasi+Monolitik+Menuju+Arsitektur+Modular',3,1,0,'SINTA-25-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(133,25,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',47,'scholar','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',2,0,0,'SCHOLAR-25-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(134,25,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',9,'scholar','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',3,1,0,'SCHOLAR-25-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(135,26,'Pengujian Regresi Otomatis untuk API Publik Menggunakan Kontrak OpenAPI',2024,'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',34,'sinta','https://scholar.google.com/scholar?q=Pengujian+Regresi+Otomatis+untuk+API+Publik+Menggunakan+Kontrak+OpenAPI',2,0,0,'SINTA-26-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(136,26,'Optimasi Performa Aplikasi React dengan Code Splitting dan Lazy Loading',2026,'Jurnal Teknologi Informasi dan Ilmu Komputer',31,'sinta','https://scholar.google.com/scholar?q=Optimasi+Performa+Aplikasi+React+dengan+Code+Splitting+dan+Lazy+Loading',3,1,0,'SINTA-26-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(137,26,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',43,'scholar','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',2,0,0,'SCHOLAR-26-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(138,26,'Pengukuran Produktivitas Tim Pengembang dengan Metrik DORA',2024,'Jurnal Ilmu Komputer dan Informasi',14,'scholar','https://scholar.google.com/scholar?q=Pengukuran+Produktivitas+Tim+Pengembang+dengan+Metrik+DORA',3,1,0,'SCHOLAR-26-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(139,27,'Analisis Teknis Debt pada Aplikasi Monolitik Menuju Arsitektur Modular',2025,'International Journal of Advanced Computer Science',14,'sinta','https://scholar.google.com/scholar?q=Analisis+Teknis+Debt+pada+Aplikasi+Monolitik+Menuju+Arsitektur+Modular',2,0,0,'SINTA-27-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(140,27,'Pengujian Regresi Otomatis untuk API Publik Menggunakan Kontrak OpenAPI',2024,'Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)',41,'sinta','https://scholar.google.com/scholar?q=Pengujian+Regresi+Otomatis+untuk+API+Publik+Menggunakan+Kontrak+OpenAPI',3,1,0,'SINTA-27-2','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(141,27,'Model Keamanan Aplikasi Web Berbasis OWASP Top Ten di Lingkungan Kampus',2025,'IEEE Access',24,'scholar','https://scholar.google.com/scholar?q=Model+Keamanan+Aplikasi+Web+Berbasis+OWASP+Top+Ten+di+Lingkungan+Kampus',2,0,0,'SCHOLAR-27-1','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(142,27,'Pengukuran Produktivitas Tim Pengembang dengan Metrik DORA',2024,'Jurnal Ilmu Komputer dan Informasi',12,'scholar','https://scholar.google.com/scholar?q=Pengukuran+Produktivitas+Tim+Pengembang+dengan+Metrik+DORA',3,1,0,'SCHOLAR-27-2','2026-12-14 05:21:54','2026-12-14 05:21:54');
/*!40000 ALTER TABLE `publications` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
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
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `research_news` WRITE;
/*!40000 ALTER TABLE `research_news` DISABLE KEYS */;
INSERT INTO `research_news` VALUES
(1,1,'Tim Ilmu Komputer UPI Mempresentasikan Riset AI untuk Pendidikan','Departemen Pendidikan Ilmu Komputer FPMIPA UPI mempresentasikan sejumlah riset kecerdasan artifisial yang berfokus pada pembelajaran adaptif, analitik pembelajaran, dan dukungan pengambilan keputusan akademik.\n\nKegiatan ini melibatkan kolaborasi dosen dan mahasiswa dari berbagai kelompok bidang keahlian. Hasil riset akan diintegrasikan ke dalam pengembangan media dan sistem pembelajaran berbasis data.','Riset','2026-12-09','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(2,1,'Kolaborasi Riset IoT untuk Lingkungan Kampus Cerdas','Kelompok bidang keahlian Multimedia dan Jaringan mengembangkan prototipe perangkat Internet of Things untuk memantau kualitas udara dan kenyamanan ruang kelas.\n\nProyek ini menjadi ruang praktik bagi mahasiswa sekaligus kontribusi riset departemen pada pengembangan kampus cerdas.','Riset','2026-12-02','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(3,1,'Workshop Penulisan Publikasi Ilmiah untuk Mahasiswa Tingkat Akhir','Departemen menyelenggarakan workshop penulisan publikasi ilmiah bagi mahasiswa tingkat akhir. Materi mencakup struktur artikel, etika publikasi, dan strategi memilih jurnal tujuan.\n\nKegiatan ini mendukung peningkatan luaran riset mahasiswa dan dosen.','Pengumuman','2026-11-24','2026-12-14 04:11:49','2026-12-14 04:11:49');
/*!40000 ALTER TABLE `research_news` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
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

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `researches` WRITE;
/*!40000 ALTER TABLE `researches` DISABLE KEYS */;
INSERT INTO `researches` VALUES
(1,6,'Perencanaan Strategis SI/TI untuk Tata Kelola Program Studi','penelitian','Hibah Internal UPI',2025,'Ketua','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(2,6,'Pendampingan Tata Kelola TI untuk Sekolah Mitra','abdimas','FPMIPA UPI',2024,'Ketua','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(3,2,'Model Prediksi Performa Akademik Mahasiswa Berbasis Machine Learning','penelitian','DRTPM Dikti',2024,'Ketua','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(4,2,'Pelatihan AI Dasar untuk Guru Sekolah Menengah','abdimas','Program Kemitraan Masyarakat',2025,'Anggota','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(5,1,'Pengembangan Media Pembelajaran Multimedia Interaktif','penelitian','Hibah Internal UPI',2024,'Ketua','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(6,15,'Gamifikasi Pembelajaran Algoritma untuk Mahasiswa Baru','penelitian','FPMIPA UPI',2025,'Ketua','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(7,4,'Audit Keamanan Sistem Informasi Akademik','penelitian','Internal Prodi',2023,'Ketua','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(8,3,'Sistem Analisis Teks Umpan Balik Pembelajaran Berbasis NLP','penelitian','DRTPM Dikti',2025,'Ketua','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(9,23,'Aplikasi Mobile Learning untuk Praktikum Jaringan Komputer','penelitian','Hibah Mahasiswa-Dosen',2024,'Ketua','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(10,27,'Sistem Monitoring Lingkungan Kampus Berbasis IoT','penelitian','Internal Prodi',2025,'Ketua','2026-12-14 04:11:49','2026-12-14 04:11:49');
/*!40000 ALTER TABLE `researches` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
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

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `sessions` WRITE;
/*!40000 ALTER TABLE `sessions` DISABLE KEYS */;
/*!40000 ALTER TABLE `sessions` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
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
) ENGINE=InnoDB AUTO_INCREMENT=36 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `sync_logs` WRITE;
/*!40000 ALTER TABLE `sync_logs` DISABLE KEYS */;
INSERT INTO `sync_logs` VALUES
(1,11,'Rosa Ariani Sukamto, M.T.','both','success','3 publikasi baru, 2 publikasi diperbarui',3,2,'Dosen (sinkronisasi mandiri)','2026-12-12 04:11:49','2026-12-12 04:11:49'),
(2,3,'Dr. Yudi Wibisono, M.T.','both','success','2 publikasi baru, 4 publikasi diperbarui',2,4,'Dosen (sinkronisasi mandiri)','2026-12-09 04:11:49','2026-12-09 04:11:49'),
(3,2,'Prof. Dr. Lala Septem Riza, M.T.','both','success','1 publikasi baru, 3 publikasi diperbarui',1,3,'Admin Prodi','2026-11-25 04:11:49','2026-11-25 04:11:49'),
(4,10,'Dr. Eddy Prasetyo Nugroho, M.T.','sinta','error','SINTA: koneksi timeout setelah 12 detik. Data cache lama dipertahankan.',0,0,'Admin Prodi','2026-11-04 04:11:49','2026-11-04 04:11:49'),
(5,23,'Erlangga, M.T.','both','success','2 publikasi baru, 1 publikasi diperbarui',2,1,'Admin Prodi','2026-10-21 04:11:49','2026-10-21 04:11:49'),
(6,1,'Prof. Dr. Munir, M.IT., Ph.D.','both','success','4 publikasi baru, 1 publikasi diperbarui',4,1,'Dosen (sinkronisasi mandiri)','2026-12-08 04:11:49','2026-12-08 04:11:49'),
(7,25,'Andini Setya Arianti, S.Ds., M.Ds.','sinta','error','SINTA: ID SINTA belum diisi.',0,0,'Admin Prodi','2026-10-15 04:11:49','2026-10-15 04:11:49'),
(8,6,'Dr. Asep Wahyudin, M.T.','both','success','3 publikasi baru, 2 publikasi diperbarui',3,2,'Admin Prodi','2026-11-03 04:11:49','2026-11-03 04:11:49'),
(9,1,'Prof. Dr. Munir, M.IT., Ph.D.','both','success','2 publikasi baru • 1 publikasi diperbarui',2,1,'Sistem','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(10,2,'Prof. Dr. Lala Septem Riza, M.T.','both','success','3 publikasi baru • 0 publikasi diperbarui',3,0,'Sistem','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(11,3,'Dr. Yudi Wibisono, M.T.','both','success','4 publikasi baru • 1 publikasi diperbarui',4,1,'Sistem','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(12,4,'Dr. Muhammad Nursalman, M.T.','both','success','4 publikasi baru • 0 publikasi diperbarui',4,0,'Sistem','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(13,5,'Dr. Rani Megasari, M.T.','both','success','4 publikasi baru • 1 publikasi diperbarui',4,1,'Sistem','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(14,6,'Dr. Asep Wahyudin, M.T.','both','success','3 publikasi baru • 1 publikasi diperbarui',3,1,'Sistem','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(15,7,'Dr. Rasim, M.T.','both','success','2 publikasi baru • 1 publikasi diperbarui',2,1,'Sistem','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(16,8,'Yudi Ahmad Hambali, M.T.','both','success','3 publikasi baru • 1 publikasi diperbarui',3,1,'Sistem','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(17,9,'Rizky Rachman J., M.Kom.','both','success','2 publikasi baru • 2 publikasi diperbarui',2,2,'Sistem','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(18,10,'Dr. Eddy Prasetyo Nugroho, M.T.','both','success','2 publikasi baru • 4 publikasi diperbarui',2,4,'Sistem','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(19,11,'Rosa Ariani Sukamto, M.T.','both','success','4 publikasi baru • 0 publikasi diperbarui',4,0,'Sistem','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(20,12,'Yaya Wihardi, S.Kom., M.Kom.','both','success','4 publikasi baru • 1 publikasi diperbarui',4,1,'Sistem','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(21,13,'Drs. H. Dr. Eka Fitrajaya Rahman, M.T.','both','success','3 publikasi baru • 1 publikasi diperbarui',3,1,'Sistem','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(22,14,'Dr. H. Enjang Ali Nurdin, M.Kom.','both','success','2 publikasi baru • 2 publikasi diperbarui',2,2,'Sistem','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(23,15,'Dr. Wahyudin, M.T.','both','success','4 publikasi baru • 1 publikasi diperbarui',4,1,'Sistem','2026-12-14 05:21:53','2026-12-14 05:21:53'),
(24,16,'Dr. Jajang Kusnendar, M.T.','both','success','2 publikasi baru • 2 publikasi diperbarui',2,2,'Sistem','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(25,17,'Dr. Herbert Siregar, M.T.','both','success','3 publikasi baru • 3 publikasi diperbarui',3,3,'Sistem','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(26,18,'Dr. Harsa Wara Prabawa, S.Si., M.Pd.','both','success','4 publikasi baru • 1 publikasi diperbarui',4,1,'Sistem','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(27,19,'Dr. Budi Laksono Putro, M.T.','both','success','3 publikasi baru • 1 publikasi diperbarui',3,1,'Sistem','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(28,20,'Enjun Junaeti, M.Si.','both','success','4 publikasi baru • 2 publikasi diperbarui',4,2,'Sistem','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(29,21,'Dr. Eki Nugraha, S.Pd., M.Kom.','both','success','3 publikasi baru • 1 publikasi diperbarui',3,1,'Sistem','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(30,22,'Erna Piantari, S.Kom., M.T.','both','success','4 publikasi baru • 1 publikasi diperbarui',4,1,'Sistem','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(31,23,'Erlangga, M.T.','both','success','4 publikasi baru • 1 publikasi diperbarui',4,1,'Sistem','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(32,24,'Ani Anisyah, S.Pd., M.T.','both','success','4 publikasi baru • 1 publikasi diperbarui',4,1,'Sistem','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(33,25,'Andini Setya Arianti, S.Ds., M.Ds.','both','success','4 publikasi baru • 1 publikasi diperbarui',4,1,'Sistem','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(34,26,'Nusuki Syari\'ati Fathimah, S.Pd., M.Pd.','both','success','4 publikasi baru • 1 publikasi diperbarui',4,1,'Sistem','2026-12-14 05:21:54','2026-12-14 05:21:54'),
(35,27,'Dr. Didin Wahyudin, M.T., Ph.D.','both','success','4 publikasi baru • 1 publikasi diperbarui',4,1,'Sistem','2026-12-14 05:21:54','2026-12-14 05:21:54');
/*!40000 ALTER TABLE `sync_logs` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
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

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `thesis_topics` WRITE;
/*!40000 ALTER TABLE `thesis_topics` DISABLE KEYS */;
INSERT INTO `thesis_topics` VALUES
(1,6,'Dashboard Tata Kelola SI/TI untuk Program Studi','Perancangan dashboard monitoring tata kelola SI/TI berbasis indikator COBIT untuk kebutuhan akreditasi dan operasional prodi.',3,'tersedia','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(2,11,'Evaluasi Kualitas Kode pada Proyek Perangkat Lunak Mahasiswa','Menganalisis kualitas kode proyek mahasiswa menggunakan metrik maintainability dan code smell.',2,'tersedia','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(3,2,'Prediksi Risiko Dropout Mahasiswa Menggunakan Machine Learning','Membangun model prediksi dini mahasiswa berisiko dropout berdasarkan data akademik dan aktivitas pembelajaran.',2,'tersedia','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(4,3,'Klasifikasi Pertanyaan Akademik Menggunakan Model Bahasa Indonesia','Mengembangkan model klasifikasi intent pertanyaan akademik untuk mendukung layanan informasi prodi.',2,'tersedia','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(5,10,'Monitoring Jaringan Laboratorium Berbasis SNMP dan Dashboard Web','Membangun sistem monitoring perangkat jaringan laboratorium secara real-time.',2,'tersedia','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(6,4,'Implementasi Kriptografi untuk Pengamanan Dokumen Akademik','Penerapan tanda tangan digital dan enkripsi untuk dokumen akademik.',2,'tersedia','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(7,12,'Deteksi Ekspresi Wajah untuk Evaluasi Engagement Pembelajaran','Menggunakan computer vision untuk mengestimasi engagement mahasiswa pada sesi pembelajaran daring.',2,'tersedia','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(8,23,'Media Pembelajaran Jaringan Komputer Berbasis Virtual Reality','Membangun simulasi VR untuk praktikum konsep jaringan komputer.',2,'tersedia','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(9,27,'Sistem Monitoring Kualitas Udara Kelas Berbasis IoT','Perancangan perangkat IoT untuk memantau kualitas udara dan kenyamanan ruang kelas.',2,'tersedia','2026-12-14 04:11:49','2026-12-14 04:11:49');
/*!40000 ALTER TABLE `thesis_topics` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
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
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `topic_applications` WRITE;
/*!40000 ALTER TABLE `topic_applications` DISABLE KEYS */;
INSERT INTO `topic_applications` VALUES
(1,3,2,'Tertarik meneliti prediksi risiko dropout menggunakan data nilai dan kehadiran.','disetujui','Silakan siapkan proposal ringkas dan definisi variabel.','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(2,1,2,'Saya ingin membuat dashboard tata kelola SI/TI prodi dengan indikator untuk kebutuhan akreditasi.','menunggu',NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(3,2,2,'Ingin menganalisis kualitas kode proyek mahasiswa dengan SonarQube.','ditolak','Topik perlu pembeda yang lebih spesifik, misalnya fokus pada satu mata kuliah/proyek.','2026-12-14 04:11:49','2026-12-14 04:11:49'),
(4,4,3,'Saya ingin membangun klasifikasi pertanyaan akademik untuk FAQ prodi.','menunggu',NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49'),
(5,5,3,'Saya berencana membuat dashboard monitoring jaringan lab berbasis SNMP.','revisi','Fokuskan dulu pada satu ruang lab dan jelaskan metrik pemantauan.','2026-12-14 04:11:49','2026-12-14 04:11:49');
/*!40000 ALTER TABLE `topic_applications` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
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
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES
(1,'Admin Prodi','admin@scholara.test',NULL,'admin',1,NULL,NULL,'$2y$12$8FWe2rqpnS/i5JKkatGwEePulpipib5fUmTGcwOCF2IrHOzaDxdG2',NULL,'2026-12-14 04:11:39','2026-12-14 04:11:39'),
(2,'Muhammad Zahwan Sidqi','zahwan@scholara.test','2506630','mahasiswa',1,NULL,NULL,'$2y$12$p8F5Rk6Hnkq4pl.L4TQo9ekKxEu0SfTI9GyX/FKAMyk1jDMWWdIdm',NULL,'2026-12-14 04:11:39','2026-12-14 04:11:39'),
(3,'Nadia Putri Ramadhani','nadia@scholara.test','2506612','mahasiswa',1,NULL,NULL,'$2y$12$fsBngYdNl0uUr/G2kt7lWuQSvpQcL9hYebk9hjN7uOIy2t31bTuWG',NULL,'2026-12-14 04:11:39','2026-12-14 04:11:39'),
(4,'Munir, M.IT., Ph.D.','munir@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$YY6JcV6Tke7TMUVinc.xKu0TDBxAiFw6bfPNY1W7DxU7Wi1FSwXaS',NULL,'2026-12-14 04:11:40','2026-12-14 04:11:40'),
(5,'Lala Septem Riza, M.T.','lala.s.riza@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$AuQLk2hlPNycAdckKaIUBeN3tLhQKHUyyG4TtA0g/pSxnYjRiX3fi',NULL,'2026-12-14 04:11:40','2026-12-14 04:11:40'),
(6,'Yudi Wibisono, M.T.','yudi@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$m98g0N8JKc.nOBAd7LV3N.bqd9I.UF9mElqA4Vsqyx.Qyk59MQGMu',NULL,'2026-12-14 04:11:40','2026-12-14 04:11:40'),
(7,'Muhammad Nursalman, M.T.','mnursalman@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$kYEAomy95Q0XzenEvSU6jukSVyv0u3o56lKSnHGdhBeE0m6JE7dEW',NULL,'2026-12-14 04:11:41','2026-12-14 04:11:41'),
(8,'Rani Megasari, M.T.','megasari@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$41egLCPr.zG7H9geR48iRu9rqi3puIJyMoEYOfhPXxWOfNZlJz6NK',NULL,'2026-12-14 04:11:41','2026-12-14 04:11:41'),
(9,'Asep Wahyudin, M.T.','away@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$X2KwzLYTr0S2UkTv.NRmluEV4YLJwzzGCczpe9arfakUoVS9Bvw2.',NULL,'2026-12-14 04:11:41','2026-12-14 04:11:41'),
(10,'Rasim, M.T.','rasim@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$usrlVlDvvD2OF2iSPZzwtuCa/.QI2QdCEj3Xayylmm3wV88eeH/Ze',NULL,'2026-12-14 04:11:42','2026-12-14 04:11:42'),
(11,'Yudi Ahmad Hambali, M.T.','yudi.a.hambali@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$igVeFY.xCz/yi3QnyDuoK.GikMSBJLVA83DIZ1FVmtZH8598JZ.B.',NULL,'2026-12-14 04:11:42','2026-12-14 04:11:42'),
(12,'Rizky Rachman J., M.Kom.','rizky_rp@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$xhmu26XdouRNtrza2UjrPO7/rEUNDphdhb.je4l3GCNNPJVjOa9p.',NULL,'2026-12-14 04:11:42','2026-12-14 04:11:42'),
(13,'Eddy Prasetyo Nugroho, M.T.','eddypn@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$MzD4skDbSux3jRQYttTCIe2UjPXyAKOKFeUDbGvDYX8aBkvDZess.',NULL,'2026-12-14 04:11:43','2026-12-14 04:11:43'),
(14,'Rosa Ariani Sukamto, M.T.','rosa.ariani@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$uI5wxBgDtJKqYB2gkhmO0e9XOm0RunZNlJs7z.NRy1xuc1skBsuMK',NULL,'2026-12-14 04:11:43','2026-12-14 04:11:43'),
(15,'Yaya Wihardi, S.Kom., M.Kom.','yayawihardi@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$2ZSCUi9Vn6G.BvoFeoR8EOglRCipbHmXjKnCM5QLDkrgLISBhN6se',NULL,'2026-12-14 04:11:43','2026-12-14 04:11:43'),
(16,'Eka Fitrajaya Rahman, M.T.','ekafitrajaya@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$PBsWB7t1dh1Ir/9y9bFnIego5Cayh8RTycKbwxXgnMSh0koKnLvGa',NULL,'2026-12-14 04:11:44','2026-12-14 04:11:44'),
(17,'Enjang Ali Nurdin, M.Kom.','enjang@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$2MM3FMuOZjCwycLkcaoKg.jkG3p44sS7/qqF15gyGoAWuN/eniBt.',NULL,'2026-12-14 04:11:44','2026-12-14 04:11:44'),
(18,'Wahyudin, M.T.','wahyudin_sanusi@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$6vOzyCJAHa5V9A8Cf.x8ueLzbakUJpYDCgBWWU8wpbTBke9SmZxPe',NULL,'2026-12-14 04:11:44','2026-12-14 04:11:44'),
(19,'Jajang Kusnendar, M.T.','jkusnendar@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$28SD5.h9cn8FKU7JGMbmieRsmeahk6esfjCGwO8MM0kf5jmgtnvd2',NULL,'2026-12-14 04:11:45','2026-12-14 04:11:45'),
(20,'Herbert Siregar, M.T.','herbert@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$hk3nwXQXr6w6Z56NxHwXL.oYmqjZD5rWZYJsUUm4VbHfbgcJ7uKCC',NULL,'2026-12-14 04:11:45','2026-12-14 04:11:45'),
(21,'Harsa Wara Prabawa, S.Si., M.Pd.','harsawara@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$b304Mgb63l4qC7UwcyH2p.vRMsKJ4hwgIHupiLSE49UlWKgaG8HbC',NULL,'2026-12-14 04:11:46','2026-12-14 04:11:46'),
(22,'Budi Laksono Putro, M.T.','budilp@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$BbJ0WsIlVY22k1S3YKR/mODUMLQiIPnCvMIH25Ede1JwdvJqQ1kj6',NULL,'2026-12-14 04:11:46','2026-12-14 04:11:46'),
(23,'Enjun Junaeti, M.Si.','enjun@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$Rrn9ru7hEfLTbz8vbNvciucW6j3rujLFUUfN2WbTG5fL5jGiqwelC',NULL,'2026-12-14 04:11:46','2026-12-14 04:11:46'),
(24,'Eki Nugraha, S.Pd., M.Kom.','ekinugraha@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$QTMuMMtolISdVTX4WT.Gre9lpsVt4gKeKGg2cyesImBOoDvRs8FOC',NULL,'2026-12-14 04:11:47','2026-12-14 04:11:47'),
(25,'Erna Piantari, S.Kom., M.T.','erna.piantari@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$eQ8e1hKN9KCftG6iPWDhruNOS5eUsOjQ/b0yNraEWDIb2ouT.bGcq',NULL,'2026-12-14 04:11:47','2026-12-14 04:11:47'),
(26,'Erlangga, M.T.','erlangga@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$k0mhe4AMFJteom6R8fbDPeEzJcrK1W8bmARqUkkfS7Q7C4noDjM5u',NULL,'2026-12-14 04:11:47','2026-12-14 04:11:47'),
(27,'Ani Anisyah, S.Pd., M.T.','anianisyah@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$lmca/2vDMnjCbghcCFQvvuoLlTxeMddt2Ff5c/2iwsYvYpcgAw9Te',NULL,'2026-12-14 04:11:48','2026-12-14 04:11:48'),
(28,'Andini Setya Arianti, S.Ds., M.Ds.','andini.sa@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$suuf0d1yw.q8qZXhH240F.5pd8ar0MCLgqGMIx3b9u9AeRhrj0sxq',NULL,'2026-12-14 04:11:48','2026-12-14 04:11:48'),
(29,'Nusuki Syari\'ati Fathimah, S.Pd., M.Pd.','nusuki.sf@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$EI6uuYzcYQo5yFSRwxj.m.BDywSoxXkmwhA4jBCFJTx8XQ53/qywe',NULL,'2026-12-14 04:11:48','2026-12-14 04:11:48'),
(30,'Didin Wahyudin, M.T., Ph.D.','deewahyu@upi.edu',NULL,'dosen',1,NULL,NULL,'$2y$12$Hif4QiuB1Z6OtZH4kzZF0emjqahio.i6q4/peSQKDjvkSNvGrfT0C',NULL,'2026-12-14 04:11:49','2026-12-14 04:11:49');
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

