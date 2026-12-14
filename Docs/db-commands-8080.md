# MariaDB parancsok (`vizsga\_mariadb`)

A megosztott `.env` alapján:

```env
DB\_HOST=vizsga\_mariadb
DB\_USER=u\_13a\_2
DB\_PASS=erős\_jelszo\_13a\_2
DB\_NAME=db\_13a\_2
```

Fontos:

* Ez **MariaDB**, nem MySQL, és a `vizsga\_mariadb` egy **Docker-hálózaton belüli konténernév / szolgáltatásnév**.
* Egy közös Docker-hálózaton belül az app a `vizsga\_mariadb:3306` címen éri el az adatbázist — nem `127.0.0.1`-en és nem `8080`-on.
* A `8080` jellemzően a **backend / webalkalmazás** portja, nem a MariaDB-é. Ha mégis `8080`-on akarod kivezetni a hostra, `-p 8080:3306` kell.
* A `.env`-ben érdemes kivenni a szóközöket az `=` után (`DB\_HOST=vizsga\_mariadb`), mert néhány parser beleteszi az érték elejére.

## Konténer kezelése

```bash
docker ps -a
docker start vizsga\_mariadb
docker stop vizsga\_mariadb
docker restart vizsga\_mariadb
docker logs -f vizsga\_mariadb
```

## Csatlakozás

A `code-server` termináljából (ha ugyanazon a Docker-hálózaton van):

```bash
mariadb -h vizsga\_mariadb -P 3306 -u u\_13a\_2 -p'erős\_jelszo\_13a\_2' db\_13a\_2
```

Ha a `mariadb` kliens nincs telepítve, `mysql` néven is futhat:

```bash
mysql -h vizsga\_mariadb -P 3306 -u u\_13a\_2 -p'erős\_jelszo\_13a\_2' db\_13a\_2
```

Közvetlenül a konténerben:

```bash
docker exec -it vizsga\_mariadb mariadb -u u\_13a\_2 -p'erős\_jelszo\_13a\_2' db\_13a\_2
```

Hostról, ha `-p 8080:3306`-tal van kivezetve:

```bash
mariadb -h 127.0.0.1 -P 8080 -u u\_13a\_2 -p'erős\_jelszo\_13a\_2' db\_13a\_2
```

## Gyors ellenőrzés SQL-ben

```sql
SHOW DATABASES;
USE db\_13a\_2;
SHOW TABLES;
```

## Import és mentés (dump)

SQL fájl betöltése a `code-server` termináljából:

```bash
mariadb -h vizsga\_mariadb -P 3306 -u u\_13a\_2 -p'erős\_jelszo\_13a\_2' db\_13a\_2 < dump.sql
```

Mentés készítése:

```bash
mariadb-dump -h vizsga\_mariadb -P 3306 -u u\_13a\_2 -p'erős\_jelszo\_13a\_2' db\_13a\_2 > backup.sql
```

## App / backend indítása 8080-as porton

Ha valójában a szerveredet kell `8080`-on indítani (ami a `.env`-ből olvassa a `vizsga\_mariadb`-t):

```bash
# Node.js
PORT=8080 npm start

# Python / FastAPI
uvicorn main:app --host 0.0.0.0 --port 8080

# Python / Flask
flask run --host 0.0.0.0 --port 8080
```

## Hibakeresés

```bash
# Névfeloldás és 3306-os port tesztje a code-serverből
getent hosts vizsga\_mariadb
nc -zv vizsga\_mariadb 3306

# Mi fogja a 8080-at
ss -tulpn | grep 8080
```

