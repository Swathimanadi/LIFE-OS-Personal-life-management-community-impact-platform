# LifeOS API

## Authentication

Protected routes require:

```text
Authorization: Bearer <JWT>
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login and receive a JWT |
| GET | `/api/auth/me` | Get the authenticated profile |
| POST | `/api/auth/logout` | Stateless logout acknowledgement |

## Health

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | MongoDB connection health |

## Personal Life

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | List user tasks |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| PATCH | `/api/tasks/:id/complete` | Complete or undo task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/goals` | List goals |
| POST | `/api/goals` | Create goal |
| PUT | `/api/goals/:id` | Update goal |
| DELETE | `/api/goals/:id` | Delete goal |
| GET | `/api/habits` | List habits |
| POST | `/api/habits` | Create habit |
| PUT | `/api/habits/:id` | Update or track habit |
| DELETE | `/api/habits/:id` | Delete habit |

## Study Planner

| Method | Endpoint | Description |
|---|---|---|
| GET/POST | `/api/study/subjects` | List/create subjects |
| DELETE | `/api/study/subjects/:id` | Delete subject |
| GET/POST | `/api/study/sessions` | List/create study sessions |
| PATCH | `/api/study/sessions/:id/complete` | Complete session |
| DELETE | `/api/study/sessions/:id` | Delete session |
| GET/POST | `/api/study/assignments` | List/create assignments |
| DELETE | `/api/study/assignments/:id` | Delete assignment |

## Community

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/community` | Search/filter user reports |
| POST | `/api/community` | Create report |
| PUT | `/api/community/:id` | Update details/status |
| DELETE | `/api/community/:id` | Delete report |

## Volunteer

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/volunteer/opportunities` | List sample opportunities |
| GET | `/api/volunteer/joined` | List user's joined activities and estimated hours |
| POST | `/api/volunteer/join/:id` | Join opportunity |
| DELETE | `/api/volunteer/join/:id` | Leave opportunity |

## GreenLife

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/greenlife` | Search/filter activities |
| GET | `/api/greenlife/summary` | Totals, points, active days, and weekly goal |
| POST | `/api/greenlife` | Add activity with illustrative impact |
| DELETE | `/api/greenlife/:id` | Delete activity |

## Analytics

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/analytics` | Actual MongoDB totals and status breakdowns |

CO₂ and volunteer-hour values are explicitly identified as estimated/illustrative values.
