# Getting Started

devs install docker and do this:

Generate unique APP_KEY
``` bash
sh ./key:generate
```

Start
``` bash
docker-compose --profile illuminate-dev up -d
```
Close
``` bash
docker-compose --profile illuminate-dev down
```

## --profile tag
 - illuminate-base for production build
 - illuminate-saver run with minimal services to make the frontend work
 - additionally, no-cdn - when no cdn (turns on dummy-img-cdn as temporary file server)
