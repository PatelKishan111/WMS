SET FOREIGN_KEY_CHECKS = 0;

CREATE DATABASE  IF NOT EXISTS `my_pro` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `my_pro`;
-- MySQL dump 10.13  Distrib 8.0.40, for macos14 (arm64)
--
-- Host: 127.0.0.1    Database: wms
-- ------------------------------------------------------
-- Server version	8.3.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `admin`
--

DROP TABLE IF EXISTS `admin`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `address` varchar(255) NOT NULL,
  `birth_date` date NOT NULL,
  `city` varchar(255) NOT NULL,
  `contact_number` varchar(255) NOT NULL,
  `country` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `gender` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `state` varchar(255) NOT NULL,
  `username` varchar(255) NOT NULL,
  `zip_code` varchar(255) NOT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKc0r9atamxvbhjjvy5j8da1kam` (`email`),
  UNIQUE KEY `UKgfn44sntic2k93auag97juyij` (`username`),
  UNIQUE KEY `UKhawikyhwwfvbnog5byokutpff` (`user_id`),
  CONSTRAINT `FKq7pdkck9je126wpd9ijw3uwml` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin`
--

LOCK TABLES `admin` WRITE;
/*!40000 ALTER TABLE `admin` DISABLE KEYS */;
INSERT INTO `admin` VALUES (1,'123 Admin Street','1990-01-01','Admin City','1234567890','Admin Country','admin@example.com','Male','Admin Name','$2a$10$Dbyjmyd34kFQT1tRk/ZaTudcx2en6M8RQqIYfrxa3Dz3s2wycK1Ri','Admin State','admin_username','12345',7);
/*!40000 ALTER TABLE `admin` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `appointments`
--

DROP TABLE IF EXISTS `appointments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `appointments` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `date` date NOT NULL,
  `time` time(6) NOT NULL,
  `department_id` bigint NOT NULL,
  `patient_id` bigint NOT NULL,
  `therapist_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK4ahttcgngxk3n7qwoupktdf05` (`department_id`),
  KEY `FK8exap5wmg8kmb1g1rx3by21yt` (`patient_id`),
  KEY `FKsm6hqiuq8styu4k161n5sn420` (`therapist_id`),
  CONSTRAINT `FK4ahttcgngxk3n7qwoupktdf05` FOREIGN KEY (`department_id`) REFERENCES `department` (`id`),
  CONSTRAINT `FK8exap5wmg8kmb1g1rx3by21yt` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`),
  CONSTRAINT `FKsm6hqiuq8styu4k161n5sn420` FOREIGN KEY (`therapist_id`) REFERENCES `therapist` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `appointments`
--

LOCK TABLES `appointments` WRITE;
/*!40000 ALTER TABLE `appointments` DISABLE KEYS */;
INSERT INTO `appointments` VALUES (1,'2025-05-03','14:30:00.000000',1,1,1),(2,'2025-05-01','11:00:00.000000',3,1,2),(3,'2025-05-04','13:00:00.000000',1,3,1),(4,'2025-04-28','10:00:00.000000',1,2,1),(5,'2025-04-30','18:30:00.000000',3,1,2),(6,'2025-05-03','13:00:00.000000',3,1,2),(7,'2025-05-01','15:00:00.000000',1,3,1),(8,'2025-05-03','15:00:00.000000',3,2,2),(9,'2025-05-01','18:30:00.000000',2,3,4),(10,'2025-05-02','18:00:00.000000',1,2,1),(11,'2025-05-01','17:00:00.000000',1,2,1),(12,'2025-05-02','16:00:00.000000',3,2,2),(13,'2025-05-05','16:00:00.000000',3,2,2),(14,'2025-05-19','10:00:00.000000',3,2,2),(15,'2025-06-02','19:00:00.000000',3,2,2),(16,'2025-07-06','11:00:00.000000',3,2,2),(17,'2025-06-27','17:00:00.000000',4,1,3),(18,'2025-11-14','12:30:00.000000',3,2,2),(19,'2026-04-14','18:00:00.000000',1,1,1),(20,'2026-04-14','19:30:00.000000',3,2,2),(21,'2026-04-14','19:00:00.000000',1,3,1);
/*!40000 ALTER TABLE `appointments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `check_in_status`
--

DROP TABLE IF EXISTS `check_in_status`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `check_in_status` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `check_in_time` datetime(6) DEFAULT NULL,
  `check_out_time` datetime(6) DEFAULT NULL,
  `status` enum('CHECKED_IN','CHECKED_OUT','NO_SHOW','PENDING') NOT NULL,
  `appointment_id` bigint NOT NULL,
  `patient_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKf3vxauq348f7vklg1t67p01ul` (`appointment_id`),
  KEY `FKmftyxmuikk9lu1ylqrdq6ytsp` (`patient_id`),
  CONSTRAINT `FKf3vxauq348f7vklg1t67p01ul` FOREIGN KEY (`appointment_id`) REFERENCES `appointments` (`id`),
  CONSTRAINT `FKmftyxmuikk9lu1ylqrdq6ytsp` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `check_in_status`
--

LOCK TABLES `check_in_status` WRITE;
/*!40000 ALTER TABLE `check_in_status` DISABLE KEYS */;
INSERT INTO `check_in_status` VALUES (1,'2025-05-01 13:49:15.350478','2025-05-01 14:04:11.242391','CHECKED_OUT',2,1),(2,'2025-05-01 14:44:54.081881',NULL,'CHECKED_IN',7,3),(3,NULL,NULL,'PENDING',9,3),(4,NULL,NULL,'PENDING',11,2),(5,'2025-05-05 12:44:19.244437','2025-05-05 12:44:31.014639','CHECKED_OUT',13,2),(6,'2025-06-02 18:38:51.805418','2025-06-02 18:39:46.235168','CHECKED_OUT',15,2),(7,'2025-06-27 15:14:35.877525','2025-06-27 15:15:01.428725','CHECKED_OUT',17,1),(8,'2025-11-14 09:43:22.356699','2025-11-14 09:56:04.109619','CHECKED_OUT',18,2),(9,'2026-04-14 16:36:58.829018',NULL,'CHECKED_IN',19,1),(10,NULL,NULL,'PENDING',20,2),(11,'2026-04-14 16:54:01.845080',NULL,'CHECKED_IN',21,3);
/*!40000 ALTER TABLE `check_in_status` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `department`
--

DROP TABLE IF EXISTS `department`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `department` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK1t68827l97cwyxo9r1u6t4p7d` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `department`
--

LOCK TABLES `department` WRITE;
/*!40000 ALTER TABLE `department` DISABLE KEYS */;
INSERT INTO `department` VALUES (2,'Occupational Therapy'),(4,'Ortho Therapy'),(1,'Physical Therapy'),(3,'Speech Therapy');
/*!40000 ALTER TABLE `department` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `patients`
--

DROP TABLE IF EXISTS `patients`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `patients` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `address` varchar(255) NOT NULL,
  `birth_date` date NOT NULL,
  `city` varchar(255) NOT NULL,
  `contact_number` varchar(255) NOT NULL,
  `country` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `gender` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `state` varchar(255) NOT NULL,
  `zip_code` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKa370hmxgv0l5c9panryr1ji7d` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `patients`
--

LOCK TABLES `patients` WRITE;
/*!40000 ALTER TABLE `patients` DISABLE KEYS */;
INSERT INTO `patients` VALUES (1,'123 Patient St','1980-01-10','Patient City','1234567899','Patient Country','john.doe@example.com','Male','John Doe','Patient State','12354'),(2,'456 Patient St','1985-02-15','Patient City','1234567900','Patient Country','jane.smith@example.com','Female','Jane Smith','Patient State','12355'),(3,'789 Patient St','1975-03-20','Patient City','1234567901','Patient Country','bob.johnson@example.com','Male','Bob Johnson','Patient State','12356');
/*!40000 ALTER TABLE `patients` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `receptionist`
--

DROP TABLE IF EXISTS `receptionist`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `receptionist` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `address` varchar(255) NOT NULL,
  `birth_date` date NOT NULL,
  `city` varchar(255) NOT NULL,
  `contact_number` varchar(255) NOT NULL,
  `country` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `gender` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `state` varchar(255) NOT NULL,
  `username` varchar(255) NOT NULL,
  `zip_code` varchar(255) NOT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK8c3j4hva9j643r6odutw8v9mg` (`email`),
  UNIQUE KEY `UKcxeagq67ogkb9j9yig7we5mpf` (`username`),
  UNIQUE KEY `UKapxjt1s0nwi3933w3ks5r4y5e` (`user_id`),
  CONSTRAINT `FKps6s4faixxtgwxk3txl9e5t0q` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `receptionist`
--

LOCK TABLES `receptionist` WRITE;
/*!40000 ALTER TABLE `receptionist` DISABLE KEYS */;
INSERT INTO `receptionist` VALUES (3,'123 Receptionist Street road','1992-02-02','Receptionist City','1234567891','Receptionist Country','receptionist@example.com','Female','Receptionist_Name','$2a$10$a6./bTfOe7eAbwO2wjFDMehrBI0Xi44OOLCLtuBCwPfx.4DiH/yui','Receptionist State','receptionist_username','12346',9),(4,'Ahmedabad','2005-01-27','Ahmedabad','9876543210','India','radhika@kishan.com','Female','Radhika','$2a$10$dHWyYOuqxymKo38b0GpHs.N8MKdraR4dFcbxhQlObDFQUsl1Wff9W','Gujarat','radhika','380001',11),(5,'Receptionist_add','2013-05-06','Receptionist_city','9876543210','Receptionist_country','rec@re.com','Male','Rececptionist_1','$2a$10$j0NmcIdcAMKDCSy562qoOuILIkjflqKRcxZCrtN9/0ZzTSIuF.fnS','Receptionist_state','rec','380001',13);
/*!40000 ALTER TABLE `receptionist` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `therapist`
--

DROP TABLE IF EXISTS `therapist`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `therapist` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `address` varchar(255) NOT NULL,
  `birth_date` date NOT NULL,
  `city` varchar(255) NOT NULL,
  `contact_number` varchar(255) NOT NULL,
  `country` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `gender` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `state` varchar(255) NOT NULL,
  `username` varchar(255) NOT NULL,
  `zip_code` varchar(255) NOT NULL,
  `user_id` bigint DEFAULT NULL,
  `department_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKfaaj30mspthno6k9c85j09788` (`email`),
  UNIQUE KEY `UKtn4r9tafgbmb2m1k6a1xpipya` (`username`),
  UNIQUE KEY `UKabusjpnvlgipaspprswd6534w` (`user_id`),
  KEY `FK2tyrkxtplet8dpbbtjfqoc179` (`department_id`),
  CONSTRAINT `FK2tyrkxtplet8dpbbtjfqoc179` FOREIGN KEY (`department_id`) REFERENCES `department` (`id`),
  CONSTRAINT `FKsyyb2sqfg7b92nomw0pluhh53` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `therapist`
--

LOCK TABLES `therapist` WRITE;
/*!40000 ALTER TABLE `therapist` DISABLE KEYS */;
INSERT INTO `therapist` VALUES (1,'123 Therapist Street','1988-03-03','Therapist City','1234567892','Therapist Country','therapist@example.com','Male','Therapist_Name','$2a$10$fc8QuQEMKRzZimZbHb5hiOCrq2IBNFPAXDqFUamxNFToEHy65kXPy','Therapist State','therapist_username','12347',10,1),(2,'Shilaj','2002-11-09','Ahmedabad','1234567890','India','therapist@thera.com','Male','thera','$2a$10$ixteHnSbqgo7HrrWzEHAfe1dXvkmsHXJw6Ti8vMwiAVLOR1Zrl146','Gujarat','ind','380063',12,3),(3,'ther2_add','2021-01-01','ther2_city','7867098654','ther2_country','ther2@th.com','Male','therapist2_name','$2a$10$P2s3/Hs6LK6yoggKJx4DoOj8A8ZPUM0MIeum.eGzJ73JjP70vLaCK','ther2_state','ther2','380058',15,4),(4,'ther3_add','2001-06-06','ther3_city','7865234987','ther3_country','ther3@th.com','Female','therapist3_name','$2a$10$0fR0H9FvszsTMMk62kEZC.2hNlPv8kW3whqa8Kr3170MoiYW0owfS','ther3_state','ther3','380048',16,2),(5,'ther4_add','1996-12-09','ther4_city','7654849872','ther4_country','ther4@th.com','Male','therapist4_name','$2a$10$L3NkWBl7qoXfapExmY.zTO2hTpYQPuu.YazUoP3DwnJkzzs2/.1B2','ther4_state','ther4','380078',17,4);
/*!40000 ALTER TABLE `therapist` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `full_name` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('ROLE_ADMIN','ROLE_RECEPTIONIST','ROLE_THERPAPIST') DEFAULT NULL,
  `username` varchar(255) NOT NULL,
  `therapist_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKr43af9ap4edm43mmtq01oddj6` (`username`),
  UNIQUE KEY `UKi4qcphg4ma6d7fohqlirtehso` (`therapist_id`),
  CONSTRAINT `FK77t0fp3vxay1ckqg6724cm2bm` FOREIGN KEY (`therapist_id`) REFERENCES `therapist` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Admin User','$2a$10$idLXw2vHXhLWfgEEHl88uOKn8LoP3SDRzMZ8cFMY02U4EI3aDlG6q','ROLE_ADMIN','admin',NULL),(2,'Receptionist User','$2a$10$QQy.VKjBkSpjG.rqiY41ieNYdnaCxK7DeUyoyTtLwkt46F1L4gv/y','ROLE_RECEPTIONIST','receptionist',NULL),(3,'Therapist User','$2a$10$Y1JziHjRMloM2QAHZ4On7OUf1bYAs4ltydVQsmetrk2fuE7QQN0KK','ROLE_THERPAPIST','therapist',NULL),(6,'Admin User 1','$2a$10$MQ/uNQUbMWTCh.pD7VZdK.Q/A/m8CgD0QY4a08f1PIwdwlfouKjG.','ROLE_ADMIN','admin1',NULL),(7,'Admin Name','$2a$10$Dbyjmyd34kFQT1tRk/ZaTudcx2en6M8RQqIYfrxa3Dz3s2wycK1Ri','ROLE_ADMIN','admin_username',NULL),(9,'Receptionist_Name','$2a$10$a6./bTfOe7eAbwO2wjFDMehrBI0Xi44OOLCLtuBCwPfx.4DiH/yui','ROLE_RECEPTIONIST','receptionist_username',NULL),(10,'Therapist_Name','$2a$10$fc8QuQEMKRzZimZbHb5hiOCrq2IBNFPAXDqFUamxNFToEHy65kXPy','ROLE_THERPAPIST','therapist_username',NULL),(11,'Radhika','$2a$10$dHWyYOuqxymKo38b0GpHs.N8MKdraR4dFcbxhQlObDFQUsl1Wff9W','ROLE_RECEPTIONIST','radhika',NULL),(12,'thera','$2a$10$ixteHnSbqgo7HrrWzEHAfe1dXvkmsHXJw6Ti8vMwiAVLOR1Zrl146','ROLE_THERPAPIST','ind',NULL),(13,'Rececptionist_1','$2a$10$j0NmcIdcAMKDCSy562qoOuILIkjflqKRcxZCrtN9/0ZzTSIuF.fnS','ROLE_RECEPTIONIST','rec',NULL),(15,'therapist2_name','$2a$10$P2s3/Hs6LK6yoggKJx4DoOj8A8ZPUM0MIeum.eGzJ73JjP70vLaCK','ROLE_THERPAPIST','ther2',NULL),(16,'therapist3_name','$2a$10$0fR0H9FvszsTMMk62kEZC.2hNlPv8kW3whqa8Kr3170MoiYW0owfS','ROLE_THERPAPIST','ther3',NULL),(17,'therapist4_name','$2a$10$L3NkWBl7qoXfapExmY.zTO2hTpYQPuu.YazUoP3DwnJkzzs2/.1B2','ROLE_THERPAPIST','ther4',NULL);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-04-14 18:22:16


SET FOREIGN_KEY_CHECKS = 1;
