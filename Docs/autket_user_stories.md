# User Story

## Jogosultságok áttekintése

| Funkció | Vendég | Felhasználó | Admin |
| :--- | :---: | :---: | :---: |
| Bejelentkezés (`POST`) | ✅ | ❌ | ❌ |
| Regisztráció (`POST`) | ✅ | ❌ | ❌ |
| Kijelentkezés (`POST`) | ❌ | ✅ | ✅ |
| Jegyek listázása (`GET`) | ✅ | ✅ | ✅ |
| Jegy részleteinek megtekintése (`GET`) | ✅ | ✅ | ✅ |
| Új jegy létrehozása / vásárlása (`POST`) | ❌ | ✅ | ✅ |
| Saját profiladatok megtekintése (`GET`) | ❌ | ✅ | ✅ |
| Saját profiladatok módosítása (`POST`) | ❌ | ✅ | ✅ |
| Felhasználók listázása (`GET`) | ❌ | ❌ | ✅ |
| Új helyszín rögzítése (`POST`) | ❌ | ❌ | ✅ |
| Helyszín módosítása (`POST`) | ❌ | ❌ | ✅ |
| Jegy vagy helyszín törlése (`POST`) | ❌ | ❌ | ✅ |

---

## Vendég – profil

* A felhasználó bejelentkezik / `POST` `/login`
* A felhasználó regisztrál / `POST` `/register`
* A felhasználó lekérdezi a jegyeket / `GET` `/getTicket`
* A felhasználó megtekinti egy adott jegy részleteit / `GET` `/getTicket/:id`

---

## Felhasználó – profil

* A felhasználó kijelentkezik / `POST` `/logout`
* A felhasználó lekérdezi a jegyeket / `GET` `/getTicket`
* A felhasználó megtekinti egy adott jegy részleteit / `GET` `/getTicket/:id`
* A felhasználó új jegyet rögzít / vásárol / `POST` `/ticket`
* A felhasználó megtekinti a saját profiladatait / `GET` `/profile`
* A felhasználó módosítja a saját profiladatait / `POST` `/profile/update`

---

## Admin – profil

* A felhasználó kijelentkezik / `POST` `/logout`
* A felhasználó lekérdezi a jegyeket / `GET` `/getTicket`
* A felhasználó megtekinti a felhasználók listáját / `GET` `/users`
* A felhasználó új helyszínt rögzít / `POST` `/location`
* A felhasználó módosítja a helyszín adatait / `POST` `/location/:id`
* A felhasználó töröl egy jegyet vagy helyszínt / `POST` `/delete`