/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

CREATE TABLE IF NOT EXISTS `event` (
  `id` int NOT NULL AUTO_INCREMENT,
  `tipus` text NOT NULL,
  `nev` text NOT NULL,
  `leiras` text NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Helyszín` (
  `id` int NOT NULL AUTO_INCREMENT,
  `telepules` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `cím` text NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `Helyszín` (`id`, `telepules`, `cím`) VALUES
	(1, 'Zalaegerszeg', 'Balatoni út 32.');

CREATE TABLE IF NOT EXISTS `log` (
  `id` int NOT NULL AUTO_INCREMENT,
  `leiras` text NOT NULL,
  `datum` date NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `meghirdetés` (
  `id` int NOT NULL AUTO_INCREMENT,
  `uid` int NOT NULL DEFAULT '0',
  `tid` int NOT NULL,
  `datum` date NOT NULL,
  `kedvezmeny` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `FK_meghirdetés_User` (`uid`),
  CONSTRAINT `FK_meghirdetés_User` FOREIGN KEY (`uid`) REFERENCES `User` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `notification` (
  `id` int NOT NULL AUTO_INCREMENT,
  `leiras` text NOT NULL,
  `datum` date NOT NULL,
  `userid` int NOT NULL DEFAULT (0),
  `event` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `userid` (`userid`),
  KEY `event` (`event`),
  CONSTRAINT `FK_notification_event` FOREIGN KEY (`event`) REFERENCES `event` (`id`),
  CONSTRAINT `FK_notification_User` FOREIGN KEY (`userid`) REFERENCES `User` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Ranks` (
  `id` int NOT NULL AUTO_INCREMENT,
  `rang` text NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Tags` (
  `id` int NOT NULL AUTO_INCREMENT,
  `tagnev` text NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `Tags` (`id`, `tagnev`) VALUES
	(1, 'Koncert');

CREATE TABLE IF NOT EXISTS `Ticket` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nev` text NOT NULL,
  `leiras` text,
  `helyszin` int NOT NULL DEFAULT (0),
  `ar` int NOT NULL,
  `lejarat` date NOT NULL,
  `tag` int NOT NULL,
  `tid` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id` (`id`),
  UNIQUE KEY `tid` (`tid`),
  KEY `tag` (`tag`),
  KEY `FK_Ticket_Helyszín` (`helyszin`),
  CONSTRAINT `FK_Ticket_Helyszín` FOREIGN KEY (`helyszin`) REFERENCES `Helyszín` (`id`),
  CONSTRAINT `FK_Ticket_Tags` FOREIGN KEY (`tag`) REFERENCES `Tags` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `Ticket` (`id`, `nev`, `leiras`, `helyszin`, `ar`, `lejarat`, `tag`, `tid`) VALUES
	(1, 'AD/DC', 'Ez nagy lesz getszi', 1, 15000, '2026-12-11', 1, 0);

CREATE TABLE IF NOT EXISTS `Tranzakcio` (
  `id` int NOT NULL AUTO_INCREMENT,
  `vid` int NOT NULL DEFAULT '0',
  `eid` int NOT NULL,
  `date` date NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_Tranzakcio_User` (`vid`),
  KEY `FK_Tranzakcio_User_2` (`eid`),
  CONSTRAINT `FK_Tranzakcio_User` FOREIGN KEY (`vid`) REFERENCES `User` (`id`),
  CONSTRAINT `FK_Tranzakcio_User_2` FOREIGN KEY (`eid`) REFERENCES `User` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `User` (
  `id` int NOT NULL AUTO_INCREMENT,
  `felhasznalonev` text NOT NULL,
  `jelszo` varchar(20) NOT NULL,
  `rang` int NOT NULL DEFAULT (0),
  `szamlaszam` int DEFAULT NULL,
  `telefonszam` int DEFAULT NULL,
  `email` varchar(20) NOT NULL DEFAULT '',
  PRIMARY KEY (`id`),
  KEY `FK_User_Ranks` (`rang`),
  CONSTRAINT `FK_User_Ranks` FOREIGN KEY (`rang`) REFERENCES `Ranks` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
