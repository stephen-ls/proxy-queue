# Proxy queue
A small queue for http services: extra requests will be collected in the queue and processed then one by one.

### Installation and launch
Copy `.env.default` file in `.env` and replace values with your ones. Destination host and port are host and port of your api server.

Then run in terminal:
```
npm run start 
```