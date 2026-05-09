# 🎬 MovieMate

Application de catalogue de films style Netflix, développée avec React et Laravel.

## 🚀 Technologies utilisées

- **Frontend** : React, React Router, Axios
- **Backend** : Laravel, MySQL, Laravel Sanctum
- **API** : TheMovieDB

## 👥 Types d'utilisateurs

| Rôle | Accès |
|------|-------|
| Super Admin | Gère tout : films, admins, clients |
| Admin | Ajoute, modifie et supprime des films |
| Client | Voit les films selon son abonnement |

## 💰 Abonnements

| Plan | Prix | Accès |
|------|------|-------|
| 🥉 Basic | 39 MAD/mois | Films basic uniquement |
| 🥈 Silver | 79 MAD/mois | Films basic + silver |
| 🥇 Gold | 129 MAD/mois | Tous les films |

## ⚙️ Installation Frontend

```bash
git clone https://github.com/votre-repo/moviemate.git
cd moviemate
npm install
npm run dev
```

## ⚙️ Installation Backend

```bash
cd moviemate-backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan db:seed --class=MovieSeeder
php artisan serve
```

## 🔑 Comptes de test

| Email | Mot de passe | Rôle |
|-------|-------------|------|
| superadmin@test.com | 123456 | Super Admin |
| admin2@test.com | 123456 | Admin |
| client@test.com | 123456 | Client Basic |

## 📱 Fonctionnalités

- ✅ Authentification avec Laravel Sanctum
- ✅ 3 niveaux d'abonnement
- ✅ Dashboard Admin et Super Admin
- ✅ Favoris, Watchlist, Films vus
- ✅ Persistance localStorage
- ✅ Recherche de films
- ✅ Responsive mobile