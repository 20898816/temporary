# <img src="./illuminate_web/src/components/svg/logo.svg" alt="illuminate logo" width="32px" height="32px" /> Project Illuminate
![illuminate full logo](./illuminate_web/src/components/svg/logo_full.svg)
## Description

words...

---

## Getting Started

Make sure to follow the example in `.env.example` and create a `.env` file in the root directory

Then, Generate unique APP_KEY
``` bash
sh ./key:generate
```

### For Developers

> Start Containers
``` bash
docker-compose --profile illuminate-dev up -d
```
> Close Containers
``` bash
docker-compose --profile illuminate-dev down
```

#### --profile tags
 - illuminate-base for production build
 - illuminate-saver run with minimal services to make the frontend work
 - additionally, no-cdn - when no cdn (turns on dummy-img-cdn as temporary file server)

### In Production

> Start Containers
``` bash
docker-compose --profile illuminate-base up -d
```
> Close Containers
``` bash
docker-compose --profile illuminate-base down
```

---

## Contributor

| Name | Curtin ID | Email | Phone Number |
| -------------------------- | -------- | -------------------- | ---------- |
| Mamert Vonn Gil Santelices | **21156007** | mamertvonn@gmail.com | 0434762482 |
| Alexander Power |
| Mouktada Salman |
| Kaile Hong |
| Taj Lamont |
| Liam Doherty |
| Haylom Atsbha |

## Stakeholders

### *Tl Robertson Library*
- Jayne Cleave
- Matthew Robinsons
- Colin Sinclair

### *John Curtin Gallery*
-  the gurls