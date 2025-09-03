# Payload sort issue repro
Demonstrates how to reproduce the issue in which the payload local api will not allow you to remove or override the sort on the `created_at` field.

## How to reproduce issue

```
git clone https://github.com/dlandtaa/payload-sort-issue.git
cd payload-sort-issue
npm i
cp .env.example .env
```

Note you should probably open `.env` and update the `DATABASE_URI` setting.

```
npm test
```

Then look at console. You will see this line:

```
Query: select "id", "f1", "updated_at", "created_at"
from "my_collections" "my_collections"
order by "my_collections"."id" asc, "my_collections"."created_at" desc limit $1 -- params: [10]
```
