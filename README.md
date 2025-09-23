# RWJ HOME PROJECT
## adrien.tran

### OVERVIEW
- This project is a simple monolithic application with below structure codes:
```
root
├── api-tests: postman collection to do intergration tests
├── src
│   └── configs: database and env configurations
│   └── modules: user and place modules
│   └── orm: entities and migrations here
└── docker-compose: docker compose file
└── ...
```
### For better scaling in the future:
1. I think refactor this structure into microservices is better choice. 
2. Decoupled database and backend layer is a must.
3. Implement authorization on API Gateway layer.
4. By dockerize this app, we can use container orchestration tool for better horizontal scaling.
5. I will implement `turbo` for better application performance

### DOCUMENTATION
#### API design
- I don't implement swagger API documents in this project. You can find all API endpoints in `api-tests/collections/rwj-ok-collection.postman_collection.json`

#### DB design
```mermaid
erDiagram
    USERS {
        int id PK
        string username
        string password
        string verificationCode
        datetime verificationCodeExpiredAt
    }

    PLACES {
        int id PK
        string name
        string type
        string location
    }

    FAVOURITE_PLACES {
        int id PK
        int placeId FK
        int userId FK
    }

    USERS ||--o{ FAVOURITE_PLACES : has
    PLACES ||--o{ FAVOURITE_PLACES : has
```

### LOCAL SETUP GUIDE
#### Prerequisites
1. OS: linux/ubuntu
2. Nodejs runtime >~ 20
3. Docker engine

#### Setup step
1. Run `run.sh` file. 
Then you can see the local mysql DB take few minutes to complete its setup.
After the DB is OK, you can rerun this script again.
```sh
sh run.sh
```

2. After start 2 services in docker-compose file (app, DB), run the initialized migrations:
```sh
# replace DB host to localhost
sed -i "s#^DB_HOST=[^$]*#DB_HOST=localhost#" .env

# if you don't have pnpm run this command
npm install -g pnpm

# init nodejs source code
pnpm i

# run migrations
pnpm migration:up
```

3. Check the application by curl this URL. If the return response is `success`. Then everything is ready to test.
```
curl localhost:3000/health
```

### RUN TEST
#### UT
- UT testing implemented by using `mocha`, `chai` and `sinon`
- You can run UT by this command
```sh
pnpm test:unit:coverage
```

#### IT
- IT testing implemented by using `postman-collection`
- You can run IT by this command
```sh
pnpm test:it
```

- if you want to retest, make sure you executed this script to delete test records
```sql
DELETE 
FROM favourite_places 
WHERE userId = (
    SELECT id 
    FROM users 
    WHERE username = 'johndoe'
);
DELETE FROM users WHERE username = 'johndoe';
```

### CLEANUP
#### cleanup resoures
- Delete docker containers
```sh
docker compose down
```
