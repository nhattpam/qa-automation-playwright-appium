# Performance testing – k6

[![k6 performance](https://github.com/nhattpam/qa-automation-playwright-appium/actions/workflows/k6-performance.yml/badge.svg)](https://github.com/nhattpam/qa-automation-playwright-appium/actions/workflows/k6-performance.yml)

Load test for the API of [QuickPizza](https://quickpizza.grafana.com), Grafana's public demo app built
for practising k6. One script, two load profiles, pass/fail thresholds, and business-rule checks on
every response.

## What one iteration does

| Step | Request | Checks |
|---|---|---|
| Home page | `GET /` | status 200 |
| Pizza recommendation | `POST /api/pizza` with a token and rules (vegetarian only, no Mozzarella / Extra cheese, no Knife) | status 200, a named pizza is returned, **every ingredient is vegetarian**, **excluded ingredients are absent**, **excluded tool is not used** |
| Authentication | `POST /api/pizza` without a token | status **401** (marked as an expected status, so it does not count as a failed request) |

The checks go beyond "is it up": under load, the API must still return correct data.

## Profiles

| `TEST_TYPE` | Load | Use |
|---|---|---|
| `smoke` (default) | 1 virtual user, 30 s | Quick sanity check of the script and the target |
| `load` | ramp to 20 users in 30 s, hold 1 min, ramp down 30 s | Normal-to-peak load |

## Pass criteria (thresholds)

| Threshold | Limit |
|---|---|
| Error rate (`http_req_failed`) | < 1 % |
| Home page p95 response time | < 1 000 ms |
| Recommendation API p95 response time | < 1 500 ms |
| Checks passed | > 99 % |

If any threshold is broken, k6 exits with code 99, so a CI job fails.

## Run

```bash
# install: https://grafana.com/docs/k6/latest/set-up/install-k6/
cd performance-k6
k6 run pizza.js                                   # smoke
TEST_TYPE=load k6 run pizza.js                    # load
TEST_TYPE=load K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_EXPORT=k6-report.html k6 run pizza.js   # + HTML report
```

In CI: **Actions → k6 performance → Run workflow**, choose `smoke` or `load`. The HTML report is attached
to the run as an artifact. The workflow is manual only, so it never puts load on the target by itself.

## Sample result – `load` profile (17 Dec 2026)

```
✓ checks.........................: 100.00% 7434 out of 7434
  http_req_duration..............: avg=239.23ms med=217.19ms p(90)=304.49ms p(95)=319.93ms
  ✓ { name:home }................: avg=216.73ms p(95)=217.42ms
  ✓ { name:recommend }...........: avg=283.91ms p(95)=329.72ms
✓ http_req_failed................: 0.00%   0 out of 3186
  http_reqs......................: 3186    26.27/s
  vus_max........................: 20
```

| Metric | Meaning | Result |
|---|---|---|
| p95 response time | 95 % of requests were faster than this | home 217 ms, recommendation 330 ms – both well under the limits |
| Error rate | share of failed requests | 0 % |
| Throughput | requests handled per second | ~26 req/s with 20 users |
| Checks | correctness of every response | 100 % – the business rules held under load |

![k6 HTML report](docs/load-report.png)

Note: QuickPizza also accepts `maxCaloriesPerSlice` and `maxNumberOfToppings`, but its responses do not
match a single obvious reading of those rules (dough calories and base ingredients seem to be counted
differently), so they are not asserted here.

## Design notes

- **One script, profiles by env var** instead of a file per test type: the flow and checks stay in one place.
- **Per-request tags** (`name:home`, `name:recommend`) give each endpoint its own threshold and its own line in the report.
- **Expected 401** uses `http.expectedStatuses(401)` on that request only, so negative tests do not inflate the error rate.
- **Ethics:** load tests only target QuickPizza, which exists for this purpose. The UI and API suites
  (SauceDemo, DummyJSON) are never load tested.
