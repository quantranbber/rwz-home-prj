# RWJ HOME PROJECT
## adrien.tran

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

# init nodejs source code
npm i

# run migrations
npm run migration:up
```

3. Check the application by curl this URL. If the return response is `success`. Then everything is ready to test.
```
curl localhost:3000/health
```

